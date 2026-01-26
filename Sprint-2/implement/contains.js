function contains(obj, str) {
  if (Object.keys(obj).length === 0) {
    return false;
  }
  if (obj instanceof Array) {
    return false;
  }
  for (let key in obj) {
    if (key === str) {
      return true;
    } else return false;
  }
}

module.exports = contains;
