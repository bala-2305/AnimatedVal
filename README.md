<div>
<img width="1200" height="475" alt="AnimatedVal Banner" src="./image.png" />
</div>

# AnimatedVal

This is a React project bootstrapped with Vite.

## Features

- React 19
- Vite for fast development
- TypeScript
- Tailwind CSS for styling
- Express server with a simple database
- Google Generative AI integration

## Prerequisites

- Node.js
- npm

## Getting Started

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd react-example
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env.local` file in the root of the project and add your Gemini API key:

    ```
    GEMINI_API_KEY=your_api_key
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

    This will start the Vite development server at `http://localhost:3000`.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production.
- `npm run preview`: Previews the production build locally.
- `npm run clean`: Removes the `dist` directory.
- `npm run lint`: Lints the project for TypeScript errors.

## Project Structure

```
.
├── public/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
