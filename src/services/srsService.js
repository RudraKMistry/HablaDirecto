// srsService.js — SM-2 Spaced Repetition Engine for HablaDirecto
// Tracks item retention, calculate intervals, and schedules reviews

export const calculateSM2 = (card, quality) => {
  // quality: 0 (blackout), 1 (wrong), 2 (barely remembered), 3 (correct with hesitation), 4 (good), 5 (flawless)
  const prevReps = card?.reps || 0;
  const prevInterval = card?.interval || 1;
  const prevEF = card?.ef || 2.5;

  let reps = prevReps;
  let interval = prevInterval;
  let ef = prevEF;

  if (quality >= 3) {
    if (reps === 0) {
      interval = 1;
    } else if (reps === 1) {
      interval = 6;
    } else {
      interval = Math.round(prevInterval * ef);
    }
    reps += 1;
  } else {
    reps = 0;
    interval = 1;
  }

  // EF calculation formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  ef = ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (ef < 1.3) ef = 1.3;

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return {
    reps,
    interval,
    ef: parseFloat(ef.toFixed(2)),
    lastReviewed: new Date().toISOString(),
    nextReviewDate: nextReviewDate.toISOString().split('T')[0]
  };
};

export const getCardStatus = (card) => {
  if (!card || !card.reps) return { status: 'new', label: 'Nuevo' };
  if (card.reps >= 4) return { status: 'mastered', label: 'Dominado' };
  if (card.reps >= 2) return { status: 'learning', label: 'En Memoria' };
  return { status: 'learning', label: 'Repasando' };
};
