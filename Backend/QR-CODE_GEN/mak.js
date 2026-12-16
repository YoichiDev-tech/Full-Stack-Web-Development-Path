/*
- use the inquirer package to prompt the user for input
- use the qr-image package to generate a QR code based on the user's input
- create a txt file to save the user's input using the native fs module
*/

import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
    .prompt([
        // prompt the user for input
       { message: "Type in the URL: ", name: "URL" },
    ])
    .then((answers) => {
        // generate a QR code based on the user's input
        // console.log(answers); // logging the answers for testing purposes
        const url = answers.URL;
        const qr_svg = qr.image(url);
        qr_svg.pipe(fs.createWriteStream('qr_code.png'));
        console.log('QR code generated and saved as qr_code.png');

        fs.writeFile('user_input.txt', url, (err) => {
            if (err) throw err;
            console.log('User input saved to user_input.txt');
        })
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // handle any other errors
        }
    });