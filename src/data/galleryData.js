import heroChaiImg from '../assets/images/hero-chai.jpg';
import masalaChaiImg from '../assets/images/masala-chai.jpg';
import gingerPudinaImg from '../assets/images/ginger-pudina-tea.jpg';
import saffronTeaImg from '../assets/images/saffron-tea.jpg';
import maskaBunImg from '../assets/images/maska-bun.jpg';
import handvoImg from '../assets/images/handvo.jpg';
import aboutCafeImg from '../assets/images/about-cafe.jpg';
import hangoutImg from '../assets/images/gallery-hangout.jpg';

export const GALLERY_CATEGORIES = ['All', 'Chai & Brews', 'Snacks', 'Ambience', 'Hangouts'];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Evening Kulhad Chai',
    category: 'Chai & Brews',
    caption: 'Steaming terracotta kulhads of spiced chai under warm café lights.',
    image: heroChaiImg,
    alt: 'Two steaming terracotta kulhad cups of Indian masala chai on a wooden table',
  },
  {
    id: 'gal-2',
    title: 'Maska Bun & Chai',
    category: 'Snacks',
    caption: 'Buttery toasted Maska Bun paired with a hot glass of house chai.',
    image: maskaBunImg,
    alt: 'Golden toasted Maska Bun with melting butter beside a glass of hot chai',
  },
  {
    id: 'gal-3',
    title: 'Open-Air Seating',
    category: 'Ambience',
    caption: 'Calm outdoor seating glowing with warm evening lights for late-night chats.',
    image: aboutCafeImg,
    alt: 'Warmly lit outdoor café seating area in the evening',
  },
  {
    id: 'gal-4',
    title: 'Crisp Gujarati Handvo',
    category: 'Snacks',
    caption: 'Sesame-crusted Handvo served warm alongside fresh coriander chutney.',
    image: handvoImg,
    alt: 'Traditional Gujarati Handvo slices with sesame seeds and green chutney',
  },
  {
    id: 'gal-5',
    title: 'Whole Spice Masala Chai',
    category: 'Chai & Brews',
    caption: 'Brewed fresh with crushed cardamom, cloves, cinnamon, and ginger.',
    image: masalaChaiImg,
    alt: 'Close-up of Masala Chai surrounded by whole Indian spices on warm linen',
  },
  {
    id: 'gal-6',
    title: 'Conversations Over Cups',
    category: 'Hangouts',
    caption: 'A relaxed neighbourhood spot for catching up with friends and family.',
    image: hangoutImg,
    alt: 'Friends smiling and chatting together around a wooden café table',
  },
  {
    id: 'gal-7',
    title: 'Ginger Pudina Refresh',
    category: 'Chai & Brews',
    caption: 'Bright ginger-mint infusion crafted for crisp, uplifting afternoons.',
    image: gingerPudinaImg,
    alt: 'Ginger Pudina Tea in a ribbed glass cup with fresh mint and ginger',
  },
  {
    id: 'gal-8',
    title: 'Aromatic Saffron Chai',
    category: 'Chai & Brews',
    caption: 'Smooth saffron-infused tea finished with delicate crimson strands.',
    image: saffronTeaImg,
    alt: 'Saffron Chai in an ivory ceramic cup topped with saffron strands',
  },
];
