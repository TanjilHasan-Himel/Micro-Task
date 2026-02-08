import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { FaUsers, FaUserTie, FaCoins, FaMoneyCheckAlt } from "react-icons/fa";

const AdminHome = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalWorkers: 0,
        totalBuyers: 0,
        totalAvailableCoins: 0,
        totalPayments: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axiosSecure.get('/admin/stats');
                setStats(res.data);
            } catch (error) {
                console.error("Failed to fetch admin stats", error);
            }
        };
        if (user) fetchStats();
    }, [user, axiosSecure]);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-primary">
                        <FaUsers className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Workers</div>
                    <div className="stat-value text-primary">{stats.totalWorkers}</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-secondary">
                        <FaUserTie className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Buyers</div>
                    <div className="stat-value text-secondary">{stats.totalBuyers}</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-warning">
                        <FaCoins className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Coins</div>
                    <div className="stat-value text-warning">{stats.totalAvailableCoins}</div>
                    <div className="stat-desc">In circulation</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-success">
                        <FaMoneyCheckAlt className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Payments</div>
                    <div className="stat-value text-success">${stats.totalPayments}</div>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;
