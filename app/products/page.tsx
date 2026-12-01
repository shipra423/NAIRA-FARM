"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  X,
  MessageCircle,
  Eye,
  Leaf,
  Heart,
  Share2,
} from "lucide-react";
import Header from "../../components/Header";
import AnnouncementBar from "../../components/AnnouncementBar";
import Footer from "../../components/Footer";
import TrustStrip from "../../components/TrustStrip";
import { waLink } from "../../lib/site";
import { flyToCart } from "../../lib/fly";
import { api } from "../../lib/api";

type Product = {
  name: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  tag: string;
  price: number;
  originalPrice?: number;
  featured: boolean;
  featuredOrder: number;
  category: string;
};

type CartItem = {
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

// Small product thumbnail used in cart and checkout
function Thumb({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f7f0dc] text-[#5a8a46]">
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="64px"
          unoptimized
          onError={() => setFailed(true)}
          className="object-contain p-1"
        />
      ) : (
        <Leaf size={22} />
      )}
    </span>
  );
}

type Customer = {
  name: string;
  phone: string;
  address: string;
  email: string;
};

// Webrix API ka product format
type ApiProduct = {
  id: number;
  name: string;
  price: string;
  discounted_price: string | null;
  is_featured: boolean;
  image: string | null;
  short_description?: string;
  category_detail?: { name: string } | null;
};

// API product ko page ke Product format mein badalta hai
function mapProduct(p: ApiProduct, index: number): Product {
  const category = p.category_detail?.name || "Other";
  const regularPrice = Number(p.price) || 0;
  const discountedPrice = p.discounted_price ? Number(p.discounted_price) : null;
  const hasDiscount = discountedPrice !== null && discountedPrice > 0 && discountedPrice < regularPrice;

  return {
    name: p.name,
    subtitle: category,
    description: p.short_description || "",
    image: p.image || "",
    alt: p.name,
    tag: category.toUpperCase(),
    price: hasDiscount ? discountedPrice : regularPrice,
    originalPrice: hasDiscount ? regularPrice : undefined,
    featured: p.is_featured,
    featuredOrder: index + 1,
    category,
  };
}

