import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-root">
            {/* ===== Top Navigation Bar ===== */}
            <header className="navbar">
                <div className="nav-inner">
                    <div
                        className="brand"
                        onClick={() => navigate("/")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/") : null)}
                        aria-label="Multi-Sport Platform Home"
                    >
                        Multi‑Sport Platform
                    </div>

                    <nav className="links">
                        <NavLink to="/" end className="nav-link">
                            Home
                        </NavLink>
                        <NavLink to="/sports" className="nav-link">
                            Sports
                        </NavLink>
                        <NavLink to="/predictions" className="nav-link">
                            Predictions
                        </NavLink>
                        <NavLink to="/statistics" className="nav-link">
                            Statistics
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="home-container">
                {/* ===== Hero ===== */}
                <section className="hero">
                    <h1>Welcome to Multi‑Sport Platform</h1>
                    <p>
                        Real‑time statistics and predictive analytics for Football, Basketball, and Cricket
                    </p>
                </section>

                {/* ===== Sports Cards ===== */}
                <section className="sports-section" aria-labelledby="sports-heading">
                    <h2 id="sports-heading" className="visually-hidden">Sports</h2>

                    <div
                        className="sport-card"
                        role="button"
                        tabIndex={0}
                        onClick={() => navigate("/football")}
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/football") : null)}
                        aria-label="Go to Football"
                    >
                        <div className="icon">⚽️</div>
                        <h3>Football</h3>
                        <p>Live scores and statistics</p>
                    </div>

                    <div
                        className="sport-card"
                        role="button"
                        tabIndex={0}
                        onClick={() => navigate("/basketball")}
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/basketball") : null)}
                        aria-label="Go to Basketball"
                    >
                        <div className="icon">🏀</div>
                        <h3>Basketball</h3>
                        <p>Live scores and statistics</p>
                    </div>

                    <div
                        className="sport-card"
                        role="button"
                        tabIndex={0}
                        onClick={() => navigate("/cricket")}
                        onKeyDown={(e) => (e.key === "Enter" ? navigate("/cricket") : null)}
                        aria-label="Go to Cricket"
                    >
                        <div className="icon">🏏</div>
                        <h3>Cricket</h3>
                        <p>Live scores and statistics</p>
                    </div>
                </section>

                {/* ===== Key Features ===== */}
                <section className="features" aria-labelledby="features-heading">
                    <h2 id="features-heading">Key Features</h2>

                    <div className="feature-grid">
                        <div className="feature-card">
                            <h4>Live Updates</h4>
                            <p>Real‑time score updates without page refresh</p>
                        </div>
                        <div className="feature-card">
                            <h4>Predictive Analysis</h4>
                            <p>Win probability and performance predictions</p>
                        </div>
                        <div className="feature-card">
                            <h4>Historical Data</h4>
                            <p>Access to match and player statistics</p>
                        </div>
                        <div className="feature-card">
                            <h4>Data Visualization</h4>
                            <p>Interactive charts and dashboards</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;