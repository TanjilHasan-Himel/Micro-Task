import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import Swal from "sweetalert2";

const WithdrawRequests = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        const fetchRequests = async () => {
            const res = await axiosSecure.get('/withdrawals/pending');
            setRequests(res.data);
        };
        if (user) fetchRequests();
    }, [user, axiosSecure]);

    const handleApprove = async (id) => {
        try {
            await axiosSecure.patch(`/admin/withdrawals/${id}`);
            setRequests(requests.filter(r => r._id !== id));
            Swal.fire('Approved!', 'Withdrawal request approved.', 'success');
        } catch (error) {
            Swal.fire('Error', error.response?.data?.message || 'Failed to approve', 'error');
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Withdrawal Requests</h2>
            <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Worker</th>
                            <th>Amount ($)</th>
                            <th>Coins</th>
                            <th>Payment Method</th>
                            <th>Account Num</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map(req => (
                            <tr key={req._id}>
                                <td>{req.worker_name}</td>
                                <td>${req.withdrawal_amount}</td>
                                <td>{req.withdrawal_coin}</td>
                                <td>{req.payment_system}</td>
                                <td>{req.account_number}</td>
                                <td>
                                    <button onClick={() => handleApprove(req._id)} className="btn btn-success btn-xs">Payment Success</button>
                                </td>
                            </tr>
                        ))}
                        {requests.length === 0 && <tr><td colSpan="6" className="text-center">No pending requests</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WithdrawRequests;
