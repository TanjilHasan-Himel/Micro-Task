import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";

const MySubmissions = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [submissions, setSubmissions] = useState([]);

    // Pagination (Simple client side for now as per "Add Pagination on My Submission Page for Worker")
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const res = await axiosSecure.get(`/submissions/my-submissions/${user.email}`);
                setSubmissions(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        if (user) fetchSubmissions();
    }, [user, axiosSecure]);

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = submissions.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(submissions.length / itemsPerPage);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">My Submissions</h2>
            <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Task Title</th>
                            <th>Buyer Name</th>
                            <th>Payable Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentItems.map(sub => (
                            <tr key={sub._id}>
                                <td>{sub.task_title}</td>
                                <td>{sub.buyer_name}</td>
                                <td>{sub.payable_amount}</td>
                                <td>
                                    <span className={`badge ${sub.status === 'approved' ? 'badge-success' : sub.status === 'rejected' ? 'badge-error' : 'badge-warning'}`}>
                                        {sub.status}
                                    </span>
                                </td>
                                <td>{new Date(sub.current_date).toLocaleDateString()}</td>
                            </tr>
                        ))}
                        {submissions.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center">No submissions yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            <div className="join mt-4 flex justify-center">
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        className={`join-item btn ${currentPage === i + 1 ? 'btn-active' : ''}`}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MySubmissions;
