# Grocery Frontend (Scaffold)

This scaffold is a beautiful, animated Next.js + TypeScript frontend for the grocery delivery MVP.
It includes Mapbox-based mock delivery, Socket.IO client, Tailwind styling and Framer Motion animations.

## Quickstart

1. Copy `.env.example` to `.env.local` and fill in keys (Mapbox token recommended).
2. Install dependencies:
   ```
   npm install
   ```
3. Start dev server:
   ```
   npm run dev
   ```
4. Start the simulator server (separate repo `grocery-simulator`):
   ```
   node ../grocery-simulator/index.js
   ```
5. Visit http://localhost:3000 and open a mock order page like `/order/order-mock-001`.

## Notes
- The frontend expects a small mock backend for `/mock/products`. Use the included simulator or add backend mocks.
- Contentful integration is optional: set `CONTENTFUL_SPACE_ID` and `CONTENTFUL_DELIVERY_TOKEN` to fetch marketing content.
