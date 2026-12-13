// Contact.jsx
import "../styles/ContactStyle.css";
import FacebookIcon from "../assets/facebook.svg";
import EmailIcon from "../assets/email.svg";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import InquiryFormStatus from "../components/InquiryFormStatus";

export default function Contact() {
    const [userDataInput, setUserDataInput] = useState({
        fname: "",
        email: "",
        message: "",
    });
    const [dialogStatus, setDialogStatus] = useState("closed");

    function handleChange(event) {
        const { id, value } = event.target;

        setUserDataInput((previous) => ({
            ...previous,
            [id]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (dialogStatus === "sending") return;

        const form = event.currentTarget;
        const data = new FormData(form);

        setDialogStatus("sending");

        try {
            await emailjs.send(
                "service_y7fatxu",
                "template_dsd49so",
                {
                    name: data.get("fname"),
                    email: data.get("email"),
                    message: data.get("message"),
                },
                { publicKey: "cylJvbYJLDBGi6fO7" }
            );

            form.reset();
            setUserDataInput({ fname: "", email: "", message: "" });
            setDialogStatus("success");
        } catch (error) {
            console.error("Failed to send inquiry:", error);
            setDialogStatus("error");
        }
    }

    return (
        <div className="contact-container">
            <div className="contact-details-container">
                <p className="contact-subheader-1">THE OPEN LINE</p>
                <h1>LET'S TALK</h1>
                <h1 className="contact-highlight">THE DETAILS.</h1>
                <p className="contact-subheader-2">
                    Have something in mind? Leave us a message or reach out
                    <br />
                    through your preferred channel. We’d be glad to hear from you.
                </p>

                <form className="fields-container">
                    <div className="name-container">
                        <label htmlFor="fname">FULL NAME</label>
                        <input
                            id="fname"
                            name="fname"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your full name"
                            value={userDataInput.fname}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="email-container">
                        <label htmlFor="email">EMAIL</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Enter your email address"
                            value={userDataInput.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="message-container">
                        <label htmlFor="message">MESSAGE</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Write your message..."
                            value={userDataInput.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        className="send-button"
                        type="button"
                        disabled={dialogStatus === "sending"}
                        onClick={() => setDialogStatus("success")}

                    >
                        SEND MESSAGE
                    </button>

                    <p className="contact-lastheader-1">
                        OR CONNECT WITH US DIRECTLY
                    </p>
                </form>

                <div className="social-container">
                    <div className="facebook-social">
                        <img src={FacebookIcon} alt="" />
                        <a href="#">Facebook</a>
                    </div>
                    <div className="email-social">
                        <img src={EmailIcon} alt="" />
                        <a href="mailto:info@aluxfleet.com.au">
                            info@aluxfleet.com.au
                        </a>
                    </div>
                </div>
            </div>

            <InquiryFormStatus
                status={dialogStatus}
                onClose={() => setDialogStatus("closed")}
            />
        </div>
    );
}

