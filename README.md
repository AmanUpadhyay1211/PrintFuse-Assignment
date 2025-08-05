# ProductHub - Product Catalog Frontend

ProductHub is a modern, responsive product catalog web application built with React, Redux Toolkit, TypeScript, Tailwind CSS, and Clerk authentication. It allows users to browse, filter, and view details for products across Food, Apparel, and Electronics categories.

## Features

- **Authentication**: Secure sign-in/sign-out with Clerk.
- **Product Catalog**: Browse, search, and filter products by type.
- **Product Details**: View detailed info, select variants, and add-ons (for food).
- **State Management**: Uses Redux Toolkit for product and selection state.
- **Responsive UI**: Styled with Tailwind CSS and animated with Framer Motion.
- **API Ready**: Utility functions and endpoints ready for backend integration.

## Project Structure

```
├── public/
│   └── ... (images)
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   └── ProductCard.tsx
│   ├── data/
│   │   └── products.ts
│   ├── hooks/
│   │   ├── useAppDispatch.ts
│   │   └── useAppSelector.ts
│   ├── pages/
│   │   ├── CatalogPage.tsx
│   │   ├── LandingPage.tsx
│   │   └── ProductDetailPage.tsx
│   ├── redux/
│   │   ├── store.ts
│   │   └── slices/
│   │       ├── productSlice.ts
│   │       └── selectionSlice.ts
│   └── utils/
│       └── api.ts
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
└── .env.example
```

## Getting Started

### 1. Clone the Repository

```sh
git clone https://github.com/your-username/producthub-frontend.git
cd producthub-frontend
```

### 2. Install Dependencies

```sh
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Clerk publishable key and (optionally) API base URL:

```sh
cp .env.example .env
```

Edit `.env`:

```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your-key-here
VITE_API_BASE_URL=http://localhost:3001/api
```

### 4. Run the Development Server

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for Production

```sh
npm run build
```

## Usage

- **Landing Page**: Shown to signed-out users. Click "Start Shopping" to sign in.
- **Catalog Page**: Browse all products, search, and filter by type.
- **Product Detail Page**: Click a product to view details, select variants/add-ons, and see total price.

## Customization

- **Products**: Edit [`src/data/products.ts`](src/data/products.ts) to change or add products.
- **API Integration**: Use [`src/utils/api.ts`](src/utils/api.ts) for backend API calls.
- **Styling**: Modify [`src/index.css`](src/index.css) and [`tailwind.config.js`](tailwind.config.js) for custom styles.

## Tech Stack

- [React](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Clerk](https://clerk.com/) (authentication)
- [Vite](https://vitejs.dev/)

## License

MIT

---

**Note:** This project currently uses mock data and simulates API calls. Backend integration is ready via [`apiClient`](src/utils/api.ts), but endpoints must be implemented on the