//const { forwardRef } = require("react");

function parseQueryString(queryString) {
  const queryParams = {};
  let index = 0;
  if (queryString.length === 0) {
    return queryParams;
  }
  for (let i = 0; i < queryString.length; i++) {
    if (queryString[i] === "=") {
      index = i;
      break;
    }
  }
  let value = queryString.slice(index + 1);
  let key = queryString.slice(0, index);

  /*for (const pair of keyValuePairs) {
    const [key, value] = pair.split("=");
    queryParams[key] = value;
  }*/

  queryParams[key] = value;

  return queryParams;
}
module.exports = parseQueryString;
