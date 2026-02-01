// Predict and explain first...

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

/*for (const value of author) {
  console.log(value);
}
*/
/*Answer: for...of only works on iterable values (things like arrays, strings, maps, sets).
A plain JavaScript object ({}) is not iterable by default, so for...of doesn’t know how to step through it.
we can use for...in loop for objects
*/

for (const key in author) {
  console.log(author[key]);
}
