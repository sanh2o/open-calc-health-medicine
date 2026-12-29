export function compute({ diamCm, wallMm, bpMmhg }) {
  const rM = Math.max(0.002, (Number(diamCm) / 100) / 2);
  const wM = Math.max(0.0002, Number(wallMm) / 1000);
  const Ppa = Math.max(20, Number(bpMmhg)) * 133.322;
  const tensionNm = Ppa * rM;
  const stressKpa = (tensionNm / wM) / 1000;
  // Normal baseline: d=2cm (r=0.01m), w=2mm, P=120mmHg => stress = 16000*0.01/0.002 = 80 kPa
  const relStress = stressKpa / 79.9932;
  return { tensionNm, stressKpa, relStress };
}
