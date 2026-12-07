import masalaChaiImg from '../assets/images/masala-chai.jpg';
import gingerPudinaImg from '../assets/images/ginger-pudina-tea.jpg';
import saffronTeaImg from '../assets/images/saffron-tea.jpg';
import maskaBunImg from '../assets/images/maska-bun.jpg';
import handvoImg from '../assets/images/handvo.jpg';
import sandwichImg from '../assets/images/sandwich-cafe.jpg';
import coffeeImg from '../assets/images/coffee-beverages.jpg';
import heroChaiImg from '../assets/images/hero-chai.jpg';

export const MENU_CATEGORIES = [
  'All',
  'Special Tea',
  'Coffee & Beverages',
  'Snacks',
  'Sandwiches',
  'Gujarati Snacks',
];

/**
 * Centralized Menu Data (Prices in Indian Rupees ₹).
 * All prices are editable directly in this file — update any `price` number
 * below and the menu cards + order tray subtotal will recalculate automatically.
 */
export const MENU_ITEMS = [
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    category: 'Special Tea',
    description:
      'Rich Assam tea slow-simmered with crushed green cardamom, warm cinnamon, cloves, and fragrant Indian spices.',
    price: 30,
    priceLabel: '₹30',
    badge: 'Signature',
    image: masalaChaiImg,
    fallbackImage: heroChaiImg,
    alt: 'Steaming Indian Masala Chai in a terracotta cup surrounded by cardamom and spices',
  },
  {
    id: 'ginger-tea',
    name: 'Ginger Tea',
    category: 'Special Tea',
    description:
      'Comforting, brisk milk tea brewed with freshly grated ginger root for a warming, aromatic kick.',
    price: 25,
    priceLabel: '₹25',
    badge: 'Popular',
    image: heroChaiImg,
    fallbackImage: masalaChaiImg,
    alt: 'Hot freshly brewed Indian Ginger Tea in clay kulhads on a wooden café table',
  },
  {
    id: 'ginger-pudina-tea',
    name: 'Ginger Pudina Tea',
    category: 'Special Tea',
    description:
      'A refreshing harmony of zesty fresh ginger and cooling garden mint leaves steeped to bright perfection.',
    price: 35,
    priceLabel: '₹35',
    badge: 'House Special',
    image: gingerPudinaImg,
    fallbackImage: masalaChaiImg,
    alt: 'Ginger Pudina Tea in a ribbed glass garnished with fresh mint leaves and ginger slices',
  },
  {
    id: 'saffron-tea',
    name: 'Saffron Tea',
    category: 'Special Tea',
    description:
      'Velvety golden chai delicately infused with aromatic saffron strands for a smooth, indulgent sip.',
    price: 50,
    priceLabel: '₹50',
    badge: 'Craft Brew',
    image: saffronTeaImg,
    fallbackImage: masalaChaiImg,
    alt: 'Golden Saffron Chai topped with crimson saffron strands in a ceramic cup',
  },
  {
    id: 'coffee-beverages',
    name: 'Café Coffee & Beverages',
    category: 'Coffee & Beverages',
    description:
      'Freshly brewed hot coffees and refreshing chilled café beverages — ask at our counter for today’s selections.',
    price: 60,
    priceLabel: '₹60',
    badge: 'Freshly Brewed',
    image: coffeeImg,
    fallbackImage: heroChaiImg,
    alt: 'Freshly prepared frothy café cappuccino served on a saucer',
  },
  {
    id: 'maska-bun',
    name: 'Maska Bun',
    category: 'Snacks',
    description:
      'Soft, lightly toasted café bun layered generously with velvety butter — made to pair with hot Masala Chai.',
    price: 45,
    priceLabel: '₹45',
    badge: 'Classic Pairing',
    image: maskaBunImg,
    fallbackImage: heroChaiImg,
    alt: 'Toasted golden Maska Bun with melting butter served beside a glass of chai',
  },
  {
    id: 'sandwiches',
    name: 'Café Sandwiches',
    category: 'Sandwiches',
    description:
      'Crisp, golden-grilled vegetarian sandwiches layered with fresh garden produce, herbs, and melted cheese.',
    price: 90,
    priceLabel: '₹90',
    badge: 'Freshly Grilled',
    image: sandwichImg,
    fallbackImage: maskaBunImg,
    alt: 'Golden grilled cheese and vegetable café sandwich served warm on a plate',
  },
  {
    id: 'handvo',
    name: 'Handvo',
    category: 'Gujarati Snacks',
    description:
      'Traditional Gujarati savory lentil-and-vegetable bake finished with crisp sesame, mustard seeds, and curry leaves.',
    price: 70,
    priceLabel: '₹70',
    badge: 'Gujarati Special',
    image: handvoImg,
    fallbackImage: maskaBunImg,
    alt: 'Golden-crusted Gujarati Handvo garnished with sesame and curry leaves with green chutney',
  },
];
