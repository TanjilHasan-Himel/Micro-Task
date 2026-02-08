import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../providers/AuthProvider";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa";

const ManageUsers = () => {
    const { user, axiosSecure } = useContext(AuthContext);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const res = await axiosSecure.get('/admin/users');
            setUsers(res.data);
        };
        if (user) fetchUsers();
    }, [user, axiosSecure]);

    const handleDeleteUser = async (id) => {
        Swal.fire({
            title: 'Delete User?',
            text: "User and their data will be removed.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Yes, delete!'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axiosSecure.delete(`/admin/users/${id}`);
                    setUsers(users.filter(u => u._id !== id));
                    Swal.fire('Deleted!', 'User has been removed.', 'success');
                } catch (error) {
                    Swal.fire('Error', 'Failed to delete user', 'error');
                }
            }
        });
    };

    const handleRoleUpdate = async (id, newRole) => {
        try {
            await axiosSecure.patch(`/admin/users/${id}/role`, { role: newRole });
            setUsers(users.map(u => u._id === id ? { ...u, role: newRole } : u));
            Swal.fire('Updated!', `User role updated to ${newRole}`, 'success');
        } catch (error) {
            Swal.fire('Error', 'Failed to update role', 'error');
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Manage Users</h2>
            <div className="overflow-x-auto bg-base-100 rounded-box shadow">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Coins</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u._id}>
                                <td>
                                    <div className="avatar">
                                        <div className="mask mask-squircle w-12 h-12">
                                            <img src={u.photo_url} alt={u.display_name} />
                                        </div>
                                    </div>
                                </td>
                                <td>{u.display_name}</td>
                                <td>{u.email}</td>
                                <td>
                                    <select
                                        className="select select-bordered select-xs"
                                        value={u.role}
                                        onChange={(e) => handleRoleUpdate(u._id, e.target.value)}
                                    >
                                        <option value="worker">Worker</option>
                                        <option value="buyer">Buyer</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td>{u.coins}</td>
                                <td>
                                    <button onClick={() => handleDeleteUser(u._id)} className="btn btn-error btn-xs text-white"><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;
