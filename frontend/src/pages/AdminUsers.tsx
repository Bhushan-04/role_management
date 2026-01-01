import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

interface UserData {
    _id: string;
    fullName: string;
    email: string;
    role: string;
    status: string;
}

const AdminUsers = () => {
    const [users, setUsers] = useState<UserData[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    const fetchUsers = async (pageNum: number) => {
        setLoading(true);
        try {
            const res = await api.get(`/users/admin/users?page=${pageNum}`);
            setUsers(res.data.users);
            setTotalPages(res.data.totalPages);
            setPage(res.data.currentPage);
        } catch (error) {
            toast.error('Failed to fetch users');
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers(page);
    }, [page]);

    const toggleStatus = async (id: string, currentStatus: string) => {
        try {
            const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
            await api.patch(`/users/admin/users/${id}/status`, { status: newStatus });
            toast.success(`User marked as ${newStatus}`);
            fetchUsers(page);
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    return (
        <div className="page-container">
            <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>

            <div className="glass-panel" style={{ padding: '2rem', overflowX: 'auto' }}>
                {loading ? (
                    <p>Loading users...</p>
                ) : (
                    <>
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u._id}>
                                        <td>{u.fullName}</td>
                                        <td>{u.email}</td>
                                        <td><span className={`badge badge-${u.role === 'admin' ? 'info' : 'success'}`}>{u.role}</span></td>
                                        <td>
                                            <span className={`badge badge-${u.status === 'active' ? 'success' : 'danger'}`}>
                                                {u.status}
                                            </span>
                                        </td>
                                        <td>
                                            {u.role !== 'admin' && (
                                                <button
                                                    className={`btn ${u.status === 'active' ? 'btn-danger' : 'btn-primary'}`}
                                                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                                                    onClick={() => toggleStatus(u._id, u.status)}
                                                >
                                                    {u.status === 'active' ? 'Deactivate' : 'Activate'}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                            <button
                                className="btn"
                                disabled={page === 1}
                                onClick={() => setPage(p => p - 1)}
                                style={{ background: 'rgba(255,255,255,0.1)' }}
                            >
                                Previous
                            </button>
                            <span style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                                Page {page} of {totalPages}
                            </span>
                            <button
                                className="btn"
                                disabled={page === totalPages}
                                onClick={() => setPage(p => p + 1)}
                                style={{ background: 'rgba(255,255,255,0.1)' }}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminUsers;
