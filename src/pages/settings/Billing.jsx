import { useState } from "react";
import { DollarSign, CreditCard, Calendar, Save, Wallet } from "lucide-react";

export default function Billing() {
    const [consultationFee, setConsultationFee] = useState(500); // default fee
    const [selectedPlan, setSelectedPlan] = useState("none");
    const [paymentMethod, setPaymentMethod] = useState("credit-card");

    const subscriptionPlans = [
        { id: "basic", name: "Basic Plan", price: "₹999 / month", features: ["2 consultations", "Basic Support"] },
        { id: "premium", name: "Premium Plan", price: "₹2499 / month", features: ["Unlimited consultations", "Priority Support"] },
        { id: "yearly", name: "Yearly Plan", price: "₹19,999 / year", features: ["Unlimited consultations", "Dedicated Support", "Yearly discount"] },
    ];

    const paymentHistory = [
        { id: 1, date: "2025-08-01", amount: "₹500", status: "Paid", method: "UPI" },
        { id: 2, date: "2025-07-15", amount: "₹2499", status: "Paid", method: "Credit Card" },
        { id: 3, date: "2025-06-20", amount: "₹999", status: "Failed", method: "PayPal" },
    ];

    const handleSave = () => {
        alert(`✅ Billing details updated successfully!
Consultation Fee: ₹${consultationFee}
Subscription Plan: ${selectedPlan}
Payment Method: ${paymentMethod}`);
    };

    return (
        <div>
            <div className="rounded-lg bg-white p-6 shadow">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Wallet size={20} className="text-cura-600" /> Billing & Payments
                </h2>

                {/* Consultation Fees */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-1">Consultation Fee</label>
                    <div className="flex items-center gap-2">
                        <DollarSign className="text-cura-600" />
                        <input
                            type="number"
                            value={consultationFee}
                            onChange={(e) => setConsultationFee(e.target.value)}
                            className="border rounded p-2 w-32"
                        />
                        <span className="text-gray-500">per consultation</span>
                    </div>
                </div>

                {/* Subscription Plans */}
                <div className="mb-6">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Calendar size={18} className="text-cura-600" /> Subscription Plans
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        {subscriptionPlans.map((plan) => (
                            <div
                                key={plan.id}
                                onClick={() => setSelectedPlan(plan.name)}
                                className={`border rounded-lg p-4 cursor-pointer transition ${selectedPlan === plan.name
                                        ? "border-cura-600 bg-cura-50"
                                        : "border-gray-300 hover:border-cura-400"
                                    }`}
                            >
                                <h4 className="font-bold">{plan.name}</h4>
                                <p className="text-sm text-gray-600">{plan.price}</p>
                                <ul className="text-xs mt-2 space-y-1">
                                    {plan.features.map((f, idx) => (
                                        <li key={idx}>✔ {f}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <CreditCard size={18} className="text-cura-600" /> Payment Method
                    </h3>
                    <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="border rounded p-2 w-full"
                    >
                        <option value="credit-card">💳 Credit/Debit Card</option>
                        <option value="upi">📱 UPI</option>
                        <option value="paypal">🌍 PayPal</option>
                        <option value="bank">🏦 Bank Transfer</option>
                    </select>
                </div>

                {/* Payment History */}
                <div className="mb-6">
                    <h3 className="font-semibold mb-2">📜 Payment History</h3>
                    <div className="border rounded-lg overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-cura-100">
                                <tr>
                                    <th className="p-2 text-left">Date</th>
                                    <th className="p-2 text-left">Amount</th>
                                    <th className="p-2 text-left">Method</th>
                                    <th className="p-2 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paymentHistory.map((p) => (
                                    <tr key={p.id} className="border-t">
                                        <td className="p-2">{p.date}</td>
                                        <td className="p-2">{p.amount}</td>
                                        <td className="p-2">{p.method}</td>
                                        <td
                                            className={`p-2 font-semibold ${p.status === "Paid"
                                                    ? "text-green-600"
                                                    : p.status === "Failed"
                                                        ? "text-red-600"
                                                        : "text-gray-600"
                                                }`}
                                        >
                                            {p.status}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    className="w-full flex items-center justify-center gap-2 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700"
                >
                    <Save size={18} /> Save Billing Settings
                </button>
            </div>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
    </div>
    );
}
