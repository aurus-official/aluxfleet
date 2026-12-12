import "../styles/ServiceStyle.css"
import WeddingBG from "../assets/wedding-bg.png"
import TravelBG from "../assets/travel-bg.png"
import BusinessBG from "../assets/business-bg.png"
import JetBG from "../assets/jet-bg.png"
import YachtBG from "../assets/boat-bg.png"

import WeddingLogo from "../assets/wedding.svg";
import AirplaneLogo from "../assets/airplane.svg";
import BusinessLogo from "../assets/business.svg";
import JetLogo from "../assets/jet.svg";
import YachtLogo from "../assets/yacht.svg";

export default function Service() {
    return (
        <div className="service-container">
            <div className="service-details-container">
                <p className="service-subheader-1">OUR SERVICES</p>
                <h1>PREMIUM SERVICES</h1>
                <h1 className="service-highlight">EXCLUSIVE SERVICES, TAILORED FOR YOU.</h1>
                <p className="service-subheader-2">
                    From life's important moments to extraordinary journeys,<br />our premium services are designed to deliver unmatched luxury and convenience.
                </p>
            </div>
            <div className="tiles-container">
                <div className="container-1 cont">
                    <img src={WeddingBG} alt="wedding" />
                    <div className="container-1-details cd">
                        <img src={WeddingLogo} alt="logo" />
                        <h1>WEDDING CARS</h1>
                        <p>Arrive in elegance<br />on your special day.</p>
                    </div>
                </div>
                <div className="container-2 cont">
                    <img src={TravelBG} alt="wedding" />
                    <div className="container-2-details cd">
                        <img src={AirplaneLogo} alt="logo" />
                        <h1>AIRPORT TRANSFERS</h1>
                        <p>Travel in comfort,<br />from door to runway.</p>
                    </div>
                </div>
                <div className="container-3 cont">
                    <img src={BusinessBG} alt="wedding" />
                    <div className="container-3-details cd">
                        <img src={BusinessLogo} alt="logo" />
                        <h1>CORPORATE EVENTS</h1>
                        <p>Make a lasting impression<br />with premium travel.</p>
                    </div>
                </div>
                <div className="container-4 cont">
                    <img src={JetBG} alt="wedding" />
                    <div className="container-4-details cd">
                        <img src={JetLogo} alt="logo" />
                        <h1>PRIVATE JETS</h1>
                        <p>Fly in luxury,<br />arrive in style.</p>
                    </div>
                </div>
                <div className="container-5 cont">
                    <img src={YachtBG} alt="wedding" />
                    <div className="container-5-details cd">
                        <img src={YachtLogo} alt="logo" />
                        <h1>LUXURY YACHTS</h1>
                        <p>Sail in sophistication<br />across Australia.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
