import { useState } from "react";
import DoctorLayout from "../layouts/DoctorLayout";
import { ClipboardList, Activity, Heart, Stethoscope } from "lucide-react";

export default function DocMeet() {
  // Dummy data
  const [patients] = useState([
    {
      id: 1,
      name: "Rohit Sharma",
      age: 40,
      gender: "Male",
      diagnosis: "Hypertension",
      report: "Patient has shown mild improvement in blood pressure control.",
      treatmentPlan: [
        "Continue current medication (Amlodipine 5mg)",
        "Daily 30 min walk",
        "Salt intake reduction",
      ],
      curaBand: {
        heartRate: "78 bpm",
        spo2: "97%",
        steps: "5,230",
        sleep: "7 hrs",
      },
    },
    {
      id: 2,
      name: "Ananya Gupta",
      age: 28,
      gender: "Female",
      diagnosis: "Skin Allergy",
      report: "Symptoms improving with antihistamines. Rash subsiding.",
      treatmentPlan: [
        "Continue Loratadine 10mg once daily",
        "Apply moisturizer twice daily",
        "Avoid dust exposure",
      ],
      curaBand: {
        heartRate: "85 bpm",
        spo2: "98%",
        steps: "3,410",
        sleep: "6 hrs",
      },
    },
  ]);

  return (
    <DoctorLayout>
      <div className="p-6 space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-cura-600" />
          Doctor Meetings & Treatment Agenda
        </h2>

        {patients.map((patient) => (
          <div
            key={patient.id}
            className="border rounded-xl shadow-md p-6 bg-white hover:shadow-lg transition"
          >
            {/* Patient Info */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xl font-semibold">{patient.name}</h3>
                <p className="text-gray-600 text-sm">
                  Age: {patient.age} | Gender: {patient.gender}
                </p>
                <p className="text-gray-700 font-medium mt-1">
                  Diagnosis: {patient.diagnosis}
                </p>
              </div>
              <Stethoscope className="h-8 w-8 text-cura-600" />
            </div>

            {/* Report */}
            <div className="mb-4">
              <h4 className="font-semibold text-lg">📝 Report</h4>
              <p className="text-gray-700 mt-1">{patient.report}</p>
            </div>

            {/* Treatment Plan */}
            <div className="mb-4">
              <h4 className="font-semibold text-lg flex items-center gap-1">
                <ClipboardList className="h-5 w-5 text-green-600" /> Treatment
                Plan
              </h4>
              <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                {patient.treatmentPlan.map((plan, index) => (
                  <li key={index}>{plan}</li>
                ))}
              </ul>
            </div>

            {/* CuraBand Details */}
            <div>
              <h4 className="font-semibold text-lg flex items-center gap-1">
                <Activity className="h-5 w-5 text-blue-600" /> CuraBand Vitals
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                <div className="p-3 border rounded-lg bg-gray-50 text-center">
                  <Heart className="h-5 w-5 mx-auto text-red-500" />
                  <p className="font-semibold">{patient.curaBand.heartRate}</p>
                  <p className="text-sm text-gray-500">Heart Rate</p>
                </div>
                <div className="p-3 border rounded-lg bg-gray-50 text-center">
                  <Activity className="h-5 w-5 mx-auto text-green-500" />
                  <p className="font-semibold">{patient.curaBand.spo2}</p>
                  <p className="text-sm text-gray-500">SpO₂</p>
                </div>
                <div className="p-3 border rounded-lg bg-gray-50 text-center">
                  <ClipboardList className="h-5 w-5 mx-auto text-purple-500" />
                  <p className="font-semibold">{patient.curaBand.steps}</p>
                  <p className="text-sm text-gray-500">Steps</p>
                </div>
                <div className="p-3 border rounded-lg bg-gray-50 text-center">
                  <ClipboardList className="h-5 w-5 mx-auto text-blue-500" />
                  <p className="font-semibold">{patient.curaBand.sleep}</p>
                  <p className="text-sm text-gray-500">Sleep</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        <br />
        <br />
        <br />
        <br />
        <br />
      </div>
    </DoctorLayout>
  );
}
