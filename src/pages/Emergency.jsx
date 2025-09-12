import { useState } from "react";
import DoctorLayout from "../layouts/DoctorLayout";

export default function Emergency() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Dummy patient list (can later be fetched from DB/API)
  const patients = [
    {
      id: 1,
      name: "John Doe",
      age: 45,
      reason: "Severe Chest Pain",
      ward: "Cardiology ICU",
      doctor: "Dr. Smith",
      priority: "High",
    },
    {
      id: 2,
      name: "Ayesha Khan",
      age: 30,
      reason: "Fractured Leg",
      ward: "Orthopedics Ward",
      doctor: "Dr. Patel",
      priority: "Medium",
    },
    {
      id: 3,
      name: "Ravi Kumar",
      age: 60,
      reason: "Breathing Difficulty",
      ward: "Respiratory Care Unit",
      doctor: "Dr. Mehra",
      priority: "High",
    },
    {
      id: 4,
      name: "Maria Silva",
      age: 25,
      reason: "Minor Burn Injury",
      ward: "General Ward",
      doctor: "Dr. Fernandez",
      priority: "Low",
    },
  ];

  return (
    <DoctorLayout>
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">🚨 Emergency Admissions</h2>

      {/* Patients List */}
      <div className="grid gap-4 bg-white p-4 rounded-lg shadow-md">
        {patients.map((patient) => (
          <div
            key={patient.id}
            onClick={() =>
              setSelectedPatient(
                selectedPatient?.id === patient.id ? null : patient
              )
            }
            className={`cursor-pointer border rounded-lg p-4 shadow-md hover:shadow-lg transition 
              ${
                patient.priority === "High"
                  ? "border-red-500"
                  : patient.priority === "Medium"
                  ? "border-yellow-500"
                  : "border-green-500"
              }`}
          >
            <div className="flex justify-between items-center bg-gray-100 p-2 rounded mb-2">
              <h3 className="text-lg font-bold">{patient.name}</h3>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  patient.priority === "High"
                    ? "bg-red-500 text-white"
                    : patient.priority === "Medium"
                    ? "bg-yellow-400 text-black"
                    : "bg-green-400 text-black"
                }`}
              >
                {patient.priority} Priority
              </span>
            </div>
            <p className="text-gray-600">Reason: {patient.reason}</p>

            {/* Show details if clicked */}
            {selectedPatient?.id === patient.id && (
              <div className="mt-3 bg-gray-50 p-3 rounded-lg space-y-1 border">
                <p>
                  <span className="font-medium">Age:</span> {patient.age}
                </p>
                <p>
                  <span className="font-medium">Ward:</span> {patient.ward}
                </p>
                <p>
                  <span className="font-medium">Doctor Assigned:</span>{" "}
                  {patient.doctor}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
    </div>
    </DoctorLayout>
  );
}
