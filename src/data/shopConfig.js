// Rebrand the catalog by editing the shop details, categories, and products below.
// WhatsApp numbers should include the country code and contain digits only.
// Product specifications are sample catalog content; confirm exact model details before publishing.
export const shopConfig = {
  shopName: "Sri Murugan Cycles",
  tagline: "Sales • Spares • Express Servicing",
  location: "Chennai",
  whatsappNumber: "919876543210",
  categories: ["All", "Mountain Bikes", "Hybrid & City", "Kids", "Servicing"],
  products: [
    {
      id: "trailblazer-29",
      name: "Trailblazer 29er",
      category: "Mountain Bikes",
      price: "₹12,499",
      badge: "Bestseller",
      specs: "21-speed • Front suspension • Alloy frame",
      specifications: [
        { label: "Frame", value: "Lightweight alloy" },
        { label: "Wheel size", value: "29 inch" },
        { label: "Gears", value: "21-speed" },
        { label: "Brakes", value: "Mechanical disc" },
        { label: "Suspension", value: "Front suspension fork" },
      ],
      features: [
        "Knobby tyres for better grip on trails",
        "Comfortable flat handlebar riding position",
        "Suitable for trails and everyday rides",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "urban-glide",
      name: "Urban Glide Hybrid",
      category: "Hybrid & City",
      price: "₹9,999",
      badge: "In Stock",
      specs: "Lightweight frame • Comfort saddle • 7-speed",
      specifications: [
        { label: "Frame", value: "Lightweight alloy" },
        { label: "Wheel size", value: "700C" },
        { label: "Gears", value: "7-speed" },
        { label: "Brakes", value: "All-weather V-brakes" },
        { label: "Fork", value: "Rigid city fork" },
      ],
      features: [
        "Upright position for comfortable city rides",
        "Padded saddle for everyday comfort",
        "Versatile tyres for pavement and light paths",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "rockhopper-pro",
      name: "Rockhopper Pro",
      category: "Mountain Bikes",
      price: "₹18,750",
      badge: "In Stock",
      specs: "24-speed • Hydraulic disc brakes • 29-inch",
      specifications: [
        { label: "Frame", value: "Trail-ready alloy" },
        { label: "Wheel size", value: "29 inch" },
        { label: "Gears", value: "24-speed" },
        { label: "Brakes", value: "Hydraulic disc" },
        { label: "Suspension", value: "Front suspension fork" },
      ],
      features: [
        "Hydraulic braking for controlled stopping",
        "Wide tyres for added trail stability",
        "Multiple gears for varied terrain",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "little-rider",
      name: "Little Rider 16",
      category: "Kids",
      price: "₹4,250",
      badge: "Popular",
      specs: "16-inch wheels • Training wheels included",
      specifications: [
        { label: "Frame", value: "Durable steel" },
        { label: "Wheel size", value: "16 inch" },
        { label: "Gears", value: "Single-speed" },
        { label: "Brakes", value: "Child-friendly hand brake" },
        { label: "Recommended age", value: "Approx. 4–6 years" },
      ],
      features: [
        "Removable training wheels included",
        "Full chain guard for added protection",
        "Designed for learning and short rides",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "city-comfort",
      name: "City Comfort Step-Through",
      category: "Hybrid & City",
      price: "₹7,499",
      badge: "In Stock",
      specs: "Easy step-through • Rear carrier • 6-speed",
      specifications: [
        { label: "Frame", value: "Step-through steel" },
        { label: "Wheel size", value: "26 inch" },
        { label: "Gears", value: "6-speed" },
        { label: "Brakes", value: "V-brakes" },
        { label: "Accessories", value: "Rear carrier included" },
      ],
      features: [
        "Easy-on, easy-off step-through frame",
        "Rear carrier for daily essentials",
        "Comfort-focused geometry for city rides",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "express-tuneup",
      name: "Express Tune-Up",
      category: "Servicing",
      price: "₹499",
      badge: "Same-Day",
      specs: "Brake & gear check • Chain clean • Safety check",
      specifications: [
        { label: "Service type", value: "Basic bicycle tune-up" },
        { label: "Turnaround", value: "Same day, subject to availability" },
        { label: "Inspection", value: "Brakes, gears, tyres and safety" },
        { label: "Cleaning", value: "Chain clean and lubrication" },
        { label: "Price", value: "Starting from ₹499" },
      ],
      features: [
        "Brake and gear adjustment check",
        "Tyre pressure and key fastener inspection",
        "We confirm any extra repairs before proceeding",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
    },
  ],
};
