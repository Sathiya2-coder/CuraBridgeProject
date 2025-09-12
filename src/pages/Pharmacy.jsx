// src/pages/Pharmacy.jsx
import { useEffect, useMemo, useState } from "react";
import {
    Search,
    ShoppingCart,
    HeartPulse,
    AlertTriangle,
    CreditCard,
    Repeat,
} from "lucide-react";

/**
 * Professional Pharmacy.jsx — condition-driven pharmacy module for Cura
 * - Drop into src/pages/Pharmacy.jsx (or wherever you keep pages)
 * - Requires: lucide-react + Tailwind (or adapt classes)
 */

/* ----------------------------- Utility Data ---------------------------- */
// health-condition focused catalog (expanded categories + multiple meds)
const CONDITIONS = [
    {
        id: "diabetes",
        name: "Diabetes Care",
        summary: "Drugs, strips and supplements to manage blood sugar.",
        medicines: [
            {
                id: "d-metformin-500",
                name: "Metformin 500mg",
                dosage: "Tablet",
                manufacturer: "Sun Pharma",
                price: 120,
                stock: 128,
                ageGroup: ["Adults", "Seniors"],
                allergens: ["Lactose"],
                prescription: true,
                image: "https://i.ibb.co/gZBy00PZ/Screenshot-2025-09-11-231425.png",
            },
            {
                id: "d-insulin-glargine",
                name: "Insulin Glargine (10ml)",
                dosage: "Injection",
                manufacturer: "Biocon",
                price: 850,
                stock: 18,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/mVPLpP1z/Screenshot-2025-09-12-184155.png",
            },
            {
                id: "d-glucometer-strips",
                name: "Glucometer Strips (50)",
                dosage: "Test Strips",
                manufacturer: "Accu-Chek",
                price: 650,
                stock: 320,
                ageGroup: ["All"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/3GvfB53/image.png",
            },
        ],
    },

    {
        id: "coldflu",
        name: "Cold & Flu",
        summary: "Relief from fever, cough and congestion.",
        medicines: [
            {
                id: "cf-paracetamol",
                name: "Paracetamol 500mg",
                dosage: "Tablet",
                manufacturer: "Cipla",
                price: 45,
                stock: 300,
                ageGroup: ["All"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/YTfHvMv0/image.png",
            },
            {
                id: "cf-cetirizine",
                name: "Cetirizine 10mg",
                dosage: "Tablet",
                manufacturer: "Dr. Reddy's",
                price: 55,
                stock: 140,
                ageGroup: ["Children 6+", "Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/j9PJZBnw/image.png",
            },
            {
                id: "cf-cough-syrup",
                name: "Dextromethorphan Syrup 100ml",
                dosage: "Syrup",
                manufacturer: "Zydus",
                price: 120,
                stock: 90,
                ageGroup: ["Children 2+", "Adults"],
                allergens: ["Sugar"],
                prescription: false,
                image: "https://i.ibb.co/XTP1Lg3/image.png",
            },
        ],
    },

    {
        id: "heart",
        name: "Heart Health",
        summary: "Blood pressure, cholesterol and cardiac medicines.",
        medicines: [
            {
                id: "h-atorva-10",
                name: "Atorvastatin 10mg",
                dosage: "Tablet",
                manufacturer: "Sun Pharma",
                price: 150,
                stock: 120,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/7xPB9rLm/image.png",
            },
            {
                id: "h-aspirin-75",
                name: "Aspirin 75mg",
                dosage: "Tablet",
                manufacturer: "Cipla",
                price: 50,
                stock: 220,
                ageGroup: ["Adults", "Seniors"],
                allergens: ["Salicylates"],
                prescription: true,
                image: "https://i.ibb.co/rKLzM7fT/image.png",
            },
            {
                id: "h-clopidogrel",
                name: "Clopidogrel 75mg",
                dosage: "Tablet",
                manufacturer: "Dr. Reddy's",
                price: 180,
                stock: 80,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/1FbDH3F/image.png",
            },
        ],
    },

    {
        id: "respiratory",
        name: "Respiratory Care",
        summary: "Inhalers, nebulizers and anti-asthma meds.",
        medicines: [
            {
                id: "r-salbutamol",
                name: "Salbutamol Inhaler 100mcg",
                dosage: "Inhaler",
                manufacturer: "Cipla",
                price: 250,
                stock: 65,
                ageGroup: ["Children 6+", "Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/B5XDKNFB/image.png",
            },
            {
                id: "r-montelukast",
                name: "Montelukast 10mg",
                dosage: "Tablet",
                manufacturer: "Lupin",
                price: 130,
                stock: 120,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/0RTNPGW1/image.png",
            },
            {
                id: "r-budesonide",
                name: "Budesonide Nebulizer 2ml",
                dosage: "Nebulizer",
                manufacturer: "Lupin",
                price: 200,
                stock: 12,
                ageGroup: ["Children", "Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/4w8SfYQk/image.png",
            },
        ],
    },

    {
        id: "skin",
        name: "Skin & Dermatology",
        summary: "Creams, ointments and oral meds for skin conditions.",
        medicines: [
            {
                id: "s-clotrimazole",
                name: "Clotrimazole Cream 15g",
                dosage: "Cream",
                manufacturer: "Glenmark",
                price: 80,
                stock: 140,
                ageGroup: ["All"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/zV6S8Wj0/image.png",
            },
            {
                id: "s-hydrocortisone",
                name: "Hydrocortisone Cream 1%",
                dosage: "Cream",
                manufacturer: "Cipla",
                price: 70,
                stock: 100,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/4nVjWGrt/image.png",
            },
            {
                id: "s-isotretinoin",
                name: "Isotretinoin 20mg",
                dosage: "Capsule",
                manufacturer: "Dr. Reddy's",
                price: 300,
                stock: 30,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/C5KNmdQf/image.png",
            },
        ],
    },

    {
        id: "mental",
        name: "Mental Health & Sleep",
        summary: "Antidepressants, anxiolytics, and sleep aids.",
        medicines: [
            {
                id: "m-escitalopram",
                name: "Escitalopram 10mg",
                dosage: "Tablet",
                manufacturer: "Lupin",
                price: 150,
                stock: 90,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/rRXNFZdK/image.png",
            },
            {
                id: "m-melatonin",
                name: "Melatonin 3mg",
                dosage: "Tablet",
                manufacturer: "HealthKart",
                price: 200,
                stock: 60,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/fV3tv05s/image.png",
            },
            {
                id: "m-alprazolam",
                name: "Alprazolam 0.5mg",
                dosage: "Tablet",
                manufacturer: "Cipla",
                price: 120,
                stock: 0,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/prkFvHj4/image.png",
            },
        ],
    },

    {
        id: "pain",
        name: "Pain & Inflammation",
        summary: "Analgesics and anti-inflammatory options.",
        medicines: [
            {
                id: "p-ibuprofen",
                name: "Ibuprofen 400mg",
                dosage: "Tablet",
                manufacturer: "Cipla",
                price: 60,
                stock: 180,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/gLS7RhNY/image.png",
            },
            {
                id: "p-diclofenac-gel",
                name: "Diclofenac Gel 30g",
                dosage: "Topical Gel",
                manufacturer: "Sun Pharma",
                price: 100,
                stock: 95,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/YTPvBwzw/image.png",
            },
            {
                id: "p-naproxen",
                name: "Naproxen 250mg",
                dosage: "Tablet",
                manufacturer: "Dr. Reddy's",
                price: 120,
                stock: 70,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/LdMKhz4g/image.png",
            },
        ],
    },

    {
        id: "women",
        name: "Women's Health",
        summary: "Supplements and reproductive health meds.",
        medicines: [
            {
                id: "w-iron-folate",
                name: "Iron + Folic Acid",
                dosage: "Tablet",
                manufacturer: "Mankind",
                price: 110,
                stock: 160,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/WNzwKDWs/image.png",
            },
            {
                id: "w-ocp",
                name: "Oral Contraceptive Pills",
                dosage: "Monthly Pack",
                manufacturer: "Cipla",
                price: 180,
                stock: 90,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/JR0wyyfJ/image.png",
            },
            {
                id: "w-calcium-d3",
                name: "Calcium + D3",
                dosage: "Tablet",
                manufacturer: "Sun Pharma",
                price: 150,
                stock: 140,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/d0sngMW0/image.png",
            },
        ],
    },

    {
        id: "pediatrics",
        name: "Child Care & Pediatrics",
        summary: "Child specific formulations and pediatric care items.",
        medicines: [
            {
                id: "c-paracetamol-syrup",
                name: "Paracetamol Syrup 60ml",
                dosage: "Syrup",
                manufacturer: "GSK",
                price: 65,
                stock: 140,
                ageGroup: ["Children"],
                allergens: ["Sugar"],
                prescription: false,
                image: "https://i.ibb.co/xK7Q9NBR/image.png",
            },
            {
                id: "c-oral-rehydration",
                name: "ORS Powder (Packets)",
                dosage: "Powder",
                manufacturer: "Abbott",
                price: 45,
                stock: 250,
                ageGroup: ["Children", "Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/PZt2QJHv/image.png",
            },
            {
                id: "c-amoxicillin-syrup",
                name: "Amoxicillin Syrup",
                dosage: "Syrup",
                manufacturer: "Cipla",
                price: 140,
                stock: 80,
                ageGroup: ["Children"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/zTLgkpw2/image.png",
            },
        ],
    },

    {
        id: "elderly",
        name: "Elderly Care & Bone Health",
        summary: "Osteoporosis, joint care and geriatric-friendly meds.",
        medicines: [
            {
                id: "e-calcium",
                name: "Calcium Citrate 500mg",
                dosage: "Tablet",
                manufacturer: "Alkem",
                price: 110,
                stock: 120,
                ageGroup: ["Seniors", "Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/FkWVjXW6/image.png",
            },
            {
                id: "e-zoledronic",
                name: "Zoledronic Acid (Injection)",
                dosage: "IV Injection",
                manufacturer: "Novartis",
                price: 1200,
                stock: 8,
                ageGroup: ["Seniors"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/Jwb5vnTx/image.png",
            },
            {
                id: "e-vitb12",
                name: "Vitamin B12 Injection",
                dosage: "Injection",
                manufacturer: "Mankind",
                price: 220,
                stock: 40,
                ageGroup: ["Seniors", "Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/0pq90Kbv/image.png",
            },
        ],
    },

    {
        id: "digestion",
        name: "Stomach & Digestion",
        summary: "Antacids, PPI and GI support.",
        medicines: [
            {
                id: "g-omeprazole",
                name: "Omeprazole 20mg",
                dosage: "Capsule",
                manufacturer: "Torrent",
                price: 75,
                stock: 160,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/B5XD6Gwv/image.png",
            },
            {
                id: "g-pantoprazole",
                name: "Pantoprazole 40mg",
                dosage: "Tablet",
                manufacturer: "Sun Pharma",
                price: 120,
                stock: 80,
                ageGroup: ["Adults", "Seniors"],
                allergens: [],
                prescription: true,
                image: "https://i.ibb.co/9HQHHjM2/image.png",
            },
            {
                id: "g-probiotic",
                name: "Probiotic Sachets (10)",
                dosage: "Sachets",
                manufacturer: "Danisco",
                price: 220,
                stock: 60,
                ageGroup: ["All"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/mVBK6Cy4/image.png",
            },
        ],
    },

    {
        id: "vitamins",
        name: "Immunity & Vitamins",
        summary: "Multivitamins, immune boosters and supplements.",
        medicines: [
            {
                id: "v-vitc",
                name: "Vitamin C 500mg",
                dosage: "Tablet",
                manufacturer: "Zydus",
                price: 120,
                stock: 240,
                ageGroup: ["All"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/LzdkjWXk/image.png",
            },
            {
                id: "v-multivitamin",
                name: "Multivitamin Daily",
                dosage: "Tablet",
                manufacturer: "Himalaya",
                price: 150,
                stock: 210,
                ageGroup: ["All"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/7xD158rD/image.png",
            },
            {
                id: "v-zinc",
                name: "Zinc Supplements 50mg",
                dosage: "Tablet",
                manufacturer: "Cipla",
                price: 90,
                stock: 230,
                ageGroup: ["Adults"],
                allergens: [],
                prescription: false,
                image: "https://i.ibb.co/cczZVmT8/image.png",
            },
        ],
    },
];

/* --------------------------- Simple Rules DB --------------------------- */
/* Basic drug interaction map (very limited example) */
const DRUG_INTERACTIONS = {
    // if both present, show warning
    "Paracetamol 500mg": ["Alcohol"],
    "Aspirin 75mg": ["Ibuprofen 400mg"], // example rule
    "Metformin 500mg": ["Contrast Dye"],
};

/* --------------------------- Helpers ---------------------------- */
const getAllAllergens = () => {
    const set = new Set();
    CONDITIONS.forEach((c) =>
        c.medicines.forEach((m) => (m.allergens || []).forEach(a => set.add(a)))
    );
    return Array.from(set).filter(Boolean);
};

const AGE_GROUPS = ["All", "Children", "Adults", "Seniors", "Children 6+", "Children 2+"];

/* --------------------------- Component ---------------------------- */
export default function Pharmacy() {
    const [step, setStep] = useState("landing"); // landing -> condition -> catalog -> checkout
    const [selectedCondition, setSelectedCondition] = useState(null);
    const [ageGroup, setAgeGroup] = useState("Adults");
    const [allergies, setAllergies] = useState([]); // user selected allergies
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("cura_cart") || "[]");
        } catch {
            return [];
        }
    });
    const [orders, setOrders] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("cura_orders") || "[]");
        } catch {
            return [];
        }
    });
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [address, setAddress] = useState({ name: "", phone: "", line1: "", city: "", pincode: "" });
    const [paymentMethod, setPaymentMethod] = useState("card");

    useEffect(() => localStorage.setItem("cura_cart", JSON.stringify(cart)), [cart]);
    useEffect(() => localStorage.setItem("cura_orders", JSON.stringify(orders)), [orders]);

    // flattened filtered list depending on selectedCondition + search + ageGroup + allergies filter
    const filteredMedicines = useMemo(() => {
        let list = [];
        const conds = selectedCondition ? [selectedCondition] : CONDITIONS;
        conds.forEach((c) =>
            c.medicines.forEach((m) => list.push({ ...m, category: c.name }))
        );

        if (search.trim()) {
            const q = search.toLowerCase();
            list = list.filter(
                (m) =>
                    m.name.toLowerCase().includes(q) ||
                    m.manufacturer.toLowerCase().includes(q) ||
                    m.dosage.toLowerCase().includes(q)
            );
        }

        if (ageGroup && ageGroup !== "All") {
            list = list.filter((m) => (m.ageGroup || []).includes(ageGroup));
        }

        if (allergies.length > 0) {
            list = list.filter(
                (m) => !((m.allergens || []).some(a => allergies.includes(a)))
            );
        }

        return list;
    }, [selectedCondition, search, ageGroup, allergies]);

    /* --------------------------- Cart Helpers --------------------------- */
    function addToCart(medicine) {
        // allergy / age safety check
        if ((medicine.allergens || []).some(a => allergies.includes(a))) {
            // friendly inline modal or toast would be better — using confirm as fallback
            if (!window.confirm(`⚠ This medicine contains allergens (${(medicine.allergens || []).join(", ")}) that you selected. Add anyway?`)) return;
        }
        setCart(prev => {
            const existing = prev.find(p => p.id === medicine.id);
            if (existing) return prev.map(p => p.id === medicine.id ? { ...p, qty: p.qty + 1 } : p);
            return [...prev, { ...medicine, qty: 1 }];
        });
    }

    function updateQty(id, qty) {
        if (qty <= 0) setCart(prev => prev.filter(i => i.id !== id));
        else setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
    }

    function removeFromCart(id) {
        setCart(prev => prev.filter(i => i.id !== id));
    }

    function clearCart() { setCart([]); }

    const cartTotal = useMemo(() => cart.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0), [cart]);

    /* --------------------------- Checkout --------------------------- */
    function placeOrder() {
        // basic validation
        if (!address.name || !address.phone || !address.line1) {
            alert("Please fill delivery details (name, phone, address).");
            return;
        }

        // check prescription (user said they don't want a prescription page) -> we'll just mark if prescription meds exist
        const hasRx = cart.some(i => i.prescription);
        const order = {
            id: `ORD${Date.now()}`,
            items: cart,
            total: cartTotal,
            address,
            paymentMethod,
            createdAt: new Date().toISOString(),
            status: hasRx ? "Awaiting Doc Approval" : "Confirmed",
        };
        setOrders(prev => [order, ...prev]);
        clearCart();
        setCheckoutOpen(false);
        setStep("landing");
        alert(`✅ Order placed — ${order.id}. Status: ${order.status}`);
    }

    /* --------------------------- Reorders & Suggestions --------------------------- */
    function reorder(order) {
        // Add all items from order to cart (merge qty)
        const newCart = [...cart];
        order.items.forEach(it => {
            const found = newCart.find(n => n.id === it.id);
            if (found) found.qty += it.qty;
            else newCart.push({ ...it });
        });
        setCart(newCart);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* --------------------------- Interaction Warnings --------------------------- */
    function getWarnings() {
        // check interactions among cart items and simple rule mapping
        const warnings = [];
        const names = cart.map(i => i.name);
        names.forEach(n => {
            const inter = DRUG_INTERACTIONS[n];
            if (inter) {
                inter.forEach(x => {
                    if (names.includes(x) || allergies.includes(x)) {
                        warnings.push(`⚠ Interaction: ${n} may interact with ${x}.`);
                    }
                });
            }
        });
        // allergy warnings
        cart.forEach(i => {
            (i.allergens || []).forEach(a => {
                if (allergies.includes(a)) warnings.push(`⚠ Allergy: ${i.name} contains ${a}.`);
            });
        });
        return [...new Set(warnings)];
    }

    const warnings = getWarnings();
    const allAllergens = getAllAllergens();

    /* --------------------------- UI --------------------------- */
    return (
        <div
          className="min-h-screen py-8 px-5 md:px-8"
          style={{ background: 'url("/bgc1.jpg") center/cover no-repeat' }}
        >
            <div className="max-w7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 gap-4">
                    <div className="flex items-center gap-3">
                        <img src="/cura.svg" alt="Cura Logo" className="w-10 h-10 object-contain" />
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-cura-700">Cura Pharmacy</h1>
                            <p className="text-sm text-gray-600">Condition-based medicines & professional flow</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 border rounded-lg px-3 py-2 bg-white shadow-sm">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input
                                className="outline-none w-72"
                                placeholder="Search medicine / manufacturer / dosage"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <button
                            onClick={() => setCheckoutOpen(true)}
                            className="flex items-center gap-2 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700 shadow"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            Cart ({cart.reduce((s, i) => s + (i.qty || 0), 0)})
                        </button>
                    </div>
                </div>

                {/* Filters / Personalization */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white p-2 rounded-lg shadow-sm">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
                        <select
                            className="w-full border rounded p-1"
                            value={ageGroup}
                            onChange={e => setAgeGroup(e.target.value)}
                        >
                            {AGE_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                    </div>

                    <div className="bg-white p-2 rounded-lg shadow-sm">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Allergies (select if any)</label>
                        <div className="flex flex-wrap gap-2">
                            {allAllergens.length === 0 ? (
                                <div className="text-sm text-gray-500">No allergens in catalog</div>
                            ) : allAllergens.map(a => (
                                <button
                                    key={a}
                                    onClick={() => setAllergies(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a])}
                                    className={`px-1.5 py-0.5 rounded-full text-xs border ${allergies.includes(a) ? 'bg-red-100 border-red-300 text-red-700' : 'bg-white'}`}
                                >
                                    {a}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-white p-3 rounded-lg shadow-sm mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {/* quick small buttons */}
                        {CONDITIONS.map(c => (
                            <button
                                key={c.id}
                                onClick={() => { setSelectedCondition(c); setStep("catalog"); window.scrollTo({ top: 300, behavior: "smooth" }); }}
                                className={`text-sm p-2 rounded-lg text-left border ${selectedCondition?.id === c.id ? 'bg-cura-600 text-white' : 'bg-white'}`}
                            >
                                <div className="font-medium">{c.name}</div>
                                <div className="text-xs text-gray-500">{c.summary}</div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Landing / Conditions Overview */}
            {(!selectedCondition && step === "landing") && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CONDITIONS.map(c => (
                        <div key={c.id} className="bg-white rounded-lg shadow p-5">
                            <h3 className="text-lg font-semibold text-cura-700">{c.name}</h3>
                            <p className="text-sm text-gray-600 mb-3">{c.summary}</p>
                            <div className="grid grid-cols-1 gap-2">
                                {c.medicines.slice(0, 3).map(m => (
                                    <div key={m.id} className="flex items-center gap-3">
                                        <img src={m.image} alt={m.name} className="w-12 h-10 object-cover rounded" />
                                        <div>
                                            <div className="text-sm font-medium">{m.name}</div>
                                            <div className="text-xs text-gray-500">{m.dosage}</div> 
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4">
                                <button onClick={() => { setSelectedCondition(c); setStep("catalog"); }} className="px-3 py-2 bg-cura-600 text-white rounded-lg">Browse {c.name}</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Catalog view for selected condition */}
            {(selectedCondition && step === "catalog") && (
                <div>
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <button onClick={() => { setSelectedCondition(null); setStep("landing"); }} className="text-sm text-gray-600 underline">← Back to Conditions</button>
                            <h2 className="text-2xl font-bold text-cura-700">{selectedCondition.name}</h2>
                            <p className="text-sm text-gray-600">{selectedCondition.summary}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="hidden md:block text-sm text-gray-600">Filter results: </div>
                            <div className="text-sm text-gray-600">{filteredMedicines.length} medicines</div>
                        </div>
                    </div>

                    {/* warnings */}
                    {warnings.length > 0 && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded mb-4">
                            {warnings.map((w, idx) => <div key={idx} className="text-sm text-yellow-700">{w}</div>)}
                        </div>
                    )}

                    {/* medicine grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {filteredMedicines.map(m => (
                            <div key={m.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
                                <div className="flex items-center gap-4">
                                    <img src={m.image} alt={m.name} className="w-28 h-20 object-cover rounded" />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <div className="font-semibold text-cura-700">{m.name}</div>
                                                <div className="text-xs text-gray-500">{m.dosage} • {m.manufacturer}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-semibold">₹{m.price}</div>
                                                <div className={`text-xs ${m.stock ? 'text-green-600' : 'text-red-500'}`}>{m.stock ? `${m.stock} in stock` : 'Out of stock'}</div>
                                            </div>
                                        </div>

                                        <div className="mt-2 flex flex-wrap gap-2 items-center">
                                            <span className="text-xs px-2 py-1 bg-gray-100 rounded">{m.ageGroup}</span>
                                            {m.prescription && <span className="text-xs px-2 py-1 bg-red-50 text-red-600 rounded">Rx</span>}
                                            {(m.allergens || []).length > 0 && <span className="text-xs px-2 py-1 bg-yellow-50 text-yellow-700 rounded">Contains: {(m.allergens || []).join(", ")}</span>}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <div className="flex-1">
                                        <button
                                            onClick={() => addToCart(m)}
                                            disabled={!m.stock}
                                            className={`px-3 py-2 rounded-lg text-white ${m.stock ? 'bg-cura-600 hover:bg-cura-700' : 'bg-gray-300 cursor-not-allowed'}`}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                    <div className="text-right text-sm text-gray-500">
                                        <div>Category</div>
                                        <div className="font-medium">{m.category || selectedCondition.name}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* if no results */}
                    {filteredMedicines.length === 0 && <div className="mt-6 bg-white p-6 rounded shadow text-center">No medicines found for the selected filters.</div>}
                </div>
            )}

            {/* Bottom: order history + quick actions */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Order History */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-lg">Past Orders</h3>
                    {orders.length === 0 ? <div className="text-sm text-gray-500 mt-2">No past orders yet</div> : (
                        <div className="space-y-3 mt-3">
                            {orders.slice(0, 5).map(o => (
                                <div key={o.id} className="border rounded p-2">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div className="font-medium">{o.id}</div>
                                            <div className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleString()}</div>
                                        </div>
                                        <div className="text-sm">{o.status}</div>
                                    </div>
                                    <div className="text-sm text-gray-600 mt-2">
                                        {o.items.map(i => `${i.name} x${i.qty}`).join(", ")}
                                    </div>
                                    <div className="mt-2 flex gap-2">
                                        <button onClick={() => reorder(o)} className="text-sm px-3 py-1 bg-cura-600 text-white rounded">Reorder</button>
                                        <button onClick={() => navigator.clipboard?.writeText(JSON.stringify(o))} className="text-sm px-3 py-1 border rounded">Copy</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick suggestions / subscriptions (simple examples) */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-lg">Smart Suggestions</h3>
                    <p className="text-sm text-gray-600 mt-2">Based on chosen condition and cart items we can suggest complementary products or subscription packs for convenience.</p>

                    <div className="mt-3 space-y-2">
                        <div className="p-3 border rounded">
                            <div className="flex justify-between">
                                <div>
                                    <div className="font-medium">Diabetes Monthly Pack</div>
                                    <div className="text-xs text-gray-500">Metformin 500mg + strips (auto-repeat)</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-semibold">₹1200</div>
                                    <button className="mt-2 px-3 py-1 bg-cura-600 text-white text-sm rounded" onClick={() => {
                                        // quick-add example
                                        const med = CONDITIONS.find(c => c.id === 'diabetes')?.medicines?.[0];
                                        if (med) addToCart(med);
                                    }}>Add</button>
                                </div>
                            </div>
                        </div>

                        <div className="p-3 border rounded">
                            <div className="flex justify-between">
                                <div>
                                    <div className="font-medium">Immunity Booster Kit</div>
                                    <div className="text-xs text-gray-500">Vitamin C + Zinc + Multivitamin</div>
                                </div>
                                <div>
                                    <div className="font-semibold">₹340</div>
                                    <button className="mt-2 px-3 py-1 bg-cura-600 text-white text-sm rounded" onClick={() => {
                                        const med = CONDITIONS.find(c => c.id === 'vitamins')?.medicines?.[0];
                                        if (med) addToCart(med);
                                    }}>Add</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cart summary + checkout */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-lg">Cart Summary</h3>
                    {cart.length === 0 ? <div className="text-sm text-gray-500 mt-2">Your cart is empty</div> : (
                        <div className="mt-3 space-y-2">
                            {cart.map(i => (
                                <div key={i.id} className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <img src={i.image} alt={i.name} className="w-10 h-8 object-cover rounded" />
                                        <div>
                                            <div className="text-sm font-medium">{i.name}</div>
                                            <div className="text-xs text-gray-500">₹{i.price} • Qty: {i.qty}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="px-2 py-1 bg-gray-100 rounded" onClick={() => updateQty(i.id, (i.qty || 1) - 1)}>-</button>
                                        <div>{i.qty}</div>
                                        <button className="px-2 py-1 bg-gray-100 rounded" onClick={() => updateQty(i.id, (i.qty || 1) + 1)}>+</button>
                                        <button className="ml-2 text-sm text-red-500" onClick={() => removeFromCart(i.id)}>Remove</button>
                                    </div>
                                </div>
                            ))}

                            <div className="mt-3 border-t pt-3">
                                <div className="flex justify-between font-bold">Total <div>₹{cartTotal}</div></div>

                                <div className="mt-3 flex gap-2">
                                    <button onClick={() => setCheckoutOpen(true)} className="flex-1 px-3 py-2 bg-cura-600 text-white rounded">Checkout</button>
                                    <button onClick={() => clearCart()} className="px-3 py-2 border rounded">Clear</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Checkout modal (simple inline slide-down) */}
            {checkoutOpen && (
                <div className="fixed inset-0 z-50 flex items-start justify-center p-6">
                    <div className="absolute inset-0 bg-black opacity-40" onClick={() => setCheckoutOpen(false)}></div>
                    <div className="relative bg-white w-full max-w-2xl rounded-lg shadow-lg p-6 z-50">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-semibold">Checkout</h3>
                            <button onClick={() => setCheckoutOpen(false)} className="text-gray-600">✕</button>
                        </div>

                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium">Full name</label>
                                <input className="w-full border rounded p-2" value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Phone</label>
                                <input className="w-full border rounded p-2" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-medium">Address</label>
                                <input className="w-full border rounded p-2" value={address.line1} onChange={e => setAddress({ ...address, line1: e.target.value })} />
                            </div>
                            <div>
                                <label className="text-sm font-medium">City</label>
                                <input className="w-full border rounded p-2" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Pincode</label>
                                <input className="w-full border rounded p-2" value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value })} />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="text-sm font-medium">Payment Method</label>
                            <div className="flex gap-2 mt-2">
                                <button onClick={() => setPaymentMethod("card")} className={`px-3 py-2 rounded ${paymentMethod === "card" ? 'bg-cura-600 text-white' : 'bg-white border'}`}>Card</button>
                                <button onClick={() => setPaymentMethod("upi")} className={`px-3 py-2 rounded ${paymentMethod === "upi" ? 'bg-cura-600 text-white' : 'bg-white border'}`}>UPI</button>
                                <button onClick={() => setPaymentMethod("cod")} className={`px-3 py-2 rounded ${paymentMethod === "cod" ? 'bg-cura-600 text-white' : 'bg-white border'}`}>Cash on Delivery</button>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                            <div className="text-sm text-gray-600">Total: <span className="font-bold">₹{cartTotal}</span></div>
                            <div className="flex gap-2">
                                <button onClick={() => setCheckoutOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
                                <button onClick={placeOrder} className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2">
                                    <CreditCard className="w-4 h-4" /> Place Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
