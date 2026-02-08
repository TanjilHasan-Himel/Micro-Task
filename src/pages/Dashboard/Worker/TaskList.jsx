import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import { Link } from "react-router-dom";

const TaskList = () => {
    const { axiosSecure } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await axiosSecure.get('/tasks');
                setTasks(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchTasks();
    }, [axiosSecure]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Available Tasks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map(task => (
                    <div key={task._id} className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title">{task.task_title}</h2>
                            <p>Buyer: {task.buyer_name}</p>
                            <p>Deadline: {new Date(task.completion_date).toLocaleDateString()}</p>
                            <p>Reward: {task.payable_amount} Coins</p>
                            <p>Slots: {task.required_workers}</p>
                            <div className="card-actions justify-end">
                                <Link to={`/dashboard/worker/task/${task._id}`} className="btn btn-primary btn-sm">View Details</Link>
                            </div>
                        </div>
                    </div>
                ))}
                {tasks.length === 0 && <p>No tasks available right now.</p>}
            </div>
        </div>
    );
};

export default TaskList;
