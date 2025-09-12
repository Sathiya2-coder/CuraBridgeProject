import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Appointments from './pages/Appointments'
import Medications from './pages/Medications'
import Alerts from './pages/Alerts'
import Records from './pages/Records'
import DocSettings from './pages/DocSettings'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { useAuth } from './context/auth'
import Home from "./pages/Home"
import HospitalProfile from "./pages/HospitalProfile"
import Booking from './pages/Booking'
import SelectRole from "./pages/SelectRole"
import DoctorHome from './pages/DoctorHome'
import CommonHome from './pages/CommonHome'
import ParticularPatient from './pages/ParticularPatient'
import PatientsProfile from './pages/PatientsProfile'
import DocSchedules from './pages/DocSchedules'
import Emergency from './pages/Emergency'
import DocAppointments from './pages/DocAppointments'
import OnlineConsults from './pages/OnlineConsults'
import DocNotification from './pages/DocNotification'
import DocReview from './pages/DocReview'
import DocMeet from './pages/DocMeet'
import DocProfile from './pages/DocProfile'
import PatientSpotlight from './pages/PatientSpotlight'
import Pharmacy from './pages/Pharmacy'




function Private({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/commonhome" replace />;
  return children;
}

export default function App() {
  return (

    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/selectrole" element={<Private><SelectRole /></Private>} />


      <Route path="/home" element={<Private><Home /></Private>} />
      <Route path="/doctorhome" element={<Private><DoctorHome /></Private>} />
      <Route path="/hospitalprofile/:id" element={<Private><HospitalProfile /></Private>} />
      <Route path="/commonhome" element={<CommonHome />} /> {/* Add route for CommonHome */}

      <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
      <Route path="/appointments" element={<Private><Appointments /></Private>} />
      <Route path="/medications" element={<Private><Medications /></Private>} />
      <Route path="/alerts" element={<Private><Alerts /></Private>} />
      <Route path="/records" element={<Private><Records /></Private>} />
      <Route path="/docsettings" element={<Private><DocSettings /></Private>} />
      <Route path="/booking" element={<Booking />} />

      <Route path="/patientsprofile" element={<Private><PatientsProfile /></Private>} />
      <Route path="/particularpatient/:id" element={<Private><ParticularPatient /></Private>} />
      <Route path="/docschedules" element={<Private><DocSchedules /></Private>} />
      <Route path="/emergency" element={<Private><Emergency /></Private>} />
      <Route path="/docappointments" element={<Private><DocAppointments /></Private>} />
      <Route path="/onlineconsults" element={<Private><OnlineConsults /></Private>} />
      <Route path="/docnotification" element={<Private><DocNotification /></Private>} />
      <Route path="/docreview" element={<Private><DocReview /></Private>} />
      <Route path="/docmeet" element={<Private><DocMeet /></Private>} />
      <Route path="/docprofile" element={<Private><DocProfile /></Private>} />
      <Route path="/patientspotlight" element={<Private><PatientSpotlight /></Private>} />
      <Route path="/pharmacy" element={<Pharmacy />} />

      <Route path="*" element={<Navigate to="/commonhome" replace />} />
    </Routes>
  );

}