//By default it is now es6 module....(Check Type in Package.json file)

// const searching = require('./Searching.js') //for es6 module we use import, export keywords...
import { linearSearch, binarySearch } from "./Searching.js";

console.log(linearSearch([10,20,13,8,5],8));
console.log(binarySearch([10,20,30,40,50,60,70,80,90,100],80));

