import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";

const PaymentHistory = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [payments, setPayments] = useState([]);

    useEffect(() => {
        const fetchPayments = async () => {
            try {
                const res = await axiosSecure.get(`/payments/${user.email}`);
                setPayments(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        if (user) fetchPayments();
    }, [user, axiosSecure]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Payment History</h2>
            <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Amount ($)</th>
                            <th>Coins Received</th>
                            <th>Transaction ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map(payment => (
                            <tr key={payment._id}>
                                <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
                                <td>${payment.amount}</td>
                                <td>{payment.coins}</td>
                                <td>{payment.transactionId}</td>
                            </tr>
                        ))}
                        {payments.length === 0 && <tr><td colSpan="4" className="text-center">No purchase history</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PaymentHistory;
