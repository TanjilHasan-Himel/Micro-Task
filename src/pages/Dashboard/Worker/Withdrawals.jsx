import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { toast } from "react-toastify";

const Withdrawals = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [withdrawAmount, setWithdrawAmount] = useState(0); // Coin amount
    const [dollarAmount, setDollarAmount] = useState(0);

    const handleCoinChange = (e) => {
        const coins = parseInt(e.target.value) || 0;
        setWithdrawAmount(coins);
        setDollarAmount(coins / 20); // 20 Coins = 1 Dollar
    };

    const maxWithdraw = Math.floor(user?.coins / 20) * 20; // Maximum coins divisible by 20 ?? Or just max coins.
    // Requirement: "Users can withdraw when they have a minimum of 200 coins"
    // Requirement logic: "Withdraw_amount ($)... 20 coins = 1 dollar"

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (withdrawAmount < 200) {
            toast.error("Minimum withdrawal is 200 coins");
            return;
        }
        if (withdrawAmount > user.coins) {
            toast.error("Insufficient coins");
            return;
        }

        const form = e.target;
        const account_number = form.account_number.value;
        const payment_system = form.payment_system.value;

        const withdrawalData = {
            worker_email: user.email,
            worker_name: user.display_name,
            withdrawal_coin: withdrawAmount,
            withdrawal_amount: dollarAmount,
            payment_system,
            account_number
        };

        try {
            await axiosSecure.post('/withdrawals', withdrawalData);
            toast.success("Withdrawal Request Sent");
            form.reset();
            setWithdrawAmount(0);
            setDollarAmount(0);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to request withdrawal");
        }
    };

    return (
        <div className="card bg-base-100 shadow-xl max-w-lg mx-auto">
            <div className="card-body">
                <h2 className="card-title text-2xl mb-4">Withdraw Earnings</h2>
                <div className="stats shadow mb-6">
                    <div className="stat">
                        <div className="stat-title">Available Coins</div>
                        <div className="stat-value text-primary">{user?.coins}</div>
                        <div className="stat-desc">Can withdraw: ${(user?.coins / 20).toFixed(2)}</div>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Coins to Withdraw (Min 200)</span>
                        </label>
                        <input
                            type="number"
                            className="input input-bordered"
                            value={withdrawAmount}
                            onChange={handleCoinChange}
                            min="200"
                            max={user?.coins}
                            required
                        />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Amount in Dollars ($)</span>
                        </label>
                        <input type="text" className="input input-bordered" value={dollarAmount.toFixed(2)} readOnly />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Select Payment System</span>
                        </label>
                        <select name="payment_system" className="select select-bordered" required>
                            <option value="Stripe">Stripe</option>
                            <option value="Bkash">Bkash</option>
                            <option value="Rocket">Rocket</option>
                            <option value="Nagad">Nagad</option>
                        </select>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Account Number</span>
                        </label>
                        <input type="text" name="account_number" className="input input-bordered" required />
                    </div>

                    <div className="form-control mt-6">
                        {user?.coins >= 200 ? (
                            <button className="btn btn-primary">Withdraw</button>
                        ) : (
                            <button className="btn btn-disabled" disabled>Insufficient Coins</button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Withdrawals;
