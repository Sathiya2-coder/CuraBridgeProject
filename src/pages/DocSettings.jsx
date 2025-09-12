import { Tab } from "@headlessui/react";
import DoctorLayout from "../layouts/DoctorLayout";
import { Bell, Lock, User, Settings, DollarSign, Cpu } from "lucide-react";

import Profile from "./settings/Profile";
import Security from "./settings/Security";
import Billing from "./settings/Billing";
import Preferences from "./settings/Preferences";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function DocSettings() {
  return (
    <DoctorLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-cura-700 mb-6">⚙️ Settings</h1>

        <Tab.Group>
          {/* Tab Buttons */}
          <Tab.List className="flex space-x-2 rounded-xl bg-cura-100 p-2">
            {[
              { name: "Profile", icon: <User size={18} /> },
              { name: "Security", icon: <Lock size={18} /> },
              { name: "Billing", icon: <DollarSign size={18} /> },
              { name: "Preferences", icon: <Settings size={18} /> }
            ].map((tab) => (
              <Tab
                key={tab.name}
                className={({ selected }) =>
                  classNames(
                    "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg",
                    selected
                      ? "bg-cura-600 text-white shadow"
                      : "text-cura-700 hover:bg-cura-200 hover:text-cura-900"
                  )
                }
              >
                {tab.icon} {tab.name}
              </Tab>
            ))}
          </Tab.List>

          {/* Tab Panels */}
          <Tab.Panels className="mt-4">
            <Tab.Panel><Profile /></Tab.Panel>
            <Tab.Panel><Security /></Tab.Panel>
            <Tab.Panel><Billing /></Tab.Panel>
            <Tab.Panel><Preferences /></Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </DoctorLayout>
  );
}
