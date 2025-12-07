export default function Admin() {
    return (
        <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-3xl font-bold mb-6 text-slate-800">Admin Dashboard</h2>
            <div className="grid grid-cols-2 gap-8">
                <div className="border rounded-lg p-6 hover:border-blue-500 cursor-pointer group">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600">Inventory Management</h3>
                    <p className="text-slate-500">Add, edit, or remove products. Adjust stock levels.</p>
                </div>
                <div className="border rounded-lg p-6 hover:border-purple-500 cursor-pointer group">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-purple-600">Employee Management</h3>
                    <p className="text-slate-500">Manage user accounts, roles, and permissions.</p>
                </div>
                <div className="border rounded-lg p-6 hover:border-green-500 cursor-pointer group">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-green-600">Sales Reports</h3>
                    <p className="text-slate-500">View daily, weekly, and monthly sales analytics.</p>
                </div>
                <div className="border rounded-lg p-6 hover:border-red-500 cursor-pointer group">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-red-600">System Settings</h3>
                    <p className="text-slate-500">Configure database backups and system preferences.</p>
                </div>
            </div>
        </div>
    );
}
