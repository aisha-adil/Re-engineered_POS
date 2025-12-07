import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Layout from './components/Layout';

function App() {
    const user = JSON.parse(localStorage.getItem('user'));

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<Layout />}>
                    <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
                    <Route path="/admin" element={user?.role === 'Admin' ? <Admin /> : <Navigate to="/dashboard" />} />
                    <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
