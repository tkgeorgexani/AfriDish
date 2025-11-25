# 🍽️ CartaAI - Restaurant SaaS Platform for Malawi

## Overview

CartaAI is a comprehensive SaaS platform designed specifically for restaurants in Malawi. It enables restaurants to:
- **List their menus** digitally
- **Accept online orders** with delivery management
- **Manage reservations** with real-time availability
- **Communicate with customers** via WhatsApp integration
- **Track analytics** and business performance

## 🚀 New Features - Reservation System

We've just added a complete **Reservation Management System** that allows:

### For Customers:
✅ Browse restaurants in Malawi  
✅ View restaurant details and menus  
✅ Make table reservations online  
✅ Check real-time table availability  
✅ Receive confirmation emails/SMS  
✅ Add special requests (dietary restrictions, occasions)  
✅ Choose payment method (pay at restaurant or online)  

### For Restaurant Owners:
✅ View all reservations in list or calendar view  
✅ Manage reservation status (confirm, cancel, complete)  
✅ Filter reservations by date, status, customer  
✅ View reservation statistics and trends  
✅ Export reservation data to CSV  
✅ Receive notifications for new bookings  

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **UI Framework**: TailwindCSS + shadcn/ui
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod
- **API Client**: Fetch API
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Date Handling**: date-fns

## 📁 Project Structure

```
Website/
├── src/
│   ├── components/
│   │   ├── customer/           # Customer-facing components
│   │   │   ├── CustomerNav.jsx
│   │   │   ├── CustomerFooter.jsx
│   │   │   ├── RestaurantCard.jsx
│   │   │   └── ReservationForm.jsx
│   │   ├── reservations/       # Admin reservation components
│   │   │   ├── ReservationStats.jsx
│   │   │   ├── ReservationCalendar.jsx
│   │   │   └── ReservationDetails.jsx
│   │   └── ui/                 # Reusable UI components
│   ├── pages/
│   │   ├── CustomerHome.jsx    # Landing page
│   │   ├── RestaurantsListing.jsx
│   │   ├── RestaurantDetails.jsx
│   │   ├── Reservations/
│   │   │   └── Reservations.jsx # Admin reservations page
│   │   ├── Orders/
│   │   ├── MenuManager/
│   │   └── Dashboard.jsx
│   ├── services/
│   │   ├── reservationService.js
│   │   ├── businessService.js
│   │   └── userService.js
│   ├── redux/
│   │   └── authSlice.js
│   └── App.jsx
├── public/
└── package.json
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or bun

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Website
```

2. **Install dependencies**
```bash
npm install
# or
bun install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
VITE_APP_ENV=development
VITE_SERVICIOS_GENERALES_URL=https://dev.ssgg.api.cartaai.pe
```

4. **Run the development server**
```bash
npm run dev
# or
bun run dev
```

The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🔑 Key Features

### 1. Multi-tenant Architecture
- Each restaurant gets its own subdomain
- Isolated data and configurations
- Centralized admin panel

### 2. Order Management
- Real-time order tracking
- WhatsApp integration for notifications
- Delivery zone management
- Driver assignment and tracking

### 3. Menu Management
- Digital menu builder
- Category organization
- Product images and descriptions
- Pricing and availability control

### 4. Reservation System (NEW!)
- Real-time table availability
- Calendar and list views
- Status management
- Customer notifications
- Analytics and reporting

### 5. Staff Management
- Role-based access control
- Worker accounts
- Permission management

### 6. Analytics Dashboard
- Order statistics
- Revenue tracking
- Customer insights
- Reservation trends

## 📱 Customer Experience

### Homepage
- Hero slider with restaurant highlights
- Featured restaurants
- Category browsing
- Search functionality

### Restaurant Details
- Cover images and gallery
- Menu browsing
- Reservation booking
- Reviews and ratings

### Reservation Flow
1. Select date and time
2. Choose party size
3. Enter contact information
4. Add special requests
5. Confirm booking
6. Receive confirmation

## 🔐 Authentication & Authorization

### User Roles
- **SuperAdmin**: Full system access
- **Admin**: Restaurant owner/manager
- **Worker**: Staff member with limited access
- **Customer**: Public users (optional auth)

### Protected Routes
- Admin dashboard and management pages require authentication
- Role-based access control for different features
- Business verification for multi-tenant isolation

## 🌐 API Integration

The frontend connects to the CartaAI backend API:

**Base URL**: `https://dev.ssgg.api.cartaai.pe` (development)

### Key Endpoints
- `/api/v1/business` - Business management
- `/api/v1/reservations` - Reservation CRUD
- `/api/v1/orders` - Order management
- `/api/v1/menu` - Menu management
- `/api/v1/auth` - Authentication

## 🎨 Design System

### Colors
- **Primary**: CartaAI Red (#DC2626)
- **Background**: Light gray (#F9FAFB)
- **Text**: Dark gray (#111827)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

### Components
Built with shadcn/ui for consistency:
- Buttons, Cards, Dialogs
- Forms, Inputs, Selects
- Tables, Tabs, Badges
- Calendars, Date Pickers

## 📊 Reservation System Details

See [RESERVATION_SYSTEM.md](./RESERVATION_SYSTEM.md) for detailed documentation on:
- API endpoints
- Database schema
- Usage instructions
- Backend implementation guide
- Future enhancements

## 🚀 Deployment

### Development
```bash
npm run build:dev
npm run deploy:dev
```

### Production
```bash
npm run build
npm run deploy:prod
```

Deployed on Firebase Hosting with automatic CI/CD.

## 🧪 Testing

### Manual Testing
- Customer reservation flow
- Admin reservation management
- Order processing
- Menu updates
- Staff management

### Future: Automated Testing
- Unit tests with Vitest
- Integration tests
- E2E tests with Playwright

## 📈 Future Roadmap

### Phase 1 (Current)
- ✅ Restaurant listings
- ✅ Menu management
- ✅ Order system
- ✅ Reservation system
- ✅ WhatsApp integration

### Phase 2 (Planned)
- [ ] Table management
- [ ] Waitlist system
- [ ] Customer accounts
- [ ] Loyalty programs
- [ ] Advanced analytics

### Phase 3 (Future)
- [ ] Mobile apps (iOS/Android)
- [ ] Payment gateway integration
- [ ] Multi-language support
- [ ] AI-powered recommendations
- [ ] Marketing automation

## 🤝 Contributing

This is a proprietary project for CartaAI. For internal development:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request
5. Wait for code review

## 📞 Support

- **Email**: support@cartaai.pe
- **Documentation**: https://docs.cartaai.pe
- **Issues**: Internal issue tracker

## 📄 License

Proprietary - CartaAI Platform © 2024

---

**Built with ❤️ for restaurants in Malawi**
