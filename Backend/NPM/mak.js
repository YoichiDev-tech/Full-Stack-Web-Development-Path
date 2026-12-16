// var generateName = require('sillyname');
// the above was the CJS (commonjs) way of importing the sillyname package, but since I'm using ES6 modules

// to be able to use the import statement, 
// I need to change the package.json file and add "type": "module" to it
// then I can use the following import statement:
// import { generateName } from 'sillyname';
// var sillyname = generateName();

//console.log("Your silly name is: " + sillyname);


import { randomSuperhero } from 'superheroes';
var name = randomSuperhero();

console.log("My favorite superhero is: " + name);