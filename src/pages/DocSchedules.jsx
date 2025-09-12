import React, { useState, useEffect } from "react";
import { PlusCircle, CheckCircle2, XCircle } from "lucide-react";
import DoctorLayout from "../layouts/DoctorLayout";

const predefinedTasks = [
    "Morning Rounds",
    "Check Pharmacy Messages",
    "Attend Online Consults",
    "Patient Follow-ups",
    "Review Lab Reports",
];

export default function Schedules() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });
    const [newTask, setNewTask] = useState("");
    const [tab, setTab] = useState("today");

    // Insert predefined tasks for today if not present
    useEffect(() => {
        const today = new Date().toDateString();
        const hasPredefined = tasks.some(
            (t) => t.predefined && new Date(t.date).toDateString() === today
        );

        if (!hasPredefined) {
            const newPredefs = predefinedTasks.map((text) => ({
                id: Date.now() + Math.random(),
                text,
                date: new Date().toISOString(),
                completed: false,
                predefined: true,
            }));
            setTasks((prev) => [...prev, ...newPredefs]);
        }
    }, []); // run once on mount

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = () => {
        if (!newTask.trim()) return;
        setTasks([
            ...tasks,
            {
                id: Date.now(),
                text: newTask,
                date: new Date().toISOString(),
                completed: false,
                predefined: false,
            },
        ]);
        setNewTask("");
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    };

    const isToday = (date) => {
        const d = new Date(date);
        const now = new Date();
        return (
            d.getDate() === now.getDate() &&
            d.getMonth() === now.getMonth() &&
            d.getFullYear() === now.getFullYear()
        );
    };

    const isYesterday = (date) => {
        const d = new Date(date);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return (
            d.getDate() === yesterday.getDate() &&
            d.getMonth() === yesterday.getMonth() &&
            d.getFullYear() === yesterday.getFullYear()
        );
    };

    const todayTasks = tasks.filter((t) => isToday(t.date));
    const yesterdayTasks = tasks.filter((t) => isYesterday(t.date));

    const displayedTasks =
        tab === "today" ? todayTasks : tab === "yesterday" ? yesterdayTasks : tasks;

    return (
        <DoctorLayout>
            <div className="min-h-screen">
                <h1 className="text-3xl font-bold text-center text-cura-700 mb-6">
                    Schedules
                </h1>

                {/* Input box */}
                <div className="flex gap-2 max-w-xl mx-auto mb-6">
                    <input
                        type="text"
                        placeholder="Add a new schedule..."
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addTask()}
                        className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cura-400"
                    />
                    <button
                        onClick={addTask}
                        className="flex items-center gap-1 bg-cura-600 hover:bg-cura-700 text-white px-4 py-2 rounded-lg"
                    >
                        <PlusCircle size={18} /> Add
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-6">
                    {["today", "yesterday", "all"].map((val) => (
                        <button
                            key={val}
                            onClick={() => setTab(val)}
                            className={`px-4 py-2 rounded-lg font-medium ${tab === val
                                    ? "bg-cura-600 text-white"
                                    : "bg-white border hover:bg-gray-100"
                                }`}
                        >
                            {val.charAt(0).toUpperCase() + val.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Task List */}
                <div className="max-w-3xl mx-auto space-y-3">
                    {displayedTasks.length === 0 ? (
                        <p className="text-center text-gray-500">
                            No schedules found
                        </p>
                    ) : (
                        displayedTasks.map((task) => (
                            <div
                                key={task.id}
                                className={`flex items-center justify-between p-4 rounded-xl shadow ${task.completed
                                        ? "bg-green-50 border border-cura-400"
                                        : "bg-white border"
                                    }`}
                                >
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => toggleTask(task.id)}
                                        className="w-5 h-5"
                                    />
                                    <span
                                        className={`text-lg ${task.completed
                                                ? "line-through text-gray-400"
                                                : "text-gray-800"
                                            }`}
                                    >
                                        {task.text}{" "}
                                        {task.predefined && (
                                            <span className="ml-2 text-xs text-cura-500 font-semibold">
                                                (Daily)
                                            </span>
                                        )}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    {task.completed ? (
                                        <CheckCircle2 className="text-cura-600" size={18} />
                                    ) : (
                                        <XCircle className="text-red-500" size={18} />
                                    )}
                                    {new Date(task.date).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </div>
                            </div>
                        ))
                    )}
                </div>
                
                <br></br>
                <br></br>
                <br></br>
                <br></br>

            </div>
        </DoctorLayout>
    );
}
