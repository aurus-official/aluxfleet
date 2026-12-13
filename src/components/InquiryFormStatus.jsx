import "../styles/InquiryFormStatus.css";
import { useEffect, useRef } from "react";

export default function InquiryFormStatus({ status, onClose }) {
    const dialogRef = useRef(null);
    const isOpen = status !== "closed";

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();

        document.body.classList.toggle("no-scroll", isOpen);

        return () => {
            document.body.classList.remove("no-scroll");
        };
    }, [isOpen]);

    function handleCancel(event) {
        if (status === "sending") {
            event.preventDefault();
        }
    }

    return (
        <dialog
            className="dialog"
            ref={dialogRef}
            onClose={onClose}
            onCancel={handleCancel}
            aria-live="polite"
        >
            <div className="dialog-details-container">
                {status === "sending" && <p>Sending your message…</p>}
                {status === "success" && <p>Your message was sent successfully.</p>}
                {status === "error" && (
                    <p>Something went wrong. Please try again.</p>
                )}

                {status !== "sending" && (
                    <button className="close-button" type="button" onClick={onClose}>
                        Close
                    </button>
                )}
            </div>
        </dialog>
    );
}
