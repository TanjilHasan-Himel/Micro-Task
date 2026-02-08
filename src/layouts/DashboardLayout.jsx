import { useContext } from "react";
import { Link, Outlet, NavLink } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";
import {
    FaHome, FaTasks, FaList, FaUserFriends, FaMoneyBillWave,
    FaHistory, FaPlusCircle, FaUsersCog, FaClipboardList
} from "react-icons/fa";

const DashboardLayout = () => {
    const { user, logOut } = useContext(AuthContext);

    // Sidebar items based on role
    const workerLinks = (
        <>
            <li><NavLink to="/dashboard/worker"><FaHome /> Home</NavLink></li>
            <li><NavLink to="/dashboard/worker/tasklist"><FaList /> Task List</NavLink></li>
            <li><NavLink to="/dashboard/worker/submissions"><FaClipboardList /> My Submissions</NavLink></li>
            <li><NavLink to="/dashboard/worker/withdrawals"><FaMoneyBillWave /> Withdrawals</NavLink></li>
        </>
    );

    const buyerLinks = (
        <>
            <li><NavLink to="/dashboard/buyer"><FaHome /> Home</NavLink></li>
            <li><NavLink to="/dashboard/buyer/add-task"><FaPlusCircle /> Add New Tasks</NavLink></li>
            <li><NavLink to="/dashboard/buyer/my-tasks"><FaTasks /> My Tasks</NavLink></li>
            <li><NavLink to="/dashboard/buyer/purchase-coin"><FaMoneyBillWave /> Purchase Coin</NavLink></li>
            <li><NavLink to="/dashboard/buyer/payment-history"><FaHistory /> Payment History</NavLink></li>
        </>
    );

    const adminLinks = (
        <>
            <li><NavLink to="/dashboard/admin"><FaHome /> Home</NavLink></li>
            <li><NavLink to="/dashboard/admin/manage-users"><FaUserFriends /> Manage Users</NavLink></li>
            <li><NavLink to="/dashboard/admin/manage-tasks"><FaTasks /> Manage Tasks</NavLink></li>
            <li><NavLink to="/dashboard/admin/withdraw-requests"><FaMoneyBillWave /> Withdraw Requests</NavLink></li>
        </>
    );

    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col p-4 bg-base-200 min-h-screen">
                {/* Page content here */}
                <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden mb-4">Open Drawer</label>
                <Outlet />
            </div>
            <div className="drawer-side z-20">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-80 min-h-full bg-base-100 text-base-content flex flex-col justify-between">
                    {/* Sidebar content here */}
                    <div>
                        <div className="mb-6 px-4">
                            <Link to="/" className="text-2xl font-bold flex items-center gap-2">
                                <img src="https://i.ibb.co/3M6h8y8/logo.png" alt="Logo" className="w-8 h-8 rounded-full" />
                                <span>MicroEarn</span>
                            </Link>
                            <div className="mt-4 flex flex-col items-center">
                                <div className="avatar">
                                    <div className="w-24 rounded-full">
                                        <img src={user?.photo_url || "https://i.ibb.co/5GzXkwq/user.png"} alt="Profile" />
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold mt-2">{user?.display_name}</h3>
                                <div className="badge badge-secondary">{user?.role}</div>
                                <div className="badge badge-accent mt-1">{user?.coins} Coins</div>
                            </div>
                        </div>
                        <div className="divider"></div>

                        {user?.role === 'worker' && workerLinks}
                        {user?.role === 'buyer' && buyerLinks}
                        {user?.role === 'admin' && adminLinks}

                        <div className="divider"></div>
                        <li><NavLink to="/"><FaHome /> Main Home</NavLink></li>
                    </div>

                    <div className="mt-auto">
                        <li><button onClick={logOut} className="btn btn-error btn-outline btn-sm w-full">Logout</button></li>
                    </div>
                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;
