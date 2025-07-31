# 🛒 Mini E-Commerce Storefront

A modern, responsive mini e-commerce platform built with **Next.js**, **React**, and **Tailwind CSS**. This project demonstrates a complete shopping experience with product listings, cart management, and checkout simulation.

## 🌟 Features

- **📱 Responsive Design**: Fully responsive across all devices
- **🛍️ Product Catalog**: Browse through a curated collection of products
- **🛒 Shopping Cart**: Add, remove, and manage items in your cart
- **💳 Checkout Simulation**: Complete checkout process with form validation
- **🎨 Modern UI**: Clean and intuitive user interface with Tailwind CSS
- **⚡ Performance**: Optimized with Next.js for fast loading times
- **🔄 State Management**: Efficient state management using React useContext

## 🚀 Tech Stack

- **Frontend Framework**: Next.js 13+ with App Router
- **UI Library**: React.js
- **Styling**: Tailwind CSS
- **Component Library**: Radix UI primitives
- **State Management**: React Context API (useContext)
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Linting**: ESLint

## 📁 Project Structure

```
FUTURE_FS_02/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── Cart.tsx           # Shopping cart component
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── ProductCard.tsx    # Individual product display
│   ├── ProductGrid.tsx    # Product listing grid
│   └── Footer.tsx         # Footer component
├── hooks/
│   └── use-toast.ts       # Toast notification hook
├── lib/
│   ├── store.tsx          # Context store for state management
│   └── utils.ts           # Utility functions
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FUTURE_FS_02
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📱 Features Breakdown

### 🏪 Product Listings
- **Grid Layout**: Products displayed in a responsive grid
- **Product Cards**: Each product shows image, name, price, and description
- **Category Filtering**: Easy navigation through product categories

### 🛒 Shopping Cart
- **Add to Cart**: One-click product addition
- **Quantity Management**: Increase/decrease item quantities
- **Remove Items**: Easy item removal from cart
- **Total Calculation**: Real-time price calculations
- **Persistent State**: Cart state maintained across navigation

### 💳 Checkout Process
- **Customer Information**: Form for shipping and billing details
- **Order Summary**: Complete breakdown of order items and totals
- **Form Validation**: Client-side validation for all required fields
- **Checkout Simulation**: Complete order placement simulation

### 🎨 UI/UX Features
- **Responsive Design**: Mobile-first approach
- **Loading States**: Smooth loading experiences
- **Toast Notifications**: User feedback for actions
- **Clean Typography**: Readable and accessible text
- **Consistent Color Scheme**: Professional color palette

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## 🎯 Key Components

### Context Store (`lib/store.tsx`)
Manages global application state using React Context:
- Cart items and quantities
- User session data
- Loading states
- Error handling

### Product Management
- Dynamic product loading
- Real-time inventory updates
- Price calculations
- Product search and filtering

### Cart Management
- Add/remove products
- Quantity adjustments
- Price calculations
- Checkout process

## 🌐 Deployment

This project is ready for deployment on platforms like:
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **Railway**
- **Heroku**

### Deploy on Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] User authentication and profiles
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search and filters
- [ ] Payment gateway integration
- [ ] Order tracking
- [ ] Admin dashboard
- [ ] Email notifications

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Prit Pratyush Ku. Behera**
- GitHub: [@PratyushKumar43](https://github.com/PratyushKumar43)
- LinkedIn: [p-pratyush-kumar-behera](https://linkedin.com/in/p-pratyush-kumar-behera)
- Email: pratyushkumaressential@gmail.com

## 🙏 Acknowledgments

- Thanks to the Next.js team for the amazing framework
- Tailwind CSS for the utility-first styling approach
- Radix UI for accessible component primitives
- The React community for continuous inspiration

---

⭐ **Star this repository if you found it helpful!**