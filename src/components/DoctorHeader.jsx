import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react"; // icons
import { useAuth } from '../context/auth'
import Button from './Button'
import ProfileButton from './ProfileButton'

export default function DoctorHeader() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
                {/* Logo + Title */}
                <div className="flex items-center gap-2">
                    <img src="../CURA.png" alt="Cura Logo" className="w-8 h-8" />
                    <h1 className="text-xl md:text-2xl font-bold text-cura-700">
                        Cura Doctors
                    </h1>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-6">
                    <Link to="/doctorhome" className="hover:text-cura-800">Home</Link>
                    <Link to="/patientsprofile" className="hover:text-cura-800">Patients</Link>
                    <Link to="/docschedules" className="hover:text-cura-800">Schedules</Link>
                    <Link to="/docappointments" className="hover:text-cura-800">Consultants</Link>
                    <Link to="/docreview" className="hover:text-cura-800">Reviews</Link>

                    {/* Profile + Logout */}
                    {user ? (
                        <>
                            <Button onClick={logout} className="ml-2">Logout</Button>
                            {/* Profile should navigate to DocProfile.jsx */}
                            <Link to="/docprofile">
                                <ProfileButton user={user} />
                            </Link>
                        </>
                    ) : (
                        <Link to="/login" className="text-cura-700 font-semibold">Login</Link>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 rounded-md hover:bg-gray-100"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-white border-t shadow-sm px-6 py-4 space-y-4">
                    <Link to="/doctorhome" className="block hover:text-cura-800" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/patientsprofile" className="block hover:text-cura-800" onClick={() => setIsOpen(false)}>Patients</Link>
                    <Link to="/docschedules" className="block hover:text-cura-800" onClick={() => setIsOpen(false)}>Schedules</Link>
                    <Link to="/docappointments" className="block hover:text-cura-800" onClick={() => setIsOpen(false)}>Consultants</Link>
                    <Link to="/docreview" className="block hover:text-cura-800" onClick={() => setIsOpen(false)}>Reviews</Link>

                    {/* Profile + Logout in Mobile Menu */}
                    {user ? (
                        <>
                            <Button onClick={() => { logout(); setIsOpen(false); }}>Logout</Button>
                            <Link to="/docprofile" onClick={() => setIsOpen(false)}>
                                <ProfileButton user={user} />
                            </Link>
                        </>
                    ) : (
                        <Link to="/login" onClick={() => setIsOpen(false)} className="text-cura-700 font-semibold">Login</Link>
                    )}
                </div>
            )}
        </header>
    );
}
