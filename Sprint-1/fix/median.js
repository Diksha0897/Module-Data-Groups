// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (!Array.isArray(list)) {
    return null;
  }
  let list_num = [];
  for (let i = 0; i < list.length; i++) {
    if (typeof list[i] === "number" && Number.isFinite(list[i])) {
      list_num.push(list[i]);
    }
  }
  if (list_num.length === 0) {
    return null;
  }
  list = list_num;
  for (let i = 0; i < list.length; i++) {
    for (let j = 0; j < list.length - i - 1; j++) {
      if (list[j] > list[j + 1]) {
        let swap = list[j];
        list[j] = list[j + 1];
        list[j + 1] = swap;
      }
    }
  }
  if (list.length % 2 === 0) {
    let middleindex1 = list.length / 2;
    let middleindex0 = middleindex1 - 1;
    let median_even = (list[middleindex1] + list[middleindex0]) / 2;
    return median_even;
  } else {
    const middleIndex = Math.floor(list.length / 2);
    const median = list.splice(middleIndex, 1)[0];
    return median;
  }
}

module.exports = calculateMedian;
