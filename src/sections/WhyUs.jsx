import "../styles/WhyUsStyle.css";
import CheckIcon from "../assets/check.svg";
import BellIcon from "../assets/bell.svg";
import DiamondIcon from "../assets/diamond.svg";
import ClockIcon from "../assets/clock.svg";

export default function WhyUs() {
    return (
        <div className="whyus-container">
            <div className="whyus-details-container">
                <p className="whyus-subheader-1">THE ALUXFLEET DIFFERENCE</p>
                <h1>THE ART OF</h1>
                <h1 className="whyus-highlight">EXCEPTIONAL<br /> SERVICE.</h1>
                <p className="whyus-subheader-2">More than luxury transportation. A commitment to excellence<br />in every journey, every detail, and every experience.</p>
                <div className="items-container top-container">
                    <div className="item-container ">
                        <img src={CheckIcon} alt="check" />
                        <div className="line-spacer"></div>
                        <div className="text-container">
                            <h3>Premium Standards</h3>
                            <p>Carefully selected vehicles and trusted partners,<br />ensuring exceptional quality at every step.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="items-container">
                    <div className="item-container">
                        <img src={BellIcon} alt="check" />
                        <div className="line-spacer"></div>
                        <div className="text-container">
                            <h3>Personalised Services</h3>
                            <p>Tailored experiences designed around your<br />preferences, schedule, and expectations.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="items-container">
                    <div className="item-container">
                        <img src={DiamondIcon} alt="check" />
                        <div className="line-spacer"></div>
                        <div className="text-container">
                            <h3>Exclusive Access</h3>
                            <p>Access to exceptional vehicles, private aviation,<br />and luxury yacht experiences.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="items-container">
                    <div className="item-container">
                        <img src={ClockIcon} alt="check" />
                        <div className="line-spacer"></div>
                        <div className="text-container">
                            <h3>Seemless Experiences</h3>
                            <p>From your first enquiry to your final destination,<br />every detail is handled with care.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
