# Backup Buddy

Backup Buddy is a web application designed to simplify the process of backing up and managing your databases. It provides a user-friendly interface to connect to various database types, initiate backups, and view a history of backup activities. The application also leverages AI to provide suggestions for troubleshooting database connection errors.

## Features

-   **Database Connection Management**: Easily configure and test connections to your PostgreSQL, MySQL, MongoDB, and SQLite databases.
-   **One-Click Backups**: Start a database backup with a single click.
-   **Recent Backups Overview**: View a list of recent backups with details like file name, database type, date, size, and status.
-   **Activity Log**: Keep track of all backup and restore activities in a real-time log.
-   **AI-Powered Troubleshooting**: Get intelligent suggestions to fix database connection errors, powered by Google Gemini.
-   **Responsive Design**: The application is fully responsive and works on all screen sizes.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
-   **AI Integration**: [Genkit (Google's Generative AI Toolkit)](https://firebase.google.com/docs/genkit)
-   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/backup-buddy.git
    cd backup-buddy
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of your project and add your Google Gemini API key:
    ```env
    GEMINI_API_KEY="your-api-key-here"
    ```
    You can obtain a key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Running the Application

To run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Project Structure

The project follows the standard Next.js App Router structure. Here are some of the key directories:

-   `src/app/`: Contains the main pages and layout of the application.
-   `src/components/`: Contains all the React components, including UI components from ShadCN.
-   `src/ai/`: Contains AI-related code, including Genkit flows.
    -   `src/ai/flows/error-suggestion.ts`: The Genkit flow that uses Gemini to suggest fixes for database errors.
-   `src/lib/`: Contains utility functions, type definitions, and placeholder data.
-   `public/`: Contains static assets like images and fonts.

## AI Integration

This project uses **Genkit** to integrate with the **Google Gemini** model.

The core AI functionality is in `src/ai/flows/error-suggestion.ts`. This file defines a Genkit `flow` that takes database error details as input and prompts the Gemini model to return actionable suggestions. This demonstrates how to use Genkit to add powerful, structured AI capabilities to a Next.js application.
