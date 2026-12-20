export function computeRatios(d, { mbbsActive = 0.80, ayushActive = 0.80 } = {}) {
  const scenarios = [
    { id: 'headline_both', name: 'Headline: Registered MBBS + AYUSH', countK: d.registered_mbbs_k + d.registered_ayush_k },
    { id: 'active_both', name: 'Active MBBS + AYUSH (80% rule)', countK: d.registered_mbbs_k * mbbsActive + d.registered_ayush_k * ayushActive },
    { id: 'reg_mbbs', name: 'Registered MBBS only', countK: d.registered_mbbs_k },
    { id: 'active_mbbs', name: 'Active MBBS only (80% rule)', countK: d.registered_mbbs_k * mbbsActive },
  ];
  return scenarios.map((s) => {
    const per1000 = s.countK / d.population_m;
    const peoplePerDoc = (d.population_m * 1000) / Math.max(1, s.countK);
    return { ...s, per1000, peoplePerDoc, meetsWho1000: per1000 >= 1.0 };
  });
}
