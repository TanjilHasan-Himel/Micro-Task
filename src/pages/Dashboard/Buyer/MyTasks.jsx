import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import Swal from "sweetalert2";
import { FaTrash, FaEdit } from "react-icons/fa";

const MyTasks = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await axiosSecure.get(`/tasks/my-tasks/${user.email}`);
                setTasks(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        if (user) fetchTasks();
    }, [user, axiosSecure]);

    const handleDelete = async (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axiosSecure.delete(`/tasks/${id}`);
                    setTasks(tasks.filter(task => task._id !== id));
                    Swal.fire(
                        'Deleted!',
                        'Your task has been deleted.',
                        'success'
                    )
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete task', 'error');
                }
            }
        })
    };

    const handleUpdate = (task) => {
        // Implement update logic (e.g., open modal)
        Swal.fire('Info', 'Update functionality to be implemented via Modal', 'info');
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">My Tasks</h2>
            <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Deadline</th>
                            <th>Amount</th>
                            <th>Workers Needed</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map(task => (
                            <tr key={task._id}>
                                <td>{task.task_title}</td>
                                <td>{new Date(task.completion_date).toLocaleDateString()}</td>
                                <td>{task.payable_amount}</td>
                                <td>{task.required_workers}</td>
                                <td className="flex gap-2">
                                    <button onClick={() => handleUpdate(task)} className="btn btn-xs btn-info"><FaEdit /></button>
                                    <button onClick={() => handleDelete(task._id)} className="btn btn-xs btn-error"><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                        {tasks.length === 0 && <tr><td colSpan="5" className="text-center">No tasks added yet</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyTasks;
