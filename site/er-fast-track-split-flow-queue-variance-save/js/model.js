export function compute({ utilizationPct, fastSharePct, complexMin }) {
  const rho = Math.max(0.40, Math.min(0.95, Number(utilizationPct) / 100));
  const p = Math.max(0.10, Math.min(0.85, Number(fastSharePct) / 100));
  const m1 = 15; // Fast-track mean visit time (min)
  const m2 = Math.max(15, Math.min(150, Number(complexMin)));
  const cv2Single = 0.25; // Individual homogeneous class CV^2 (CV = 0.5)
  const mPool = p * m1 + (1 - p) * m2;
  const secondMom = p * (1 + cv2Single) * m1 * m1 + (1 - p) * (1 + cv2Single) * m2 * m2;
  const cv2Pool = Math.max(cv2Single, secondMom / (mPool * mPool) - 1);
  const rhoTerm = rho / (1 - rho);
  // Kingman G/G/1 wait (Poisson arrivals -> cv_a^2 = 1)
  const waitPooledMin = ((1 + cv2Pool) / 2) * rhoTerm * mPool;
  const waitFastMin = ((1 + cv2Single) / 2) * rhoTerm * m1;
  const waitComplexMin = ((1 + cv2Single) / 2) * rhoTerm * m2;
  const waitSplitAvgMin = p * waitFastMin + (1 - p) * waitComplexMin;
  const avgWaitSavedFrac = Math.max(0, 1 - waitSplitAvgMin / waitPooledMin);
  const fastWaitSavedFrac = Math.max(0, 1 - waitFastMin / waitPooledMin);
  return { cv2Pool, waitPooledMin, waitFastMin, waitSplitAvgMin, avgWaitSavedFrac, fastWaitSavedFrac };
}
