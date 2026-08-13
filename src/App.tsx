import React, { useState, useEffect, useMemo } from 'react';
import {
  Droplets,
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Star,
  ShieldCheck,
  Zap,
  Sparkles,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Plus,
  Minus,
  Trash2,
  Eye,
  MessageCircle,
  RefreshCw,
  CheckCircle,
  ArrowUpRight,
  SlidersHorizontal
} from 'lucide-react';

// =====================================================
// TYPE DEFINITIONS FOR STRICT TYPESCRIPT COMPLIANCE
// =====================================================

export interface Product {
  id: string;
  name: string;
  category: string;
  environment: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery?: string[];
  badge?: string;
  colors?: string[];
  description: string;
  features: string[];
  specifications: Record<string, string>;
}

export interface CartItem extends Product {
  selectedColor: string;
  quantity: number;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'info' | 'error';
}

export interface Partner {
  name: string;
  category: string;
  logoSvg: React.ReactNode;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: string;
  rating: number;
  verified: boolean;
  product: string;
}

// =====================================================
// WATERBOY SDN BHD CONFIGURATION & DATA
// =====================================================

const SITE_CONFIG = {
  brandName: "WATERBOY",
  tagline: "PURE WATER. POSITIVE LIVING.",
  companyName: "Waterboy Sdn Bhd",
  address: "28, Jalan Anggerik Mokara 31/64, Kota Kemuning, 40460 Shah Alam, Selangor, Malaysia",
  phone: "+603 5121 3221",
  whatsapp: "60123456789",
  email: "sales@waterboy.com.my",
  website: "https://waterboy.com.my/",
  currency: "RM"
};

const SITE_IMAGES = {
  heroProduct: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=1000&auto=format&fit=crop",
  technology: "https://images.unsplash.com/photo-1519751138061-ce969a239f37?q=80&w=1200&auto=format&fit=crop",
  homeLifestyle: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  officeLifestyle: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
  commercial: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1200&auto=format&fit=crop",
  dispenserA: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?q=80&w=800&auto=format&fit=crop",
  dispenserB: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop",
  dispenserC: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
  filterA: "https://images.unsplash.com/photo-1603555501861-822e0329a1b9?q=80&w=800&auto=format&fit=crop"
};

