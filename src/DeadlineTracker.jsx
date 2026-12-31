import React, { useState, useMemo } from "react";
import { CalendarDays, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default function DeadlineTracker({ opportunities = [] }) {
    const [filter, setFilter] = useState("All");

    const [completed, setCompleted] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("opporhub_completed") || "[]");
        } catch {
            return [];
        }
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlines = useMemo(() => {
        return opportunities
            .filter((item) => {
                if (!item.deadline || item.deadline === "Check Official Website") {
                    return false;
                }

                const date = new Date(item.deadline);
                return !Number.isNaN(date.getTime());
            })
            .map((item) => {
                const date = new Date(item.deadline);
                date.setHours(0, 0, 0, 0);

                const daysLeft = Math.ceil(
                    (date.getTime() - today.getTime()) / 86400000
                );

                return { ...item, daysLeft };
            })
            .sort((a, b) => a.daysLeft - b.daysLeft);
    }, [opportunities]);

    const toggleCompleted = (id) => {
        const updated = completed.includes(id)
            ? completed.filter((item) => item !== id)
            : [...completed, id];

        setCompleted(updated);
        localStorage.setItem("opporhub_completed", JSON.stringify(updated));
    };

    const filtered = deadlines.filter((item) => {
        if (filter === "Upcoming") {
            return item.daysLeft >= 0 && !completed.includes(item.id);
        }

        if (filter === "Overdue") {
            return item.daysLeft < 0 && !completed.includes(item.id);
        }

        if (filter === "Completed") {
            return completed.includes(item.id);
        }

        return true;
    });

    return (
        <div className="deadline-page">
            <div className="deadline-heading">
                <div>
                    <span className="deadline-label">STAY ORGANIZED</span>
                    <h2>Deadline Tracker</h2>
                    <p>Keep track of important opportunity application dates.</p>
                </div>

                <div className="deadline-heading-icon">
                    <CalendarDays size={27} />
                </div>
            </div>

            <div className="deadline-stats">
                <div className="deadline-stat">
                    <CalendarDays />
                    <div>
                        <h3>{deadlines.length}</h3>
                        <p>Total deadlines</p>
                    </div>
                </div>

                <div className="deadline-stat">
                    <Clock />
                    <div>
                        <h3>
                            {deadlines.filter(
                                (item) => item.daysLeft >= 0 && !completed.includes(item.id)
                            ).length}
                        </h3>
                        <p>Upcoming</p>
                    </div>
                </div>

                <div className="deadline-stat">
                    <AlertCircle />
                    <div>
                        <h3>
                            {deadlines.filter(
                                (item) => item.daysLeft < 0 && !completed.includes(item.id)
                            ).length}
                        </h3>
                        <p>Overdue</p>
                    </div>
                </div>

                <div className="deadline-stat">
                    <CheckCircle2 />
                    <div>
                        <h3>{completed.length}</h3>
                        <p>Completed</p>
                    </div>
                </div>
            </div>

            <div className="deadline-list-container">
                <div className="deadline-list-heading">
                    <h3>Your Deadlines</h3>

                    <div className="deadline-filters">
                        {["All", "Upcoming", "Overdue", "Completed"].map((item) => (
                            <button
                                key={item}
                                className={filter === item ? "deadline-filter active" : "deadline-filter"}
                                onClick={() => setFilter(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {filtered.length === 0 ? (
                    <div className="deadline-empty">
                        <CalendarDays size={35} />
                        <h3>No deadlines found</h3>
                        <p>
                            Opportunities with valid application dates will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="deadline-list">
                        {filtered.map((item) => (
                            <div className="deadline-item" key={item.id}>
                                <div className="deadline-item-icon">
                                    <CalendarDays size={21} />
                                </div>

                                <div className="deadline-item-info">
                                    <h4>{item.title}</h4>
                                    <p>{item.company}</p>
                                    <span>
                                        Deadline:{" "}
                                        {new Date(item.deadline).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </span>
                                </div>

                                <div className="deadline-item-action">
                                    <span
                                        className={`deadline-status ${completed.includes(item.id)
                                                ? "completed"
                                                : item.daysLeft < 0
                                                    ? "overdue"
                                                    : item.daysLeft <= 7
                                                        ? "urgent"
                                                        : "upcoming"
                                            }`}
                                    >
                                        {completed.includes(item.id)
                                            ? "Completed"
                                            : item.daysLeft < 0
                                                ? `${Math.abs(item.daysLeft)} days overdue`
                                                : item.daysLeft === 0
                                                    ? "Due today"
                                                    : `${item.daysLeft} days left`}
                                    </span>

                                    <button
                                        className="deadline-complete-button"
                                        onClick={() => toggleCompleted(item.id)}
                                    >
                                        {completed.includes(item.id)
                                            ? "Undo"
                                            : "Mark completed"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <p className="deadline-note">
                Note: Only opportunities with valid deadline dates are displayed.
                Always verify deadlines on the official website.
            </p>
        </div>
    );
}