# NPM — Node Package Manager

This section introduces NPM and the use of external packages to extend the functionality of Node.js applications.

## Topics Covered

- Introduction to NPM
- Installing external packages
- Working with dependencies
- Understanding `package.json`
- Understanding `package-lock.json`
- CommonJS (`require`) and ES Modules (`import`)
- Configuring ES Modules using `"type": "module"`

## Practical Exercises

### 1. Sillyname
Exploring the `sillyname` package to generate random names.

The exercise also introduces the CommonJS and ES Module approaches to importing packages.

### 2. Superheroes
Using the `superheroes` package to generate a random superhero name and display it in the terminal.

## Project Files

- `package.json` — contains project metadata, scripts and dependency declarations.
- `package-lock.json` — records the dependency tree and resolved package versions.
- `node_modules/` — contains the installed packages and their dependencies.

### Dependency Management

The project uses `package.json` to declare its dependencies and `package-lock.json` 
to preserve the resolved dependency versions.

The `node_modules/` directory contains the packages installed locally through NPM. 
It is generated through dependency installation and should not be committed to the repository.

## Technologies

- JavaScript
- Node.js
- NPM
- ES Modules
- External NPM packages