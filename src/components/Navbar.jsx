import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);

    const handleLogOut = () => {
        logOut();
    };

    // Menu items
    const navLinks = (
        <>
            <li><NavLink to="/" className={({ isActive }) => isActive ? "font-bold text-blue-600" : ""}>Home</NavLink></li>
            {!user && (
                <>
                    <li><NavLink to="/login" className={({ isActive }) => isActive ? "font-bold text-blue-600" : ""}>Login</NavLink></li>
                    <li><NavLink to="/register" className={({ isActive }) => isActive ? "font-bold text-blue-600" : ""}>Register</NavLink></li>
                </>
            )}
            {user && (
                <>
                    <li><NavLink to={`/dashboard/${user.role}`} className={({ isActive }) => isActive ? "font-bold text-blue-600" : ""}>Dashboard</NavLink></li>
                </>
            )}
            <li>
                <a href="https://github.com/TanjilHasan-Himel/Micro-Task" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-neutral">
                    Join as Developer
                </a>
            </li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm px-4 lg:px-8">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        {navLinks}
                    </ul>
                </div>
                <Link to="/" className="text-xl font-bold flex items-center gap-2">
                    <img src="https://i.ibb.co/3M6h8y8/logo.png" alt="Logo" className="w-8 h-8 rounded-full" />
                    <span>MicroEarn</span>
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-4">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end gap-4">
                {user ? (
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-end">
                            <span className="font-semibold text-sm">{user.display_name}</span>
                            <span className="text-xs text-secondary">{user.coins} Coins</span>
                        </div>
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    <img alt="Profile" src={user.photo_url || "https://i.ibb.co/5GzXkwq/user.png"} />
                                </div>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                                <li>
                                    <span className="badge badge-primary">{user.role}</span>
                                </li>
                                <li><Link to={`/dashboard/${user.role}`}>Dashboard</Link></li>
                                <li><button onClick={handleLogOut}>Logout</button></li>
                            </ul>
                        </div>
                    </div>
                ) : (
                    <Link to="/login" className="btn btn-primary btn-sm">Join Now</Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;
