import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Stats from "../components/Stats";
import Services from "./Services";
import aboutImg from "../assets/about.jpg";
import Level from "../components/Level";

import { Square } from "lucide-react";
import tennisCourt from "../assets/tennis-court.png";


export default function AboutUs() {
    const stats = [
        {number: "12 000+", title: "Hours of play annually"},
        {number: "89%", title: "Player Retention Rate"},
        {number: "1200+", title: "Active Members"},
        {number: "125+", title: "AnnualTournaments"},
    ]
    const levels = [
        {level: "Beginner", balls: 10, number: 55},
        {level: "Intermediate", balls: 8, number: 40},
        {level: "Advanced", balls: 7, number: 35},
    ]
    return (
        <div className="about-us">
            <Hero />
            <div className="about-section" id="about">
                <h3 className="about-title">About Us</h3>
                <p className="about-description">At Horizon, we don't just play tennis – we live it. Since 2021, our club has been a home for players of all levels, from eager beginners to seasoned pros.</p>
            </div>
            <div className="about-features">
                <div className="feature-item">
                    <span className="feature-icon"><img src={tennisCourt} alt="Tennis Court" loading="lazy" decoding="async" height={30}/></span>
                    <p><span className="highlight">Professional hard courts</span> with tournament-grade lighting & climate control -- play in <span className="highlight">perfect conditions in any season</span></p>
                    <div className="game-mode-container">
                        <label className="switch">
                            <input type="checkbox" id="game" name="game" />
                            <span className="slider round"></span>
                        </label>
                        <label htmlFor="game">Game mode</label>
                    </div>
                </div>
                <div className="feature-image">
                    <img src={aboutImg} alt="About Us" loading="lazy" decoding="async" />
                    <p>Private & Group Lessons</p>
                </div>
                <div className="coaches-section">
                    <div className="coaches-info">
                        <span className="coaches-number">100+</span>
                        <p className="coaches-title">Pro Coaches</p>
                        <p className="coaches-description">Certified professionals ready to boost your game from first serve to tournament level</p>
                    </div>
                    <table>
                        {levels.map(level => <Level level={level.level} balls={level.balls} number={level.number} />)}       
                    </table>
                </div>
            </div>
            <div className="stats-section">
                <h3 className="stats-title">A few more facts about us in numbers</h3>
                <div className="stats">
                    {stats.map(stat => <Stats number={stat.number} title={stat.title} />)}
                </div>
            </div>
            <div id="services">
                <Services/>
            </div>
        </div>
    )
}