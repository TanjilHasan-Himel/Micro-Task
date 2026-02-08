import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa";

const ManageTasks = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            const res = await axiosSecure.get('/admin/tasks');
            setTasks(res.data);
        };
        if (user) fetchTasks();
    }, [user, axiosSecure]);

    const handleDeleteTask = async (id) => {
        Swal.fire({
            title: 'Delete Task?',
            text: "This cannot be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete!'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axiosSecure.delete(`/admin/tasks/${id}`);
                    setTasks(tasks.filter(t => t._id !== id));
                    Swal.fire('Deleted!', 'Task has been removed.', 'success');
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete task', 'error');
                }
            }
        });
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Manage Tasks</h2>
            <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Buyer Name</th>
                            <th>Availability</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map(t => (
                            <tr key={t._id}>
                                <td>{t.task_title}</td>
                                <td>{t.buyer_name}</td>
                                <td>{t.required_workers}</td>
                                <td>{t.payable_amount}</td>
                                <td>
                                    <button onClick={() => handleDeleteTask(t._id)} className="btn btn-error btn-xs text-white"><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageTasks;
