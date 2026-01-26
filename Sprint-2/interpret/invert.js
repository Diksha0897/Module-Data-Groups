// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};
  if (typeof obj === "string") {
    throw new Error("Input should be an object");
  }

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}
module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// Answer: { key: 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }
// Answer: { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}
// Answer: {1: a, 2: b}

// c) What does Object.entries return? Why is it needed in this program?
// Answer : Objects are not directlt iterable. Object.entries convert object into array which we can further loop or change.

// d) Explain why the current return value is different from the target output
// Answer: Because the dot notation is used, JavaScript takes key literally as the property name "key". Instead of using the value of the variable, it keeps overwriting the same "key" property each time through the loop, so the keys and values never actually get swapped.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
// Answer: test is in file invert.test.js (below)