const PRODUCTS: Product[] = [
  {
    id: "wb-aura-pro",
    name: "Waterboy Aura Pro",
    category: "Water Dispenser",
    environment: "Home",
    price: 1899,
    originalPrice: 2299,
    rating: 4.9,
    reviewsCount: 128,
    image: SITE_IMAGES.heroProduct,
    gallery: [
      SITE_IMAGES.heroProduct,
      SITE_IMAGES.dispenserA,
      SITE_IMAGES.dispenserB
    ],
    badge: "Bestseller",
    colors: ["Arctic White", "Obsidian Black"],
    description: "The peak of home hydration technology. Featuring instantaneous 5-stage UV ultra-filtration, 4 precision temperature presets, and ultra-quiet cooling.",
    features: [
      "Instant Hot, Warm & Ice-Cold Dispensing",
      "UV-C LED Automatic Nozzle Sanitization",
      "5-Stage Quad-Filter Matrix",
      "Smart Touch Interface with Child Lock",
      "Eco Energy-Saving Night Sensor"
    ],
    specifications: {
      "Dimensions": "260mm (W) x 480mm (D) x 495mm (H)",
      "Hot Temperature": "85°C - 95°C",
      "Cold Temperature": "4°C - 10°C",
      "Power Consumption": "Heater 500W / Cooler 85W",
      "Weight": "13.5 kg"
    }
  },
  {
    id: "wb-stream-lite",
    name: "Waterboy Stream Lite",
    category: "Water Dispenser",
    environment: "Home",
    price: 1299,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 84,
    image: SITE_IMAGES.dispenserA,
    gallery: [
      SITE_IMAGES.dispenserA,
      SITE_IMAGES.heroProduct,
      SITE_IMAGES.dispenserC
    ],
    badge: "Popular",
    colors: ["Snow White", "Cyan Metallic"],
    description: "Sleek, slim design tailored for modern compact kitchens. Delivers pure filtered water instantly with low energy consumption.",
    features: [
      "Compact 18cm Super Slim Body",
      "Direct Piping System - Unlimited Hydration",
      "Dual Nanofiltration Technology",
      "One-Touch Water Volume Preset (150ml / 500ml / Continuous)"
    ],
    specifications: {
      "Dimensions": "180mm (W) x 410mm (D) x 380mm (H)",
      "Tank Type": "Tankless Instant Heating",
      "Filtration": "0.01 Micron Ultrafiltration",
      "Weight": "8.2 kg"
    }
  },
  {
    id: "wb-nexus-tower",
    name: "Waterboy Nexus Commercial Tower",
    category: "Commercial",
    environment: "Commercial",
    price: 3499,
    originalPrice: 3899,
    rating: 5.0,
    reviewsCount: 42,
    image: SITE_IMAGES.dispenserB,
    gallery: [
      SITE_IMAGES.dispenserB,
      SITE_IMAGES.officeLifestyle
    ],
    badge: "High Capacity",
    colors: ["Brushed Steel", "Matt Black"],
    description: "Heavy-duty freestanding hydration hub designed for busy offices, clinics, lobbies, and co-working spaces.",
    features: [
      "High Volume 12-Litre Cold & Hot Water Storage",
      "High-Flow Fast Dispensing Valve",
      "Stainless Steel Anti-Bacterial Internal Piping",
      "Built-in Leak Detection Safety Cut-Off"
    ],
    specifications: {
      "Dimensions": "350mm (W) x 430mm (D) x 1150mm (H)",
      "Cold Capacity": "8.0 L/hr",
      "Hot Capacity": "10.0 L/hr",
      "Weight": "24.0 kg"
    }
  },
  {
    id: "wb-pure-core-4",
    name: "Waterboy HydroPure Under-Sink System",
    category: "Water Filtration",
    environment: "Home",
    price: 899,
    originalPrice: 1099,
    rating: 4.7,
    reviewsCount: 66,
    image: SITE_IMAGES.filterA,
    gallery: [
      SITE_IMAGES.filterA,
      SITE_IMAGES.technology
    ],
    badge: "Eco Pick",
    colors: ["Chalk White"],
    description: "Hidden power under your kitchen counter. Enjoy pure, mineral-balanced drinking water directly from a dedicated stainless steel tap.",
    features: [
      "Zero Electricity Required",
      "0.0001 Micron Reverse Osmosis Capability",
      "Quick-Change Filter Cartridges (DIY Friendly)",
      "Retains Beneficial Natural Minerals"
    ],
    specifications: {
      "Dimensions": "320mm (W) x 120mm (D) x 390mm (H)",
      "Flow Rate": "2.5 Litres/min",
      "Filter Lifespan": "12 Months (approx. 4000L)",
      "Weight": "4.5 kg"
    }
  },
  {
    id: "wb-office-flow-v1",
    name: "Waterboy Workspace Hydrate Bar",
    category: "Water Dispenser",
    environment: "Office",
    price: 2499,
    originalPrice: 2799,
    rating: 4.9,
    reviewsCount: 39,
    image: SITE_IMAGES.dispenserC,
    gallery: [
      SITE_IMAGES.dispenserC,
      SITE_IMAGES.officeLifestyle
    ],
    badge: "Office Essential",
    colors: ["Space Grey", "Silver Alloy"],
    description: "Elevate your workplace culture with hot, ambient, and sparkling water options for teams and guests.",
    features: [
      "Multi-Temp Controls: Hot, Ambient, Ice Cold",
      "High-Capacity Filtration Cartridges",
      "Touchless Sensor Dispensing Mode Available",
      "Energy Star Efficient Standby"
    ],
    specifications: {
      "Dimensions": "300mm (W) x 450mm (D) x 520mm (H)",
      "Filtration": "4-Stage Micro-Carbon Matrix",
      "Weight": "16.8 kg"
    }
  },
  {
    id: "wb-filter-refill-kit",
    name: "Waterboy Quad-Core Filter Refill Pack",
    category: "Accessories",
    environment: "Home",
    price: 299,
    originalPrice: 349,
    rating: 4.9,
    reviewsCount: 210,
    image: SITE_IMAGES.technology,
    gallery: [
      SITE_IMAGES.technology
    ],
    badge: "Replacement",
    colors: ["Standard"],
    description: "1-Year replacement filter cartridge set compatible with Aura Pro & Stream Lite series.",
    features: [
      "Sediment Filter + Pre-Carbon Block",
      "UF Membrane 0.01 Micron",
      "Post-Carbon Taste Enhancer",
      "Instant Twist-and-Lock Mechanism"
    ],
    specifications: {
      "Filter Lifespan": "12 Months",
      "Quantity": "4 Cartridges Included",
      "Weight": "1.2 kg"
    }
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Datin Sofia R.",
    location: "Kuala Lumpur",
    quote: "The Waterboy Aura Pro looks like a piece of modern art in my kitchen. Dispensing instant 90°C water for coffee every morning has transformed my routine.",
    rating: 5,
    verified: true,
    product: "Waterboy Aura Pro"
  },
  {
    id: 2,
    name: "Kenji Tan",
    location: "Petaling Jaya",
    quote: "We installed the Nexus Tower at our agency office. 25 staff members drink fresh cold water daily without a single glitch. Worth every Ringgit.",
    rating: 5,
    verified: true,
    product: "Nexus Commercial Tower"
  },
  {
    id: 3,
    name: "Dr. Farhan Azman",
    location: "Shah Alam",
    quote: "Super impressed by the clean taste and the ultra-quiet operation. Waterboy's service team in Shah Alam was extremely prompt with installation.",
    rating: 5,
    verified: true,
    product: "Waterboy Stream Lite"
  }
];

