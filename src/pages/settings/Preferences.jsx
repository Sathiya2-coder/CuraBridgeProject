import { useState } from "react";

export default function Preferences() {
  const [theme, setTheme] = useState("light");
  const [dashboard, setDashboard] = useState("doctor");
  const [language, setLanguage] = useState("english");

  const handleSave = () => {
    // Save to localStorage or backend
    alert(`Preferences Saved ✅\nTheme: ${theme}\nDashboard: ${dashboard}\nLanguage: ${language}`);
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Preferences</h2>

      {/* Theme Selection */}
      <div className="bg-white shadow-md rounded-xl p-4 space-y-2">
        <label className="text-lg font-medium">Choose Theme</label>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="light">🌞 Light</option>
          <option value="dark">🌙 Dark</option>
          <option value="system">💻 System Default</option>
        </select>
      </div>

      {/* Language Selection */}
      <div className="bg-white shadow-md rounded-xl p-4 space-y-2">
        <label className="text-lg font-medium">Language Preference</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="english">English</option>
          <option value="hindi">हिंदी (Hindi)</option>
          <option value="tamil">தமிழ் (Tamil)</option>
          <option value="telugu">తెలుగు (Telugu)</option>
          <option value="french">Français (French)</option>
        </select>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-cura-600 text-white rounded-lg hover:bg-cura-700"
        >
          Save Preferences
        </button>
      </div>

        <br />
        <br />
        <br />
        <br />

    </div>
  );
}
