function tally(arr) {
  let unique = new Set(arr);
  unique = [...unique];
  let newarray = [];
  let count = 0;
  let obj = {};
  if (!Array.isArray(arr)) {
    return console.error("Invalid input");
  }
  for (let i = 0; i < unique.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (unique[i] === arr[j]) {
        count = count + 1;
      }
    }
    newarray.push(count);
    count = 0;
  }
  for (let i = 0; i < unique.length; i++) {
    obj[unique[i]] = newarray[i];
  }
  return obj;
}
module.exports = tally;
