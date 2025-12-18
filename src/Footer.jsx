import React from 'react';
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";

const Footer = () => {
  return (
    <>
    <footer className="footer">
        <div className="footer-content">
            <div className="footer-brand">
                <div className="brand-header">
                    <div className="logo">i</div>
                    <span className="brand-name">Insent</span>
                </div>
                <p className="brand-description">
                    The future of communication. Connect instantly, anywhere in the world.
                </p>
                <div className="social-links">
                    <a href="#" className="social-link" aria-label="Twitter">
                        <FaTwitter />
                    </a>
                    <a href="#" className="social-link" aria-label="Instagram">
                        <FaInstagram />
                    </a>
                    <a href="#" className="social-link" aria-label="LinkedIn">
                        <FaLinkedinIn />
                    </a>
                    <a href="#" className="social-link" aria-label="GitHub">
                        <FiGithub />
                    </a>
                </div>
            </div>

            <div className="footer-column">
                <h3>Product</h3>
                <ul className="footer-links">
                    <li><a href="#features">Features</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li><a href="#security">Security</a></li>
                    <li><a href="#roadmap">Roadmap</a></li>
                </ul>
            </div>

            <div className="footer-column">
                <h3>Company</h3>
                <ul className="footer-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#blog">Blog</a></li>
                    <li><a href="#careers">Careers</a></li>
                    <li><a href="#press">Press</a></li>
                </ul>
            </div>

            <div className="footer-column">
                <h3>Resources</h3>
                <ul className="footer-links">
                    <li><a href="#documentation">Documentation</a></li>
                    <li><a href="#help">Help Center</a></li>
                    <li><a href="#community">Community</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>

            <div className="footer-column">
                <h3>Legal</h3>
                <ul className="footer-links">
                    <li><a href="#privacy">Privacy</a></li>
                    <li><a href="#terms">Terms</a></li>
                    <li><a href="#cookie">Cookie Policy</a></li>
                    <li><a href="#gdpr">GDPR</a></li>
                </ul>
            </div>
        </div>

        <div className="footer-bottom">
            <p className="copyright">© 2024 Insent. All rights reserved.</p>
            <div className="status">
                <span className="status-dot"></span>
                <span>All systems operational</span>
            </div>
        </div>
    </footer>
    </>
  )
}

export default Footer
