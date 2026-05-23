# AgroPulse Platform Architecture

AgroPulse is structured as a production-ready agri-commerce platform for Indian farmers, buyers, traders, and a super admin.

## Backend Domains

Core modules:

- `auth`: JWT access and refresh token cookies, public farmer/buyer registration, seeded admin only
- `users`: roles, activation, verification, profile/avatar
- `farmerProfiles`: farm details, verification workflow, ratings, sales metadata
- `products`: marketplace listings with quantity, unit, quality grade, location, images, status, indexes
- `orders`: buyer-to-farmer order workflow with accept/reject/delivery states
- `mandi`: market price service with mock fallback ready for real API integration
- `chats`: Socket.io-ready conversations
- `notifications`: order/chat/price/system alerts
- `wallets/transactions`: payout and settlement foundation
- `reviews`: buyer rating system
- `auditLogs`: admin and sensitive action traceability

## Backend Standards

- Express MVC plus service layer
- Mongoose schemas with indexes
- Helmet security headers
- Rate limiting
- CORS with credentials
- Joi validation middleware
- RBAC middleware
- Pino request logging
- Central error handling
- Cloudinary-ready upload service
- Socket.io server mounted on the same HTTP server

## Frontend Domains

Public:

- Landing page
- Features
- About
- Contact
- Marketplace
- Product details modal
- Live mandi prices with trends/charts
- Farmer profiles

Dashboards:

- Farmer hub: inventory, orders, wallet, analytics, buyer messages
- Buyer hub: procurement, orders, wishlist, messages
- Admin panel: users, analytics, moderation foundation

Frontend standards:

- React + Vite + Tailwind
- React Query provider
- Zustand platform store
- Axios API abstraction
- Protected routes
- Reusable cards, tables, empty states, error boundary
- Toast notifications
- Framer Motion already available for animation surfaces

## Role Model

Public registration can create only:

- `farmer`
- `buyer`

Admin is seeded from the backend with:

```bash
cd server
npm run seed:admin
```

## Future Integrations

Ready extension points:

- Payment gateway: Razorpay order/payment capture
- Logistics: shipment model and carrier webhooks
- Redis: cache mandi prices and sessions
- AI: recommendation service for pricing/listing quality
- Real mandi API: replace fallback in `server/services/mandiService.js`
