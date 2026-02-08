import { useContext } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleAddTask = async (e) => {
        e.preventDefault();
        const form = e.target;

        const task_title = form.task_title.value;
        const task_detail = form.task_detail.value;
        const required_workers = parseInt(form.required_workers.value);
        const payable_amount = parseInt(form.payable_amount.value);
        const completion_date = form.completion_date.value;
        const submission_info = form.submission_info.value;
        const task_image_url = form.task_image_url.value;

        const totalPayable = required_workers * payable_amount;

        if (totalPayable > user.coins) {
            toast.error("Not enough coins. Purchase more coins.");
            return;
        }

        const taskData = {
            task_title,
            task_detail,
            required_workers,
            payable_amount,
            completion_date,
            submission_info,
            task_image_url,
            buyer_name: user.display_name,
            buyer_email: user.email
        };

        try {
            await axiosSecure.post('/tasks', taskData);
            toast.success("Task added successfully");
            navigate('/dashboard/buyer/my-tasks');
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to add task");
        }
    };

    return (
        <div className="card bg-base-100 shadow-xl max-w-2xl mx-auto">
            <div className="card-body">
                <h2 className="card-title text-2xl mb-4">Add New Task</h2>
                <form onSubmit={handleAddTask}>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Task Title</span>
                        </label>
                        <input type="text" name="task_title" placeholder="e.g. Watch Video" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Task Detail</span>
                        </label>
                        <textarea name="task_detail" className="textarea textarea-bordered" placeholder="Detailed description..." required></textarea>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Required Workers</span>
                            </label>
                            <input type="number" name="required_workers" className="input input-bordered" min="1" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Payable Amount (per worker)</span>
                            </label>
                            <input type="number" name="payable_amount" className="input input-bordered" min="1" required />
                        </div>
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Completion Date</span>
                        </label>
                        <input type="date" name="completion_date" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Submission Info (What to submit)</span>
                        </label>
                        <input type="text" name="submission_info" placeholder="e.g. Screenshot" className="input input-bordered" required />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Task Image URL</span>
                        </label>
                        <input type="url" name="task_image_url" placeholder="Image URL" className="input input-bordered" />
                    </div>
                    <div className="form-control mt-6">
                        <button className="btn btn-primary">Add Task</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTask;
