(() => {
  // Winnen handicapregistratie of LoyalTee op prijs, dan blijft dat het advies;
  // ernaast staat altijd het goedkoopste dekkende speelrecht als optie. Deze
  // oracle herhaalt die regel onafhankelijk op de kandidatenlijst.
  function expectedCoveringAlternative(cheapest, plans) {
    if (!["handicap", "loyaltee"].includes(cheapest.type)) return null;
    return plans.find((plan) => plan.coversRounds) || null;
  }

  // Onafhankelijke herhaling van de ladderregel: loop de pakketten op volgorde
  // en stap over zodra nodig x prijs-per-credit >= prijs van het volgende.
  function expectedLadder(packages, required) {
    const list = packages.map((item) => ({ credits: Number(item.credits), price: Number(item.price) }))
      .filter((item) => item.credits > 0 && Number.isFinite(item.price))
      .sort((a, b) => a.credits - b.credits);
    let current = list[0];
    for (const next of list.slice(1)) {
      if (required * (current.price / current.credits) + 1e-8 >= next.price) current = next;
      else break;
    }
    const extra = required > current.credits + 1e-8 ? (required - current.credits) * current.price / current.credits : 0;
    return { credits: current.credits, extra };
  }

  function expectedAlternative(best) {
    const packages = Array.isArray(best.availablePackages) ? best.availablePackages : [];
    const credits = Number(best.credits);
    const smaller = packages.map((item) => Number(item.credits)).filter((value) => value < credits).sort((a, b) => b - a)[0] ?? null;
    // Is een route met meerdere aankopen goedkoper, dan staat het kleinere
    // speelrecht als tweede advies onder het hoofdadvies.
    if (best.cheaperRoute && smaller !== null) return smaller;
    if (credits === 200) return null;
    if (credits === 120) {
      return smaller;
    }
    if (credits === 20 || credits === 60) {
      return packages.map((item) => Number(item.credits)).filter((value) => value > credits).sort((a, b) => a - b)[0] ?? null;
    }
    return null;
  }

  function validateRecommendation(result, context, report) {
    const { best, alternative } = result;
    // Handicapregistratie en LoyalTee rekenen per ronde af en hebben geen pakket.
    const zonderPakket = ["handicap", "loyaltee"];
    if (!best || ![...zonderPakket, "credits", "shortgolf"].includes(best.type)) {
      report("unsupported-product", { ...context, type: best?.type });
      return;
    }
    if (zonderPakket.includes(best.type)) {
      const zone = result.profile ? result.profile.zone : null;
      if (!["credits", "mixed", "shortgolf"].includes(zone)) {
        report("unknown-profile-zone", { ...context, zone });
      }
      return;
    }
    const items = Array.isArray(best.packageItems) ? best.packageItems : [];
    const available = (Array.isArray(best.availablePackages) ? best.availablePackages : []).map((item) => Number(item.credits));
    if (!items.length) {
      report("advies-zonder-pakketten", { ...context, group: best.group });
    } else {
      if (items.some((item) => !available.includes(Number(item.credits)))) {
        report("pakket-niet-in-aanbod", { ...context, group: best.group, items: items.map((item) => item.credits).join("+") });
      }
      const sum = items.reduce((total, item) => total + Number(item.credits), 0);
      if (Math.abs(sum - Number(best.credits)) > 1e-8) {
        report("credits-tellen-niet-op", { ...context, group: best.group, sum, credits: best.credits });
      }
    }
    const expected = result.routeChoice ? null : expectedAlternative(best);
    if (expected === null && alternative) {
      report("unexpected-alternative", { ...context, credits: best.credits, alternativeCredits: alternative.credits });
    }
    if (expected !== null && Number(alternative?.credits) !== expected) {
      report("wrong-alternative", { ...context, credits: best.credits, expected, actual: alternative?.credits });
    }
    const zone = result.profile ? result.profile.zone : null;
    if (!["credits", "mixed", "shortgolf"].includes(zone)) {
      report("unknown-profile-zone", { ...context, zone });
    }
    if (best.type === "shortgolf" && zone === "credits") {
      report("shortgolf-outside-profile", { ...context, zone });
    }
    const shortGolfPossible = !context.youth
      && context.smallRounds > 0
      && Number.isFinite(Number(result.smallCourse && result.smallCourse.shortGolfRate));
    const perRondeWint = ["handicap", "loyaltee"].includes(best.type);
    if (zone === "mixed" && shortGolfPossible && !perRondeWint && !result.choice) {
      report("missing-choice-in-mixed-zone", { ...context, zone });
    }
    if (zone !== "mixed" && result.choice) {
      report("choice-outside-mixed-zone", { ...context, zone });
    }
    if (result.choice && (result.choice.credits.type !== "credits" || result.choice.shortGolf.type !== "shortgolf")) {
      report("wrong-choice-types", { ...context, credits: result.choice.credits.type, shortGolf: result.choice.shortGolf.type });
    }
    if (context.youth && !best.group.startsWith("youth")) {
      report("non-youth-product-for-youth", { ...context, group: best.group });
    }
  }

  window.runHgcMatrixAudit = function runHgcMatrixAudit() {
    const { candidatePlans, recommendationFor } = window.hgcCalculatorAudit;
    const roundValues = [0, 1, 2, 5, 10, 15, 20, 21, 24, 25, 30, 40, 50, 60, 75, 100, 120, 150, 200, 250, 300, 400];
    const largeCourses = hgcConfig.courses.filter((course) => course.largeRate !== null && course.largeRate !== undefined);
    const smallCourses = hgcConfig.courses.filter((course) => course.shortRate !== null && course.shortRate !== undefined);
    const errors = [];
    const errorCounts = {};
    const recommendationCounts = {};
    let cases = 0;
    let plansChecked = 0;

    function report(code, context) {
      errorCounts[code] = (errorCounts[code] || 0) + 1;
      if (errors.length < 50) errors.push({ code, ...context });
    }

    for (const largeCourse of largeCourses) {
      for (const smallCourse of smallCourses) {
        for (const largeRounds of roundValues) {
          for (const smallRounds of roundValues) {
            if (largeRounds + smallRounds === 0) continue;
            for (const youth of [false, true]) {
              for (const canPlayOffPeak of [false, true]) {
                const context = { largeRounds, smallRounds, largeCourse: largeCourse.id, smallCourse: smallCourse.id, youth, canPlayOffPeak };
                const input = { largeRounds, smallRounds, largeCourse, smallCourse, youth, canPlayOffPeak };
                cases += 1;
                let plans;
                let result;
                try {
                  plans = candidatePlans(input);
                  result = recommendationFor(input);
                } catch (error) {
                  report("exception", { ...context, message: error.message });
                  continue;
                }
                if (!plans.length) {
                  report("no-plans", context);
                  continue;
                }
                if (result.best.group !== plans[0].group || result.best.credits !== plans[0].credits) {
                  report("recommendation-best-mismatch", context);
                }
                const expectedCovering = expectedCoveringAlternative(plans[0], plans);
                const actualCovering = result.coveringAlternative;
                if (Boolean(expectedCovering) !== Boolean(actualCovering)) {
                  report("covering-alternative-flag-mismatch", context);
                } else if (expectedCovering && actualCovering && (expectedCovering.group !== actualCovering.group || expectedCovering.credits !== actualCovering.credits)) {
                  report("covering-alternative-mismatch", context);
                }
                validateRecommendation(result, context, report);
                const key = `${result.best.type}:${result.best.group}:${result.best.credits}`;
                recommendationCounts[key] = (recommendationCounts[key] || 0) + 1;

                if (!plans.every((plan, index) => index === 0 || Number(plans[index - 1].selectionCost) <= Number(plan.selectionCost) + 1e-8)) {
                  report("plans-not-sorted", context);
                }

                for (const plan of plans) {
                  plansChecked += 1;
                  if (!["handicap", "loyaltee", "credits", "shortgolf"].includes(plan.type)) report("unsupported-candidate", { ...context, type: plan.type });
                  for (const field of ["price", "annualCost", "selectionCost"]) {
                    if (!Number.isFinite(Number(plan[field])) || Number(plan[field]) < 0) report(`invalid-${field}`, { ...context, group: plan.group });
                  }
                  if (Math.abs(Number(plan.annualCost) - Number(plan.price) - Number(plan.registrationPrice || 0)) > 0.001) {
                    report("annual-cost-mismatch", { ...context, group: plan.group });
                  }
                  // Alleen routes die daadwerkelijk per ronde afrekenen hebben een
                  // prijs per ronde die maal het aantal rondes exact optelt tot de
                  // jaarlast. Bij een speelrecht is de prijs per ronde gebaseerd op
                  // de credits die je opmaakt (het kleinste van gekocht en nodig),
                  // bij herhaalaankopen over alle aankopen samen.
                  if (["handicap", "loyaltee"].includes(plan.type)) {
                    const reconstructed = largeRounds * Number(plan.largeRoundCost || 0) + smallRounds * Number(plan.smallRoundCost || 0);
                    const jaarlast = Number(plan.annualCost) + Number(plan.repeatExtraTotal || 0);
                    if (Math.abs(reconstructed - jaarlast) > 0.01) {
                      report("round-cost-total-mismatch", { ...context, group: plan.group, reconstructed, annualCost: plan.annualCost });
                    }
                  } else if (["credits", "shortgolf"].includes(plan.type) && !plan.group.startsWith("local-")) {
                    // Bij herhaalaankopen maak je alle benodigde credits op.
                    const priceBasis = Number(plan.repeatPurchases || 0) > 1
                      ? Number(plan.requiredCredits)
                      : Math.min(Number(plan.credits), Number(plan.requiredCredits));
                    const betaald = Number(plan.price) + Number(plan.repeatExtraTotal || 0);
                    if (priceBasis > 0) {
                      if (plan.type === "credits") {
                        const verwachtGroot = largeCourse.largeRate * (betaald / priceBasis);
                        const verwachtKlein = smallCourse.shortRate * (betaald / priceBasis);
                        if (Math.abs(Number(plan.largeBaseCost) - verwachtGroot) > 0.001) {
                          report("basecost-op-credits-klopt-niet", { ...context, group: plan.group, baan: "groot", actual: plan.largeBaseCost, verwacht: verwachtGroot });
                        }
                        if (Math.abs(Number(plan.smallBaseCost) - verwachtKlein) > 0.001) {
                          report("basecost-op-credits-klopt-niet", { ...context, group: plan.group, baan: "klein", actual: plan.smallBaseCost, verwacht: verwachtKlein });
                        }
                      } else {
                        if (Number(plan.largeBaseCost) !== 0) {
                          report("shortgolf-largebasecost-niet-nul", { ...context, group: plan.group });
                        }
                        const verwachtKlein = Number(smallCourse.shortGolfRate) * (betaald / priceBasis);
                        if (Math.abs(Number(plan.smallBaseCost) - verwachtKlein) > 0.001) {
                          report("basecost-op-credits-klopt-niet", { ...context, group: plan.group, baan: "klein", actual: plan.smallBaseCost, verwacht: verwachtKlein });
                        }
                      }
                    }
                  }
                  const perRonde = ["handicap", "loyaltee"].includes(plan.type);
                  if (perRonde) {
                    // Deze routes rekenen per ronde af: handicapregistratie tegen het
                    // volle tarief, LoyalTee tegen het gereduceerde. De vrije rondes
                    // gaan naar de duurste rondes, dus eerst de grote baan.
                    const vrij = Number(hgcConfig.handicapRegistration.vouchers || 0);
                    const vrijGroot = Math.min(largeRounds, vrij);
                    const vrijKlein = Math.min(smallRounds, Math.max(0, vrij - vrijGroot));
                    const betaaldGroot = largeRounds - vrijGroot;
                    const betaaldKlein = smallRounds - vrijKlein;
                    const vol = plan.type === "handicap";
                    // Jeugd betaalt op elk park het vaste jeugdtarief.
                    const jeugdTarief = Number(hgcConfig.handicapRegistration.youthGreenFee);
                    const tariefGroot = context.youth ? jeugdTarief : Number(vol ? largeCourse.greenFeeFull : largeCourse.greenFee);
                    const tariefKlein = context.youth ? jeugdTarief : Number(vol ? smallCourse.shortGreenFeeFull : smallCourse.shortGreenFee);
                    if (largeRounds > 0 && !Number.isFinite(tariefGroot)) {
                      report("per-ronde-route-zonder-tarief-grote-baan", { ...context, group: plan.group });
                    }
                    if (smallRounds > 0 && !Number.isFinite(tariefKlein)) {
                      report("per-ronde-route-zonder-tarief-kleine-baan", { ...context, group: plan.group });
                    }
                    const verwachteRondes = betaaldGroot + betaaldKlein;
                    const verwachtTotaal = betaaldGroot * (tariefGroot || 0) + betaaldKlein * (tariefKlein || 0);
                    if (Math.abs(Number(plan.greenFeeExtraRounds) - verwachteRondes) > 1e-8) {
                      report("per-ronde-route-rondes-wijken-af", { ...context, group: plan.group, rondes: plan.greenFeeExtraRounds, verwachteRondes });
                    }
                    if (Math.abs(Number(plan.greenFeeExtraTotal) - verwachtTotaal) > 0.001) {
                      report("per-ronde-route-telt-niet-op", { ...context, group: plan.group, totaal: plan.greenFeeExtraTotal, verwachtTotaal });
                    }
                    if (Math.abs(Number(plan.selectionCost) - Number(plan.annualCost) - Number(plan.greenFeeExtraTotal)) > 0.001) {
                      report("per-ronde-route-weegt-niet-mee", { ...context, group: plan.group });
                    }
                    if (plan.coversRounds) {
                      report("per-ronde-route-beweert-dekking", { ...context, group: plan.group });
                    }
                    // De vrije rondes bij LoyalTee komen uit de handicapregistratie. Telt
                    // de bezoeker die niet mee (de schakelaar uit), dan geldt ook geen
                    // vrijstelling en betaalt hij het gereduceerde tarief over alle rondes.
                    if (plan.type === "loyaltee") {
                      const verwachtTotaalNoReg = largeRounds * (Number(largeCourse.greenFee) || 0) + smallRounds * (Number(smallCourse.shortGreenFee) || 0);
                      if (Math.abs(Number(plan.greenFeeExtraRoundsNoReg) - (largeRounds + smallRounds)) > 1e-8) {
                        report("loyaltee-zonder-registratie-rondes-wijken-af", { ...context, group: plan.group });
                      }
                      if (Math.abs(Number(plan.greenFeeExtraTotalNoReg) - verwachtTotaalNoReg) > 0.001) {
                        report("loyaltee-zonder-registratie-telt-niet-op", { ...context, group: plan.group, totaal: plan.greenFeeExtraTotalNoReg, verwachtTotaalNoReg });
                      }
                      if (!plan.instructionNoReg) {
                        report("loyaltee-zonder-registratie-geen-tekst", { ...context, group: plan.group });
                      }
                    }
                  } else {
                    if (Number(plan.count) !== 1 || (Array.isArray(plan.packageItems) && plan.packageItems.length !== 1)) {
                      report("advies-uit-meerdere-aankopen", { ...context, group: plan.group, count: plan.count });
                    }
                    const covers = Number(plan.credits) + 1e-8 >= Number(plan.requiredCredits);
                    if (covers !== Boolean(plan.coversRounds)) {
                      report("dekking-vlag-wijkt-af", { ...context, group: plan.group, coversRounds: plan.coversRounds });
                    }
                    const extraRounds = Number(plan.greenFeeExtraRounds || 0);
                    if (extraRounds > 0) {
                      // Een Shortgolf-speelrecht rekent het tekort af op de kleine
                      // baan, de overige speelrechten op de grote. In beide gevallen
                      // nooit meer rondes dan de bezoeker daar speelt.
                      // Jeugd speelt het tekort tegen het jeugdtarief bij, op
                      // beide baantypes.
                      const opKleine = plan.type === "shortgolf";
                      const bijRondes = context.youth ? largeRounds + smallRounds : opKleine ? smallRounds : largeRounds;
                      const bijTarief = context.youth
                        ? Number(hgcConfig.handicapRegistration.youthGreenFee)
                        : Number(opKleine ? smallCourse.shortGreenFee : largeCourse.greenFee);
                      if (extraRounds > bijRondes + 1e-8) {
                        report("greenfee-bijspelen-meer-rondes-dan-gespeeld", { ...context, group: plan.group, extraRounds, bijRondes });
                      }
                      if (Math.abs(Number(plan.greenFeeExtraTotal) - extraRounds * bijTarief) > 0.001) {
                        report("greenfee-bijspelen-telt-niet-op", { ...context, group: plan.group, totaal: plan.greenFeeExtraTotal });
                      }
                      // Een Shortgolf-speelrecht kan daarnaast grote rondes op greenfee
                      // hebben; die zitten in reducedGreenFeeTotal.
                      const bijTotaal = Number(plan.greenFeeExtraTotal) + Number(plan.reducedGreenFeeTotal || 0) + Number(plan.repeatExtraTotal || 0);
                      if (Math.abs(Number(plan.selectionCost) - Number(plan.annualCost) - bijTotaal) > 0.001) {
                        report("greenfee-bijspelen-weegt-niet-mee", { ...context, group: plan.group });
                      }
                      if (covers) {
                        report("greenfee-bijspelen-terwijl-alles-gedekt-is", { ...context, group: plan.group });
                      }
                    } else if (Number(plan.repeatPurchases || 0) > 1) {
                      // Deze route koopt hetzelfde pakket meerdere keren.
                      const nodig = Math.ceil((Number(plan.requiredCredits) - 1e-8) / Number(plan.credits));
                      if (Number(plan.repeatPurchases) !== nodig) {
                        report("herhaalroute-aantal-wijkt-af", { ...context, group: plan.group, aankopen: plan.repeatPurchases, nodig });
                      }
                      if (Math.abs(Number(plan.repeatExtraTotal) - (nodig - 1) * Number(plan.price)) > 0.001) {
                        report("herhaalroute-telt-niet-op", { ...context, group: plan.group, totaal: plan.repeatExtraTotal });
                      }
                      if (Math.abs(Number(plan.selectionCost) - Number(plan.annualCost) - Number(plan.repeatExtraTotal)) > 0.001) {
                        report("herhaalroute-weegt-niet-mee", { ...context, group: plan.group });
                      }
                      if (covers) {
                        report("herhaalroute-terwijl-alles-gedekt-is", { ...context, group: plan.group });
                      }
                    }
                    // Ladderregel: het volgende speelrecht pas zodra de benodigde
                    // credits tegen de prijs per credit van het huidige pakket
                    // meer kosten dan dat volgende speelrecht.
                    if (Array.isArray(plan.availablePackages) && plan.availablePackages.length) {
                      const ladder = expectedLadder(plan.availablePackages, Number(plan.requiredCredits));
                      if (Number(plan.credits) !== ladder.credits) {
                        report("ladderregel-verkeerd-pakket", { ...context, group: plan.group, credits: plan.credits, verwacht: ladder.credits, nodig: plan.requiredCredits });
                      }
                      if (Math.abs(Number(plan.ladderExtraTotal || 0) - ladder.extra) > 0.001) {
                        report("ladderregel-meerprijs-klopt-niet", { ...context, group: plan.group, actual: plan.ladderExtraTotal, verwacht: ladder.extra });
                      }
                    }
                  }
                  if (plan.cheaperRoute) {
                    if (Number(plan.cheaperRoute.credits) + 1e-8 < Number(plan.requiredCredits)) {
                      report("voordeligere-route-dekt-niet", { ...context, group: plan.group });
                    }
                    if (Number(plan.cheaperRoute.price) + 1e-8 >= Number(plan.price)) {
                      report("voordeligere-route-niet-voordeliger", { ...context, group: plan.group, route: plan.cheaperRoute.price, advies: plan.price });
                    }
                    if (Number(plan.cheaperRoute.count) <= 1) {
                      report("voordeligere-route-is-een-pakket", { ...context, group: plan.group });
                    }
                  }
                  const greenFeeRounds = Number(plan.reducedGreenFeeRounds || 0);
                  if (greenFeeRounds) {
                    const fee = Number(largeCourse.greenFee);
                    if (greenFeeRounds !== largeRounds) {
                      report("greenfee-rondes-wijken-af", { ...context, group: plan.group, greenFeeRounds });
                    }
                    if (Number(plan.uncoveredLargeRounds || 0) !== 0) {
                      report("greenfee-en-ongedekt-tegelijk", { ...context, group: plan.group });
                    }
                    if (Math.abs(Number(plan.reducedGreenFeeTotal) - greenFeeRounds * fee) > 0.001) {
                      report("greenfeetotaal-telt-niet-op", { ...context, group: plan.group, totaal: plan.reducedGreenFeeTotal });
                    }
                    const greenfeeSom = Number(plan.reducedGreenFeeTotal) + Number(plan.greenFeeExtraTotal || 0) + Number(plan.ladderExtraTotal || 0);
                    if (Math.abs(Number(plan.selectionCost) - Number(plan.annualCost) - greenfeeSom) > 0.001) {
                      report("greenfee-weegt-niet-mee-in-keuze", { ...context, group: plan.group });
                    }
                    if (Number(plan.largeBaseCost || 0) !== 0) {
                      report("greenfee-in-kosten-per-ronde", { ...context, group: plan.group });
                    }
                  }
                  if (plan.type === "shortgolf" && window.hgcCalculatorAudit.playProfile(largeRounds, smallRounds).zone === "credits") {
                    report("shortgolf-outside-profile", { ...context, group: plan.group });
                  }
                  // Handicapregistratie bestaat ook voor jeugd (tegen het jeugdtarief).
                  if (youth && !String(plan.group).startsWith("youth") && plan.group !== "handicap") report("adult-plan-for-youth", { ...context, group: plan.group });
                  if (!canPlayOffPeak && String(plan.group).includes("offpeak")) report("offpeak-without-selection", { ...context, group: plan.group });
                }
              }
            }
          }
        }
      }
    }
    return { cases, plansChecked, largeCourseCount: largeCourses.length, smallCourseCount: smallCourses.length, roundValues, errorCounts, errors, recommendationCounts };
  };

  window.runHgcProfileAudit = function runHgcProfileAudit() {
    const { candidatePlans, recommendationFor, playProfile } = window.hgcCalculatorAudit;
    const settings = hgcConfig.settings || {};
    const shortGolfShare = Number(settings.shortGolfSharePercent) / 100;
    const mixedFrom = Number(settings.mixedProfileFromPercent) / 100;
    const mixedTo = Number(settings.mixedProfileToPercent) / 100;
    const roundValues = [0, 1, 2, 5, 10, 20, 30, 50, 100, 200];
    const largeCourses = hgcConfig.courses.filter((course) => Number.isFinite(course.largeRate));
    const smallCourses = hgcConfig.courses.filter((course) => Number.isFinite(course.shortRate));
    const errors = [];
    const errorCounts = {};
    const zoneCounts = {};
    let cases = 0;
    let choicesSeen = 0;

    function report(code, context) {
      errorCounts[code] = (errorCounts[code] || 0) + 1;
      if (errors.length < 50) errors.push({ code, ...context });
    }

    for (const largeCourse of largeCourses) {
      for (const smallCourse of smallCourses) {
        for (const largeRounds of roundValues) {
          for (const smallRounds of roundValues) {
            if (largeRounds + smallRounds === 0) continue;
            for (const youth of [false, true]) {
              const context = { largeRounds, smallRounds, largeCourse: largeCourse.id, smallCourse: smallCourse.id, youth };
              const input = { largeRounds, smallRounds, largeCourse, smallCourse, youth, canPlayOffPeak: false };
              cases += 1;

              const share = smallRounds / (largeRounds + smallRounds);
              const expectedZone = share >= shortGolfShare
                ? "shortgolf"
                : share >= mixedFrom && share <= mixedTo
                  ? "mixed"
                  : "credits";
              const profile = playProfile(largeRounds, smallRounds);
              if (profile.zone !== expectedZone) {
                report("zone-mismatch", { ...context, share, expected: expectedZone, actual: profile.zone });
              }
              zoneCounts[expectedZone] = (zoneCounts[expectedZone] || 0) + 1;

              let plans;
              let result;
              try {
                plans = candidatePlans(input);
                result = recommendationFor(input);
              } catch (error) {
                report("exception", { ...context, message: error.message });
                continue;
              }

              const shortGolfPossible = !youth && smallRounds > 0 && Number.isFinite(Number(smallCourse.shortGolfRate));
              const hasShortGolf = plans.some((plan) => plan.type === "shortgolf");
              if (expectedZone === "credits" && hasShortGolf) {
                report("shortgolf-in-credits-zone", context);
              }
              if (expectedZone !== "credits" && shortGolfPossible && !hasShortGolf) {
                report("missing-shortgolf-plan", context);
              }
              const perRondeWint = ["handicap", "loyaltee"].includes(result.best.type);
              if (expectedZone === "mixed" && shortGolfPossible && !perRondeWint) {
                if (!result.choice) {
                  report("missing-choice", context);
                } else {
                  choicesSeen += 1;
                  if (result.choice.credits.type !== "credits") report("choice-credits-wrong-type", { ...context, type: result.choice.credits.type });
                  if (result.choice.shortGolf.type !== "shortgolf") report("choice-shortgolf-wrong-type", { ...context, type: result.choice.shortGolf.type });
                }
              }

              // De schakelaar toont hetzelfde bedrag min de registratieprijs.
              for (const plan of plans) {
                const withoutRegistration = Number(plan.annualCost) - Number(plan.registrationPrice || 0);
                if (Math.abs(withoutRegistration - Number(plan.price)) > 0.001) {
                  report("registration-split-mismatch", { ...context, group: plan.group });
                }
                if (withoutRegistration < 0) {
                  report("negative-amount-without-registration", { ...context, group: plan.group });
                }
              }
            }
          }
        }
      }
    }
    return { cases, zoneCounts, choicesSeen, errorCounts, errors };
  };

  window.runHgcTextAudit = function runHgcTextAudit() {
    const { recommendationFor, renderResult, resultContent, planBenefits, applyRegistrationSwitch, handicapDefault } = window.hgcCalculatorAudit;
    const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" });
    // Het getoonde bedrag volgt de standaardstand van de schakelaar.
    const shownAmountFor = (plan) => euro
      .format(Number(plan.annualCost) - (handicapDefault() ? 0 : Number(plan.registrationPrice || 0)))
      .replace(/\s/g, "");
    const roundPairs = [
      [0, 5], [0, 22], [1, 20], [2, 20], [5, 5], [10, 10], [20, 22], [22, 20],
      [20, 20], [30, 30], [50, 50], [60, 60], [100, 100], [200, 200], [20, 0], [40, 5],
    ];
    const largeCourses = hgcConfig.courses.filter((course) => Number.isFinite(course.largeRate));
    const smallCourses = hgcConfig.courses.filter((course) => Number.isFinite(course.shortRate));
    const errors = [];
    const errorCounts = {};
    let cases = 0;
    let cardsChecked = 0;

    function report(code, context) {
      errorCounts[code] = (errorCounts[code] || 0) + 1;
      if (errors.length < 50) errors.push({ code, ...context });
    }

    function checkCard(card, plan, context) {
      if (!card) {
        report("missing-card", context);
        return;
      }
      cardsChecked += 1;
      const coverage = card.querySelector(".advice-card-coverage").textContent;
      const note = card.querySelector(".advice-card-amount small").textContent;
      const amount = card.querySelector(".advice-card-amount .switchable").textContent;
      // De overstapkaart noemt de prijs per credit (of ronde), niet de dekking;
      // alle andere kaarten benoemen wat er wel of niet gedekt is.
      const claimsCoverage = /\b(dekt|gedekt)\b/.test(coverage) || /^De prijs per (credit|ronde) in een speelrecht van/.test(coverage.trim());

      if (!claimsCoverage) {
        report("dekking-niet-benoemd", { ...context, coverage });
      }

      const expected = shownAmountFor(plan);
      if (amount.replace(/\s/g, "") !== expected) {
        report("bedrag-wijkt-af", { ...context, amount, expected });
      }

      // De route met meerdere aankopen tonen we niet meer, op geen enkele kaart.
      if (card.querySelector(".cheaper-route-note")) {
        report("voordeligere-route-alsnog-op-kaart", context);
      }

      const shown = [...card.querySelectorAll(".advice-card-benefits li")].map((item) => item.textContent.replace(/^✓/, ""));
      const belongs = planBenefits(plan);
      // Sinds v1.32.0 staan er geen vinkjeslijsten met voordelen meer op de
      // kaarten; staat er wel een lijst, dan moet die bij het speelrecht horen.
      if (shown.length && shown.join("|") !== belongs.join("|")) {
        report("voordelen-horen-niet-bij-speelrecht", { ...context, shown: shown.join("|"), expected: belongs.join("|") });
      }
    }

    for (const largeCourse of largeCourses) {
      for (const smallCourse of smallCourses) {
        for (const [largeRounds, smallRounds] of roundPairs) {
          for (const youth of [false, true]) {
            const context = { largeRounds, smallRounds, largeCourse: largeCourse.id, smallCourse: smallCourse.id, youth };
            cases += 1;
            let result;
            try {
              result = recommendationFor({ largeRounds, smallRounds, largeCourse, smallCourse, youth, canPlayOffPeak: false });
              renderResult(result);
            } catch (error) {
              report("exception", { ...context, message: error.message });
              continue;
            }
            // Bij twee gelijkwaardige routes staan er twee kaarten en is er geen
            // derde kaart met een alternatief.
            if (result.routeChoice) {
              const kaarten = [...resultContent.querySelectorAll(".advice-card")];
              if (kaarten.length !== 2) {
                report("routekeuze-heeft-geen-twee-kaarten", { ...context, kaarten: kaarten.length });
              } else {
                checkCard(kaarten[0], result.routeChoice.greenFee, { ...context, kaart: "greenfee" });
                checkCard(kaarten[1], result.routeChoice.covering, { ...context, kaart: "dekkend" });
              }
              if (result.alternative) {
                report("routekeuze-met-derde-kaart", context);
              }
              continue;
            }
            if (result.choice) {

            const registrationRows = [...resultContent.querySelectorAll("li")].filter((item) => /handicapregistratie/i.test(item.textContent));
            // De voordelenlijst (met de registratieregel) is in v1.32.0 van de
            // kaarten gehaald; is er geen regel, dan valt er niets te volgen.
            if (registrationRows.some((item) => !item.hasAttribute("data-registration-row"))) {
              report("registratie-voordeel-volgt-schakelaar-niet", context);
            }
            if (registrationRows.some((item) => item.hidden !== !handicapDefault())) {
              report("registratie-voordeel-volgt-standaard-niet", context);
            }
            applyRegistrationSwitch(false);
            if (registrationRows.some((item) => !item.hidden)) {
              report("registratie-voordeel-blijft-staan", context);
            }
            applyRegistrationSwitch(true);
            if (registrationRows.some((item) => item.hidden)) {
              report("registratie-voordeel-komt-niet-terug", context);
            }
            applyRegistrationSwitch(handicapDefault());

              checkCard(resultContent.querySelector(".advice-card--credits"), result.choice.credits, { ...context, kaart: "credits" });
              checkCard(resultContent.querySelector(".advice-card--shortgolf"), result.choice.shortGolf, { ...context, kaart: "shortgolf" });
              continue;
            }

            const shown = resultContent.textContent;
            if (Number(result.best.uncoveredLargeRounds || 0) > 0 && !/buiten dit speelrecht/.test(shown)) {
              report("ongedekte-rondes-niet-gemeld", context);
            }
            // Dekt het advies de rondes niet, dan hoort de uitvoer te zeggen hoe
            // de rest wordt afgerekend: een nieuw speelrecht, of per ronde greenfee.
            const legtUit = /nieuw speelrecht (aanschaffen|afnemen)/.test(shown) || /greenfeetarief/.test(shown) || /vrije rondes/.test(shown);
            if (result.best.coversRounds === false && !legtUit) {
              report("onvoldoende-dekking-niet-gemeld", context);
            }
            // Een route met meerdere aankopen tonen we niet. Is die route
            // goedkoper, dan hoort het kleinere speelrecht als tweede advies
            // eronder te staan, met de melding dat het de rondes niet dekt en
            // dat er daarna een nieuw speelrecht bij komt.
            if (/Voordeliger, in meerdere aankopen/.test(shown)) {
              report("voordeligere-route-alsnog-getoond", context);
            }
            if (result.best.cheaperRoute) {
              if (!result.alternative || !result.alternative.isSmallerOption) {
                report("kleiner-speelrecht-niet-als-tweede-advies", context);
              } else if (!/credits tekort/.test(shown)) {
                report("tekort-niet-benoemd", context);
              } else if (!/nieuw speelrecht aanschaffen/.test(shown)) {
                report("nieuw-speelrecht-niet-benoemd", context);
              }
            }
            // De vrije rondes bij LoyalTee komen uit de handicapregistratie. Telt de
            // schakelaar die niet mee, dan hoort de tekst ook geen vrijstelling meer
            // te noemen en over alle rondes te gaan, niet alleen de betaalde.
            if (result.best.type === "loyaltee") {
              const instructionEl = resultContent.querySelector(".package-instruction, .stat-instruction");
              const totalRoundsHere = largeRounds + smallRounds;
              applyRegistrationSwitch(true);
              const metTekst = instructionEl ? instructionEl.textContent : "";
              applyRegistrationSwitch(false);
              const zonderTekst = instructionEl ? instructionEl.textContent : "";
              applyRegistrationSwitch(handicapDefault());
              if (Number(result.best.greenFeeExtraRounds) > 0 && !new RegExp(String(result.best.greenFeeExtraRounds)).test(metTekst)) {
                report("loyaltee-tekst-met-registratie-onjuist", { ...context, metTekst });
              }
              if (!new RegExp(String(totalRoundsHere)).test(zonderTekst)) {
                report("loyaltee-tekst-zonder-registratie-onjuist", { ...context, zonderTekst });
              }
              if (/vrije rondes/.test(zonderTekst)) {
                report("loyaltee-tekst-zonder-registratie-noemt-vrijstelling", { ...context, zonderTekst });
              }
            }
          }
        }
      }
    }

    // Regressie voor Mandy's voorbeeld: 31 rondes op Westerpark. Volgens de
    // ladderregel (60 credits pas vanaf 43) blijft dat 20 credits, zonder
    // aparte greenfee-route; de rest staat in de standaardtekst.
    const westerpark = hgcConfig.courses.find((course) => course.id === "westerpark");
    const fallbackSmall = hgcConfig.courses.find((course) => Number.isFinite(course.shortRate));
    const westerparkResult = recommendationFor({
      largeRounds: 31,
      smallRounds: 0,
      largeCourse: westerpark,
      smallCourse: fallbackSmall,
      youth: false,
      canPlayOffPeak: false,
    });
    const westerparkContext = { largeRounds: 31, smallRounds: 0, largeCourse: "westerpark", test: "handicap-vouchers" };
    if (Number(westerparkResult.best.credits) !== 20) {
      report("westerpark-verkeerd-speelrecht", { ...westerparkContext, credits: westerparkResult.best.credits });
    }
    if (Number(westerparkResult.best.greenFeeExtraRounds || 0) || Number(westerparkResult.best.repeatPurchases || 0) > 1) {
      report("westerpark-oude-greenfee-of-herhaalroute", westerparkContext);
    }
    // Sinds de opmerkingen van november 2026 noemt de tekst geen aantal
    // resterende rondes meer, maar de algemene standaardtekst in credits.
    renderResult(westerparkResult);
    const westerparkText = resultContent.textContent;
    if (!/Voor je keuze heb je 31 credits nodig\. Dus met het voorgestelde speelrecht worden niet alle credits gedekt\./.test(westerparkText)) {
      report("westerpark-standaardtekst-ontbreekt", westerparkContext);
    }
    if (/\d+ rondes die je na|resterende rondes/.test(westerparkText)) {
      report("westerpark-noemt-nog-resterende-rondes", westerparkContext);
    }
    return { cases, cardsChecked, errorCounts, errors };
  };

  window.runHgcGreenFeeAudit = function runHgcGreenFeeAudit() {
    const { candidatePlans, recommendationFor, renderResult, resultContent } = window.hgcCalculatorAudit;
    // Een ongebruikelijk bedrag, zodat een toevallige overeenkomst met een ander
    // bedrag in de uitvoer uitgesloten is.
    const testFee = 37.77;
    const shownFee = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 2 }).format(testFee);
    const roundPairs = [[1, 20], [2, 30], [5, 40], [8, 60], [10, 60], [20, 60], [25, 28], [10, 10], [30, 30]];
    const largeCourses = hgcConfig.courses.filter((course) => Number.isFinite(course.largeRate));
    const smallCourses = hgcConfig.courses.filter((course) => Number.isFinite(course.shortGolfRate));
    const errors = [];
    const errorCounts = {};
    let cases = 0;
    let greenFeePlans = 0;
    let shortGolfAdvised = 0;
    let configuredCourses = largeCourses.filter((course) => Number(course.greenFee) > 0).length;

    function report(code, context) {
      errorCounts[code] = (errorCounts[code] || 0) + 1;
      if (errors.length < 50) errors.push({ code, ...context });
    }

    for (const largeCourse of largeCourses) {
      for (const smallCourse of smallCourses) {
        for (const [largeRounds, smallRounds] of roundPairs) {
          const context = { largeRounds, smallRounds, largeCourse: largeCourse.id, smallCourse: smallCourse.id };
          const withFee = { ...largeCourse, greenFee: testFee };
          const input = { largeRounds, smallRounds, largeCourse: withFee, smallCourse, youth: false, canPlayOffPeak: false };
          cases += 1;

          let plans;
          let result;
          try {
            plans = candidatePlans(input);
            result = recommendationFor(input);
            renderResult(result);
          } catch (error) {
            report("exception", { ...context, message: error.message });
            continue;
          }

          const shortGolf = plans.find((plan) => plan.type === "shortgolf");
          const zone = window.hgcCalculatorAudit.playProfile(largeRounds, smallRounds).zone;
          if (zone !== "credits" && !shortGolf) {
            report("shortgolf-plan-ontbreekt", { ...context, zone });
            continue;
          }
          if (!shortGolf) continue;

          greenFeePlans += 1;
          if (Number(shortGolf.reducedGreenFeeRounds) !== largeRounds) {
            report("greenfee-rondes-niet-verwerkt", { ...context, rondes: shortGolf.reducedGreenFeeRounds });
          }
          if (Math.abs(Number(shortGolf.reducedGreenFeeTotal) - largeRounds * testFee) > 0.001) {
            report("greenfeetotaal-onjuist", { ...context, totaal: shortGolf.reducedGreenFeeTotal });
          }
          const extraSom = Number(shortGolf.greenFeeExtraTotal || 0) + Number(shortGolf.ladderExtraTotal || 0);
          if (Math.abs(Number(shortGolf.selectionCost) - Number(shortGolf.annualCost) - largeRounds * testFee - extraSom) > 0.001) {
            report("greenfee-weegt-niet-mee-in-keuze", context);
          }
          if (Number(shortGolf.reducedGreenFeeTotal) > 0 && Number(shortGolf.annualCost) !== Number(shortGolf.price) + Number(shortGolf.registrationPrice)) {
            report("greenfee-in-getoond-bedrag", context);
          }
          if (Math.abs(Number(shortGolf.annualCost) - Number(shortGolf.price) - Number(shortGolf.registrationPrice)) > 0.001) {
            report("jaarbedrag-telt-niet-op", context);
          }

          // Het tarief zelf mag nergens in de uitvoer staan, en de kosten per
          // ronde op de grote baan mogen het niet verraden.
          const shown = resultContent.textContent;
          if (shown.includes(shownFee)) {
            report("greenfeetarief-zichtbaar", { ...context, tarief: shownFee });
          }
          if (result.best.type === "shortgolf") {
            shortGolfAdvised += 1;
            const labels = [...resultContent.querySelectorAll(".choice-costs article p")].map((node) => node.textContent);
            if (labels.includes("Grote baan")) {
              report("kosten-per-ronde-grote-baan-getoond", context);
            }
            if (!/gereduceerde greenfeetarief/.test(shown)) {
              report("gereduceerd-tarief-niet-benoemd", context);
            }
            if (/buiten dit speelrecht/.test(shown)) {
              report("rondes-onterecht-als-ongedekt-gemeld", context);
            }
          }
        }
      }
    }
    let realCases = 0;
    let realGreenFeePlans = 0;
    for (const largeCourse of largeCourses.filter((course) => Number(course.greenFee) > 0)) {
      for (const smallCourse of smallCourses) {
        for (const [largeRounds, smallRounds] of roundPairs) {
          const context = { largeRounds, smallRounds, largeCourse: largeCourse.id, smallCourse: smallCourse.id, tarief: largeCourse.greenFee };
          realCases += 1;
          let result;
          try {
            result = recommendationFor({ largeRounds, smallRounds, largeCourse, smallCourse, youth: false, canPlayOffPeak: false });
            renderResult(result);
          } catch (error) {
            report("echte-tarieven-exception", { ...context, message: error.message });
            continue;
          }
          if (result.best.type !== "shortgolf") continue;
          realGreenFeePlans += 1;

          if (Number(result.best.reducedGreenFeeRounds) !== largeRounds) {
            report("echte-tarieven-rondes-niet-verwerkt", { ...context, rondes: result.best.reducedGreenFeeRounds });
          }
          if (Math.abs(Number(result.best.reducedGreenFeeTotal) - largeRounds * Number(largeCourse.greenFee)) > 0.001) {
            report("echte-tarieven-greenfeetotaal-onjuist", context);
          }
          if (Math.abs(Number(result.best.annualCost) - Number(result.best.price) - Number(result.best.registrationPrice)) > 0.001) {
            report("echte-tarieven-greenfee-in-bedrag", context);
          }
          const labels = [...resultContent.querySelectorAll(".choice-costs article p")].map((node) => node.textContent);
          if (labels.includes("Grote baan")) {
            report("echte-tarieven-kosten-grote-baan-getoond", context);
          }
          const shown = resultContent.textContent;
          if (!/gereduceerde greenfeetarief/.test(shown)) {
            report("echte-tarieven-tarief-niet-benoemd", context);
          }
          if (/buiten dit speelrecht/.test(shown)) {
            report("echte-tarieven-onterecht-ongedekt", context);
          }
        }
      }
    }

    return { cases, realCases, configuredCourses, greenFeePlans, realGreenFeePlans, shortGolfAdvised, errorCounts, errors };
  };

  window.runHgcRoundSweepAudit = function runHgcRoundSweepAudit() {
    const { recommendationFor } = window.hgcCalculatorAudit;
    const largeCourses = hgcConfig.courses.filter((course) => course.largeRate !== null && course.largeRate !== undefined);
    const smallCourses = hgcConfig.courses.filter((course) => course.shortRate !== null && course.shortRate !== undefined);
    const errors = [];
    const errorCounts = {};
    let cases = 0;
    function report(code, context) {
      errorCounts[code] = (errorCounts[code] || 0) + 1;
      if (errors.length < 50) errors.push({ code, ...context });
    }
    for (const largeCourse of largeCourses) {
      for (const smallCourse of smallCourses) {
        for (let totalRounds = 1; totalRounds <= 400; totalRounds += 1) {
          const smallValues = [...new Set([0, Math.round(totalRounds * 0.25), Math.round(totalRounds * 0.5), Math.round(totalRounds * 0.75), totalRounds])];
          for (const smallRounds of smallValues) {
            const largeRounds = totalRounds - smallRounds;
            for (const youth of [false, true]) {
              for (const canPlayOffPeak of [false, true]) {
                const context = { largeRounds, smallRounds, largeCourse: largeCourse.id, smallCourse: smallCourse.id, youth, canPlayOffPeak };
                cases += 1;
                try {
                  validateRecommendation(recommendationFor({ largeRounds, smallRounds, largeCourse, smallCourse, youth, canPlayOffPeak }), context, report);
                } catch (error) {
                  report("exception", { ...context, message: error.message });
                }
              }
            }
          }
        }
      }
    }
    return { cases, largeCourseCount: largeCourses.length, smallCourseCount: smallCourses.length, errorCounts, errors };
  };
})();
