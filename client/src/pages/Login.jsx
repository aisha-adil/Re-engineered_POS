import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data));
            navigate(res.data.role === 'Admin' ? '/admin' : '/dashboard');
        } catch (err) {
            if (err.code === "ERR_NETWORK") {
                // Fallback for demo without backend
                if (username === 'admin' && password === 'admin') {
                    const mockUser = { username: 'admin', fullName: 'Admin User', role: 'Admin' };
                    localStorage.setItem('user', JSON.stringify(mockUser));
                    navigate('/admin');
                    return;
                }
                if (username === 'cashier' && password === 'cashier') {
                    const mockUser = { username: 'cashier', fullName: 'Cashier User', role: 'Cashier' };
                    localStorage.setItem('user', JSON.stringify(mockUser));
                    navigate('/dashboard');
                    return;
                }
            }
            setError(err.response?.data?.message || 'Login failed. (Try admin/admin or cashier/cashier for demo)');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900">
            <div className="bg-slate-800 p-8 rounded-lg shadow-2xl w-96 border border-slate-700">
                <h2 className="text-3xl font-bold text-center text-white mb-6">Login</h2>
                {error && <div className="bg-red-500 text-white p-2 rounded mb-4 text-sm">{error}</div>}
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-slate-400 text-sm mb-1">Username</label>
                        <input
                            type="text"
                            className="w-full bg-slate-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-slate-400 text-sm mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full bg-slate-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded transition">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
