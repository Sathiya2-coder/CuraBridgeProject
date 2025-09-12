import React from "react";
import { useNavigate } from "react-router-dom";
import DoctorLayout from "../layouts/DoctorLayout";

export default function DocNotifications() {
    const navigate = useNavigate();

    // Sample notifications
    const notifications = [
        {
            id: 1,
            type: "hospital",
            message: "General staff meeting at 4 PM in Conference Hall.",
            time: "2025-09-09T10:30:00",
        },
        {
            id: 2,
            type: "emergency",
            message: "Emergency case admitted: Road accident patient needs urgent care.",
            time: "2025-09-09T11:15:00",
        },
        {
            id: 3,
            type: "consult-reminder",
            message: "Reminder: Consult with Patient John Doe at 3 PM.",
            time: "2025-09-09T12:00:00",
        },
        {
            id: 4,
            type: "online-consult",
            message: "Online consultation scheduled with Mary Smith at 4:30 PM.",
            time: "2025-09-09T13:00:00",
        },
        {
            id: 5,
            type: "pharmacy",
            message: "Pharmacy update: Patient Rahul Kumar needs medicines approval.",
            time: "2025-09-09T14:00:00",
        },
        {
            id: 6,
            type: "medicines",
            message: "Medicine stock alert: Paracetamol running low.",
            time: "2025-09-09T14:30:00",
        },
    ];

    // Navigate based on type of notification
    const handleNotificationClick = (type) => {
        switch (type) {
            case "pharmacy":
                navigate("/pharmacy");
                break;
            case "online-consult":
                navigate("/onlineconsults");
                break;
            case "emergency":
                navigate("/emergency");
                break;
            case "consult-reminder":
                navigate("/docappointments");
                break;
            default:
                alert("No specific page linked to this notification.");
        }
    };

    return (
        <DoctorLayout>
            <div className="p-6">
                <h2 className="text-2xl font-semibold mb-6">Notifications</h2>

                <div className="flex flex-col gap-4">
                    {notifications.map((note) => (
                        <div
                            key={note.id}
                            onClick={() => handleNotificationClick(note.type)}
                            className="border rounded-lg p-4 bg-white shadow hover:shadow-lg cursor-pointer transition flex justify-between items-center"
                        >
                            <div>
                                <p className="font-medium">{note.message}</p>
                                <p className="text-sm text-gray-500">
                                    {new Date(note.time).toLocaleString()}
                                </p>
                            </div>
                            <span
                                className={`text-xs px-3 py-1 rounded-full ${note.type === "emergency"
                                        ? "bg-red-100 text-red-600"
                                        : note.type === "pharmacy"
                                            ? "bg-blue-100 text-blue-600"
                                            : note.type === "online-consult"
                                                ? "bg-green-100 text-green-600"
                                                : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {note.type.replace("-", " ")}
                            </span>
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
