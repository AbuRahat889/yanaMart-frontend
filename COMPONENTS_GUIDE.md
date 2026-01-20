# Components & Utilities Guide

## Navigation Components

### Navbar (`components/Navbar.tsx`)
Main navigation bar with search, cart, and wishlist.

**Props:**
```typescript
interface NavbarProps {
  cartCount?: number;      // Number in cart badge
  wishlistCount?: number;  // Number in wishlist badge
}
```

**Features:**
- Search functionality (redirects to `/products?search=...&sort=newest`)
- Responsive hamburger menu
- Cart & wishlist badges
- Delivery info banner
- Top navigation links
- Category menu

**Usage:**
```tsx
<Navbar cartCount={5} wishlistCount={2} />
```

---

### Footer (`components/Footer.tsx`)
Footer displayed on all pages.

**Features:**
- Quick links (About, FAQ, Contact, etc.)
- Policy links (Refund, Privacy, Terms)
- Contact information
- Social media links
- Newsletter signup
- Language & currency selectors
- Copyright info

**Usage:**
```tsx
<Footer />
```

---

## Product Components

### ProductCard (`components/ProductCard.tsx`)
Displays individual product with discount tag.

**Props:**
```typescript
interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  discount?: number;
  inStock: boolean;
  category: string;
  onAddToCart: () => void;
  onAddToWishlist: () => void;
}
```

**Features:**
- Product image with hover zoom
- Discount percentage badge (top-right)
- Rating stars & review count
- Price display (with original struck through)
- Stock status
- Add to cart button
- Add to wishlist (heart) button
- Hover animations

**Usage:**
```tsx
<ProductCard
  id={1}
  name="Apple"
  price={2.99}
  originalPrice={3.99}
  rating={4.5}
  reviews={24}
  image="/apple.jpg"
  discount={25}
  inStock={true}
  category="Fruits"
  onAddToCart={() => console.log('Added')}
  onAddToWishlist={() => console.log('Liked')}
/>
```

---

### HeroSection (`components/HeroSection.tsx`)
Hero carousel with featured products/banners.

**Features:**
- Image carousel/swiper
- Navigation arrows
- Dot indicators
- Auto-play animation
- Responsive sizing

**Usage:**
```tsx
<HeroSection />
```

---

### ProductSwiper (`components/ProductSwiper.tsx`)
Horizontal scrolling carousel for related products.

**Props:**
```typescript
interface ProductSwiperProps {
  title: string;
  products: Product[];
  onAddToCart: (id: number) => void;
  onAddToWishlist: (id: number) => void;
}
```

**Features:**
- Horizontal scrolling
- Navigation arrows
- Multiple product cards
- Touch & mouse support
- Responsive

**Usage:**
```tsx
<ProductSwiper
  title="You Might Also Like"
  products={relatedProducts}
  onAddToCart={handleAddToCart}
  onAddToWishlist={handleAddToWishlist}
/>
```

---

### ReviewSection (`components/ReviewSection.tsx`)
Product reviews and rating display.

**Features:**
- Display customer reviews
- Rating breakdown (1-5 stars)
- Average rating
- Review count
- Write review form
- Review date & author

**Usage:**
```tsx
<ReviewSection productId={1} />
```

---

## Payment Components

### PaymentSection (`components/PaymentSection.tsx`)
Payment method selection form.

**Props:**
```typescript
interface PaymentSectionProps {
  total: number;
  onPaymentComplete: () => void;
}
```

**Features:**
- Cash on Delivery option
- bKash option with instructions
- Transaction ID input
- Terms & conditions checkbox
- Submit button

**Usage:**
```tsx
<PaymentSection
  total={99.99}
  onPaymentComplete={() => router.push('/confirmation')}
/>
```

---

## State Management

### useCart Hook (`lib/cart-context.tsx`)
Global cart state management using Context API.

**Returns:**
```typescript
interface CartContextType {
  cart: CartItem[];                     // Array of items in cart
  cartCount: number;                    // Total quantity
  addToCart: (item: CartItem) => void;  // Add item
  removeFromCart: (id: number) => void; // Remove item
  updateQuantity: (id: number, qty: number) => void; // Update qty
  clearCart: () => void;                // Clear all items
  getTotalPrice: () => number;          // Get subtotal
}
```

**Usage:**
```typescript
import { useCart } from '@/lib/cart-context';

export default function Component() {
  const { cart, addToCart, removeFromCart, cartCount } = useCart();

  return (
    <div>
      <p>Items: {cartCount}</p>
      <button onClick={() => addToCart({ ... })}>Add</button>
    </div>
  );
}
```

---

## Utility Functions

### Mock Data (`lib/mockData.ts`)

**Available Functions:**

```typescript
// Product data
export const mockProducts: Product[];

// Categories
export const CATEGORIES: Category[];

// Filtering
export function filterProductsByPrice(
  products: Product[],
  minPrice: number,
  maxPrice: number
): Product[];

// Sorting
export function sortProducts(
  products: Product[],
  sortBy: SortOption
): Product[];

// Interfaces
export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  discount?: number;
  inStock: boolean;
  category: string;
  description: string;
}
```

