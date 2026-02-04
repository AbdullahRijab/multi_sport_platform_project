// src/pages/SportsHub.jsx
import React from "react";
import "../styles/sportshub.css";
import { useNavigate } from "react-router-dom";

const SportsHub = () => {
    const navigate = useNavigate();

    const sports = [
        { name: "Football", route: "/football" },
        { name: "Basketball", route: "/basketball" },
        { name: "Cricket", route: "/cricket" },
    ];

    return (
        <div className="sports-hub-container">
            <section className="sports-hub-header">
                <h1>Explore All Sports</h1>
                <p>Select a sport to view live scores, schedules, and analytics.</p>
            </section>

            <section className="sports-grid">
                {sports.map((sport) => (
                    <div
                        key={sport.name}
                        className="sports-grid-card"
                        onClick={() => navigate(sport.route)}
                    >
                        <h2>{sport.name}</h2>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default SportsHub;