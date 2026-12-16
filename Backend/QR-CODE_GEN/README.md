# QR Code Generator

A command-line application built with Node.js that generates a QR code from a URL provided by the user.

The application accepts user input through the terminal, generates a QR code image and saves the original URL in a text file.

## Features

- Prompts the user to enter a URL through the terminal.
- Generates a QR code based on the provided URL.
- Saves the generated QR code as `qr_code.png`.
- Saves the original URL in `user_input.txt`.

## Technologies and Dependencies

- **Node.js** — JavaScript runtime environment.
- **JavaScript (ES Modules)** — application logic and module imports.
- **NPM** — dependency management.
- **Inquirer** — interactive command-line user input.
- **qr-image** — QR code image generation.
- **fs (File System)** — native Node.js module used to write the URL to a text file.

## How It Works

1. The application prompts the user to enter a URL using Inquirer.
2. The submitted URL is retrieved from the prompt response.
3. The `qr-image` package generates a QR code image.
4. The generated image is saved locally as `qr_code.png`.
5. The native `fs` module writes the original URL to `user_input.txt`.

## Running the Application

Install the dependencies:

```bash
npm install
```

Run the application:

```bash
node mak.js
```


## Output

After execution, the application generates:

- `qr_code.png` — the QR code image.
- `user_input.txt` — the URL entered by the user.

The generated QR code can be scanned using a mobile device to access the original URL.

## Objective

Apply Node.js fundamentals, NPM dependencies, terminal input and native file system operations in a practical application.