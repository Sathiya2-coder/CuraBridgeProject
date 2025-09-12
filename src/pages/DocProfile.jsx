import { useState } from "react";
import DoctorLayout from "../layouts/DoctorLayout";
import { Edit3, Save, Upload } from "lucide-react";

export default function DocProfile() {
  const [doctor, setDoctor] = useState({
    name: "Dr. Aakash Mehta",
    specialty: "Cardiologist",
    experience: "12 years",
    qualification: "MBBS, MD (Cardiology)",
    hospital: "Cura Heart & Multispeciality Hospital",
    contact: "+91 98765 43210",
    email: "aakash.mehta@curahealth.com",
    address: "Bengaluru, Karnataka, India",
    photo: null,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [updatedDoctor, setUpdatedDoctor] = useState(doctor);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedDoctor({ ...updatedDoctor, [name]: value });
  };

  const handleSave = () => {
    setDoctor(updatedDoctor);
    setIsEditing(false);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUpdatedDoctor({ ...updatedDoctor, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <DoctorLayout>
      <div className="p-6 space-y-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">My Profile</h2>

        <div className="border rounded-xl shadow-md bg-white p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Profile Picture */}
            <div className="relative">
              <img
                src={
                  updatedDoctor.photo ||
                  "https://via.placeholder.com/150?text=Doctor"
                }
                alt="Doctor"
                className="w-32 h-32 rounded-full border-4 border-cura-600 object-cover"
              />
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-cura-600 text-white p-2 rounded-full cursor-pointer hover:bg-cura-700">
                  <Upload className="h-5 w-5" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </label>
              )}
            </div>

            {/* Doctor Info */}
            <div className="flex-1 space-y-2">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    name="name"
                    value={updatedDoctor.name}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <input
                    type="text"
                    name="specialty"
                    value={updatedDoctor.specialty}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <input
                    type="text"
                    name="qualification"
                    value={updatedDoctor.qualification}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <input
                    type="text"
                    name="experience"
                    value={updatedDoctor.experience}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <input
                    type="text"
                    name="hospital"
                    value={updatedDoctor.hospital}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <input
                    type="text"
                    name="contact"
                    value={updatedDoctor.contact}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <input
                    type="email"
                    name="email"
                    value={updatedDoctor.email}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                  <textarea
                    name="address"
                    value={updatedDoctor.address}
                    onChange={handleChange}
                    className="w-full border p-2 rounded-lg"
                  />
                </>
              ) : (
                <>
                  <h3 className="text-xl font-semibold">{doctor.name}</h3>
                  <p className="text-gray-600">{doctor.specialty}</p>
                  <p className="text-gray-500">{doctor.qualification}</p>
                  <p className="text-gray-500">Experience: {doctor.experience}</p>
                  <p className="text-gray-500">Hospital: {doctor.hospital}</p>
                  <p className="text-gray-500">📞 {doctor.contact}</p>
                  <p className="text-gray-500">✉️ {doctor.email}</p>
                  <p className="text-gray-500">📍 {doctor.address}</p>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex justify-end gap-4">
            {isEditing ? (
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                <Save className="h-5 w-5" /> Save
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700"
              >
                <Edit3 className="h-5 w-5" /> Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </DoctorLayout>
  );
}
