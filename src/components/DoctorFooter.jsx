import { Link } from "react-router-dom";
import { Bell, CalendarCheck, PhoneCall, AlertTriangle, Settings } from "lucide-react";

export default function DoctorFooter() {
  return (
    <footer className="fixed bottom-0 w-full bg-white flex items-center justify-between px-6 py-3 shadow-lg">
      
      {/* Notifications */}
      <Link to="/docnotification" className="flex flex-col items-center text-gray-700">
        <Bell className="text-yellow-600 h-9 w-9" />
        <span className="text-xs">Notifications</span>
      </Link>

      {/* Appointments */}
      <Link to="/docappointments" className="flex flex-col items-center text-gray-700">
        <CalendarCheck className="text-blue-600 h-9 w-9" />
        <span className="text-xs">Appointments</span>
      </Link>

      {/* Online Consult */}
      <Link to="/onlineconsults" className="flex flex-col items-center text-gray-700">
        <PhoneCall className="text-green-600 h-9 w-9" />
        <span className="text-xs">Online Consult</span>
      </Link>

      {/* Emergency */}
      <Link to="/emergency" className="flex flex-col items-center text-gray-700">
        <AlertTriangle className="text-red-600 h-9 w-9" />
        <span className="text-xs font-semibold">Emergency</span>
      </Link>

      {/* Settings */}
      <Link to="/docsettings" className="flex flex-col items-center text-gray-700">
        <Settings className="text-gray-600 h-9 w-9" />
        <span className="text-xs font-semibold">Settings</span>
      </Link>
      
    </footer>
  );
}
