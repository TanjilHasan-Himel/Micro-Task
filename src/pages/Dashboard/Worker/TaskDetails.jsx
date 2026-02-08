import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../providers/AuthProvider";
import { toast } from "react-toastify";

const TaskDetails = () => {
    const { id } = useParams();
    const { user, axiosSecure } = useContext(AuthContext);
    const [task, setTask] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const res = await axiosSecure.get(`/tasks/${id}`);
                setTask(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchTask();
    }, [id, axiosSecure]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const submission_details = e.target.submission_details.value;

        const submission = {
            task_id: task._id,
            task_title: task.task_title,
            payable_amount: task.payable_amount,
            worker_email: user.email,
            worker_name: user.display_name,
            submission_details,
            buyer_name: task.buyer_name,
            buyer_email: task.buyer_email,
            current_date: new Date()
        };

        try {
            await axiosSecure.post('/submissions', submission);
            toast.success("Task Submitted Successfully");
            navigate('/dashboard/worker/submissions');
        } catch (error) {
            toast.error(error.response?.data?.message || "Submission failed");
        }
    };

    if (!task) return <span className="loading loading-spinner loading-lg"></span>;

    return (
        <div className="card bg-base-100 shadow-xl max-w-4xl mx-auto">
            {task.task_image_url && (
                <figure><img src={task.task_image_url} alt="Task" className="w-full h-64 object-cover" /></figure>
            )}
            <div className="card-body">
                <h2 className="card-title text-3xl">{task.task_title}</h2>
                <div className="badge badge-secondary">{task.payable_amount} Coins</div>
                <div className="divider"></div>
                <p className="font-bold">Task Detail:</p>
                <p>{task.task_detail}</p>
                <p className="font-bold mt-4">Submission Info:</p>
                <p>{task.submission_info}</p>
                <p className="text-sm text-gray-500 mt-4">Deadline: {new Date(task.completion_date).toLocaleDateString()}</p>

                <div className="divider">Submission</div>

                <form onSubmit={handleSubmit}>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Submission Details (Proof)</span>
                        </label>
                        <textarea name="submission_details" className="textarea textarea-bordered h-24" placeholder="Enter proof or details..." required></textarea>
                    </div>
                    <div className="form-control mt-6">
                        <button className="btn btn-primary">Submit Task</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskDetails;
