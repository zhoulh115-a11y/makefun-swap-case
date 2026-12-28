// Swap the case of every ASCII letter, and leave every other byte as it is.
const fs = require("fs");

const inputName = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + inputName);
for (let index = 0; index < input.length; index++) {
  const byte = input[index];
  const isUpperCase = byte >= 65 && byte <= 90;
  const isLowerCase = byte >= 97 && byte <= 122;
  if (isUpperCase || isLowerCase) {
    input[index] = byte ^ 32;
  }
}
fs.writeFileSync("/output/" + inputName.slice(0, -3) + ".out", input);
