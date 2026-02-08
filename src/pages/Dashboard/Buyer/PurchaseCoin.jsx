import { useContext } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { toast } from "react-toastify";

const PurchaseCoin = () => {
    const { user, axiosSecure } = useContext(AuthContext);

    const packages = [
        { coins: 10, price: 1 },
        { coins: 150, price: 10 },
        { coins: 500, price: 20 },
        { coins: 1000, price: 35 },
    ];

    const handlePurchase = async (pkg) => {
        // Simulate Payment
        if (!confirm(`Proceed to pay $${pkg.price} for ${pkg.coins} coins?`)) return;

        try {
            // In a real app, redirection to Stripe Checkout or opening a Modal with Elements
            // Here we just hit the save-payment endpoint simulating a success
            const paymentData = {
                email: user.email,
                amount: pkg.price,
                coins: pkg.coins,
                transactionId: `TXN_${Date.now()}`
            };

            await axiosSecure.post('/payments/save-payment', paymentData);
            toast.success(`Successfully purchased ${pkg.coins} coins!`);
            // Ideally update user context or force refresh
            // user.coins += pkg.coins; // Would require setUser logic in AuthProvider or refetch
        } catch (error) {
            toast.error("Purchase failed");
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-center">Purchase Coins</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {packages.map((pkg, index) => (
                    <div key={index} className="card bg-base-100 shadow-xl border border-primary hover:bg-base-200 cursor-pointer" onClick={() => handlePurchase(pkg)}>
                        <div className="card-body items-center text-center">
                            <h2 className="card-title text-4xl font-bold">{pkg.coins} Coins</h2>
                            <p className="text-2xl text-secondary">= ${pkg.price}</p>
                            <div className="card-actions mt-4">
                                <button className="btn btn-primary btn-wide">Buy Now</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PurchaseCoin;
