# AI Chat Application

A modern chat application built with Next.js 15, React 19, and the Vercel AI SDK, featuring a beautiful dark theme interface for seamless conversations with AI models.

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Environment Setup

1. **Copy the environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Configure your OpenAI API Key:**
   
   Open `.env` and add your OpenAI API key:
   ```env
   # OpenAI API Key - Get from https://platform.openai.com/api-keys
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   **How to get your OpenAI API Key:**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Sign in or create an account
   - Navigate to "API Keys"
   - Click "Create new secret key"
   - Copy the key and paste it in your `.env` file

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to start chatting!

## Features

- Dark theme interface with real-time AI streaming
- Built with Next.js 15, React 19, and Vercel AI SDK
- TypeScript for type safety

## Project Structure

```
src/
├── app/api/chat/       # Chat API endpoint
├── features/chat/      # Chat components
└── env.ts             # Environment config
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server  
- `npm run lint` - Run ESLint

## Deployment

Deploy easily on [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `OPENAI_API_KEY` environment variable
4. Deploy!

For other platforms, check the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

This project is open source and available under the [MIT License](LICENSE).