export default function ProductsPage() {
  // Products from Webrix API
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [quickQty, setQuickQty] = useState(1);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [sortBy, setSortBy] = useState("featured");
  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState("5000");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [customer, setCustomer] = useState<Customer>({
    name: "",
    phone: "",
    address: "",
    email: "",
  });

  const [errors, setErrors] = useState<Partial<Customer>>({});

  // Fetch products from API
  useEffect(() => {
    api("/products/")
      .then((data) => {
        const list = (data.results || []) as ApiProduct[];
        setProducts(list.map(mapProduct));
      })
      .catch(() =>
        setLoadError("Products could not be loaded. Please try again.")
      )
      .finally(() => setLoading(false));
  }, []);

  // Categories come from the products
  const categories = useMemo(
    () => [
      "All Products",
      ...Array.from(new Set(products.map((p) => p.category))),
    ],
    [products]
  );

  // Load saved cart
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("naira-agro-cart");

      if (savedCart) {
        const parsedCart: CartItem[] = JSON.parse(savedCart);

        const uniqueCart = parsedCart.reduce<CartItem[]>((items, item) => {
          const existing = items.find(
            (cartItem) => cartItem.name === item.name
          );

          if (!existing) items.push(item);

          return items;
        }, []);

        setCart(uniqueCart);
      }
    } catch {
      localStorage.removeItem("naira-agro-cart");
    }

    setHydrated(true);
  }, []);

  // Load saved wishlist
  useEffect(() => {
    try {
      const saved = localStorage.getItem("naira-agro-wishlist");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setWishlist(JSON.parse(saved));
    } catch {
      localStorage.removeItem("naira-agro-wishlist");
    }
  }, []);

  // Subtle 3D tilt that follows the mouse (mouse only, not touch)
  const tilt = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
  };

  const untilt = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const toggleWishlist = (name: string) => {
    setWishlist((current) => {
      const next = current.includes(name)
        ? current.filter((n) => n !== name)
        : [...current, name];
      localStorage.setItem("naira-agro-wishlist", JSON.stringify(next));
      return next;
    });
  };

  // Quick view open/close, kept in the URL so it can be shared
  const openQuick = (product: Product) => {
    setQuickQty(1);
    setQuickView(product);
    window.history.replaceState(
      {},
      "",
      `/products?view=${encodeURIComponent(product.name)}`
    );
  };

  const closeQuick = () => {
    closeQuick();
    if (window.location.search.includes("view=")) {
      window.history.replaceState({}, "", "/products");
    }
  };

  const shareProduct = async (product: Product) => {
    const url = `${window.location.origin}/products?view=${encodeURIComponent(
      product.name
    )}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast("Product link copied!");
      }
    } catch {
      // user cancelled sharing
    }
  };

  // Header icon opens cart drawer
  useEffect(() => {
    const openCart = () => setCartOpen(true);

    window.addEventListener("openNairaCart", openCart);

    return () => {
      window.removeEventListener("openNairaCart", openCart);
    };
  }, []);

  // Save cart and update header count
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("naira-agro-cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cartUpdated"));
    }
  }, [cart, hydrated]);

  // Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setCheckoutOpen(false);
        setMobileFiltersOpen(false);
        closeQuick();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling
  useEffect(() => {
    if (mobileFiltersOpen || checkoutOpen || cartOpen || quickView) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFiltersOpen, checkoutOpen, cartOpen, quickView]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  };

  // Add to cart
  const addToCart = (product: Product, qty = 1) => {
    if (product.price === 0) {
      window.open(
        waLink(
            "Hello Naira Agro, I want to enquire about " + product.name
          ),
        "_blank"
      );
      return;
    }

    if (cart.some((item) => item.name === product.name)) {
      showToast(`${product.name} is already in your cart!`);
      return;
    }

    setCart((current) => {
      if (current.some((item) => item.name === product.name)) {
        return current;
      }

      return [
        ...current,
        {
          name: product.name,
          price: product.price,
          quantity: qty,
          image: product.image,
        },
      ];
    });

    showToast(`${product.name} added to cart successfully!`);
  };

  // Direct Buy Now
  const buyNow = (product: Product, qty = 1) => {
    if (product.price === 0) {
      window.open(
        waLink(
            "Hello Naira Agro, I want to enquire about " + product.name
          ),
        "_blank"
      );
      return;
    }

    setCheckoutItems([
      {
        name: product.name,
        price: product.price,
        quantity: qty,
        image: product.image,
      },
    ]);

    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // Direct checkout from Home Page Buy Now buttons
  // Runs only after products are loaded from the API
  useEffect(() => {
    if (products.length === 0) return;

    const params = new URLSearchParams(window.location.search);
    const productName = params.get("buyNow");

    if (!productName) return;

    const selectedProduct = products.find(
      (product) => product.name === productName
    );

    if (!selectedProduct) return;

    // Remove query parameter after reading it
    window.history.replaceState({}, "", window.location.pathname);

    // Open full-screen checkout directly
    buyNow(selectedProduct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  // Open Quick View from a shared link (?view=Product%20Name)
  useEffect(() => {
    if (products.length === 0) return;

    const name = new URLSearchParams(window.location.search).get("view");
    if (!name) return;

    const match = products.find((product) => product.name === name);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setQuickView(match);
  }, [products]);

  const updateQuantity = (name: string, change: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.name === name
            ? {
                ...item,
                quantity: Math.max(0, item.quantity + change),
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (name: string) => {
    setCart((current) => current.filter((item) => item.name !== name));
    showToast("Product removed from cart");
  };

  // Combined search, category, price and sorting
  const filteredProducts = useMemo(() => {
    const min = minPrice.trim() === "" ? 0 : Number(minPrice);
    const max = maxPrice.trim() === "" ? Infinity : Number(maxPrice);
    const search = searchTerm.toLowerCase().trim();

    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(search) ||
          product.description.toLowerCase().includes(search) ||
          product.subtitle.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search);

        const matchesCategory =
          selectedCategory === "All Products" ||
          product.category === selectedCategory;

        const matchesPrice =
          product.price === 0
            ? min === 0 && max === 5000
            : product.price >= min && product.price <= max;

        const matchesSaved = !showSaved || wishlist.includes(product.name);

        return (
          matchesSearch && matchesCategory && matchesPrice && matchesSaved
        );
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "featured":
            if (a.featured !== b.featured) {
              return Number(b.featured) - Number(a.featured);
            }
            return a.featuredOrder - b.featuredOrder;

          case "low":
            if (a.price === 0) return 1;
            if (b.price === 0) return -1;
            return a.price - b.price;

          case "high":
            if (a.price === 0) return 1;
            if (b.price === 0) return -1;
            return b.price - a.price;

          case "az":
            return a.name.localeCompare(b.name);

          default:
            return 0;
        }
      });
  }, [
    products,
    searchTerm,
    selectedCategory,
    minPrice,
    maxPrice,
    sortBy,
    showSaved,
    wishlist,
  ]);

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All Products");
    setMinPrice("0");
    setMaxPrice("5000");
    setSortBy("featured");
    setShowSaved(false);
  };

  const invalidPriceRange =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Checkout total - independent of cart
  const checkoutTotal = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Checkout validation
  const validateForm = () => {
    const newErrors: Partial<Customer> = {};

    if (!customer.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!customer.address.trim() || customer.address.trim().length < 10) {
      newErrors.address = "Enter a complete address (minimum 10 characters)";
    }

    if (
      customer.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // WhatsApp order
  const placeOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm() || checkoutItems.length === 0) return;

    const orderDetails = checkoutItems
      .map(
        (item) =>
          `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
      )
      .join("\n");

    const message = `Hello Naira Agro, I want to place an order:

Customer Name: ${customer.name}

Mobile: ${customer.phone}

Email: ${customer.email || "Not provided"}

Address: ${customer.address}

Products:

${orderDetails}

Total: ₹${checkoutTotal}

Please confirm my order and delivery details.`;

    window.open(waLink(message), "_blank");

    setCheckoutOpen(false);
    setCartOpen(false);
    setCheckoutItems([]);

    showToast("Order details opened in WhatsApp!");
  };

  return (
    <main className="min-h-screen bg-[#fdf8ec] text-[#1f5a3f]">
      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="menu-in fixed right-5 top-24 z-[120] flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-2xl border border-green-200 bg-white px-5 py-4 text-sm font-medium text-[#1f5a3f] shadow-2xl"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Check size={18} />
          </span>
          {toast}
        </div>
      )}

      <AnnouncementBar />

      <Header />

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="menu-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#fdf8ec] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b pb-5">
              <div>
                <h2 className="text-2xl font-bold">Your Shopping Cart</h2>
                <p className="text-sm text-gray-500">
                  {totalItems} items in your cart
                </p>
              </div>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="rounded-full border border-green-900/15 bg-white p-2 text-gray-500 transition hover:text-black"
              >
                <X size={20} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f0dc] text-[#5a8a46]"><ShoppingBag size={34} /></span>
                <p className="mt-4 font-semibold">Your cart is empty</p>

                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-5 rounded-full bg-[#1f5a3f] px-6 py-3 text-white"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-5 overflow-y-auto py-6">
                  {cart.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-green-900/10 bg-white p-4 shadow-sm"
                    >
                      <Thumb src={item.image} alt={item.name} />

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold">{item.name}</h3>

                        <p className="text-sm text-gray-500">
                          ₹{item.price} each
                        </p>

                        <button
                          onClick={() => removeItem(item.name)}
                          className="mt-2 inline-flex items-center gap-1 text-sm text-red-600 hover:underline"
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.name, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-green-900/20 transition hover:bg-[#e8f0dc]"
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => updateQuantity(item.name, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-green-900/20 transition hover:bg-[#e8f0dc]"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="shrink-0 font-bold">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-5">
                  <div className="mb-5 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>₹{totalPrice}</span>
                  </div>

                  <button
                    onClick={() => {
                      setCheckoutItems([...cart]);
                      setCartOpen(false);
                      setCheckoutOpen(true);
                    }}
                    className="w-full rounded-full bg-[#1f5a3f] py-4 font-bold text-white shadow-lg shadow-green-950/15 transition hover:-translate-y-0.5 hover:bg-[#123524]"
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* FULL SCREEN CHECKOUT */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-[110] h-screen w-full overflow-y-auto bg-[#fdf8ec]">
          <div className="min-h-screen w-full px-5 py-8 md:px-12 lg:px-20">
            <div className="mx-auto max-w-6xl">
              {/* Checkout Header */}
              <div className="mb-8 flex items-center justify-between border-b border-green-900/10 pb-6">
                <div>
                  <p className="font-semibold tracking-widest text-[#5a8a46]">
                    NAIRA AGRO
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">Checkout Details</h2>

                  <p className="mt-2 text-gray-500">
                    Complete your details to place your order.
                  </p>
                </div>

                <button
                  onClick={() => setCheckoutOpen(false)}
                  aria-label="Close checkout"
                  className="rounded-full border px-4 py-2 text-2xl text-gray-500 hover:bg-gray-100"
                >
                  ×
                </button>
              </div>

              <ol
                className="mb-8 flex items-center gap-2 text-sm font-medium sm:gap-4"
                aria-label="Checkout progress"
              >
                {[
                  { label: "Cart", state: "done" },
                  { label: "Details", state: "current" },
                  { label: "Confirm on WhatsApp", state: "todo" },
                ].map((step, i) => (
                  <li key={step.label} className="flex items-center gap-2 sm:gap-4">
                    <span className="flex items-center gap-2">
                      <span
                        aria-current={step.state === "current" ? "step" : undefined}
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                          step.state === "done"
                            ? "bg-[#5a8a46] text-white"
                            : step.state === "current"
                              ? "bg-[#1f5a3f] text-white"
                              : "border border-green-900/20 bg-white text-gray-400"
                        }`}
                      >
                        {step.state === "done" ? <Check size={16} /> : i + 1}
                      </span>
                      <span
                        className={
                          step.state === "todo" ? "text-gray-400" : "text-[#1f5a3f]"
                        }
                      >
                        {step.label}
                      </span>
                    </span>
                    {i < 2 && (
                      <span className="h-px w-6 bg-green-900/20 sm:w-12" />
                    )}
                  </li>
                ))}
              </ol>

              <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
                {/* Customer Form */}
                <div className="rounded-3xl bg-white p-6 shadow-sm md:p-9">
                  <h3 className="mb-6 text-2xl font-bold">
                    Delivery Information
                  </h3>

                  <form onSubmit={placeOrder} noValidate className="space-y-5">
                    <div>
                      <label className="mb-2 block font-medium">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        value={customer.name}
                        onChange={(e) =>
                          setCustomer({
                            ...customer,
                            name: e.target.value,
                          })
                        }
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                      />

                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block font-medium">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        maxLength={10}
                        value={customer.phone}
                        onChange={(e) =>
                          setCustomer({
                            ...customer,
                            phone: e.target.value.replace(/\D/g, ""),
                          })
                        }
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                      />

                      {errors.phone && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block font-medium">
                        Email (Optional)
                      </label>

                      <input
                        type="email"
                        value={customer.email}
                        onChange={(e) =>
                          setCustomer({
                            ...customer,
                            email: e.target.value,
                          })
                        }
                        placeholder="Enter email address"
                        className="w-full rounded-xl border border-gray-200 p-4 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                      />

                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block font-medium">
                        Delivery Address *
                      </label>

                      <textarea
                        rows={4}
                        value={customer.address}
                        onChange={(e) =>
                          setCustomer({
                            ...customer,
                            address: e.target.value,
                          })
                        }
                        placeholder="House number, street, city, PIN code"
                        className="w-full resize-y rounded-xl border border-gray-200 p-4 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                      />

                      {errors.address && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#1f5a3f] px-6 py-4 font-semibold text-white transition hover:bg-green-800"
                    >
                      Confirm & Continue to WhatsApp →
                    </button>

                    <p className="text-center text-xs text-gray-500">
                      Your order details will be shared with Naira Agro through
                      WhatsApp.
                    </p>
                  </form>
                </div>

                {/* Order Summary */}
                <div className="h-fit rounded-3xl bg-white p-6 shadow-sm md:p-8">
                  <h3 className="mb-6 text-2xl font-bold">Order Summary</h3>

                  <div className="space-y-5">
                    {checkoutItems.map((item) => (
                      <div
                        key={item.name}
                        className="flex justify-between gap-4 border-b border-gray-100 pb-5"
                      >
                        <Thumb src={item.image} alt={item.name} />

                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold">{item.name}</h4>

                          <p className="mt-1 text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            ₹{item.price} each
                          </p>
                        </div>

                        <p className="font-bold">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 border-t border-gray-200 pt-5">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>₹{checkoutTotal}</span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>Delivery</span>
                      <span>To be confirmed</span>
                    </div>

                    <div className="flex justify-between border-t border-gray-200 pt-4 text-xl font-bold">
                      <span>Total</span>
                      <span>₹{checkoutTotal}</span>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-[#e8f0dc] p-5">
                    <p className="font-semibold">
                      🌿 Thank you for choosing Naira Agro!
                    </p>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      Order confirmation and delivery details will be handled by
                      the Naira Agro team.
                    </p>
                  </div>

                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="mt-6 w-full rounded-full border border-[#1f5a3f] py-3 font-semibold text-[#1f5a3f] transition hover:bg-[#e8f0dc]"
                  >
                    ← Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH + FILTER */}
      <section className="mx-auto max-w-7xl px-6 pt-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-green-900/10 bg-white p-3 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={20}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5a8a46]"
            />

            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search honey, moringa, fruits, dairy..."
              aria-label="Search products"
              className="w-full rounded-xl border border-transparent bg-[#f5f6ef] py-3 pl-12 pr-4 text-[#1f5a3f] outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded-xl border border-green-900/15 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="az">Name: A to Z</option>
          </select>

          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f5a3f] px-6 py-3 font-semibold text-white transition hover:bg-[#123524]"
          >
            <SlidersHorizontal size={18} /> Filters & Sorting
          </button>
        </div>

        {(categories.length > 1 || wishlist.length > 0) && (
          <div
            className="mt-4 flex gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Categories"
          >
            {wishlist.length > 0 && (
              <button
                onClick={() => setShowSaved((v) => !v)}
                aria-pressed={showSaved}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition ${
                  showSaved
                    ? "border-[#d9a441] bg-[#d9a441] text-[#123524]"
                    : "border-[#d9a441]/60 bg-white text-[#8a6320] hover:bg-[#fbf1d9]"
                }`}
              >
                <Heart size={14} fill={showSaved ? "currentColor" : "none"} />
                Saved ({wishlist.length})
              </button>
            )}

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "border-[#1f5a3f] bg-[#1f5a3f] text-white"
                    : "border-green-900/15 bg-white text-[#4b5d4f] hover:bg-[#e8f0dc]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-500">
          <span>
            Showing {filteredProducts.length} product
            {filteredProducts.length === 1 ? "" : "s"}
          </span>

          <button
            onClick={clearAllFilters}
            className="font-semibold text-[#5a8a46] hover:underline"
          >
            Clear Search & Filters ↺
          </button>
        </div>
      </section>

      {/* PRODUCTS + FILTER DRAWER */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-8">
        {/* FILTER DRAWER */}
        <div
          className={`fixed inset-0 z-[90] transition-all duration-500 ease-out ${
            mobileFiltersOpen
              ? "visible bg-black/40 opacity-100 backdrop-blur-sm"
              : "invisible bg-black/0 opacity-0"
          }`}
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default"
          />

          <aside
            className={`absolute left-0 top-0 flex h-full w-[88%] max-w-[380px] flex-col overflow-y-auto bg-white p-5 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mobileFiltersOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="rounded-2xl border border-green-900/10 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">Filters</h2>

                <div className="flex items-center gap-4">
                  <button
                    onClick={clearAllFilters}
                    className="text-sm font-semibold text-[#5a8a46] hover:underline"
                  >
                    Clear All
                  </button>

                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="text-3xl leading-none text-gray-500 hover:text-black"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Category */}
              <div>
                <h3 className="mb-4 font-bold">Shop by Category</h3>

                <div className="space-y-3">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex cursor-pointer items-center gap-3 text-sm text-gray-700 hover:text-[#1f5a3f]"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => setSelectedCategory(category)}
                        className="h-4 w-4 accent-[#1f5a3f]"
                      />

                      {category}
                    </label>
                  ))}
                </div>
              </div>

              <div className="my-6 border-t border-gray-100" />

              {/* Price */}
              <div>
                <h3 className="mb-4 font-bold">Filter by Price (₹)</h3>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-xs text-gray-500">
                      Minimum
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="Min price"
                      className="w-full rounded-xl border border-green-900/20 px-3 py-3 text-sm outline-none focus:border-green-700"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-gray-500">
                      Maximum
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Max price"
                      className="w-full rounded-xl border border-green-900/20 px-3 py-3 text-sm outline-none focus:border-green-700"
                    />
                  </div>
                </div>

                {invalidPriceRange && (
                  <p className="mt-2 text-xs text-red-600">
                    Maximum price must be greater than or equal to minimum
                    price.
                  </p>
                )}
              </div>

              <div className="my-6 border-t border-gray-100" />

              {/* Sorting */}
              <div>
                <h3 className="mb-3 font-bold">Sort Products</h3>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full rounded-xl border border-green-900/20 bg-white px-4 py-3 text-sm outline-none focus:border-green-700"
                >
                  <option value="featured">Featured Products</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="az">Name: A to Z</option>
                </select>
              </div>

              <button
                onClick={clearAllFilters}
                className="mt-6 w-full rounded-full border border-[#1f5a3f] px-5 py-2.5 text-sm font-semibold text-[#1f5a3f] transition hover:bg-[#e8f0dc]"
              >
                Clear All Filters ↺
              </button>

              <button
                onClick={() => setMobileFiltersOpen(false)}
                disabled={invalidPriceRange}
                className="mt-4 w-full rounded-full bg-[#1f5a3f] px-5 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Show {filteredProducts.length} Products
              </button>
            </div>
          </aside>
        </div>

        {/* PRODUCTS AREA */}
        <div className="min-w-0 w-full flex-1">
          {loading ? (
            <div
              className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
              aria-busy="true"
              aria-label="Loading products"
            >
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="animate-pulse overflow-hidden rounded-3xl border border-green-900/10 bg-white"
                >
                  <div className="h-72 bg-[#eef0e6]" />
                  <div className="space-y-3 p-7">
                    <div className="h-3 w-1/3 rounded bg-[#eef0e6]" />
                    <div className="h-6 w-2/3 rounded bg-[#eef0e6]" />
                    <div className="h-3 w-full rounded bg-[#eef0e6]" />
                    <div className="h-11 w-full rounded-full bg-[#eef0e6]" />
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? (
            <p className="rounded-xl bg-white p-8 text-center text-red-600">
              {loadError}
            </p>
          ) : invalidPriceRange ? (
            <p className="rounded-xl bg-white p-8 text-center text-gray-600">
              Maximum price must be greater than or equal to minimum price.
            </p>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
              <p className="text-4xl">🌿</p>

              <h2 className="mt-4 text-2xl font-bold">No Products Found</h2>

              <p className="mt-3 text-gray-500">
                Try another search or category.
              </p>

              <button
                onClick={clearAllFilters}
                className="mt-6 rounded-full bg-[#1f5a3f] px-6 py-3 font-semibold text-white"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.name}
                  onMouseMove={tilt}
                  onMouseLeave={untilt}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-green-900/10 bg-white shadow-sm transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:shadow-2xl hover:shadow-[#1f5a3f]/10"
                >
                  {/* Product Image */}
                  <div className="relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-b from-[#f7f0dc] to-[#e8f0dc] p-4">
                    {!product.image || failedImages.includes(product.name) ? (
                      <div className="px-6 text-center text-sm text-gray-500">
                        {product.image
                          ? "Image could not load. Please check your internet connection."
                          : "No image available"}
                      </div>
                    ) : (
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        sizes="(min-width: 1280px) 380px, (min-width: 640px) 45vw, 100vw"
                        unoptimized
                        className="rounded-xl object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-105"
                        onError={() =>
                          setFailedImages((current) =>
                            current.includes(product.name)
                              ? current
                              : [...current, product.name]
                          )
                        }
                      />
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#1f5a3f] shadow-sm">
                      {product.tag}
                    </span>

                    {product.featured && (
                      <span className="absolute right-4 top-4 rounded-full bg-[#1f5a3f] px-3 py-1.5 text-[11px] font-bold tracking-wider text-white">
                        FEATURED
                      </span>
                    )}

                    <button
                      onClick={() => openQuick(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#1f5a3f] shadow-md transition hover:bg-[#1f5a3f] hover:text-white sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
                    >
                      <Eye size={14} /> Quick view
                    </button>

                    {product.originalPrice && (
                      <span className="absolute bottom-4 left-4 rounded-full bg-[#d9a441] px-3 py-1.5 text-[11px] font-bold text-white">
                        {Math.round(
                          (1 - product.price / product.originalPrice) * 100
                        )}
                        % OFF
                      </span>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5a8a46]">
                        {product.subtitle}
                      </p>

                      <button
                        onClick={() => toggleWishlist(product.name)}
                        aria-pressed={wishlist.includes(product.name)}
                        aria-label={
                          wishlist.includes(product.name)
                            ? `Remove ${product.name} from saved`
                            : `Save ${product.name}`
                        }
                        className={`-m-1 rounded-full p-2 transition hover:bg-[#fbf1d9] ${
                          wishlist.includes(product.name)
                            ? "text-[#d9a441]"
                            : "text-gray-400 hover:text-[#d9a441]"
                        }`}
                      >
                        <Heart
                          size={20}
                          fill={
                            wishlist.includes(product.name)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>
                    </div>

                    <h2 className="mt-2 text-2xl font-semibold">
                      {product.name}
                    </h2>

                    <p className="mt-3 line-clamp-3 flex-1 leading-7 text-gray-600">
                      {product.description}
                    </p>

                    {product.price > 0 ? (
                      <div className="mt-5 flex items-baseline gap-2.5">
                        {product.originalPrice && (
                          <span className="text-base font-normal text-gray-400 line-through decoration-red-500/70 decoration-2">
                            <span className="text-xs no-underline">MRP </span>
                            ₹{product.originalPrice}
                          </span>
                        )}
                        <span className="text-3xl font-extrabold text-[#1f5a3f]">
                          ₹{product.price}
                        </span>
                      </div>
                    ) : (
                      <p className="mt-5 text-lg font-semibold">
                        Price on enquiry
                      </p>
                    )}

                    <div className="mt-5 flex gap-3">
                      <button
                        onClick={(e) => {
                          const button = e.currentTarget;
                          const alreadyInCart = cart.some(
                            (item) => item.name === product.name
                          );
                          addToCart(product);
                          if (product.price > 0 && !alreadyInCart) {
                            flyToCart(button);
                          }
                        }}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1f5a3f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123524]"
                      >
                        {product.price > 0 ? (
                          <>
                            <Plus size={16} /> Add to Cart
                          </>
                        ) : (
                          <>
                            <MessageCircle size={16} /> Enquire
                          </>
                        )}
                      </button>

                      {product.price > 0 && (
                        <button
                          onClick={() => buyNow(product)}
                          className="inline-flex flex-1 items-center justify-center rounded-full border-2 border-[#1f5a3f] bg-white px-5 py-3 text-sm font-semibold text-[#1f5a3f] transition hover:bg-[#e8f0dc]"
                        >
                          Buy Now →
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <TrustStrip />

      {/* Contact */}
      <section className="bg-[#e8f0dc] px-6 py-14 text-center">
        <h2 className="text-3xl font-semibold">Goodness worth sharing</h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
          Have questions about our products? Get in touch with the Naira Agro
          team.
        </p>

        <Link
          href="/contact"
          className="mt-6 inline-flex rounded-full border border-[#1f5a3f] px-6 py-3 font-semibold transition hover:bg-white"
        >
          Contact Us
        </Link>
      </section>

      {/* QUICK VIEW */}
      {quickView && (
        <div
          className="fixed inset-0 z-[105] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={closeQuick}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={quickView.name}
            onClick={(e) => e.stopPropagation()}
            className="menu-in relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-[#fdf8ec] shadow-2xl sm:rounded-3xl md:grid-cols-2"
          >
            <button
              onClick={closeQuick}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-500 shadow transition hover:text-black"
            >
              <X size={20} />
            </button>

            <div className="relative h-72 bg-gradient-to-b from-[#f7f0dc] to-[#e8f0dc] md:h-full md:min-h-[460px]">
              {quickView.image && !failedImages.includes(quickView.name) ? (
                <Image
                  src={quickView.image}
                  alt={quickView.alt}
                  fill
                  sizes="(min-width: 768px) 440px, 100vw"
                  unoptimized
                  className="object-contain p-6"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#5a8a46]">
                  <Leaf size={56} />
                </div>
              )}
            </div>

            <div className="flex flex-col p-6 md:p-9">
              <div className="absolute left-4 top-4 z-10 flex gap-2 md:static md:mb-4 md:justify-end md:pr-12">
                <button
                  onClick={() => shareProduct(quickView)}
                  aria-label="Share this product"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#1f5a3f] shadow transition hover:bg-[#e8f0dc]"
                >
                  <Share2 size={14} /> Share
                </button>
                <button
                  onClick={() => toggleWishlist(quickView.name)}
                  aria-pressed={wishlist.includes(quickView.name)}
                  aria-label="Save product"
                  className={`inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold shadow transition hover:bg-[#fbf1d9] ${
                    wishlist.includes(quickView.name)
                      ? "text-[#b8832a]"
                      : "text-[#1f5a3f]"
                  }`}
                >
                  <Heart
                    size={14}
                    fill={
                      wishlist.includes(quickView.name)
                        ? "currentColor"
                        : "none"
                    }
                  />
                  {wishlist.includes(quickView.name) ? "Saved" : "Save"}
                </button>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5a8a46]">
                {quickView.subtitle}
              </p>
              <h2 className="mt-2 text-3xl font-semibold">{quickView.name}</h2>

              {quickView.price > 0 ? (
                <div className="mt-4 flex items-baseline gap-3">
                  {quickView.originalPrice && (
                    <span className="text-lg text-gray-400 line-through decoration-red-500/70 decoration-2">
                      ₹{quickView.originalPrice}
                    </span>
                  )}
                  <span className="text-3xl font-extrabold text-[#1f5a3f]">
                    ₹{quickView.price}
                  </span>
                </div>
              ) : (
                <p className="mt-4 text-lg font-semibold">Price on enquiry</p>
              )}

              <p className="mt-5 flex-1 leading-7 text-gray-600">
                {quickView.description || "No description available."}
              </p>

              {quickView.price > 0 && (
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-sm font-semibold">Quantity</span>
                  <div className="flex items-center gap-3 rounded-full border border-green-900/20 bg-white px-2 py-1">
                    <button
                      onClick={() => setQuickQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#e8f0dc]"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center font-semibold">
                      {quickQty}
                    </span>
                    <button
                      onClick={() => setQuickQty((q) => Math.min(20, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#e8f0dc]"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => {
                    addToCart(quickView, quickQty);
                    closeQuick();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1f5a3f] px-6 py-3.5 font-semibold text-white transition hover:bg-[#123524]"
                >
                  {quickView.price > 0 ? (
                    <>
                      <Plus size={16} /> Add to Cart
                    </>
                  ) : (
                    <>
                      <MessageCircle size={16} /> Enquire
                    </>
                  )}
                </button>

                {quickView.price > 0 && (
                  <button
                    onClick={() => {
                      buyNow(quickView, quickQty);
                      closeQuick();
                    }}
                    className="inline-flex flex-1 items-center justify-center rounded-full border-2 border-[#1f5a3f] bg-white px-6 py-3.5 font-semibold text-[#1f5a3f] transition hover:bg-[#e8f0dc]"
                  >
                    Buy Now →
                  </button>
                )}
              </div>

              {(() => {
                const related = products
                  .filter(
                    (p) =>
                      p.name !== quickView.name &&
                      p.category === quickView.category
                  )
                  .slice(0, 3);

                if (related.length === 0) return null;

                return (
                  <div className="mt-7 border-t border-green-900/10 pt-5">
                    <p className="text-sm font-semibold">You may also like</p>
                    <div className="mt-3 flex gap-3">
                      {related.map((p) => (
                        <button
                          key={p.name}
                          onClick={() => {
                            openQuick(p);
                          }}
                          className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-green-900/10 bg-white p-2 text-left transition hover:border-green-700"
                        >
                          <Thumb src={p.image} alt={p.name} />
                          <span className="min-w-0 text-xs font-semibold leading-4">
                            <span className="line-clamp-2">{p.name}</span>
                            {p.price > 0 && (
                              <span className="mt-1 block font-normal text-gray-500">
                                ₹{p.price}
                              </span>
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE MINI CART BAR */}
      {totalItems > 0 && !cartOpen && !checkoutOpen && !quickView && (
        <button
          onClick={() => setCartOpen(true)}
          className="menu-in fixed inset-x-4 bottom-4 z-[80] flex items-center justify-between rounded-full bg-[#1f5a3f] px-6 py-4 text-white shadow-2xl shadow-green-950/30 md:hidden"
        >
          <span className="flex items-center gap-3 font-semibold">
            <ShoppingBag size={20} />
            {totalItems} item{totalItems === 1 ? "" : "s"} · ₹{totalPrice}
          </span>
          <span className="text-sm font-bold">View Cart →</span>
        </button>
      )}

      <Footer />
    </main>
  );
}