# KoloGoods Backend

Node.js + TypeScript backend service for KoloGoods. Handles procurement, webhooks, event watching, and off-chain synchronization with the Soroban smart contract.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

Server runs on `http://localhost:3000`

## Project Structure

```
src/
├── index.ts           # Server entry point
├── routes/            # API endpoints
├── services/          # Business logic
├── middleware/        # Express middleware
└── types/             # TypeScript definitions
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm run test` - Run tests

## Environment Variables

See `.env.example` for required configuration:

- `PORT` - Server port (default: 3000)
- `DATABASE_URL` - PostgreSQL connection string
- `SOROBAN_RPC_URL` - Soroban RPC endpoint
- `KOLO_CIRCLE_CONTRACT_ID` - Deployed contract address

## API Endpoints

- `GET /api/circles` - List all circles
- `POST /api/circles` - Create new circle
- `GET /api/circles/:id` - Get circle details
- `GET /api/members` - List all members
- `POST /api/members` - Create new member

## Development

Add new routes in `src/routes/` and business logic in `src/services/`. Use TypeScript for type safety.

## Testing

Add tests in `__tests__/` directory and run with `npm run test`.
