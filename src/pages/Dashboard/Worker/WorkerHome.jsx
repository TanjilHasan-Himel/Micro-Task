import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { FaClipboardList, FaClock, FaDollarSign } from "react-icons/fa";

const WorkerHome = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalSubmissions: 0,
        totalPending: 0,
        totalEarnings: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch stats from backend using existing routes or a aggregated stats endpoint? 
                // For now, let's fetch submissions and calculate on client side to save backend work for now,
                // OR create a worker-stats endpoint. Client-side calc for "build whole thing" speed if dataset small.
                // Better: Create endpoint later. For now, let's fetch my-submissions
                const res = await axiosSecure.get(`/submissions/my-submissions/${user.email}`);
                const submissions = res.data;

                const totalSubmissions = submissions.length;
                const totalPending = submissions.filter(s => s.status === 'pending').length;
                const totalEarnings = submissions
                    .filter(s => s.status === 'approved')
                    .reduce((sum, s) => sum + s.payable_amount, 0);

                setStats({ totalSubmissions, totalPending, totalEarnings });
            } catch (error) {
                console.error("Failed to fetch stats", error);
            }
        };
        if (user) fetchStats();
    }, [user, axiosSecure]);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Welcome back, {user?.display_name}!</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-secondary">
                        <FaClipboardList className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Submissions</div>
                    <div className="stat-value text-secondary">{stats.totalSubmissions}</div>
                    <div className="stat-desc">Tasks submitted</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-primary">
                        <FaClock className="text-3xl" />
                    </div>
                    <div className="stat-title">Pending Submissions</div>
                    <div className="stat-value text-primary">{stats.totalPending}</div>
                    <div className="stat-desc">Waiting for review</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-success">
                        <FaDollarSign className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Earnings</div>
                    <div className="stat-value text-success">{stats.totalEarnings}</div>
                    <div className="stat-desc">Coins earned</div>
                </div>
            </div>
        </div>
    );
};

export default WorkerHome;
