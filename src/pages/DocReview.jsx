import { Star } from "lucide-react";
import DoctorLayout from "../layouts/DoctorLayout";

export default function Review() {
    // Sample reviews data
    const reviews = [
        {
            id: 1,
            name: "Ramesh Kumar",
            type: "Online Consult",
            rating: 5,
            comment: "Doctor was very kind and explained everything clearly. Video consult was smooth.",
        },
        {
            id: 2,
            name: "Priya Sharma",
            type: "Offline Consult",
            rating: 4,
            comment: "Good consultation, but the waiting time at hospital was a bit long.",
        },
        {
            id: 3,
            name: "Anil Mehta",
            type: "Real-time Care",
            rating: 5,
            comment: "Emergency admit handled very quickly, grateful to the doctors and staff.",
        },
        {
            id: 4,
            name: "Sneha Patel",
            type: "Online Consult",
            rating: 3,
            comment: "Consult was helpful, but faced slight audio issues during the call.",
        },
    ];

    // Render stars based on rating
    const renderStars = (count) => {
        return (
            <div className="flex">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        size={18}
                        className={i < count ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
                    />
                ))}
            </div>
        );
    };

    return (
        <DoctorLayout>
            <div className="min-h-screen">
                <h1 className="text-2xl font-semibold text-center text-cura-800 mb-6">
                    Patient Reviews
                </h1>

                <div className="max-w-4xl mx-auto space-y-4">
                    {reviews.map((review) => (
                        <div
                            key={review.id}
                            className="bg-white shadow-md rounded-xl p-5 border border-gray-200"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {review.name}
                                </h2>
                                <span className="text-sm text-gray-500">{review.type}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                                {renderStars(review.rating)}
                                <span className="text-sm text-gray-600">
                                    {review.rating} / 5
                                </span>
                            </div>
                            <p className="text-gray-700">{review.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </DoctorLayout>
    );
}