const TRUSTED_PARTNERS: Partner[] = [
  {
    name: "EcoWorld Living",
    category: "Premier Residential",
    logoSvg: (
      <svg className="w-7 h-7 text-cyan-600 group-hover:text-cyan-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    )
  },
  {
    name: "Sunway Health",
    category: "Medical & Wellness",
    logoSvg: (
      <svg className="w-7 h-7 text-cyan-600 group-hover:text-cyan-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M2 12h20" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    )
  },
  {
    name: "Common Ground",
    category: "Coworking Spaces",
    logoSvg: (
      <svg className="w-7 h-7 text-cyan-600 group-hover:text-cyan-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  },
  {
    name: "KL Tech Tower",
    category: "Corporate Offices",
    logoSvg: (
      <svg className="w-7 h-7 text-cyan-600 group-hover:text-cyan-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12h12M6 7h12M6 17h12" />
      </svg>
    )
  },
  {
    name: "Aura Boutique Hotel",
    category: "Hospitality & Stay",
    logoSvg: (
      <svg className="w-7 h-7 text-cyan-600 group-hover:text-cyan-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  },
  {
    name: "Gleneagles Hub",
    category: "Specialist Clinics",
    logoSvg: (
      <svg className="w-7 h-7 text-cyan-600 group-hover:text-cyan-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    )
  }
];

const formatPrice = (amount: number): string => {
  return `${SITE_CONFIG.currency} ${amount.toLocaleString('en-MY', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};

export default function App() {
  // Navigation & Page State
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  
  // E-Commerce Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedEnvironment, setSelectedEnvironment] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  
  // UI Interactive States
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("waterboy_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isSolutionFinderOpen, setIsSolutionFinderOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(null);

  // Mouse Parallax Effect State for Hero
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Save Cart to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem("waterboy_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Cart storage failed", e);
    }
  }, [cart]);

  // Scroll detection for Sticky Header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toast Notification Trigger
  const addToast = (message: string, type: 'success' | 'info' | 'error' = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Cart Operations
  const addToCart = (product: Product, color: string | null = null, quantity: number = 1) => {
    setCart((prevCart) => {
      const selectedColor = color || (product.colors ? product.colors[0] : "Default");
      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.selectedColor === selectedColor
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { ...product, selectedColor, quantity }];
      }
    });
    addToast(`Added ${product.name} to cart`);
  };

  const updateCartQuantity = (id: string, color: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.selectedColor === color) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const removeFromCart = (id: string, color: string) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.selectedColor === color)));
    addToast("Item removed from cart", "info");
  };

  const cartTotal = useMemo(() => {
    const activeItems = buyNowItem ? [buyNowItem] : cart;
    return activeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart, buyNowItem]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Filtered Products Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesEnv = selectedEnvironment === "All" || product.environment === selectedEnvironment;
      const matchesSearch = searchQuery === "" || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesEnv && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, selectedEnvironment, searchQuery, sortBy]);

  // Direct Buy Now Flow
  const handleBuyNow = (product: Product, color?: string) => {
    const selectedColor = color || (product.colors ? product.colors[0] : "Default");
    setBuyNowItem({ ...product, selectedColor, quantity: 1 });
    setCurrentPage("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // WhatsApp helper generator
  const getWhatsAppLink = (productName: string | null = null) => {
    let msg = `Hi Waterboy Malaysia, I would like to inquire about your water technology solutions.`;
    if (productName) {
      msg = `Hi Waterboy, I am interested in learning more about the ${productName}. Could you provide details?`;
    }
    return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-cyan-100 selection:text-cyan-900 overflow-x-hidden relative">
      
      {/* Toast Notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-cyan-500/30 backdrop-blur-md"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Floating Interactive Background Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-2/3 -right-20 w-[30rem] h-[30rem] bg-sky-200/40 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* TOP NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled || currentPage !== "home"
            ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-cyan-100 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            onClick={() => {
              setCurrentPage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group text-left"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-cyan-300 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <Droplets className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-slate-900 via-cyan-900 to-slate-800 bg-clip-text text-transparent">
                WATERBOY
              </span>
              <span className="block text-[9px] font-semibold tracking-widest text-cyan-600 uppercase">
                Malaysia
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
            <button
              onClick={() => {
                setCurrentPage("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`hover:text-cyan-600 transition-colors ${currentPage === "home" ? "text-cyan-600 font-semibold" : ""}`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setCurrentPage("products");
              }}
              className={`hover:text-cyan-600 transition-colors ${currentPage === "products" ? "text-cyan-600 font-semibold" : ""}`}
            >
              Products
            </button>
            <button
              onClick={() => setIsSolutionFinderOpen(true)}
              className="hover:text-cyan-600 transition-colors flex items-center gap-1.5 text-cyan-700 bg-cyan-50 px-3 py-1.5 rounded-full border border-cyan-200 hover:bg-cyan-100/70"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
              Solution Finder
            </button>
            <button
              onClick={() => setCurrentPage("about")}
              className={`hover:text-cyan-600 transition-colors ${currentPage === "about" ? "text-cyan-600 font-semibold" : ""}`}
            >
              About & Contact
            </button>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full text-slate-700 hover:bg-cyan-50 hover:text-cyan-600 transition-colors"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute top-1 right-1 bg-gradient-to-r from-cyan-500 to-sky-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-full text-slate-700 hover:bg-cyan-50"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Slide-Down */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-cyan-100 px-6 py-6 space-y-4 shadow-2xl">
            <button
              onClick={() => {
                setCurrentPage("home");
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 font-medium text-slate-800 hover:text-cyan-600 text-lg border-b border-slate-100"
            >
              Home
            </button>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setCurrentPage("products");
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 font-medium text-slate-800 hover:text-cyan-600 text-lg border-b border-slate-100"
            >
              Explore Products
            </button>
            <button
              onClick={() => {
                setIsSolutionFinderOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 w-full text-left py-2 font-medium text-cyan-600 text-lg border-b border-slate-100"
            >
              <Sparkles className="w-5 h-5" />
              Find Your Water Solution
            </button>
            <button
              onClick={() => {
                setCurrentPage("about");
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 font-medium text-slate-800 hover:text-cyan-600 text-lg"
            >
              About Waterboy
            </button>
            <div className="pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-2xl font-semibold shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-5 h-5" />
                Chat with Waterboy Sales
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SEARCH OVERLAY MODAL */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-start justify-center pt-20 px-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-cyan-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-cyan-500" />
                <input
                  type="text"
                  placeholder="Search water dispensers, filtration, accessories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full text-lg focus:outline-none text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 max-h-96 overflow-y-auto space-y-3">
              {searchQuery.trim() === "" ? (
                <div className="py-8 text-center text-slate-400 text-sm">
                  Type to search Waterboy product models and categories...
                </div>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      setSelectedProduct(product);
                      setCurrentPage("detail");
                      setIsSearchOpen(false);
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-cyan-50/60 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-14 object-cover rounded-xl bg-slate-100"
                      />
                      <div>
                        <h4 className="font-semibold text-slate-900">{product.name}</h4>
                        <p className="text-xs text-slate-500">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-cyan-600">{formatPrice(product.price)}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400 inline-block ml-2" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-500 text-sm">
                  No products found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA BY ROUTE */}
      <main className="pt-20">
        {currentPage === "home" && (
          <HomePage
            onSelectProduct={(prod) => {
              setSelectedProduct(prod);
              setCurrentPage("detail");
            }}
            onExploreProducts={() => {
              setSelectedCategory("All");
              setCurrentPage("products");
            }}
            onOpenFinder={() => setIsSolutionFinderOpen(true)}
            addToCart={addToCart}
            mousePos={mousePos}
            setMousePos={setMousePos}
          />
        )}

        {currentPage === "products" && (
          <ProductsPage
            products={filteredProducts}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedEnvironment={selectedEnvironment}
            setSelectedEnvironment={setSelectedEnvironment}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onSelectProduct={(prod) => {
              setSelectedProduct(prod);
              setCurrentPage("detail");
            }}
            addToCart={(prod) => addToCart(prod)}
          />
        )}

        {currentPage === "detail" && (
          <ProductDetailPage
            product={selectedProduct}
            addToCart={addToCart}
            onBuyNow={handleBuyNow}
            onBack={() => setCurrentPage("products")}
          />
        )}

        {currentPage === "checkout" && (
          <CheckoutPage
            cart={buyNowItem ? [buyNowItem] : cart}
            cartTotal={cartTotal}
            onSuccess={() => {
              if (buyNowItem) setBuyNowItem(null);
              else setCart([]);
              addToast("Order submitted successfully! Waterboy sales team will contact you.", "success");
              setCurrentPage("home");
            }}
            onCancel={() => {
              setBuyNowItem(null);
              setCurrentPage("home");
            }}
          />
        )}

        {currentPage === "about" && <AboutPage />}
      </main>

      {/* HORIZONTAL LIQUID WAVE TRANSITION */}
      <div className="w-full overflow-hidden leading-none py-6 pointer-events-none opacity-80">
        <svg
          className="relative block w-full h-12 text-cyan-100"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
            
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-sky-300 flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-slate-950" />
                </div>
                <span className="text-xl font-black text-white tracking-wider">{SITE_CONFIG.brandName}</span>
              </div>
              <p className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">
                {SITE_CONFIG.tagline}
              </p>
              <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                Waterboy Sdn Bhd is a premier Malaysian water technology innovator dedicated to delivering intelligent, pure, and beautifully engineered hydration solutions for homes and modern offices.
              </p>
              <div className="pt-2">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Direct Sales WhatsApp Support
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Shop Solutions</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <button onClick={() => { setSelectedCategory("Water Dispenser"); setCurrentPage("products"); }} className="hover:text-cyan-400">
                    Water Dispensers
                  </button>
                </li>
                <li>
                  <button onClick={() => { setSelectedCategory("Water Filtration"); setCurrentPage("products"); }} className="hover:text-cyan-400">
                    Filtration Systems
                  </button>
                </li>
                <li>
                  <button onClick={() => { setSelectedEnvironment("Home"); setCurrentPage("products"); }} className="hover:text-cyan-400">
                    Home Hydration
                  </button>
                </li>
                <li>
                  <button onClick={() => { setSelectedEnvironment("Office"); setCurrentPage("products"); }} className="hover:text-cyan-400">
                    Office Solutions
                  </button>
                </li>
                <li>
                  <button onClick={() => { setSelectedCategory("Accessories"); setCurrentPage("products"); }} className="hover:text-cyan-400">
                    Replacement Filters
                  </button>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><button onClick={() => setCurrentPage("about")} className="hover:text-cyan-400">About Waterboy</button></li>
                <li><button onClick={() => setIsSolutionFinderOpen(true)} className="hover:text-cyan-400">Interactive Solution Finder</button></li>
                <li><a href="#technology" className="hover:text-cyan-400">Filtration Science</a></li>
                <li><a href="#why-waterboy" className="hover:text-cyan-400">Why Choose Us</a></li>
              </ul>
            </div>

            {/* Location Info */}
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Contact Info</h4>
              <ul className="space-y-3 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{SITE_CONFIG.phone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© 2026 {SITE_CONFIG.companyName}. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Engineered with <Droplets className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" /> in Shah Alam, Selangor.
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 group transition-all duration-300 hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold pr-1">
          Chat with Waterboy
        </span>
      </a>

      {/* CART DRAWER MODAL */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-cyan-50/50 to-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-cyan-600" />
                  <h2 className="text-lg font-bold text-slate-900">Your Hydration Cart</h2>
                  <span className="text-xs bg-cyan-100 text-cyan-800 font-bold px-2 py-0.5 rounded-full">
                    {cartItemCount}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-full bg-cyan-50 flex items-center justify-center text-cyan-500">
                      <Droplets className="w-10 h-10 animate-bounce" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">YOUR CART IS THIRSTY</h3>
                    <p className="text-sm text-slate-500 max-w-xs mx-auto">
                      Let's find something refreshing for your space today.
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setSelectedCategory("All");
                        setCurrentPage("products");
                      }}
                      className="bg-gradient-to-r from-cyan-500 to-sky-500 text-white text-sm font-semibold px-6 py-3 rounded-2xl shadow-lg shadow-cyan-500/20 hover:opacity-95"
                    >
                      EXPLORE PRODUCTS
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedColor}`}
                      className="flex gap-4 p-3 rounded-2xl border border-slate-100 hover:border-cyan-200 transition-colors bg-slate-50/50"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-xl bg-white"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-semibold text-slate-900 text-sm">{item.name}</h4>
                          <p className="text-xs text-slate-500">Color: {item.selectedColor}</p>
                          <span className="text-sm font-bold text-cyan-600 mt-1 block">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-200 bg-white rounded-lg">
                            <button
                              onClick={() => updateCartQuantity(item.id, item.selectedColor, -1)}
                              className="p-1 hover:bg-slate-100 text-slate-600"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.id, item.selectedColor, 1)}
                              className="p-1 hover:bg-slate-100 text-slate-600"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id, item.selectedColor)}
                            className="text-rose-500 hover:text-rose-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50/80 space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span>{formatPrice(cartTotal)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Standard Malaysia Delivery</span>
                      <span className="text-emerald-600 font-medium">FREE</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                      <span>Estimated Total</span>
                      <span className="text-cyan-600">{formatPrice(cartTotal)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setBuyNowItem(null);
                      setCurrentPage("checkout");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full bg-gradient-to-r from-cyan-500 via-sky-500 to-cyan-600 text-white font-bold py-3.5 rounded-2xl shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-2"
                  >
                    PROCEED TO CHECKOUT
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SOLUTION FINDER WIZARD MODAL */}
      {isSolutionFinderOpen && (
        <SolutionFinderModal
          onClose={() => setIsSolutionFinderOpen(false)}
          onSelectProduct={(product) => {
            setSelectedProduct(product);
            setCurrentPage("detail");
            setIsSolutionFinderOpen(false);
          }}
        />
      )}
    </div>
  );
}

