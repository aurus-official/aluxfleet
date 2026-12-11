import "../styles/HeroStyle.css";
import Logo from "../assets/logo.svg";
import HeroSectionCar from "../assets/hero-section-car.png";

export default function Hero() {
    return (
        <div className="hero-container">
            <div className="header-container">
                <img src={Logo} alt="logo" />
                <ul className="header-menu-container">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#fleet">Our Fleet</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#whyalux">Why ALuxFleet</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                <div className="header-button-container">
                    <button type="button">Follow Us</button>
                </div>
            </div>
            <div className="hero-sub-container">
                <div className="hero-details-container">
                    <p className="hero-subheader-1">PREMIUM CAR RENTAL</p>
                    <h1>EXPERIENCE</h1>
                    <h1 className="hero-highlight">LUXURY</h1>
                    <h1>IN MOTION.</h1>
                    <p className="hero-subheader-2">Discover a curated collection of premium vehicles<br />designed for journeys that matter.</p>
                    <div className="hero-button-container">
                        <button className="hero-button-1" type="button">EXPLORE THE FLEET</button>
                        <button className="hero-button-2" type="button">INQUIRE NOW</button>
                    </div>
                </div>
            </div>
            <img className="hero-car" src={HeroSectionCar} alt="car" />
        </div>
    );
}
