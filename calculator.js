export function calculate(input) {
  const keys = ['width', 'depth', 'front', 'back', 'left', 'right', 'footprint', 'floors'];
  for (const key of keys) {
    if (typeof input[key] !== 'number' || !Number.isFinite(input[key]) || input[key] < 0) {
      throw new Error(`${key} must be a finite, non-negative number.`);
    }
  }
  const {width, depth, front, back, left, right, footprint, floors} = input;
  if (!width || !depth) throw new Error('Site width and depth must be greater than zero.');
  if (!Number.isInteger(floors) || floors < 1) throw new Error('Floors must be a positive whole number.');
  const envelopeWidth = Math.max(0, width - left - right);
  const envelopeDepth = Math.max(0, depth - front - back);
  const envelopeArea = envelopeWidth * envelopeDepth;
  const siteArea = width * depth;
  if (!Number.isFinite(siteArea) || !Number.isFinite(footprint * floors)) throw new Error('Values are too large.');
  if (footprint > siteArea) throw new Error('Footprint cannot exceed the site area.');
  return {siteArea, envelopeWidth, envelopeDepth, envelopeArea,
    footprint, openArea: siteArea - footprint,
    coverage: footprint / siteArea * 100,
    floorArea: footprint * floors, far: footprint * floors / siteArea,
    warnings: [
      ...(envelopeArea === 0 ? ['Setbacks leave no rectangular building envelope.'] : []),
      ...(footprint > envelopeArea ? ['Proposed footprint exceeds the setback envelope area.'] : [])
    ]};
}
