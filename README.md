# Ishwar Ji Shop - POS Management System

A complete Point of Sale (POS) management system built with React, Vite, and Tailwind CSS. This is a clone of the Base44 shop management application with all the essential features for running a retail business.

## Features

### 🛒 Sales Management
- **New Sale Process**: Step-by-step sales workflow
- **Customer Selection**: Choose existing customers or add new ones
- **Item Management**: Add items to cart with quantity selection
- **Payment Processing**: Multiple payment modes (Cash, UPI, Card, etc.)
- **Transaction Summary**: Review and confirm sales
- **WhatsApp Integration**: Send receipts via WhatsApp

### 👥 Customer Management
- **Customer Database**: Store customer information
- **Balance Tracking**: Track customer advances and dues
- **Contact Sync**: Import contacts from device
- **Future Orders**: Schedule future orders
- **Customer Search**: Quick customer lookup
- **VCF Export**: Export customer data

### 📦 Inventory Management
- **Item Catalog**: Manage product catalog
- **Stock Tracking**: Monitor stock levels
- **Low Stock Alerts**: Get notified when stock is low
- **Category Management**: Organize items by categories
- **Bulk Upload**: Upload delivery sheets via image/PDF
- **Inventory History**: Track all deliveries

### 📊 Reports & Analytics
- **Dashboard Overview**: Key metrics and statistics
- **Sales Reports**: Daily, weekly, monthly sales data
- **Customer Analytics**: Top customers and spending patterns
- **PDF Export**: Download reports as PDF
- **Real-time Updates**: Live data updates

### 🔄 Returns & Refunds
- **Return Processing**: Handle product returns
- **Refund Management**: Process refunds and adjustments
- **Transaction History**: View all returns
- **Customer Balance**: Automatic balance adjustments

### ⚙️ Store Settings
- **Store Information**: Manage store details
- **Business Settings**: Configure business type, GST, etc.
- **Banking Details**: Store banking information
- **System Configuration**: Customize the application

## Technology Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **PDF Generation**: jsPDF, html2canvas
- **Routing**: React Router DOM

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd base44-shop-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Card, etc.)
│   ├── sale/           # Sales-related components
│   ├── customers/      # Customer management components
│   ├── items/          # Item management components
│   ├── inventory/      # Inventory management components
│   ├── dashboard/      # Dashboard components
│   └── utils/          # Utility components
├── entities/           # Data models and API calls
├── pages/              # Main application pages
├── api/                # API client and configurations
├── lib/                # Utility functions
└── utils/              # Helper functions
```

## Key Features Explained

### Sales Workflow
1. **Customer Selection**: Choose from existing customers or add new ones
2. **Item Selection**: Browse and select items from inventory
3. **Quantity Adjustment**: Set quantities and apply discounts
4. **Payment Processing**: Choose payment method and amount
5. **Transaction Confirmation**: Review and save the transaction
6. **Receipt Generation**: Send receipt via WhatsApp

### Inventory Management
- **Item Creation**: Add new products with details
- **Stock Tracking**: Monitor current stock levels
- **Delivery Processing**: Upload and process supplier deliveries
- **Low Stock Alerts**: Get notified when items need restocking

### Customer Management
- **Profile Management**: Store customer contact information
- **Balance Tracking**: Track customer advances and dues
- **Order History**: View customer purchase history
- **Future Orders**: Schedule upcoming orders

## Customization

### Adding New Features
1. Create components in the appropriate directory
2. Add new pages in the `pages` directory
3. Update routing in `App.jsx`
4. Add new entities in the `entities` directory

### Styling
- Uses Tailwind CSS for styling
- Custom components in `src/index.css`
- Responsive design for mobile and desktop

### Data Management
- Currently uses mock data for development
- Easy to integrate with real APIs
- Entity-based data management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Note**: This is a development version with mock data. For production use, integrate with a real backend API and database.