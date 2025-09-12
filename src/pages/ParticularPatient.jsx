import { useParams, Link } from "react-router-dom";
import DoctorLayout from "../layouts/DoctorLayout";

const patients = [
    {
        id: 1,
        name: "John Doe",
        age: 45,
        disease: "Hypertension",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/32.jpg",
        records: [
            "Blood Pressure: 140/90 mmHg",
            "Last Checkup: 10 days ago",
            "Medication: Amlodipine 5mg",
        ],
    },
    {
        id: 2,
        name: "Mary Smith",
        age: 60,
        disease: "Diabetes",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/women/44.jpg",
        records: [
            "Blood Sugar: 320 mg/dL",
            "Last Checkup: 5 days ago",
            "Medication: Insulin Therapy",
        ],
    },
    {
        id: 3,
        name: "Arun Kumar",
        age: 29,
        disease: "Asthma",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/men/46.jpg",
        records: [
            "Peak Flow: 400 L/min",
            "Last Checkup: 20 days ago",
            "Medication: Salbutamol Inhaler",
        ],
    },
    {
        id: 4,
        name: "Linda Lee",
        age: 52,
        disease: "Arthritis",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/women/68.jpg",
        records: [
            "Joint Pain Level: 3/10",
            "Last Checkup: 20 days ago",
            "Medication: Ibuprofen 400mg",
        ],
    },
    {
        id: 5,
        name: "Michael Brown",
        age: 37,
        disease: "Heart Disease",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/men/50.jpg",
        records: [
            "Cholesterol: 250 mg/dL",
            "Last Checkup: 3 days ago",
            "Medication: Atorvastatin 20mg",
        ],
    },
    {
        id: 6,
        name: "Sophia Wilson",
        age: 30,
        disease: "Migraine",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/50.jpg",
        records: [
            "Migraine Frequency: 4 times/month",
            "Last Checkup: 15 days ago",
            "Medication: Sumatriptan 50mg",
        ],
    },
    {
        id: 7,
        name: "David Johnson",
        age: 55,
        disease: "Chronic Back Pain",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/45.jpg",
        records: [
            "Pain Level: 4/10",
            "Last Checkup: 30 days ago",
            "Medication: Acetaminophen 500mg",
        ],
    },
    {
        id: 8,
        name: "Emma Davis",
        age: 42,
        disease: "Thyroid Disorder",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/44.jpg",
        records: [
            "TSH Level: 6.0 mIU/L",
            "Last Checkup: 25 days ago",
            "Medication: Levothyroxine 75mcg",
        ],
    },
    {
        id: 9,
        name: "James Garcia",
        age: 48,
        disease: "Cholesterol",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/45.jpg",
        records: [
            "Cholesterol: 200 mg/dL",
            "Last Checkup: 40 days ago",
            "Medication: Dietary Changes",
        ],
    },
    {
        id: 10,
        name: "Olivia Martinez",
        age: 35,
        disease: "Anxiety",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/44.jpg",
        records: [
            "Anxiety Level: Moderate",
            "Last Checkup: 12 days ago",
            "Medication: Sertraline 50mg",
        ],
    },
    {
        id: 11,
        name: "Chris Evans",
        age: 50,
        disease: "COPD",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/men/50.jpg",
        records: [
            "FEV1: 60% predicted",
            "Last Checkup: 5 days ago",
            "Medication: Tiotropium Inhaler",
        ],
    },
    {
        id: 12,
        name: "Aisha Khan",
        age: 28,
        disease: "Depression",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/women/50.jpg",
        records: [
            "Mood Level: Moderate",
            "Last Checkup: 10 days ago",
            "Medication: Sertraline 50mg",
        ],
    },
    {
        id: 13,
        name: "Robert Brown",
        age: 45,
        disease: "Hypertension",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/50.jpg",
        records: [
            "Blood Pressure: 130/85 mmHg",
            "Last Checkup: 15 days ago",
            "Medication: Lisinopril 10mg",
        ],
    },
    {
        id: 14,
        name: "Emily Clark",
        age: 58,
        disease: "Diabetes",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/women/50.jpg",
        records: [
            "Blood Sugar: 300 mg/dL",
            "Last Checkup: 7 days ago",
            "Medication: Metformin 500mg",
        ],
    },
    {
        id: 15,
        name: "Daniel Wilson",
        age: 32,
        disease: "Asthma",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/men/50.jpg",
        records: [
            "Peak Flow: 350 L/min",
            "Last Checkup: 18 days ago",
            "Medication: Budesonide Inhaler",
        ],
    },
    {
        id: 16,
        name: "Sophia Turner",
        age: 50,
        disease: "Arthritis",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/women/50.jpg",
        records: [
            "Joint Pain Level: 2/10",
            "Last Checkup: 22 days ago",
            "Medication: Ibuprofen 400mg",
        ],
    },
    {
        id: 17,
        name: "Matthew Harris",
        age: 40,
        disease: "Hypertension",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/men/50.jpg",
        records: [
            "Blood Pressure: 130/85 mmHg",
            "Last Checkup: 15 days ago",
            "Medication: Lisinopril 10mg",
        ],
    },
    {
        id: 18,
        name: "Isabella Scott",
        age: 62,
        disease: "Diabetes",
        condition: "Critical",
        photo: "https://randomuser.me/api/portraits/women/50.jpg",
        records: [
            "Blood Sugar: 310 mg/dL",
            "Last Checkup: 6 days ago",
            "Medication: Insulin Therapy",
        ],
    },
    {
        id: 19,
        name: "Ethan Walker",
        age: 27,
        disease: "Asthma",
        condition: "Moderate",
        photo: "https://randomuser.me/api/portraits/men/50.jpg",
        records: [
            "Peak Flow: 350 L/min",
            "Last Checkup: 18 days ago",
            "Medication: Budesonide Inhaler",
        ],
    },
    {
        id: 20,
        name: "Mia Young",
        age: 38,
        disease: "Arthritis",
        condition: "Stable",
        photo: "https://randomuser.me/api/portraits/women/50.jpg",
        records: [
            "Joint Pain Level: 2/10",
            "Last Checkup: 22 days ago",
            "Medication: Ibuprofen 400mg",
        ],
    }
];

export default function ParticularPatient() {
    const { id } = useParams();
    const patient = patients.find((p) => p.id === parseInt(id));

    if (!patient) {
        return (
            <DoctorLayout>
                <div className="p-6 text-center text-red-600 font-semibold">
                    Patient not found
                </div>
            </DoctorLayout>
        );
    }

    return (
        <DoctorLayout>
            <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
                <div className="flex items-center gap-6">
                    <img
                        src={patient.photo}
                        alt={patient.name}
                        className="w-28 h-28 rounded-full object-cover border"
                    />
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{patient.name}</h2>
                        <p className="text-gray-700">Age: {patient.age}</p>
                        <p className="text-gray-700">Disease: {patient.disease}</p>
                        <p
                            className={
                                patient.condition === "Critical"
                                    ? "text-red-600 font-bold"
                                    : patient.condition === "Moderate"
                                        ? "text-yellow-600 font-bold"
                                        : "text-green-600 font-bold"
                            }
                        >
                            Condition: {patient.condition}
                        </p>
                    </div>
                </div>

                <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Medical Records
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {patient.records.map((record, idx) => (
                            <li key={idx}>{record}</li>
                        ))}
                    </ul>
                </div>

                <div className="mt-6">
                    <Link
                        to="/patientsprofile"
                        className="text-cura-700 hover:underline font-semibold"
                    >
                        ← Back to Patients
                    </Link>
                </div>
            </div>
            
        </DoctorLayout>
    );
}