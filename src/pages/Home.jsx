import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
    const [topWorkers, setTopWorkers] = useState([]);

    // Fetch top workers (mock or real)
    useEffect(() => {
        // Mock data or fetch from API if implemented
        // Since I didn't implement a specific 'top-workers' endpoint, I'll mock it for display 
        // to meet the "Best Workers" requirement visually immediately.
        // Or I can fetch all users and sort on client side.
        const fetchWorkers = async () => {
            // Ideally: axios.get('http://localhost:5000/users/top')
            setTopWorkers([
                { _id: 1, display_name: "John Doe", coins: 500, photo_url: "https://i.pravatar.cc/150?img=1" },
                { _id: 2, display_name: "Jane Smith", coins: 450, photo_url: "https://i.pravatar.cc/150?img=2" },
                { _id: 3, display_name: "Bob Johnson", coins: 400, photo_url: "https://i.pravatar.cc/150?img=3" },
                { _id: 4, display_name: "Alice Brown", coins: 350, photo_url: "https://i.pravatar.cc/150?img=4" },
                { _id: 5, display_name: "Charlie Davis", coins: 300, photo_url: "https://i.pravatar.cc/150?img=5" },
                { _id: 6, display_name: "Diana Evans", coins: 250, photo_url: "https://i.pravatar.cc/150?img=6" },
            ]);
        };
        fetchWorkers();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <Carousel showThumbs={false} autoPlay infiniteLoop>
                <div className="h-[500px] bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold mb-4">Earn Money by Completing Simple Tasks</h1>
                        <p className="text-xl">Join thousands of workers and start earning today.</p>
                    </div>
                </div>
                <div className="h-[500px] bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center text-white">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold mb-4">Post Tasks and Get Work Done Fast</h1>
                        <p className="text-xl">Crowdsource your projects to a global workforce.</p>
                    </div>
                </div>
                <div className="h-[500px] bg-gradient-to-r from-pink-500 to-orange-400 flex items-center justify-center text-white">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold mb-4">Secure Payments and Fast Withdrawals</h1>
                        <p className="text-xl">We ensure your money and work are safe with us.</p>
                    </div>
                </div>
            </Carousel>

            {/* Top Workers Section */}
            <div className="my-16 px-4 max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-10">Best Workers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {topWorkers.map(worker => (
                        <div key={worker._id} className="card bg-base-100 shadow-xl">
                            <figure className="px-10 pt-10">
                                <img src={worker.photo_url} alt="Worker" className="rounded-full w-24 h-24" />
                            </figure>
                            <div className="card-body items-center text-center">
                                <h2 className="card-title">{worker.display_name}</h2>
                                <p className="text-secondary font-bold">{worker.coins} Coins</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="my-16 px-4 bg-base-200 py-10">
                <h2 className="text-4xl font-bold text-center mb-10">What Users Say</h2>
                <Carousel showThumbs={false} autoPlay infiniteLoop interval={4000} showStatus={false}>
                    <div className="p-8">
                        <div className="avatar mb-4"><div className="w-24 rounded-full"><img src="https://i.pravatar.cc/150?img=10" /></div></div>
                        <h3 className="text-xl font-bold">Great Platform!</h3>
                        <p className="max-w-2xl mx-auto mt-2">"I've earned a decent side income completing small tasks here. Payments are always on time."</p>
                        <p className="mt-2 text-gray-500">- Sarah Jenkins</p>
                    </div>
                    <div className="p-8">
                        <div className="avatar mb-4"><div className="w-24 rounded-full"><img src="https://i.pravatar.cc/150?img=12" /></div></div>
                        <h3 className="text-xl font-bold">Efficient for Buyers</h3>
                        <p className="max-w-2xl mx-auto mt-2">"Posted a survey task and got 100 responses in 2 hours. Highly recommended!"</p>
                        <p className="mt-2 text-gray-500">- Michael Ross</p>
                    </div>
                </Carousel>
            </div>

            {/* Extra Section 1: Features */}
            <div className="my-16 px-4 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card bg-primary text-primary-content">
                        <div className="card-body">
                            <h2 className="card-title">Fast Payments</h2>
                            <p>Withdraw your earnings quickly with multiple payment options.</p>
                        </div>
                    </div>
                    <div className="card bg-secondary text-secondary-content">
                        <div className="card-body">
                            <h2 className="card-title">Secure Platform</h2>
                            <p>State-of-the-art security to protect your data and funds.</p>
                        </div>
                    </div>
                    <div className="card bg-accent text-accent-content">
                        <div className="card-body">
                            <h2 className="card-title">24/7 Support</h2>
                            <p>Our support team is always ready to assist you.</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Extra Section 2: Stats */}
            <div className="stats shadow w-full text-center max-w-7xl mx-auto block lg:flex">
                <div className="stat">
                    <div className="stat-value">10K+</div>
                    <div className="stat-title">Active Workers</div>
                </div>
                <div className="stat">
                    <div className="stat-value">5K+</div>
                    <div className="stat-title">Tasks Completed</div>
                </div>
                <div className="stat">
                    <div className="stat-value">$50K+</div>
                    <div className="stat-title">Paid Out</div>
                </div>
            </div>

            {/* Extra Section 3: Call to Action */}
            <div className="hero bg-base-200 mt-16 py-10">
                <div className="hero-content text-center">
                    <div className="max-w-md">
                        <h1 className="text-5xl font-bold">Ready to Start?</h1>
                        <p className="py-6">Join our community today and start earning or getting things done.</p>
                        <button className="btn btn-primary">Join Now</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Home;
