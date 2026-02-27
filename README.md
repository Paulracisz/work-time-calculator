# Work Time Calculator

An Electron desktop app that calculates what time you can leave work based on when you started.

## Features

- Calculate leave time based on start time (6:30 AM - 8:30 AM)
- Accounts for 8.5 hours total (8 hours work + 30 minute unpaid lunch)
- Clean, modern UI
- Cross-platform (Windows, macOS, Linux)

## Installation

1. Make sure you have Node.js installed on your system
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the App

```bash
npm start
```

## How It Works

- Enter your start time (must be between 6:30 AM and 8:30 AM)
- Click "Calculate Leave Time" or press Enter
- The app calculates your leave time by adding 8.5 hours to your start time
- Results show when you can leave work

## Examples

- Start at 6:30 AM → Leave at 3:00 PM
- Start at 7:00 AM → Leave at 3:30 PM
- Start at 8:00 AM → Leave at 4:30 PM
- Start at 8:30 AM → Leave at 5:00 PM

## Building for Distribution

To package the app for distribution, you can use electron-builder or electron-packager:

```bash
npm install --save-dev electron-builder
```

Add to package.json:
```json
"scripts": {
  "build": "electron-builder"
}
```

Then run:
```bash
npm run build
```
