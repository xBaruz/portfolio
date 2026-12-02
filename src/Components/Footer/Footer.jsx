import React, { useState, useEffect } from "react";
import "./Footer.css";
import { FaEnvelope, FaGithub, FaLinkedin, FaArrowUp, FaAdjust } from "react-icons/fa";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [isLight, setIsLight] = useState(() =>
        document.documentElement.classList.contains("bg-light")
    );

    useEffect(() => {
        const root = document.documentElement;
        const observer = new MutationObserver(() => {
            setIsLight(root.classList.contains("bg-light"));
        });
        observer.observe(root, { attributes: true, attributeFilter: ["class"] });
        return () => observer.disconnect();
    }, []);

    const toggleBackground = () => {
        document.documentElement.classList.toggle("bg-light");
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <h2 className="footer-logo">Bartłomiej Mazurkiewicz</h2>
                    <div className="footer-socials">
                        <a
                            href="mailto:mazurek321.93@wp.pl"
                            className="footer-icon-btn"
                            aria-label="Wyślij e-mail"
                        >
                            <FaEnvelope aria-hidden="true" />
                        </a>
                        <a
                            href="https://github.com/xBaruz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-icon-btn"
                            aria-label="Profil GitHub"
                        >
                            <FaGithub aria-hidden="true" />
                        </a>
                        <a
                            href="https://linkedin.com/in/xbaruz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-icon-btn"
                            aria-label="Profil LinkedIn"
                        >
                            <FaLinkedin aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="footer-divider" role="separator" />

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        &copy; {currentYear} Bartłomiej Mazurkiewicz
                    </p>
                    <div className="footer-actions">
                        <button
                            type="button"
                            onClick={toggleBackground}
                            className="footer-bg-toggle"
                            aria-label="Zmień jasność tła"
                            aria-pressed={isLight}
                            aria-describedby="footer-bg-tooltip"
                        >
                            <FaAdjust aria-hidden="true" />
                            <span
                                id="footer-bg-tooltip"
                                role="tooltip"
                                className="footer-tooltip"
                            >
                                Zmień jasność tła. Możesz to zrobić też, klikając w tło strony.
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="footer-scroll-top"
                            aria-label="Przewiń do góry"
                        >
                            <FaArrowUp aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;