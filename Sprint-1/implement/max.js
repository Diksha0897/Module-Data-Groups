function findMax(elements) {
  if (!Array.isArray(elements) || elements.length === 0) {
    return Math.max(...elements);
  }
  let result = [];
  for (let i = 0; i < elements.length; i++) {
    if (typeof elements[i] === "number" && Number.isFinite(elements[i])) {
      result.push(elements[i]);
    }
  }
  if (result.length === 0) {
    return NaN;
  }
  return Math.max(...result);
}

module.exports = findMax;
