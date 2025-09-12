// src/pages/PatientSpotlight.jsx
import { useState, useEffect } from "react";
import { Search, UserCheck, Heart } from "lucide-react"; // icons
import { useAuth } from "../context/auth";
import DoctorLayout from "../layouts/DoctorLayout";

export default function PatientSpotlight() {
    const { user } = useAuth(); // Optional: use for role-based access
    const [patients, setPatients] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    // Dummy data — replace with API/fetch if needed
    useEffect(() => {
        const dummyPatients = [
            {
                id: 1,
                name: "John Doe",
                age: 45,
                gender: "Male",
                diagnosis: "Hypertension",
                contact: "123-456-7890",
                lastVisit: "2025-09-01",
            },
            {
                id: 2,
                name: "Jane Smith",
                age: 32,
                gender: "Female",
                diagnosis: "Diabetes",
                contact: "987-654-3210",
                lastVisit: "2025-08-28",
            },
            {
                id: 3,
                name: "Robert Brown",
                age: 60,
                gender: "Male",
                diagnosis: "Cardiac Arrest",
                contact: "456-789-1230",
                lastVisit: "2025-09-05",
            },
            {
                id: 4,
                name: "Emily Davis",
                age: 29,
                gender: "Female",
                diagnosis: "Anxiety",
                contact: "321-654-0987",
                lastVisit: "2025-08-30",
            },
            {
                id: 5,
                name: "Michael Wilson",
                age: 50,
                gender: "Male",
                diagnosis: "Chronic Pain",
                contact: "654-321-0987",
                lastVisit: "2025-09-02",
            },
        ];
        setPatients(dummyPatients);
    }, []);

    const filteredPatients = patients.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <DoctorLayout>
            <div className="p-6 showdow min-h-screen">
                <h2 className="text-3xl font-bold text-center mb-6">Patient Spotlight</h2>

                <div className="flex justify-center mb-6">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search patients..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cura-600"
                        />
                    </div>
                </div>

                {filteredPatients.length === 0 ? (
                    <p className="text-center text-gray-500">No patients found.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {filteredPatients.map((patient) => (
                            <div
                                key={patient.id}
                                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className="flex items-center mb-4">
                                    <UserCheck className="text-cura-600 w-8 h-8 mr-3" />
                                    <h3 className="text-xl font-semibold">{patient.name}</h3>
                                </div>
                                <p>
                                    <span className="font-semibold">Age:</span> {patient.age}
                                </p>
                                <p>
                                    <span className="font-semibold">Gender:</span> {patient.gender}
                                </p>
                                <p>
                                    <span className="font-semibold">Diagnosis:</span>{" "}
                                    {patient.diagnosis}
                                </p>
                                <p>
                                    <span className="font-semibold">Contact:</span> {patient.contact}
                                </p>
                                <p>
                                    <span className="font-semibold">Last Visit:</span>{" "}
                                    {patient.lastVisit}
                                </p>
                                <div className="mt-4 flex items-center text-cura-600">
                                    <Heart className="w-5 h-5 mr-2" /> Active Care
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                <br />
                <br />
                <br />
                <br />
                <br />
            </div>
        </DoctorLayout>
    );
}
