import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { FaTasks, FaUserClock, FaWallet } from "react-icons/fa";
import { toast } from "react-toastify";

const BuyerHome = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalTasks: 0,
        pendingWorkers: 0,
        totalPaid: 0
    });
    const [submissions, setSubmissions] = useState([]);

    // Fetch stats and submissions
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch stats logic...
                const tasksRes = await axiosSecure.get(`/tasks/my-tasks/${user.email}`);
                const tasks = tasksRes.data;
                const totalTasks = tasks.length;
                const pendingWorkers = tasks.reduce((sum, task) => sum + task.required_workers, 0);

                const paymentsRes = await axiosSecure.get(`/payments/${user.email}`);
                const totalPaid = paymentsRes.data.reduce((sum, p) => sum + p.amount, 0);

                setStats({ totalTasks, pendingWorkers, totalPaid });

                // Fetch submissions
                const subRes = await axiosSecure.get(`/submissions/buyer-submissions/${user.email}`);
                setSubmissions(subRes.data);

            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        if (user) fetchData();
    }, [user, axiosSecure]);

    const handleReview = async (id, status) => {
        try {
            await axiosSecure.patch(`/submissions/${id}`, { status });
            toast.success(`Submission ${status}`);
            setSubmissions(submissions.filter(s => s._id !== id));
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    const handleViewSubmission = (submission) => {
        // Show modal
        document.getElementById(`modal_${submission._id}`).showModal();
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Buyer Dashboard - {user?.display_name}</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-secondary">
                        <FaTasks className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Tasks</div>
                    <div className="stat-value text-secondary">{stats.totalTasks}</div>
                    <div className="stat-desc">Posted by you</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-accent">
                        <FaUserClock className="text-3xl" />
                    </div>
                    <div className="stat-title">Pending Workers</div>
                    <div className="stat-value text-accent">{stats.pendingWorkers}</div>
                    <div className="stat-desc">Workers needed</div>
                </div>

                <div className="stat bg-base-100 shadow-xl rounded-box">
                    <div className="stat-figure text-warning">
                        <FaWallet className="text-3xl" />
                    </div>
                    <div className="stat-title">Total Paid</div>
                    <div className="stat-value text-warning">${stats.totalPaid}</div>
                    <div className="stat-desc">Total investment</div>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold mb-4">Tasks To Review</h3>
                <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Worker</th>
                                <th>Task</th>
                                <th>Amount</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {submissions.map(sub => (
                                <tr key={sub._id}>
                                    <td>{sub.worker_name}</td>
                                    <td>{sub.task_title}</td>
                                    <td>{sub.payable_amount}</td>
                                    <td className="flex gap-2">
                                        <button onClick={() => handleViewSubmission(sub)} className="btn btn-xs btn-info">View</button>
                                        <button onClick={() => handleReview(sub._id, 'approved')} className="btn btn-xs btn-success">Approve</button>
                                        <button onClick={() => handleReview(sub._id, 'rejected')} className="btn btn-xs btn-error">Reject</button>

                                        {/* Modal */}
                                        <dialog id={`modal_${sub._id}`} className="modal">
                                            <div className="modal-box">
                                                <h3 className="font-bold text-lg">Submission Details</h3>
                                                <p className="py-4">{sub.submission_details}</p>
                                                <div className="modal-action">
                                                    <form method="dialog">
                                                        <button className="btn">Close</button>
                                                    </form>
                                                </div>
                                            </div>
                                        </dialog>
                                    </td>
                                </tr>
                            ))}
                            {submissions.length === 0 && <tr><td colSpan="4" className="text-center">No pending submissions</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BuyerHome;
