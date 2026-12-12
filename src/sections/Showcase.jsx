import "../styles/ShowcaseStyle.css";
import RollsRoyceModel from "../assets/rolls-royce.png";
import MaseratiModel from "../assets/maserati.png";
import FerrariModel from "../assets/ferrari.png";
import { useState } from "react";

export default function Showcase() {
    const [whomHovered, setWhomHovered] = useState("maserati");

    const handleMouseEnter = (id) => {
        if (id === "rolls-royce" || id === "ferrari") {
            setWhomHovered((_) => id);
            return;
        }
    }

    const handleMouseLeave = (id) => {
        if (id === "maserati") {
            return;
        }
        setWhomHovered((_) => "maserati");
    }

    return (
        <div className="showcase-container">
            <div className="showcase-details-container">
                <p className="showcase-subheader-1">OUR PREMIUM COLLECTION</p>
                <h1>EXCEPTIONAL VEHICLES.</h1>
                <h1 className="showcase-highlight">DISTINCTIVE EXPERIENCES.</h1>
                <p className="showcase-subheader-2">
                    A curated fleet of the world’s most prestigious automobiles,<br />designed for those who expect more.
                </p>
            </div>
            <div className="cars-container">
                <div onMouseEnter={() => handleMouseEnter("rolls-royce")} onMouseLeave={() => handleMouseLeave("rolls-royce")} id="rolls-royce" className="rolls-royce-container">
                    <img className="rolls-royce" src={RollsRoyceModel} alt="rolls-royce" />
                    <div className="rolls-royce-details-container">
                        <h2 className="title-1">Rolls-Royce</h2>
                        <p className="small-text st-1">LUXURY SEDAN</p>
                        <p className="description d-1">Timeless elegance and<br />distinguished presence.</p>
                    </div>
                </div>
                <div id="maserati" className={whomHovered != "maserati" ?
                    (whomHovered == "rolls-royce" ? "maserati-container maserati-container-small-left maserati-container-small" :
                        "maserati-container maserati-container-small-right maserati-container-small") : "maserati-container"}>
                    <img className="maserati" src={MaseratiModel} alt="maserati" />
                    <div className="maserati-details-container">
                        <h2 className="title-2">Maserati</h2>
                        <p className="small-text st-2">LUXURY SEDAN</p>
                        <p className="description d-2">Italian craftsmanship at its finest.<br />Performance meets sophistication.</p>
                    </div>
                </div>
                <div onMouseEnter={() => handleMouseEnter("ferrari")} onMouseLeave={() => handleMouseLeave("ferrari")} id="ferrari" className="ferrari-container">
                    <img className="ferrari" src={FerrariModel} alt="ferrari" />
                    <div className="ferrari-details-container">
                        <h2 className="title-3">Ferrari 812 GTS</h2>
                        <p className="small-text st-3">GRAND TOURER</p>
                        <p className="description d-3">Unleash the thrill of open-top<br />driving.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
