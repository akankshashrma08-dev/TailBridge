
import { useEffect, useRef } from "react";

function Modal({ title, children, onClose }) {
    const closeButton = useRef(null);

    useEffect(() => {
        closeButton.current?.focus();

        function handleKey(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKey);

        return () => {
            window.removeEventListener("keydown", handleKey);
        };
    }, [onClose]);

    return (
        <div className="ce3-modal-overlay">
            <div
                className="ce3-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <div className="ce3-modal-header">
                    <h2 id="modal-title">{title}</h2>

                    <button
                        ref={closeButton}
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                {children}
            </div>
        </div>
    );
}

export default Modal;
