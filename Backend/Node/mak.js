const fs = require('fs'); // import the file system module

fs.writeFile('message.txt', "Hello from NodeJS!", (err) => { // the error-first callback pattern is used here
    // where the first argument is an error object (if any) and the second argument is the data to be written to the file
    if (err) throw err; // if an error occurs, throw it
    console.log('The file has been saved!'); // log a success message
});


fs.readFile('message.txt', 'utf8', (err, data) => { // read the contents of the file
    // utf8 encoding is specified to read the file as a string
    if (err) throw err;
    console.log(data); 
});

/*
a different way to read a file is to use
the below 
*/

fs.readFile('./message.txt', (err, data) => {
    if (err) throw err;
    console.log(data); // this will log the contents of the raw buffer, not a string
    // as is not specified (utf8 encoding), the data is returned as a buffer
});