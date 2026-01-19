// Refactor the implementation of includes to use a for...of loop

function includes(list, target) {
  /*for (let index = 0; index < list.length; index++) {
    const element = list[index];
    if (element === target) {
      return true;
    }
  }*/
  if (!Array.isArray(list) || list.length === 0) {
    return false;
  }

  if (list.includes(target)) {
    return true;
  } else return false;
}

module.exports = includes;
