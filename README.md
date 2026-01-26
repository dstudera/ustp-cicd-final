# USTP CI/CD Tetris

[![CI](https://github.com/dstudera/ustp-cicd-final/actions/workflows/ci.yml/badge.svg?event=push)](https://github.com/dstudera/ustp-cicd-final/actions/workflows/ci.yml)
[![Publish to GitHub Pages](https://github.com/dstudera/ustp-cicd-final/actions/workflows/deploy.yml/badge.svg)](https://github.com/dstudera/ustp-cicd-final/actions/workflows/deploy.yml)
[![Release](https://github.com/dstudera/ustp-cicd-final/actions/workflows/release.yml/badge.svg)](https://github.com/dstudera/ustp-cicd-final/actions/workflows/release.yml)

A simple Tetris clone built to demonstrate CI/CD workflows.

**[Play the Game](https://dstudera.github.io/ustp-cicd-final/)**

## Setup

First, install the dependencies:

```bash
npm install
```

## Development

Run the local server:

```bash
npm run dev
```

Open the link shown in your terminal (usually `http://localhost:5173`).

## Testing

To run the unit tests:

```bash
npm test
```

## Build

To build the app for production:

```bash
npm run build
```

The output will be in the `dist` folder.
