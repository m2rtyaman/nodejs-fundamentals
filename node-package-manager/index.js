const lodash = require("lodash");
const names = ["mert", "veysel", "veli", "ali", "ayse"];
const capitalizedNames = lodash.map(names,lodash.capitalize);
console.log("Capitalized Names:", capitalizedNames);