**Usage:**
```typescript
import { mockProducts, filterProductsByPrice } from '@/lib/mockData';

const filtered = filterProductsByPrice(mockProducts, 0, 50);
const byCategory = mockProducts.filter(p => p.category === 'Fruits');
```

---

## UI Components (shadcn/ui)

Available UI components that can be imported and used:

```typescript
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select } from '@/components/ui/select';
import { Dialog } from '@/components/ui/dialog';
import { Tabs } from '@/components/ui/tabs';
import { Accordion } from '@/components/ui/accordion';
// ... and many more
```

---

## Icons (Lucide React)

All icons from Lucide React are available:

```typescript
import {
  ShoppingCart,
  Heart,
  Search,
  Menu,
  X,
  ChevronDown,
  Star,
  Check,
  Trash2,
  ArrowRight,
  // ... etc
} from 'lucide-react';

// Usage
<ShoppingCart size={24} className="text-purple-600" />
```

---

## Animation Classes

All animations are in `app/globals.css`:

```css
/* Apply to any element */
<div className="animate-fade-in">Content</div>
<div className="animate-slide-in-up">Content</div>
<div className="animate-slide-in-down">Content</div>
<div className="animate-slide-in-left">Content</div>
<div className="animate-slide-in-right">Content</div>
<div className="animate-scale-up">Content</div>

/* With staggered delay */
{items.map((item, i) => (
  <div 
    key={i} 
    className="animate-slide-in-up"
    style={{ animationDelay: `${i * 50}ms` }}
  >
    {item}
  </div>
))}
```

---

## Custom Hooks

### useCart
```typescript
const { cart, addToCart, removeFromCart, cartCount } = useCart();
```

**Actions:**
- `addToCart(item)` - Add or increment item
- `removeFromCart(id)` - Remove item completely
- `updateQuantity(id, qty)` - Set specific quantity
- `clearCart()` - Empty cart
- `getTotalPrice()` - Get subtotal with discounts

---

## Type Definitions

### CartItem
```typescript
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  discount?: number;
}
```

### Product
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  discount?: number;
  inStock: boolean;
  category: string;
  description: string;
}
```

### Order
```typescript
interface Order {
  id: string;
  items: CartItem[];
  total: number;
  shipping: number;
  tax: number;
  paymentMethod: 'cod' | 'bkash';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
  deliveryDate: Date;
}
```

---

## Creating New Components

### Template
```typescript
'use client';

import React from 'react';
import { IconName } from 'lucide-react';

interface ComponentProps {
  title?: string;
  // ... your props
}

export default function Component({ title }: ComponentProps) {
  return (
    <div className="animate-fade-in">
      <h1>{title}</h1>
      {/* Your content */}
    </div>
  );
}
```

### Best Practices
1. Add `'use client'` at top if using state/hooks
2. Use TypeScript interfaces for props
3. Import Lucide icons for consistency
4. Use Tailwind for styling
5. Add animations where appropriate
6. Make mobile responsive
7. Include proper error handling

---

## Responsive Design Patterns

### Grid Layouts
```typescript
// 1 col mobile, 2 col tablet, 4 col desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
```

### Flexbox Layouts
```typescript
// Stack on mobile, row on desktop
className="flex flex-col lg:flex-row gap-4"
```

### Padding/Margin
```typescript
// Small mobile, medium tablet, large desktop
className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16"
```

### Text Sizes
```typescript
// Scale text with screen size
className="text-lg md:text-xl lg:text-2xl"
```

### Hidden/Shown
```typescript
// Hide on mobile, show on desktop
className="hidden md:block"

// Show on mobile, hide on desktop
className="block md:hidden"
```

---

## Common Patterns

### Add to Cart with Toast
```typescript
const { addToCart } = useCart();

const handleAdd = (product: Product) => {
  addToCart({
    id: product.id,
    name: product.name,
    price: product.price,
    quantity: 1,
    image: product.image,
    discount: product.discount,
  });
  // Optional: Show toast notification
  toast('Added to cart!');
};
```

### Search with URL
```typescript
const router = useRouter();

const handleSearch = (query: string) => {
  router.push(`/products?search=${query}&sort=newest`);
};
```

### Filter & Sort
```typescript
const [category, setCategory] = useState('All');
const [sort, setSort] = useState('newest');

const filtered = useMemo(() => {
  let products = mockProducts;
  
  if (category !== 'All') {
    products = products.filter(p => p.category === category);
  }
  
  return sortProducts(products, sort);
}, [category, sort]);
```

---

## Performance Optimization

### useMemo
```typescript
const filtered = useMemo(() => {
  return expensive_calculation();
}, [dependency1, dependency2]);
```

### useCallback
```typescript
const handleClick = useCallback(() => {
  doSomething();
}, [dependency]);
```

### Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/product.jpg"
  alt="Product"
  width={300}
  height={300}
  className="object-cover"
/>
```

---

## Accessibility

### Alt Text
```typescript
<img src="product.jpg" alt="Red apple with stem" />
```

### ARIA Labels
```typescript
<button aria-label="Add to cart">
  <ShoppingCart />
</button>
```

### Semantic HTML
```typescript
<main>
  <header><Navbar /></header>
  <section><ProductGrid /></section>
  <footer><Footer /></footer>
</main>
```

---

**Everything you need to build and customize the e-commerce site!** 🚀
