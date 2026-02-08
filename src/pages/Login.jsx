import { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../providers/AuthProvider";
import { toast } from "react-toastify";
import { FaGoogle } from "react-icons/fa";

const Login = () => {
    const { signIn } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const handleLogin = async (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        try {
            const res = await signIn(email, password);
            toast.success("Login Successful");

            // Redirect based on role
            // If there's a 'from' location, go there, otherwise dashboard based on role
            if (from !== '/') {
                navigate(from, { replace: true });
            } else {
                navigate('/dashboard/' + res.user.role);
            }

        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Login failed");
        }
    };

    const handleGoogleLogin = () => {
        // Mock Google Login or implement Firebase if configured
        toast.info("Google Login not fully configured without Firebase keys. Using standard login.");
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Login now!</h1>
                    <p className="py-6">Access your dashboard to manage tasks and earnings.</p>
                </div>
                <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
                    <form onSubmit={handleLogin} className="card-body">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" name="email" placeholder="email" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type="password" name="password" placeholder="password" className="input input-bordered" required />
                            <label className="label">
                                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                            </label>
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary">Login</button>
                        </div>

                        <div className="divider">OR</div>

                        <button type="button" onClick={handleGoogleLogin} className="btn btn-outline w-full flex items-center gap-2">
                            <FaGoogle /> Login with Google
                        </button>

                        <p className="text-center mt-2">New here? <Link to="/register" className="text-blue-600 font-bold">Register</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
