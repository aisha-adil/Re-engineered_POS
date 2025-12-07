import { Outlet, useNavigate } from 'react-router-dom';

export default function Layout() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="min-h-screen">
            <nav className="bg-slate-900 text-white p-4 shadow-lg">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">SG Technologies POS</h1>
                    <div className="flex items-center gap-4">
                        <span>Welcome, {user?.fullName || 'User'}</span>
                        {user?.role === 'Admin' && (
                            <button onClick={() => navigate('/admin')} className="text-sm px-3 py-1 bg-slate-700 rounded hover:bg-slate-600">Admin Panel</button>
                        )}
                        {user?.role !== 'Admin' && (
                            <button onClick={() => navigate('/dashboard')} className="text-sm px-3 py-1 bg-slate-700 rounded hover:bg-slate-600">POS</button>
                        )}
                        <button onClick={handleLogout} className="text-sm px-3 py-1 bg-red-600 rounded hover:bg-red-700">Logout</button>
                    </div>
                </div>
            </nav>
            <main className="container mx-auto p-4">
                <Outlet />
            </main>
        </div>
    );
}
