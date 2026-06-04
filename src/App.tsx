import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  MapPin,
  Star,
  Building2,
  Home,
  Hammer,
  CheckCircle2,
  Shield,
  Clock,
  Users,
  MessageCircle,
  Phone,
  Mail,
  Quote
} from 'lucide-react';

// --- Types ---
interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  location: string;
}

interface InteriorCategory {
  id: string;
  title: string;
  image: string;
  count: string;
  stats: { value: string; label: string }[];
  projects: { title: string; image: string; description: string }[];
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

// --- Data ---
const projects: Project[] = [
  {
    id: '1',
    title: 'The Grand Villa',
    category: 'Luxury Villa',
    image: 'https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'A contemporary masterpiece featuring expansive living spaces, infinity pool, and panoramic views.',
    location: 'Ambala City'
  },
  {
    id: '2',
    title: 'Heritage Duplex',
    category: 'Duplex Residence',
    image: 'https://images.pexels.com/photos/34147672/pexels-photo-34147672.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Modern duplex combining traditional elegance with contemporary architectural elements.',
    location: 'Model Town'
  },
  {
    id: '3',
    title: 'Greenfield Farmhouse',
    category: 'Farmhouse',
    image: 'https://images.pexels.com/photos/19612932/pexels-photo-19612932.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Sustainable luxury retreat surrounded by lush landscapes and organic gardens.',
    location: 'Near Ambala'
  },
  {
    id: '4',
    title: 'Serene Valley Estate',
    category: 'Contemporary Home',
    image: 'https://images.pexels.com/photos/31817156/pexels-photo-31817156.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Award-winning design with floor-to-ceiling glass walls and open-concept living.',
    location: 'Ambala Cantt'
  }
];

const interiorCategories: InteriorCategory[] = [
  {
    id: 'kitchens',
    title: 'Modern Kitchens',
    image: 'https://images.pexels.com/photos/6587896/pexels-photo-6587896.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    count: '1800+',
    stats: [
      { value: '1800+', label: 'Kitchen Concepts Delivered' },
      { value: '250+', label: 'Luxury Home Interiors' },
      { value: '95%', label: 'Client Satisfaction' }
    ],
    projects: [
      {
        title: 'Italian Marble Kitchen',
        image: 'https://images.pexels.com/photos/35021550/pexels-photo-35021550.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Premium Italian marble with wooden accents'
      },
      {
        title: 'Contemporary Island Kitchen',
        image: 'https://images.pexels.com/photos/36777559/pexels-photo-36777559.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Spacious island with integrated appliances'
      },
      {
        title: 'Minimalist White Kitchen',
        image: 'https://images.pexels.com/photos/6032398/pexels-photo-6032398.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Clean lines with premium finishes'
      }
    ]
  },
  {
    id: 'bedrooms',
    title: 'Designer Bedrooms',
    image: 'https://images.pexels.com/photos/7546291/pexels-photo-7546291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    count: '1200+',
    stats: [
      { value: '1200+', label: 'Bedroom Designs' },
      { value: '180+', label: 'Master Suites' },
      { value: '98%', label: 'Happy Families' }
    ],
    projects: [
      {
        title: 'Royal Master Suite',
        image: 'https://images.pexels.com/photos/8082217/pexels-photo-8082217.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Luxury suite with chandelier and panoramic views'
      },
      {
        title: 'Modern Grey Bedroom',
        image: 'https://images.pexels.com/photos/7722153/pexels-photo-7722153.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Contemporary design with premium textiles'
      },
      {
        title: 'Hotel-Style Suite',
        image: 'https://images.pexels.com/photos/8082235/pexels-photo-8082235.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Five-star hotel experience at home'
      }
    ]
  },
  {
    id: 'bathrooms',
    title: 'Premium Bathrooms',
    image: 'https://images.pexels.com/photos/7166639/pexels-photo-7166639.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    count: '900+',
    stats: [
      { value: '900+', label: 'Bathroom Renovations' },
      { value: '150+', label: 'Spa Bathrooms' },
      { value: '100%', label: 'Waterproofing' }
    ],
    projects: [
      {
        title: 'Marble Spa Bathroom',
        image: 'https://images.pexels.com/photos/8146153/pexels-photo-8146153.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Freestanding tub with marble surroundings'
      },
      {
        title: 'Glass Shower Enclosure',
        image: 'https://images.pexels.com/photos/8082223/pexels-photo-8082223.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Frameless glass with rainfall shower'
      },
      {
        title: 'Minimalist Oasis',
        image: 'https://images.pexels.com/photos/7195884/pexels-photo-7195884.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Clean design with premium fixtures'
      }
    ]
  },
  {
    id: 'living',
    title: 'Luxury Living Rooms',
    image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    count: '1500+',
    stats: [
      { value: '1500+', label: 'Living Spaces' },
      { value: '320+', label: 'Entertainment Areas' },
      { value: '96%', label: 'Design Awards' }
    ],
    projects: [
      {
        title: 'Grand Living Area',
        image: 'https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Double-height ceiling with statement lighting'
      },
      {
        title: 'Contemporary Lounge',
        image: 'https://images.pexels.com/photos/6970049/pexels-photo-6970049.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Modern comfort with designer furniture'
      },
      {
        title: 'Elegant Sitting Room',
        image: 'https://images.pexels.com/photos/6980661/pexels-photo-6980661.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Classic elegance with modern touches'
      }
    ]
  },
  {
    id: 'staircases',
    title: 'Luxury Staircases',
    image: 'https://images.pexels.com/photos/7587483/pexels-photo-7587483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    count: '400+',
    stats: [
      { value: '400+', label: 'Custom Staircases' },
      { value: '80+', label: 'Floating Designs' },
      { value: '100%', label: 'Safety Certified' }
    ],
    projects: [
      {
        title: 'Marble Grand Staircase',
        image: 'https://images.pexels.com/photos/7045766/pexels-photo-7045766.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Elegant marble with ornate railings'
      },
      {
        title: 'Spiral Design',
        image: 'https://images.pexels.com/photos/6957088/pexels-photo-6957088.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Architectural spiral with metal accents'
      },
      {
        title: 'Contemporary Steps',
        image: 'https://images.pexels.com/photos/6283971/pexels-photo-6283971.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Modern design with marble effect flooring'
      }
    ]
  },
  {
    id: 'wardrobes',
    title: 'Custom Wardrobes',
    image: 'https://images.pexels.com/photos/7587738/pexels-photo-7587738.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    count: '600+',
    stats: [
      { value: '600+', label: 'Walk-in Closets' },
      { value: '120+', label: 'Custom Solutions' },
      { value: '94%', label: 'Storage Efficiency' }
    ],
    projects: [
      {
        title: 'Spacious Walk-in',
        image: 'https://images.pexels.com/photos/6670657/pexels-photo-6670657.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Organized luxury with premium shelving'
      },
      {
        title: 'Modern Closet',
        image: 'https://images.pexels.com/photos/7587776/pexels-photo-7587776.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Bright and spacious minimalist design'
      },
      {
        title: 'Luxury Wardrobe',
        image: 'https://images.pexels.com/photos/6580406/pexels-photo-6580406.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        description: 'Modern wooden shelving with lighting'
      }
    ]
  }
];

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Chauhan',
    role: 'Homeowner, Ambala',
    content: "I'm truly impressed with my ongoing construction work with Gharshala Homes. Their attention to detail, transparent communication, and commitment to quality has exceeded my expectations. The project is progressing exactly as promised.",
    rating: 5,
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    name: 'Vikram Malhotra',
    role: 'Marketing Professional',
    content: "As someone frequently out of the city, I entrusted Gharshala Homes with my dream house construction. Their regular site updates via video calls and detailed progress reports gave me complete peace of mind. The result is spectacular.",
    rating: 5,
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '3',
    name: 'Priya Sharma',
    role: 'Homeowner',
    content: "Gharshala transformed our vision into reality. From the initial design phase to the final handover, their team demonstrated exceptional professionalism. Our interior looks like something out of a luxury design magazine.",
    rating: 5,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '4',
    name: 'Amit Kapoor',
    role: 'Business Owner',
    content: "The level of craftsmanship and finishing in our villa is remarkable. Gharshala Homes delivered on every promise, completing the project within the stipulated timeline. Highly recommended for anyone seeking premium construction.",
    rating: 5,
    avatar: 'https://images.pexels.com/photos/2379006/pexels-photo-2379006.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

// --- Components ---

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Animated Home Outline */}
      <div className="relative w-32 h-32 mb-8">
        <svg viewBox="0 0 120 100" className="w-full h-full">
          {/* Roof */}
          <motion.path
            d="M25 45 L60 12 L95 45"
            fill="none"
            stroke="#C9A962"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeInOut" }}
          />
          {/* Outline Walls */}
          <motion.path
            d="M25 45 L25 90 L45 90 L45 65 L75 65 L75 90 L95 90 L95 45"
            fill="none"
            stroke="#C9A962"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeInOut" }}
          />
          {/* Window */}
          <motion.rect
            x="55" y="50" width="10" height="10"
            fill="none"
            stroke="#C9A962"
            strokeWidth="1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4, ease: "easeInOut" }}
          />
          {/* Door */}
          <motion.path
            d="M50 90 L50 70 L70 70 L70 90"
            fill="none"
            stroke="#C9A962"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.45, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Brand Name */}
      <motion.h1
        className="text-2xl font-semibold tracking-[0.3em] text-stone-800 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        GHARSHALA HOMES
      </motion.h1>

      <motion.p
        className="text-sm text-stone-500 tracking-widest mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
      >
        Since 2004
      </motion.p>

      <motion.p
        className="text-stone-400 text-sm tracking-wide max-w-md text-center px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.6 }}
      >
        Building Dream Homes With Precision & Trust
      </motion.p>

      {/* Progress Bar */}
      <div className="mt-8 w-48 h-0.5 bg-stone-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#C9A962] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </motion.div>
  );
}

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Interiors', href: '#interiors' },
    { label: 'Construction', href: '#construction' },
    { label: 'Reviews', href: '#reviews' }
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-sm py-4'
            : 'bg-transparent py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden transition-colors ${
                isScrolled ? 'bg-stone-900' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <img
                  src="/471543424_941772157464942_3050214235779880010_n.jpg"
                  alt="Gharshala Homes logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className={`text-lg font-semibold tracking-wide transition-colors ${
                isScrolled ? 'text-stone-900' : 'text-white'
              }`} style={{ fontFamily: "'Playfair Display', serif" }}>
                Gharshala
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors hover:text-[#C9A962] ${
                    isScrolled ? 'text-stone-600' : 'text-white/90'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://wa.me/918725883879?text=Hi%20Himanshu,%20I%20would%20like%20to%20book%20a%20consultation%20for%20my%20home%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-[#C9A962] text-white text-sm font-medium rounded-full hover:bg-[#B89850] transition-colors"
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-stone-900' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-stone-900' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-white lg:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex items-center justify-between mb-12">
                <span className="text-xl font-semibold text-stone-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Gharshala Homes
                </span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-stone-900" />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="text-2xl text-stone-800 font-medium"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto">
                <a
                  href="https://wa.me/918725883879?text=Hi%20Himanshu,%20I%20would%20like%20to%20book%20a%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-[#C9A962] text-white rounded-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  Book Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
          alt="Luxury Villa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 via-stone-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-12 bg-[#C9A962]" />
            <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase">Premium Construction</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-medium text-white leading-[1.1] mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Building Homes That Future Generations Will Be Proud Of
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg text-white/80 max-w-xl mb-10 leading-relaxed"
          >
            Luxury home construction, architecture, interiors, and turnkey project execution with complete transparency and premium craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A962] text-white rounded-full font-medium hover:bg-[#B89850] transition-colors"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/918725883879?text=Hi%20Himanshu,%20I%20would%20like%20to%20book%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-colors"
            >
              Book Consultation
            </a>
          </motion.div>
        </div>

        {/* Glass Card - Studio Visit */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="hidden lg:block absolute right-8 xl:right-16 bottom-20"
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 max-w-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#C9A962] rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Visit Our Studio</h3>
                <p className="text-white/70 text-sm mb-3">
                  Shop No. 4, Palika Vihar,<br />Model Town, Ambala
                </p>
                <a
                  href="https://wa.me/918725883879?text=Hi%20Himanshu,%20I%20would%20like%20to%20schedule%20a%20visit%20to%20your%20studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C9A962] text-sm font-medium hover:text-[#D4B872]"
                >
                  Schedule A Visit
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const trustBadges = [
    { icon: Star, label: '4.7 Google Rating' },
    { icon: Users, label: '51+ Verified Reviews' },
    { icon: Building2, label: 'End-To-End Construction' },
    { icon: Home, label: 'Luxury Interior Solutions' },
    { icon: CheckCircle2, label: 'Professional Project Management' }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="flex flex-wrap justify-center gap-6 lg:gap-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              className="flex items-center gap-3 px-6 py-3 bg-stone-50 rounded-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <badge.icon className="w-5 h-5 text-[#C9A962]" />
              <span className="text-stone-700 text-sm font-medium">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">Portfolio</span>
          <h2 className="text-4xl lg:text-5xl font-medium text-stone-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-shadow duration-500"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[#C9A962] text-sm tracking-wide uppercase mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-medium text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {project.title}
                </h3>
                <p className="text-white/80 text-sm mb-4">{project.description}</p>
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <MapPin className="w-4 h-4" />
                  {project.location}
                </div>
              </div>
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InteriorHub() {
  const [selectedCategory, setSelectedCategory] = useState<InteriorCategory | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="interiors" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">Interior Design</span>
          <h2 className="text-4xl lg:text-5xl font-medium text-stone-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Interior Experience Hub
          </h2>
          <p className="text-stone-600 max-w-2xl">
            Explore our curated collection of luxury interior designs, crafted to transform spaces into extraordinary living experiences.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interiorCategories.map((category, i) => (
            <motion.button
              key={category.id}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelectedCategory(category)}
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/30 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-xl font-medium text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {category.title}
                </h3>
                <p className="text-white/70 text-sm">{category.count} Projects</p>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Category Modal */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCategory(null)}
            >
              <motion.div
                className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, y: 40 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 40 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="relative h-72 sm:h-96">
                  <img
                    src={selectedCategory.image}
                    alt={selectedCategory.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h2 className="text-3xl sm:text-4xl font-medium text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {selectedCategory.title}
                    </h2>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 border-b border-stone-100">
                  {selectedCategory.stats.map((stat, i) => (
                    <div key={i} className="p-6 text-center border-r border-stone-100 last:border-r-0">
                      <div className="text-2xl sm:text-3xl font-semibold text-[#C9A962] mb-1">{stat.value}</div>
                      <div className="text-stone-500 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Projects */}
                <div className="p-8">
                  <h3 className="text-xl font-medium text-stone-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Featured {selectedCategory.title}
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {selectedCategory.projects.map((project, i) => (
                      <div key={i} className="group rounded-xl overflow-hidden bg-stone-50">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4">
                          <h4 className="font-medium text-stone-900 mb-1">{project.title}</h4>
                          <p className="text-stone-500 text-sm">{project.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="p-8 border-t border-stone-100 bg-stone-50">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-stone-600">Ready to transform your space?</p>
                    <a
                      href={`https://wa.me/918725883879?text=Hi%20Himanshu,%20I%20am%20interested%20in%20your%20${selectedCategory.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A962] text-white rounded-full font-medium hover:bg-[#B89850] transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Discuss Your Project
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ConstructionExcellence() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: CheckCircle2, title: 'Transparent Costing', desc: 'Detailed breakdown of all expenses with no hidden charges' },
    { icon: Users, title: 'Dedicated Project Manager', desc: 'Single point of contact for seamless communication' },
    { icon: Shield, title: 'Quality Material Standards', desc: 'Only premium-grade materials from trusted suppliers' },
    { icon: Hammer, title: 'Modern Construction Methods', desc: 'Latest technology and sustainable building practices' },
    { icon: Clock, title: 'Regular Site Updates', desc: 'Weekly progress reports with photos and videos' },
    { icon: Building2, title: 'Structural Safety', desc: 'Engineer-certified designs and safety protocols' }
  ];

  return (
    <section id="construction" ref={ref} className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/31637239/pexels-photo-31637239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
                alt="Construction Site"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-stone-900/40 to-transparent" />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 -right-8 bg-[#C9A962] rounded-2xl p-6 shadow-2xl hidden lg:block">
              <div className="text-4xl font-bold text-white mb-1">20+</div>
              <div className="text-white/80 text-sm">Years of Excellence</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">Construction</span>
            <h2 className="text-4xl lg:text-5xl font-medium text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Built With Engineering Precision
            </h2>
            <p className="text-stone-400 mb-10 leading-relaxed">
              From foundation to finishing, we employ rigorous quality control measures and modern construction techniques to ensure your home stands the test of time.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="w-12 h-12 bg-stone-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-[#C9A962]" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                    <p className="text-stone-500 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ClientReviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" ref={ref} className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#C9A962] text-sm tracking-[0.2em] uppercase mb-4 block">Testimonials</span>
          <h2 className="text-4xl lg:text-5xl font-medium text-stone-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Quote className="w-10 h-10 text-[#C9A962]/20 mb-4" />
              <p className="text-stone-700 leading-relaxed mb-6">"{testimonial.content}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-stone-900">{testimonial.name}</h4>
                    <p className="text-stone-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#C9A962] text-[#C9A962]" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoLock() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const blurredSections = [
    'Complete Services Portfolio',
    'Our Construction Process',
    'Additional Project Galleries',
    'Premium Material Gallery',
    'Contact & Consultation',
    'Our Expert Team',
    'Extended Portfolio',
    'Transparent Pricing',
    'Detailed Case Studies'
  ];

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      {/* Blurred Background */}
      <div className="absolute inset-0 blur-[30px] opacity-30">
        <div className="grid grid-cols-3 gap-4 p-8">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="aspect-square bg-stone-200 rounded-2xl" />
          ))}
        </div>
      </div>

      {/* Lock Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-white/90 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border border-stone-100"
        >
          {/* Lock Icon */}
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="w-14 h-14 bg-stone-900 rounded-full flex items-center justify-center">
              <Shield className="w-7 h-7 text-[#C9A962]" />
            </div>
          </div>

          <h2 className="text-3xl lg:text-4xl font-medium text-stone-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Full Website Demo Locked
          </h2>

          <p className="text-stone-600 max-w-xl mx-auto mb-8 leading-relaxed">
            This premium website presentation contains additional pages, project galleries, interior showcases, construction case studies, and consultation systems.
          </p>

          {/* Locked Content Preview */}
          <div className="grid grid-cols-3 gap-3 mb-8 max-w-lg mx-auto">
            {blurredSections.slice(0, 6).map((section, i) => (
              <div key={i} className="px-4 py-3 bg-stone-100 rounded-xl text-stone-400 text-sm">
                {section}
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/918725883879?text=Hi%20Himanshu,%20I%20would%20like%20to%20unlock%20the%20full%20Gharshala%20Homes%20premium%20website%20demo."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#C9A962] text-white rounded-full font-medium text-lg hover:bg-[#B89850] transition-colors shadow-lg shadow-[#C9A962]/20"
          >
            <MessageCircle className="w-5 h-5" />
            Unlock Full Demo
          </a>

          <p className="mt-6 text-stone-400 text-sm">
            Direct WhatsApp connection to Himanshu
          </p>
        </motion.div>
      </div>

      {/* Blur Overlay for rest of page */}
      <div className="absolute inset-0 backdrop-blur-[20px] bg-white/60 pointer-events-none" style={{ top: '60%' }} />
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-medium mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Gharshala Homes
            </h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Building dream homes with precision and trust since 2004. Your vision, our craftsmanship.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-[#C9A962] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li><a href="#projects" className="hover:text-[#C9A962] transition-colors">Projects</a></li>
              <li><a href="#interiors" className="hover:text-[#C9A962] transition-colors">Interiors</a></li>
              <li><a href="#construction" className="hover:text-[#C9A962] transition-colors">Construction</a></li>
              <li><a href="#reviews" className="hover:text-[#C9A962] transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-medium mb-4">Services</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li>Home Construction</li>
              <li>Interior Design</li>
              <li>Architecture</li>
              <li>Turnkey Projects</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4">Contact Us</h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A962] flex-shrink-0 mt-0.5" />
                Shop No. 4, Palika Vihar, Model Town, Ambala
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C9A962]" />
                +91 87258 83879
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C9A962]" />
                himanshu@gharshalahomes.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">
            © 2004-2025 Gharshala Homes. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-stone-500 text-sm">
            <Star className="w-4 h-4 fill-[#C9A962] text-[#C9A962]" />
            <span>4.7 Google Rating • 51+ Reviews</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Main App Component ---
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navigation />
            <main>
              <HeroSection />
              <TrustSection />
              <FeaturedProjects />
              <InteriorHub />
              <ConstructionExcellence />
              <ClientReviews />
              <DemoLock />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}