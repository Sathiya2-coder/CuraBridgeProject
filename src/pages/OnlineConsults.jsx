import React, { useState } from "react";
import DoctorLayout from '../layouts/DoctorLayout'

export default function OnlineConsults() {
    const [activeConsult, setActiveConsult] = useState(null);
    const [reports, setReports] = useState({});

    const onlineAppointments = [
        {
            id: 1,
            patientName: "John Doe",
            age: 32,
            gender: "Male",
            reason: "Fever and cold",
            time: "2025-09-09T15:00:00",
        },
        {
            id: 2,
            patientName: "Mary Smith",
            age: 45,
            gender: "Female",
            reason: "Follow-up diabetes check",
            time: "2025-09-09T16:30:00",
        },
        {
            id: 3,
            patientName: "Rahul Kumar",
            age: 29,
            gender: "Male",
            reason: "Headache",
            time: "2025-09-09T17:00:00",
        },
    ].sort((a, b) => new Date(a.time) - new Date(b.time));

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
            <div className="p-6">
                <h2 className="text-2xl font-semibold mb-6 ">
                    Online Consultations
                </h2>

                {!activeConsult ? (
                    <div className="flex flex-col gap-6">
                        {onlineAppointments.map((appt) => (
                            <div
                                key={appt.id}
                                className="border rounded-lg p-4 bg-white shadow hover:shadow-lg transition w-full flex justify-between items-center"
                            >
                                {/* Left Side: Patient Details */}
                                <div>
                                    <h3 className="font-semibold text-lg">{appt.patientName}</h3>
                                    <p className="text-sm text-gray-600">
                                        Age: {appt.age} | Gender: {appt.gender}
                                    </p>
                                    <p className="mt-1">Reason: {appt.reason}</p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Time: {new Date(appt.time).toLocaleString()}
                                    </p>
                                </div>

                                {/* Right Side: Join Call Button */}
                                <button
                                    onClick={() => handleJoinCall(appt)}
                                    className="bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700 ml-4"
                                >
                                    Join Call
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="border p-6 rounded-lg shadow-md w-full">
                        <h3 className="text-xl font-bold mb-2">
                            Consulting: {activeConsult.patientName}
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

                )}
                <br></br>
                <br></br>
                <br></br>
                <br></br>

            </div>
        </DoctorLayout>
    );
}
