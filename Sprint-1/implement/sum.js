function sum(elements) {
  if (!Array.isArray(elements) || elements.length === 0) {
    return 0;
  }
  let new_sum = [];
  for (let i = 0; i < elements.length; i++) {
    if (typeof elements[i] === "number" && Number.isFinite(elements[i])) {
      new_sum.push(elements[i]);
    }
  }
  if (new_sum.length === 0) {
    return NaN;
  }
  let sum = 0;
  for (let i = 0; i < new_sum.length; i++) {
    sum = sum + new_sum[i];
  }

  return sum;
}

module.exports = sum;
