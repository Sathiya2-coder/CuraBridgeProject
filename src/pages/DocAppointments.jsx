import { useState, useEffect } from "react";
import DoctorLayout from "../layouts/DoctorLayout";

export default function DocAppointments() {
  // Dummy appointments (would come from DB/API in real app)
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      name: "Rohit Sharma",
      age: 40,
      gender: "Male",
      reason: "Regular Checkup",
      date: "2025-09-10",
      time: "10:30",
      mode: "Offline",
    },
    {
      id: 2,
      name: "Ananya Gupta",
      age: 28,
      gender: "Female",
      reason: "Skin Allergy",
      date: "2025-09-09",
      time: "16:00",
      mode: "Online",
    },
    {
      id: 3,
      name: "Vikram Rao",
      age: 55,
      gender: "Male",
      reason: "Diabetes Follow-up",
      date: "2025-09-09",
      time: "09:15",
      mode: "Offline",
    },
    {
      id: 4,
      name: "Sara Ali",
      age: 33,
      gender: "Female",
      reason: "Migraine Issues",
      date: "2025-09-09",
      time: "11:45",
      mode: "Online",
    },
  ]);

  const [activeConsult, setActiveConsult] = useState(null);
  const [reports, setReports] = useState({});

  // Sort by date & time priority
  useEffect(() => {
    const sorted = [...appointments].sort((a, b) => {
      const dateTimeA = new Date(`${a.date}T${a.time}`);
      const dateTimeB = new Date(`${b.date}T${b.time}`);
      return dateTimeA - dateTimeB;
    });
    setAppointments(sorted);
  }, []);

  const handleJoinCall = (appointment) => {
    setActiveConsult(appointment);
  };

  const handleEndCall = () => {
    setActiveConsult(null);
  };

  const handleReportChange = (id, value) => {
    setReports((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <DoctorLayout>
      <div className="p-6 space-y-6">
        <h2 className="text-2xl font-semibold">🍀 Let's cura together!</h2>

        {appointments.length === 0 ? (
          <p className="text-gray-500">No appointments booked yet.</p>
        ) : activeConsult ? (
          // Active Consultation View
          <div className="border p-6 rounded-lg shadow-md w-full">
            <h3 className="text-xl font-bold mb-2">
              Consulting: {activeConsult.name}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Reason: {activeConsult.reason}
            </p>

            {/* Mock Video Call */}
            <div className="bg-black text-white h-60 flex items-center justify-center rounded-lg mb-4">
              <span>📹 Video Call in Progress...</span>
            </div>

            <button
              onClick={handleEndCall}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              End Call
            </button>

            {/* Report Form */}
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-2">Doctor’s Report</h4>
              <textarea
                rows="5"
                placeholder="Write prescription/issues here..."
                className="w-full border p-3 rounded-lg"
                value={reports[activeConsult.id] || ""}
                onChange={(e) =>
                  handleReportChange(activeConsult.id, e.target.value)
                }
              />
              <button
                onClick={() => alert("Report saved ✅")}
                className="mt-3 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700"
              >
                Save Report
              </button>
            </div>
          </div>
        ) : (
          // Appointments List View
          <div className="grid gap-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-semibold">{appt.name}</h4>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      appt.mode === "Online"
                        ? "bg-green-500 text-white"
                        : "bg-blue-500 text-white"
                    }`}
                  >
                    {appt.mode}
                  </span>
                </div>

                <p className="text-gray-600 mt-1">
                  <span className="font-medium">Reason:</span> {appt.reason}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Date:</span> {appt.date} |{" "}
                  <span className="font-medium">Time:</span>{" "}
                  {new Date(`1970-01-01T${appt.time}`).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="text-gray-500 text-sm">
                  Age: {appt.age} | Gender: {appt.gender}
                </p>

                {/* Let’s Consult button only for online appointments */}
                {appt.mode === "Online" && (
                  <button
                    className="mt-3 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700"
                    onClick={() => handleJoinCall(appt)}
                  >
                    Let’s Consult
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
    </DoctorLayout>
  );
}
