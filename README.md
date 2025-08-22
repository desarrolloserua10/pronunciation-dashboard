# Pronunciation Study Dashboard

A personal dashboard application to help organize and practice with pronunciation audio files from your English learning subscription.

## Features

- Organize audio files by module and lesson
- Track your learning progress
- Practice with playback controls designed for language learning
- Create your own study plans and notes

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Create modules that match your course structure
2. Upload the audio files you've downloaded from your subscription
3. Organize your study sessions and track progress

### App Structure

- **Dashboard**: Overview of your modules and progress
- **Module Detail**: Individual lessons and audio files for each module
- **Settings**: Configure the application and manage your audio files

### Audio Player Features

- Playback speed control (0.5x - 1.5x)
- Repeat functionality
- Skip forward/backward 5 seconds
- Volume control

## Development

This project uses:
- React for the UI
- Material UI for components
- React Router for navigation
- LocalStorage for tracking progress (no server required)
- Vite for fast development and optimized builds

### VS Code Tasks

This project includes predefined VS Code tasks:
- **Start Development Server**: Run the app in development mode
- **Build for Production**: Create an optimized production build
- **Preview Production Build**: Preview the production build locally

To run a task, press `Ctrl+Shift+P` and select "Tasks: Run Task" then choose the task you want to run.

## License

This project is for personal use only. All audio files should be legitimately acquired through your paid subscription.
