import { useState } from "react";
import { Lock, Shield, Eye, EyeOff, Save } from "lucide-react";

export default function Security() {
    const [username, setUsername] = useState("dr.johndoe");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [twoFA, setTwoFA] = useState(false);
    const [showNewPass, setShowNewPass] = useState(false);
    const [showConfirmPass, setShowConfirmPass] = useState(false);

    const handleSave = () => {
        if (newPassword !== confirmPassword) {
            alert("❌ New password and confirm password do not match!");
            return;
        }
        // Here you’d call your backend API to update credentials
        alert("✅ Security settings updated successfully!");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    return (
        <div>
            <div className="rounded-lg bg-white p-6 shadow">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Shield size={20} className="text-cura-600" /> Security Settings
                </h2>

                {/* Change Username */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-1">Username</label>
                    <input
                        type="text"
                        className="border rounded p-2 w-full"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        This is your login username. Must be unique.
                    </p>
                </div>

                {/* Change Password */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-1">Old Password</label>
                    <input
                        type="password"
                        className="border rounded p-2 w-full"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-1">New Password</label>
                    <div className="relative">
                        <input
                            type={showNewPass ? "text" : "password"}
                            className="border rounded p-2 w-full pr-10"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            className="absolute right-2 top-2 text-gray-500"
                            onClick={() => setShowNewPass(!showNewPass)}
                        >
                            {showNewPass ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-semibold mb-1">
                        Confirm New Password
                    </label>
                    <div className="relative">
                        <input
                            type={showConfirmPass ? "text" : "password"}
                            className="border rounded p-2 w-full pr-10"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            className="absolute right-2 top-2 text-gray-500"
                            onClick={() => setShowConfirmPass(!showConfirmPass)}
                        >
                            {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="mb-6 flex items-center justify-between border p-3 rounded-lg">
                    <div>
                        <h3 className="font-semibold">Two-Factor Authentication (2FA)</h3>
                        <p className="text-sm text-gray-500">
                            Add an extra layer of security to your account.
                        </p>
                    </div>
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={twoFA}
                            onChange={() => setTwoFA(!twoFA)}
                            className="sr-only"
                        />
                        <div
                            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${twoFA ? "bg-cura-700" : "bg-gray-300"
                                }`}
                        >
                            <div
                                className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${twoFA ? "translate-x-6" : "translate-x-0"
                                    }`}
                            ></div>
                        </div>
                    </label>
                </div>

                {/* Account Recovery */}
                <div className="mb-6">
                    <h3 className="font-semibold mb-2">🔑 Account Recovery Options</h3>
                    <p className="text-sm text-gray-600">
                        You can set a backup email/phone for account recovery.
                    </p>
                    <input
                        type="email"
                        placeholder="Enter recovery email"
                        className="border rounded p-2 w-full mt-2"
                    />
                </div>

                <button
                    onClick={handleSave}
                    className="w-full flex items-center justify-center gap-2 bg-cura-600 text-white px-4 py-2 rounded-lg hover:bg-cura-700"
                >
                    <Save size={18} /> Save Security Changes
                </button>

            </div>

            <br />
            <br />
            <br />
            <br />

        </div>
    );
}
