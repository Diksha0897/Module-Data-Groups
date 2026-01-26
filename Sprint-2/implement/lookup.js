function createLookup(arr) {
  let obj = {};
  for (const element of arr) {
    obj[element[0]] = element[1];
  }
  return obj;
}

module.exports = createLookup;
