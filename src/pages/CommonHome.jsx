import { useNavigate } from "react-router-dom";

export default function CommonHome() {
  const navigate = useNavigate();

  const developers = [
    { name: "Pragathija S", photo: "/OtherPhotos/Pragathija.jpg", link: "https://www.linkedin.com/in/pragathija-s?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { name: "Mano Sathiya Moorthi M", photo: "/OtherPhotos/Sathiya.jpg", link: "https://www.linkedin.com/in/mano-sathiya-moorthi-76b104332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { name: "Bala Nithya M", photo: "/OtherPhotos/BalaNithya.jpg", link: "https://www.linkedin.com/in/bala-nithya-m-89781b309?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
    { name: "Barath Kumar V", photo: "/OtherPhotos/Barath.jpg", link: "https://www.linkedin.com/in/v-barath-kumar-5a69a8327" },
  ];

  return (

    <div className="min-h-screen flex flex-col bg-gradient-to-br from-cura-50 to-cura-200 text-cura-700">

      {/* Header */}
      <header className="bg-cura-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-3xl font-extrabold tracking-wide animate-pulse">Cura Project</h1>

        {/* Login & Signup Buttons */}
        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="bg-white text-cura-600 px-4 py-2 rounded-full font-semibold shadow hover:bg-cura-100 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="bg-white text-cura-600 hover:bg-cura-100 px-4 py-2 rounded-full font-semibold shadow transition"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section with Hospitals Button */}
      <section className="flex-1 flex flex-col justify-center items-center text-center p-10 bg-gradient-to-r from-cura-50 to-cura-100">
        <h2 className="text-4xl font-bold mb-4 drop-shadow-lg">Welcome to Cura</h2>
        <p className="text-lg max-w-2xl mb-6">
          Cura connects doctors, patients, and pharmacies with seamless, secure healthcare experiences.
          Accessible. Reliable. For everyone.
        </p>
        <div className="flex space-x-6 ">
          <button
            onClick={() => navigate('/login')} // Navigate to Hospitals page
            className="bg-cura-600 hover:bg-cura-800 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-lg transition transform hover:scale-105"
          >
            Hospitals
          </button>
          <button
            onClick={() => navigate('/pharmacy')} // Navigate to Pharmacies page
            className="bg-cura-600 hover:bg-cura-800 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-lg transition transform hover:scale-105"
          >
            Pharmacies
          </button>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="p-10 bg-white text-center text-cura-700">
        <h3 className="text-2xl font-semibold mb-4">Our Vision & Mission</h3>
        <p className="max-w-3xl mx-auto">
          We bridge gaps between patients and providers. Trust, accessibility, and technology-driven care.
        </p>
      </section>

      {/* Partners Grid with Hospitals */}
      <section id="partners" className="p-10 bg-cura-50">
        <h3 className="text-2xl font-semibold text-center mb-6">Our Partner Hospitals</h3>
        <div className="grid grid-cols-1 text-center sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              name: "CityCare Hospital",
              photo: "/images/hospitals/citycare.png", // put file in public/images/hospitals/
              desc: "Specialized in Cardiology & Neurology",
            },
            {
              name: "MediTrust Clinic",
              photo: "/images/hospitals/meditrust.png",
              desc: "Your family’s health partner",
            },
            {
              name: "Wellness MultiCare",
              photo: "/images/hospitals/wellness.png",
              desc: "Advanced surgical & emergency care",
            },
          ].map((hospital) => (
            <div
              key={hospital.name}
              className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              <img
                src={hospital.photo}
                alt={hospital.name}
                className="mx-auto mb-3 rounded-full shadow w-20 h-20 object-cover"
              />
              <h4 className="font-bold mb-2">{hospital.name}</h4>
              <p className="text-sm text-gray-500">{hospital.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* About & Testimonials Section */}
      <section id="about" className="p-10 bg-white text-center text-cura-700">
        <h3 className="text-2xl font-semibold mb-4">About Us</h3>
        <p className="max-w-3xl mx-auto mb-6">
          Built with trust, transparency, and innovation. Doctors and patients rely on Cura for secure healthcare management and communication.
        </p>
        <h4 className="text-xl font-semibold mb-3">Testimonials</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-cura-50 rounded-lg shadow flex items-center space-x-4">
            <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Dr Anita Sharma" className="rounded-full" />
            <div>
              <p className="italic mb-1">"Cura has transformed the way I connect with my patients. Trust and ease of use is unmatched."</p>
              <div className="flex items-center">
                <span className="font-bold">— Dr. Anita Sharma</span>
                <span className="ml-2 text-yellow-500">★★★★★</span>
              </div>
            </div>
          </div>
          <div className="p-6 bg-cura-50 rounded-lg shadow flex items-center space-x-4">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Rajesh Kumar" className="rounded-full" />
            <div>
              <p className="italic mb-1">"I feel secure and connected. Cura has made healthcare simpler."</p>
              <div className="flex items-center">
                <span className="font-bold">— Patient Rajesh Kumar</span>
                <span className="ml-2 text-yellow-500">★★★★★</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developers Section */}
      <section className="p-10 bg-cura-50 text-center text-cura-700">
        <h3 className="text-2xl font-semibold mb-4">App Developers</h3>
        <div className="flex flex-row justify-center gap-6 max-w-8xl mx-auto">
          {developers.map(dev => (
            <div key={dev.name} className="bg-white p-4 rounded-lg shadow text-center">
              <img
                src={dev.photo}
                alt={dev.name}
                className="mx-auto mb-2 rounded-full border-2 border-cura-200 w-16 h-16 object-cover"
              />
              <span className="font-bold block mb-1">{dev.name}</span>
              <a href={dev.link} className="text-cura-600 text-xs hover:underline">Visit Profile</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cura-600 text-white text-center p-4 mt-auto flex flex-col items-center space-y-2">
        <p>© 2025 Cura Project. All rights reserved.</p>
      </footer>
    </div>

  );
}