// =====================================================
// SUB-COMPONENTS WITH FULL TYPESCRIPT ANNOTATIONS
// =====================================================

interface SolutionFinderModalProps {
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

function SolutionFinderModal({ onClose, onSelectProduct }: SolutionFinderModalProps) {
  const [step, setStep] = useState<number>(1);
  const [environment, setEnvironment] = useState<string>("Home");
  const [priority, setPriority] = useState<string>("Hot & Cold Water");

  const recommendedProduct = useMemo(() => {
    if (environment === "Office" || environment === "Commercial") {
      return PRODUCTS.find((p) => p.id === "wb-nexus-tower") || PRODUCTS[0];
    }
    if (priority === "Space Saving" || priority === "Filtration") {
      return PRODUCTS.find((p) => p.id === "wb-pure-core-4") || PRODUCTS[1];
    }
    return PRODUCTS[0];
  }, [environment, priority]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-cyan-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-600 mb-2">
          <Sparkles className="w-4 h-4" />
          Interactive Solution Matcher
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900">Where will you use your Waterboy?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["Home", "Office", "Commercial"].map((env) => (
                <button
                  key={env}
                  onClick={() => setEnvironment(env)}
                  className={`p-4 rounded-2xl border-2 text-center transition-all ${
                    environment === env
                      ? "border-cyan-500 bg-cyan-50/60 font-bold text-cyan-900 shadow-sm"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {env}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900">What matters most to you?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Hot & Cold Water",
                "Filtration Pure Water",
                "Space Saving",
                "High Capacity Commercial"
              ].map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    priority === p
                      ? "border-cyan-500 bg-cyan-50/60 font-bold text-cyan-900 shadow-sm"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-3 rounded-2xl border border-slate-200 text-slate-600 font-semibold"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3.5 rounded-2xl transition-colors flex items-center justify-center gap-2"
              >
                Find My Match <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
              MATCH FOUND FOR YOU
            </div>
            <h3 className="text-xl font-bold text-slate-900">We recommend the:</h3>
            <div className="bg-slate-50 p-4 rounded-2xl border border-cyan-100 flex items-center gap-4 text-left">
              <img
                src={recommendedProduct.image}
                alt={recommendedProduct.name}
                className="w-24 h-24 object-cover rounded-xl bg-white"
              />
              <div>
                <h4 className="font-bold text-lg text-slate-900">{recommendedProduct.name}</h4>
                <p className="text-xs text-slate-500 mb-2">{recommendedProduct.category}</p>
                <span className="text-cyan-600 font-extrabold">{formatPrice(recommendedProduct.price)}</span>
              </div>
            </div>
            <button
              onClick={() => onSelectProduct(recommendedProduct)}
              className="w-full bg-gradient-to-r from-cyan-500 to-sky-500 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-cyan-500/20"
            >
              VIEW RECOMMENDED PRODUCT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface HomePageProps {
  onSelectProduct: (prod: Product) => void;
  onExploreProducts: () => void;
  onOpenFinder: () => void;
  addToCart: (product: Product, color?: string | null, quantity?: number) => void;
  mousePos: { x: number; y: number };
  setMousePos: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
}

function HomePage({ onSelectProduct, onExploreProducts, onOpenFinder, addToCart, mousePos, setMousePos }: HomePageProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const moveX = (clientX - window.innerWidth / 2) / 40;
    const moveY = (clientY - window.innerHeight / 2) / 40;
    setMousePos({ x: moveX, y: moveY });
  };

  return (
    <div onMouseMove={handleMouseMove} className="space-y-24 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-8 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-cyan-50/60 via-sky-50/30 to-white" />

        <div
          className="absolute w-[36rem] h-[36rem] rounded-full bg-gradient-to-tr from-cyan-300/40 via-sky-200/50 to-cyan-100/30 blur-3xl transition-transform duration-700 ease-out pointer-events-none"
          style={{
            transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)`
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-100/80 border border-cyan-200/60 text-cyan-900 text-xs font-bold tracking-widest uppercase shadow-sm">
              <Droplets className="w-3.5 h-3.5 text-cyan-600 animate-bounce" />
              Smarter Hydration Technology
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-none">
              PURE WATER.
              <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-cyan-700 bg-clip-text text-transparent mt-2">
                POSITIVE LIVING.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Water technology doesn't have to look boring. Experience ultra-clean filtration, instant precision temperature, and iconic lifestyle design.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 via-sky-500 to-cyan-600 hover:from-cyan-600 hover:to-sky-600 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                EXPLORE PRODUCTS
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onOpenFinder}
                className="w-full sm:w-auto bg-white hover:bg-cyan-50/50 text-slate-800 border border-slate-200 font-bold px-8 py-4 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-500" />
                FIND YOUR SOLUTION
              </button>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-cyan-100 max-w-md mx-auto lg:mx-0 text-left">
              <div>
                <span className="text-2xl font-black text-slate-900">0.01μm</span>
                <span className="block text-xs text-slate-500 font-medium">Nano Filtration</span>
              </div>
              <div>
                <span className="text-2xl font-black text-slate-900">3 Sec</span>
                <span className="block text-xs text-slate-500 font-medium">Instant Hot Water</span>
              </div>
              <div>
                <span className="text-2xl font-black text-slate-900">100%</span>
                <span className="block text-xs text-slate-500 font-medium">BPA Free Pure</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-cyan-400 to-sky-300 opacity-20 blur-2xl animate-pulse" />

            <div
              className="relative z-10 p-4 rounded-3xl transition-transform duration-500 ease-out"
              style={{
                transform: `translate(${mousePos.x * -1.5}px, ${mousePos.y * -1.5}px)`
              }}
            >
              <div className="relative bg-white/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-cyan-100 shadow-2xl max-w-md">
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-cyan-500 to-sky-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">
                  FLAGSHIP MODEL
                </div>
                <img
                  src={PRODUCTS[0].image}
                  alt={PRODUCTS[0].name}
                  className="w-full h-80 object-cover rounded-2xl shadow-md mb-6 hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{PRODUCTS[0].name}</h3>
                    <p className="text-xs text-slate-500">{PRODUCTS[0].category}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-cyan-600">{formatPrice(PRODUCTS[0].price)}</span>
                  </div>
                </div>
                <button
                  onClick={() => onSelectProduct(PRODUCTS[0])}
                  className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  VIEW SPECS & DETAILS
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 text-[10px] font-bold tracking-widest uppercase animate-bounce">
          <span>SCROLL TO EXPLORE</span>
          <ChevronRight className="w-4 h-4 rotate-90" />
        </div>
      </section>

      {/* TRUSTED PARTNERS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-cyan-100/80 shadow-xl shadow-cyan-900/5">
          <div className="text-center mb-6">
            <span className="text-[11px] font-extrabold text-cyan-600 uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">
              Trusted Corporate & Residential Partners
            </span>
            <p className="text-slate-500 text-xs mt-2 font-medium">
              Deployed across premier offices, medical centers, and modern residences in Malaysia
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-center">
            {TRUSTED_PARTNERS.map((partner, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50/70 hover:bg-gradient-to-b hover:from-cyan-50/80 hover:to-white border border-slate-100 hover:border-cyan-200 transition-all duration-300 hover:shadow-md group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm border border-slate-100 group-hover:scale-110 group-hover:shadow-cyan-500/10 transition-all duration-300 mb-2">
                  {partner.logoSvg}
                </div>
                <span className="font-bold text-xs text-slate-800 text-center line-clamp-1">{partner.name}</span>
                <span className="text-[10px] text-slate-400 font-medium text-center">{partner.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold text-cyan-600 uppercase tracking-widest">Hydration Categories</h2>
          <p className="text-3xl sm:text-4xl font-black text-slate-900">Designed for the way you live.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Water Dispensers", desc: "Hot, Cold & Ambient instant hydration", img: SITE_IMAGES.dispenserA, cat: "Water Dispenser" },
            { title: "Filtration Systems", desc: "Under-sink & direct piping purity", img: SITE_IMAGES.filterA, cat: "Water Filtration" },
            { title: "Commercial Hubs", desc: "High-capacity hydration for business", img: SITE_IMAGES.officeLifestyle, cat: "Commercial" }
          ].map((catItem, idx) => (
            <div
              key={idx}
              onClick={() => {
                onExploreProducts();
              }}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={catItem.img}
                alt={catItem.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <h3 className="text-2xl font-bold">{catItem.title}</h3>
                <p className="text-xs text-slate-300">{catItem.desc}</p>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-cyan-300 group-hover:translate-x-2 transition-transform">
                  EXPLORE RANGE <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT SHOWCASE GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">Our Collection</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Meet your water upgrade.</h2>
          </div>
          <button
            onClick={onExploreProducts}
            className="text-cyan-600 hover:text-cyan-700 font-bold text-sm flex items-center gap-1 self-start md:self-auto"
          >
            VIEW ALL PRODUCTS ({PRODUCTS.length}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} onAddToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* TECHNOLOGY SECTION */}
      <section id="technology" className="bg-gradient-to-b from-cyan-900 via-slate-900 to-slate-950 text-white py-20 relative overflow-hidden rounded-3xl mx-4 sm:mx-8">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-cyan-400">Pure Science</span>
            <h2 className="text-4xl font-black tracking-tight">WHAT'S INSIDE THE WATER?</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Every drop passes through our engineered multi-stage filter matrix, leaving only crisp, pure, essential hydration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {[
              { step: "01", name: "Sediment Filter", desc: "Removes rust, sand, and large suspended particles." },
              { step: "02", name: "Pre-Carbon Matrix", desc: "Absorbs chlorine, odors, VOCs and organic impurities." },
              { step: "03", name: "0.01μm UF Membrane", desc: "Blocks bacteria and microscopic contaminants." },
              { step: "04", name: "UV Sanitization", desc: "Continuous UV-C LED nozzle sterilization." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 relative hover:bg-white/15 transition-colors">
                <span className="text-3xl font-black text-cyan-400">{item.step}</span>
                <h3 className="text-lg font-bold text-white">{item.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WATERBOY TRUST PILLARS */}
      <section id="why-waterboy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">Why Waterboy</span>
          <h2 className="text-3xl font-black text-slate-900 mt-2">Hydration built on trust & innovation.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Pure Quality",
              desc: "Multi-certified filtration materials for maximum health safety.",
              image: SITE_IMAGES.heroProduct,
              alt: "Pure Quality - Crystal clear water dispensing"
            },
            {
              icon: Zap,
              title: "Instant Heating",
              desc: "Boiling water in 3 seconds flat with low power standby.",
              image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=800&auto=format&fit=crop",
              alt: "Instant Heating - Precision thermal water technology"
            },
            {
              icon: RefreshCw,
              title: "Hassle-Free Maintenance",
              desc: "Simple quick-twist cartridge replacement system.",
              image: SITE_IMAGES.filterA,
              alt: "Hassle-Free Maintenance - Quick twist filter cartridge"
            },
            {
              icon: Phone,
              title: "Malaysian Service",
              desc: "Dedicated local customer care team based in Shah Alam.",
              image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
              alt: "Malaysian Service - Local Shah Alam support team"
            }
          ].map((pillar, idx) => (
            <div
              key={idx}
              className="group bg-slate-50/90 rounded-3xl border border-slate-100 p-4 hover:bg-white hover:border-cyan-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-300" />
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md text-cyan-600 flex items-center justify-center shadow-md group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="px-1 space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-cyan-600 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-cyan-50/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">Customer Voice</span>
            <h2 className="text-3xl font-black text-slate-900 mt-2">Loved across Malaysia.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-100 space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 italic">"{t.quote}"</p>
                <div className="pt-2 border-t border-slate-100">
                  <span className="font-bold text-sm text-slate-900 block">{t.name}</span>
                  <span className="text-xs text-slate-400">{t.location} — {t.product}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

function ProductCard({ product, onSelect, onAddToCart }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all duration-300 flex flex-col justify-between">
      <div className="relative p-6 bg-slate-50/60 overflow-hidden cursor-pointer" onClick={() => onSelect(product)}>
        {product.badge && (
          <span className="absolute top-4 left-4 bg-slate-900 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider z-10">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>
          <h3
            onClick={() => onSelect(product)}
            className="text-lg font-bold text-slate-900 cursor-pointer hover:text-cyan-600 transition-colors"
          >
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 block line-through">{formatPrice(product.originalPrice)}</span>
            )}
            <span className="text-lg font-black text-cyan-600">{formatPrice(product.price)}</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onSelect(product)}
              className="p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
              title="View details"
            >
              <Eye className="w-5 h-5" />
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-cyan-500/20 flex items-center gap-1.5 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              ADD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductsPageProps {
  products: Product[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedEnvironment: string;
  setSelectedEnvironment: (env: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  onSelectProduct: (prod: Product) => void;
  addToCart: (prod: Product) => void;
}

function ProductsPage({
  products,
  selectedCategory,
  setSelectedCategory,
  selectedEnvironment,
  setSelectedEnvironment,
  sortBy,
  setSortBy,
  onSelectProduct,
  addToCart
}: ProductsPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <div className="bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-600 text-white rounded-3xl p-8 sm:p-12 shadow-xl">
        <span className="text-xs font-bold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full">Catalogue</span>
        <h1 className="text-3xl sm:text-5xl font-black mt-3">Pure Water Solutions</h1>
        <p className="text-cyan-50 text-sm sm:text-base max-w-xl mt-2">
          Discover Waterboy's complete lineup of smart water dispensers, ultra-filtration setups, and accessories.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          {["All", "Water Dispenser", "Water Filtration", "Commercial", "Accessories"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} onAddToCart={addToCart} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4">
          <p className="text-slate-500 text-lg">No products found matching your active filters.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedEnvironment("All");
            }}
            className="bg-cyan-500 text-white font-bold px-6 py-2.5 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

interface ProductDetailPageProps {
  product: Product;
  addToCart: (product: Product, color?: string, quantity?: number) => void;
  onBuyNow: (product: Product, color?: string) => void;
  onBack: () => void;
}

function ProductDetailPage({ product, addToCart, onBuyNow, onBack }: ProductDetailPageProps) {
  const [selectedImg, setSelectedImg] = useState<string>(product.image);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors ? product.colors[0] : "Standard");
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    setSelectedImg(product.image);
  }, [product]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-cyan-600"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-4">
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-sm overflow-hidden">
            <img
              src={selectedImg}
              alt={product.name}
              className="w-full h-96 object-cover rounded-2xl transition-all duration-300"
            />
          </div>

          {product.gallery && product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(imgUrl)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImg === imgUrl ? "border-cyan-500 scale-105" : "border-slate-200 opacity-70"
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">{product.category}</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2 text-sm">
              <div className="flex text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
              <span className="font-bold text-slate-800">{product.rating}</span>
              <span className="text-slate-400">({product.reviewsCount} customer reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-cyan-600">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-lg text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>

          {product.colors && (
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Select Finish Color: <span className="text-cyan-600">{selectedColor}</span>
              </label>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedColor === c
                        ? "border-cyan-500 bg-cyan-50 text-cyan-900"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">Quantity</label>
            <div className="flex items-center border border-slate-200 bg-slate-50 w-32 rounded-xl">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="p-3 text-slate-600 hover:bg-slate-200 rounded-l-xl"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="flex-1 text-center font-bold text-slate-800">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="p-3 text-slate-600 hover:bg-slate-200 rounded-r-xl"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => addToCart(product, selectedColor, qty)}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              ADD TO CART
            </button>
            <button
              onClick={() => onBuyNow(product, selectedColor)}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all"
            >
              BUY NOW
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="border-t border-slate-100 pt-6 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">Key Features & Highlights</h4>
            <ul className="space-y-2">
              {product.features.map((feat, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Technical Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {Object.entries(product.specifications).map(([key, val]) => (
            <div key={key} className="flex justify-between py-2 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">{key}</span>
              <span className="text-slate-900 font-bold">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface CheckoutPageProps {
  cart: CartItem[];
  cartTotal: number;
  onSuccess: () => void;
  onCancel: () => void;
}

function CheckoutPage({ cart, cartTotal, onSuccess, onCancel }: CheckoutPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "Selangor",
    postcode: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name) errs.name = "Full Name is required";
    if (!formData.email) errs.email = "Email address is required";
    if (!formData.phone) errs.phone = "Phone number is required";
    if (!formData.address) errs.address = "Delivery address is required";
    if (!formData.postcode) errs.postcode = "Postcode is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSuccess();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-black text-slate-900">Waterboy Secure Checkout</h1>
        <button onClick={onCancel} className="text-xs font-bold text-slate-500 hover:text-slate-800">
          Cancel & Return Home
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-slate-900">1. Contact & Shipping Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                  placeholder="e.g. Ahmad Razak"
                />
                {errors.name && <span className="text-xs text-rose-500">{errors.name}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                  placeholder="ahmad@example.com"
                />
                {errors.email && <span className="text-xs text-rose-500">{errors.email}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                  placeholder="+6012 345 6789"
                />
                {errors.phone && <span className="text-xs text-rose-500">{errors.phone}</span>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500 bg-white"
                >
                  {["Selangor", "Kuala Lumpur", "Johor", "Penang", "Perak", "Sabah", "Sarawak", "Other"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Address</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={3}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                placeholder="Unit, Street, Area..."
              />
              {errors.address && <span className="text-xs text-rose-500">{errors.address}</span>}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-slate-900">2. Payment Method Simulation</h3>
            <p className="text-xs text-slate-500">
              Frontend prototype mode: Select preferred gateway (FPX Online Banking, Credit Card, or Direct Sales WhatsApp Confirmation).
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 border border-cyan-500 bg-cyan-50/50 rounded-2xl font-bold text-xs text-cyan-900 text-center">
                FPX / Online Banking (Malaysian Banks)
              </div>
              <div className="p-4 border border-slate-200 rounded-2xl font-bold text-xs text-slate-600 text-center">
                Credit / Debit Card
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-cyan-500/25 transition-all text-base"
          >
            CONFIRM & PLACE ORDER ({formatPrice(cartTotal)})
          </button>
        </form>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 h-fit space-y-4">
          <h3 className="font-bold text-lg text-slate-900">Order Summary</h3>
          <div className="space-y-3">
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm py-2 border-b border-slate-200/60">
                <div>
                  <h4 className="font-semibold text-slate-800">{item.name}</h4>
                  <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                </div>
                <span className="font-bold text-slate-900">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery</span>
              <span className="text-emerald-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Ringgit</span>
              <span className="text-cyan-600">{formatPrice(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">About Waterboy</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900">PURE WATER. POSITIVE LIVING.</h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base leading-relaxed">
          Waterboy Sdn Bhd is a registered Malaysian enterprise specialising in state-of-the-art hot & cold water dispensers, modern home appliances, and custom workplace hydration solutions.
        </p>
      </div>

      <section className="bg-gradient-to-b from-cyan-900 via-slate-900 to-slate-950 text-white p-8 sm:p-12 rounded-3xl space-y-10 shadow-xl overflow-hidden relative">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest uppercase text-cyan-400">Pure Science & Technology</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">WHAT'S INSIDE THE WATER?</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Every drop delivered by a Waterboy system passes through our precision multi-stage filter matrix, eliminating harmful contaminants while retaining essential natural mineral balance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {[
            { step: "01", name: "Sediment Filter", desc: "Removes rust, sand, silt, and large suspended micro-particles." },
            { step: "02", name: "Pre-Carbon Matrix", desc: "Absorbs chlorine, VOCs, unpleasant odors, and organic impurities." },
            { step: "03", name: "0.01μm UF Membrane", desc: "Blocks 99.99% of bacteria, cysts, and ultra-fine contaminants." },
            { step: "04", name: "UV-C LED Sanitization", desc: "Continuous automatic nozzle sterilization for maximum drinking purity." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 hover:bg-white/15 transition-all">
              <span className="text-3xl font-black text-cyan-400">{item.step}</span>
              <h3 className="text-base font-bold text-white">{item.name}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-slate-50 p-8 rounded-3xl border border-cyan-100 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Headquarters & Service Hub</h2>
          <div className="space-y-3 text-sm text-slate-600">
            <p className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-cyan-600 shrink-0" />
              <span>{SITE_CONFIG.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-cyan-600 shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
          <h3 className="font-bold text-slate-900">Operating Hours</h3>
          <ul className="text-xs space-y-2 text-slate-600">
            <li className="flex justify-between"><span>Monday - Friday:</span> <span className="font-semibold text-slate-800">9:00 AM - 6:00 PM</span></li>
            <li className="flex justify-between"><span>Saturday:</span> <span className="font-semibold text-slate-800">9:00 AM - 1:00 PM</span></li>
            <li className="flex justify-between"><span>Sunday & Public Holidays:</span> <span className="font-semibold text-slate-800">Closed</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}