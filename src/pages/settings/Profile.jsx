import { useState } from "react";
import { Pencil, PlusCircle, Save, X } from "lucide-react";

export default function Profile() {
    const [doctor, setDoctor] = useState({
        name: "Dr. John Doe",
        specialty: "Cardiologist",
        contact: "johndoe@gmail.com",
        phone: "+91 9876543210",
        bio: "Passionate about saving lives with 10+ years of cardiology experience.",
        profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
        degrees: ["MBBS", "MD (Cardiology)"],
        skills: ["ECG", "Angioplasty", "Bypass Surgery"],
        experience: ["Apollo Hospital (2015-2020)", "AIIMS Delhi (2020-Present)"],
    });

    const [editing, setEditing] = useState(false);
    const [newDegree, setNewDegree] = useState("");
    const [newSkill, setNewSkill] = useState("");
    const [newExp, setNewExp] = useState("");

    const handleAdd = (field, value, reset) => {
        if (!value.trim()) return;
        setDoctor((prev) => ({ ...prev, [field]: [...prev[field], value] }));
        reset("");
    };

    const handleRemove = (field, index) => {
        setDoctor((prev) => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index),
        }));
    };

    return (
        <div>
            <div className="rounded-lg bg-white p-6 shadow">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold">👤 Profile Settings</h2>
                    {editing ? (
                        <button
                            onClick={() => setEditing(false)}
                            className="flex items-center gap-1 px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                        >
                            <X size={16} /> Cancel
                        </button>
                    ) : (
                        <button
                            onClick={() => setEditing(true)}
                            className="flex items-center gap-1 px-3 py-1 bg-cura-600 text-white rounded hover:bg-cura-700"
                        >
                            <Pencil size={16} /> Edit
                        </button>
                    )}
                </div>

                {/* Profile Section */}
                <div className="flex items-center gap-6 mb-6">
                    <img
                        src={doctor.profilePic}
                        alt="Doctor Profile"
                        className="w-24 h-24 rounded-full border shadow"
                    />
                    {editing ? (
                        <input
                            type="text"
                            className="border rounded p-2 w-full"
                            placeholder="Profile Image URL"
                            value={doctor.profilePic}
                            onChange={(e) =>
                                setDoctor((prev) => ({ ...prev, profilePic: e.target.value }))
                            }
                        />
                    ) : (
                        <p className="text-sm text-gray-600">Tap edit to change profile photo</p>
                    )}
                </div>

                {/* Editable Fields */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold">Full Name</label>
                        {editing ? (
                            <input
                                type="text"
                                className="border rounded p-2 w-full"
                                value={doctor.name}
                                onChange={(e) =>
                                    setDoctor((prev) => ({ ...prev, name: e.target.value }))
                                }
                            />
                        ) : (
                            <p>{doctor.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold">Specialty</label>
                        {editing ? (
                            <input
                                type="text"
                                className="border rounded p-2 w-full"
                                value={doctor.specialty}
                                onChange={(e) =>
                                    setDoctor((prev) => ({ ...prev, specialty: e.target.value }))
                                }
                            />
                        ) : (
                            <p>{doctor.specialty}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold">Contact Email</label>
                        {editing ? (
                            <input
                                type="email"
                                className="border rounded p-2 w-full"
                                value={doctor.contact}
                                onChange={(e) =>
                                    setDoctor((prev) => ({ ...prev, contact: e.target.value }))
                                }
                            />
                        ) : (
                            <p>{doctor.contact}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold">Phone</label>
                        {editing ? (
                            <input
                                type="text"
                                className="border rounded p-2 w-full"
                                value={doctor.phone}
                                onChange={(e) =>
                                    setDoctor((prev) => ({ ...prev, phone: e.target.value }))
                                }
                            />
                        ) : (
                            <p>{doctor.phone}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold">Bio</label>
                        {editing ? (
                            <textarea
                                className="border rounded p-2 w-full"
                                value={doctor.bio}
                                onChange={(e) =>
                                    setDoctor((prev) => ({ ...prev, bio: e.target.value }))
                                }
                            />
                        ) : (
                            <p>{doctor.bio}</p>
                        )}
                    </div>
                </div>

                {/* Degrees Section */}
                <div className="mt-6">
                    <h3 className="font-semibold mb-2">🎓 Degrees</h3>
                    <ul className="list-disc ml-6 text-gray-700">
                        {doctor.degrees.map((deg, idx) => (
                            <li key={idx} className="flex items-center justify-between">
                                {deg}
                                {editing && (
                                    <button
                                        className="text-red-500 text-xs"
                                        onClick={() => handleRemove("degrees", idx)}
                                    >
                                        Remove
                                    </button>
                                )}
                            </li>
                        ))}
                    </ul>
                    {editing && (
                        <div className="flex gap-2 mt-2">
                            <input
                                type="text"
                                placeholder="Add new degree"
                                value={newDegree}
                                onChange={(e) => setNewDegree(e.target.value)}
                                className="border rounded p-2 flex-1"
                            />
                            <button
                                onClick={() => handleAdd("degrees", newDegree, setNewDegree)}
                                className="px-3 py-2 bg-cura-600 text-white rounded"
                            >
                                <PlusCircle size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Skills Section */}
                <div className="mt-6">
                    <h3 className="font-semibold mb-2">💡 Skills</h3>
                    <ul className="list-disc ml-6 text-gray-700">
                        {doctor.skills.map((skill, idx) => (
                            <li key={idx} className="flex items-center justify-between">
                                {skill}
                                {editing && (
                                    <button
                                        className="text-red-500 text-xs"
                                        onClick={() => handleRemove("skills", idx)}
                                    >
                                        Remove
                                    </button>
                                )}
                            </li>
                        ))}
                    </ul>
                    {editing && (
                        <div className="flex gap-2 mt-2">
                            <input
                                type="text"
                                placeholder="Add new skill"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                className="border rounded p-2 flex-1"
                            />
                            <button
                                onClick={() => handleAdd("skills", newSkill, setNewSkill)}
                                className="px-3 py-2 bg-cura-600 text-white rounded"
                            >
                                <PlusCircle size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Experience Section */}
                <div className="mt-6">
                    <h3 className="font-semibold mb-2">🏥 Experience</h3>
                    <ul className="list-disc ml-6 text-gray-700">
                        {doctor.experience.map((exp, idx) => (
                            <li key={idx} className="flex items-center justify-between">
                                {exp}
                                {editing && (
                                    <button
                                        className="text-red-500 text-xs"
                                        onClick={() => handleRemove("experience", idx)}
                                    >
                                        Remove
                                    </button>
                                )}
                            </li>
                        ))}
                    </ul>
                    {editing && (
                        <div className="flex gap-2 mt-2">
                            <input
                                type="text"
                                placeholder="Add new experience"
                                value={newExp}
                                onChange={(e) => setNewExp(e.target.value)}
                                className="border rounded p-2 flex-1"
                            />
                            <button
                                onClick={() => handleAdd("experience", newExp, setNewExp)}
                                className="px-3 py-2 bg-cura-600 text-white rounded"
                            >
                                <PlusCircle size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {editing && (
                    <button
                        onClick={() => setEditing(false)}
                        className="mt-6 w-full flex items-center justify-center gap-2 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700"
                    >
                        <Save size={18} /> Save Changes
                    </button>
                )}

            </div>
            <br></br>
            <br></br>
            <br></br>
        </div>

    );
}
