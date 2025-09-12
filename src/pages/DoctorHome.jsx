import { useEffect, useState } from "react";
import DoctorLayout from "../layouts/DoctorLayout";
import { CalendarDays, Users, AlertTriangle, Pill, Bell, User } from "lucide-react";
import { Link } from "react-router-dom";

export default function DoctorHome() {
    const [doctor, setDoctor] = useState({ name: "John Doe", specialty: "Cardiologist" });
    const [stats, setStats] = useState({
        appointments: 12,
        emergencies: 1,
        pending: 3,
        prescriptions: 7,
    });
    const [schedule, setSchedule] = useState([]);
    const [spotlight, setSpotlight] = useState(null);

    useEffect(() => {
        // Mock data (replace with API later)
        const today = new Date().toISOString().split("T")[0];
        const sampleSchedules = [
            { id: 1, date: today, time: "09:00", task: "Patient Appointment - Sarah (Diabetes)" },
            { id: 2, date: today, time: "11:00", task: "Team Meeting (Treatment Plan)" },
            { id: 3, date: today, time: "13:00", task: "Emergency Case - Accident (Ward 3)" },
        ];
        setSchedule(sampleSchedules);

        setSpotlight({
            name: "Sarah Johnson",
            age: 32,
            condition: "Diabetes",
            ward: "Ward 5",
            photo: "https://randomuser.me/api/portraits/women/12.jpg",
        });
    }, []);

    return (
        <DoctorLayout>
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-cura-700">Welcome, Dr. {doctor.name} 👋</h1>
                    <p className="text-gray-500">Specialty: {doctor.specialty}</p>
                </div>
                <Link to="/docnotification">
                    <button className="relative p-3 rounded-full bg-gray-100 hover:bg-gray-200">
                        <Bell className="h-6 w-6 text-gray-700" />
                        <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                            3
                        </span>
                    </button>
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card icon={<Users />} label="Appointments Today" value={stats.appointments} />
                <Card
                    icon={<AlertTriangle />}
                    label="Emergency Cases"
                    value={stats.emergencies}
                    highlight
                />
                <Card icon={<CalendarDays />} label="Pending Tasks" value={stats.pending} />
                <Card icon={<Pill />} label="Prescriptions Due" value={stats.prescriptions} />
            </div>

            {/* Today’s Schedule */}
            <div className="bg-white p-6 rounded-xl shadow mb-8">
                <h2 className="text-xl font-semibold mb-4">Today’s Schedule</h2>
                {schedule.length === 0 ? (
                    <p className="text-gray-500">No schedules for today 🎉</p>
                ) : (
                    <ul className="space-y-3">
                        {schedule.map((item) => (
                            <li
                                key={item.id}
                                className="flex justify-between items-center bg-gray-50 p-3 rounded-lg hover:bg-gray-100"
                            >
                                <span>
                                    <span className="font-bold">{item.time}</span> — {item.task}
                                </span>
                                {item.task.toLowerCase().includes("meeting") && (
                                    <Link to="/docmeet">
                                        <button className="px-3 py-1 text-sm bg-cura-600 text-white rounded-lg hover:bg-cura-700">
                                            view full plan
                                        </button>
                                    </Link>
                                )}
                                {item.task.toLowerCase().includes("emergency") && (
                                    <span className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg">
                                        🚨 Emergency
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
                <div className="mt-4 text-right">
                    <Link to="/schedules" className="text-cura-600 hover:underline font-medium">
                        View Full Schedule →
                    </Link>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
                <QuickAction label="Patients" icon={<Users />} to="/patientsprofile" />
                <QuickAction label="Medications" icon={<Pill />} to="/medications" />
                <QuickAction label="Schedules" icon={<CalendarDays />} to="/docschedules" />
                <QuickAction label="Profile" icon={<User />} to="/docsettings" />
            </div>

            {/* Patient Spotlight */}
            {spotlight && (
                <div className="bg-blue-50 p-6 rounded-xl shadow">
                    <h2 className="text-xl font-semibold mb-4">👩 Patient Spotlight</h2>
                    <div className="flex items-center space-x-4">
                        <img
                            src={spotlight.photo}
                            alt={spotlight.name}
                            className="w-16 h-16 rounded-full border-2 border-cura-600"
                        />
                        <div>
                            <h3 className="font-bold text-lg">{spotlight.name}</h3>
                            <p className="text-sm text-gray-600">
                                Age {spotlight.age} — {spotlight.condition}
                            </p>
                            <p className="text-sm text-gray-500">🏥 {spotlight.ward}</p>
                        </div>
                        <Link
                            to={`/patientspotlight`}
                            className="ml-auto px-4 py-2 bg-cura-600 text-white rounded-lg hover:bg-cura-700"
                        >
                            View all →
                        </Link>
                    </div>
                </div>
            )}

            <br />
            <br />
            <br />
            <br />
            <br />
        </DoctorLayout>
    );
}

function Card({ icon, label, value, highlight }) {
    return (
        <div
            className={`p-5 rounded-xl shadow flex items-center space-x-4 ${highlight ? "bg-red-50 border border-red-200" : "bg-white"
                }`}
        >
            <div className="p-3 rounded-full bg-gray-100">{icon}</div>
            <div>
                <p className="text-gray-500 text-sm">{label}</p>
                <p className={`text-2xl font-bold ${highlight ? "text-red-600" : "text-cura-700"}`}>
                    {value}
                </p>
            </div>
        </div>
    );
}

function QuickAction({ label, icon, to }) {
    return (
        <Link
            to={to}
            className="flex flex-col items-center p-5 bg-white rounded-xl shadow hover:bg-gray-50"
        >
            <div className="p-3 bg-cura-100 text-cura-700 rounded-full mb-2">{icon}</div>
            <span className="font-medium">{label}</span>
        </Link>
    );
}