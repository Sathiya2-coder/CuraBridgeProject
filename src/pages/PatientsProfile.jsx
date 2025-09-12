import { Link } from "react-router-dom";
import DoctorLayout from "../layouts/DoctorLayout";

const patients = [
    {
        id: 1,
        name: "John Doe",
        age: 45,
        disease: "Hypertension",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        id: 2,
        name: "Mary Smith",
        age: 60,
        disease: "Diabetes",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        id: 3,
        name: "Arun Kumar",
        age: 29,
        disease: "Asthma",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
        id: 4,
        name: "Linda Lee",
        age: 52,
        disease: "Arthritis",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        id: 5,
        name: "Michael Brown",
        age: 37,
        disease: "Heart Disease",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/men/50.jpg"
    },
    {
        id: 6,
        name: "Sophia Wilson",
        age: 30,
        disease: "Migraine",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    },
    {
        id: 7,
        name: "David Johnson",
        age: 55,
        disease: "Chronic Back Pain",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
        id: 8,
        name: "Emma Davis",
        age: 42,
        disease: "Thyroid Disorder",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 9,
        name: "James Garcia",
        age: 48,
        disease: "Cholesterol",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
        id: 10,
        name: "Olivia Martinez",
        age: 35,
        disease: "Anxiety",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 11,
        name: "Chris Evans",
        age: 50,
        disease: "COPD",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/men/50.jpg"
    },
    {
        id: 12,
        name: "Aisha Khan",
        age: 28,
        disease: "Depression",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    },
    {
        id: 13,
        name: "Robert Brown",
        age: 45,
        disease: "Hypertension",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/50.jpg"
    },
    {
        id: 14,
        name: "Emily Clark",
        age: 58,
        disease: "Diabetes",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    },
    {
        id: 15,
        name: "Daniel Wilson",
        age: 32,
        disease: "Asthma",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/men/50.jpg"
    },
    {
        id: 16,
        name: "Sophia Turner",
        age: 50,
        disease: "Arthritis",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    },
    {
        id: 17,
        name: "Matthew Harris",
        age: 40,
        disease: "Hypertension",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/50.jpg"
    },
    {
        id: 18,
        name: "Isabella Scott",
        age: 62,
        disease: "Diabetes",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    },
    {
        id: 19,
        name: "Ethan Walker",
        age: 27,
        disease: "Asthma",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/men/50.jpg"
    },
    {
        id: 20,
        name: "Mia Young",
        age: 38,
        disease: "Arthritis",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/women/50.jpg"
    }
];

export default function PatientsProfile() {
    return (
        <DoctorLayout>
            <div className="max-w-7xl mx-auto p-6">
                <h2 className="text-2xl text-center font-bold text-cura-700 mb-6">
                    Patient Profiles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {patients.map((patient) => (
                        <Link
                            to={`/particularpatient/${patient.id}`}
                            key={patient.id}
                            className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={patient.photo}
                                    alt={patient.name}
                                    className="w-16 h-16 rounded-full object-cover border"
                                />
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {patient.name}
                                    </h3>
                                    <p className="text-sm text-gray-600">Disease: {patient.disease}</p>
                                    <p className="text-sm">
                                        Condition:{" "}
                                        <span
                                            className={
                                                patient.condition === "Critical"
                                                    ? "text-red-600 font-semibold"
                                                    : patient.condition === "Moderate"
                                                        ? "text-yellow-600 font-semibold"
                                                        : "text-green-600 font-semibold"
                                            }
                                        >
                                            {patient.condition}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <br ></br>
            <br ></br>
            <br ></br>
        </DoctorLayout>
    );
}