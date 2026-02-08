import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-auto">
            <nav className="grid grid-flow-col gap-4">
                <Link to="/" className="link link-hover">About us</Link>
                <Link to="/" className="link link-hover">Contact</Link>
                <Link to="/" className="link link-hover">Jobs</Link>
                <Link to="/" className="link link-hover">Press kit</Link>
            </nav>
            <nav>
                <div className="grid grid-flow-col gap-4 text-2xl">
                    <a href="https://github.com/TanjilHasan-Himel" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                </div>
            </nav>
            <aside>
                <p>Copyright © {new Date().getFullYear()} - All right reserved by MicroEarn Industries Ltd</p>
                <p className="text-xs mt-2">Developed with ❤️ by Tanjil Hasan Himel</p>
            </aside>
        </footer>
    );
};

export default Footer;
