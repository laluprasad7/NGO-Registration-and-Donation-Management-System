import { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, DollarSign, Activity, Download, Search, Filter } from 'lucide-react';
import clsx from 'clsx';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [donations, setDonations] = useState([]);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        const loadData = async () => {
            try {
                const [statsRes, usersRes, donationsRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/users'),
                    api.get('/admin/donations')
                ]);
                setStats(statsRes.data);
                setUsers(usersRes.data);
                setDonations(donationsRes.data);
            } catch (error) {
                console.error("Failed to load admin data", error);
            }
        };
        loadData();
    }, []);

    const exportData = (data, filename) => {
        const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(
            JSON.stringify(data)
        )}`;
        const link = document.createElement("a");
        link.href = jsonString;
        link.download = `${filename}.json`;
        link.click();
    };

    if (!stats) return (
        <div className="min-h-screen flex items-center justify-center text-gray-500 font-medium">
            Loading Admin Portal...
        </div>
    );

    return (
        <div className="bg-gray-50/50 min-h-screen pb-20">
            <div className="bg-white border-b border-gray-200">
                <div className="container py-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
                            <p className="text-gray-500 text-sm mt-1">Overview of system performance and records</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => exportData(users, 'users_data')}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium transition-all"
                            >
                                <Download size={16} /> Users JSON
                            </button>
                            <button
                                onClick={() => exportData(donations, 'donations_data')}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium transition-all"
                            >
                                <Download size={16} /> Donations JSON
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mt-8">
                {/* Stats Cards */}
                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                    <StatCard
                        label="Total Revenue"
                        value={`₹${stats.totalDonationsAmount.toFixed(2)}`}
                        icon={DollarSign}
                        color="text-emerald-600"
                        bg="bg-emerald-50"
                        trend="+12% vs last month"
                    />
                    <StatCard
                        label="Registered Users"
                        value={stats.totalUsers}
                        icon={Users}
                        color="text-blue-600"
                        bg="bg-blue-50"
                        trend="Growing steadily"
                    />
                    <StatCard
                        label="Transactions"
                        value={stats.totalDonationsCount}
                        icon={Activity}
                        color="text-violet-600"
                        bg="bg-violet-50"
                        trend="Active now"
                    />
                </div>

                {/* Main Content Area */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    {/* Tabs */}
                    <div className="flex items-center gap-1 border-b border-gray-100 p-2 bg-gray-50/50 overflow-x-auto">
                        <TabButton
                            label="Donation Records"
                            isActive={activeTab === 'overview'}
                            onClick={() => setActiveTab('overview')}
                        />
                        <TabButton
                            label="User Registry"
                            isActive={activeTab === 'users'}
                            onClick={() => setActiveTab('users')}
                        />
                    </div>

                    {/* Toolbar */}
                    <div className="p-4 border-b border-gray-100 flex items-center gap-4">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search records..."
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                        </div>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition-all">
                            <Filter size={18} />
                        </button>
                    </div>

                    {/* Table Content */}
                    <div className="overflow-x-auto">
                        {activeTab === 'overview' ? (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50/50 text-gray-500 font-medium">
                                    <tr>
                                        <th className="px-6 py-4">User</th>
                                        <th className="px-6 py-4">Amount</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Ref ID</th>
                                        <th className="px-6 py-4">Timestamp</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {donations.map((d, i) => (
                                        <tr key={d.id} className={clsx("hover:bg-gray-50/50 transition-colors", i % 2 === 0 ? "bg-white" : "bg-gray-50/20")}>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-gray-900">{d.user.name}</div>
                                                <div className="text-xs text-gray-500">{d.user.email}</div>
                                            </td>
                                            <td className="px-6 py-4 font-mono font-medium text-gray-900">₹{d.amount.toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <StatusPill status={d.status} />
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-gray-500">{d.transactionId}</td>
                                            <td className="px-6 py-4 text-gray-500">{new Date(d.createdAt).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50/50 text-gray-500 font-medium">
                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Email Address</th>
                                        <th className="px-6 py-4">Joined Date</th>
                                        <th className="px-6 py-4 text-center">Donations</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {users.map((u, i) => (
                                        <tr key={u.id} className={clsx("hover:bg-gray-50/50 transition-colors", i % 2 === 0 ? "bg-white" : "bg-gray-50/20")}>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs border border-blue-100">
                                                        {u.name.charAt(0)}
                                                    </div>
                                                    <span className="font-semibold text-gray-900">{u.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{u.email}</td>
                                            <td className="px-6 py-4 text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-semibold">
                                                    {u._count.donations}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">View Details</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TabButton = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={clsx(
            "px-4 py-2.5 rounded-lg text-sm font-semibold transition-all mb-0.5",
            isActive
                ? "bg-white text-blue-600 shadow-sm ring-1 ring-black/5"
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/50"
        )}
    >
        {label}
    </button>
);

const StatCard = ({ label, value, icon: Icon, color, bg, trend }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-start justify-between mb-4">
            <div className={clsx("w-12 h-12 rounded-xl flex items-center justify-center", bg, color)}>
                <Icon size={24} />
            </div>
            {trend && <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-full">{trend}</span>}
        </div>
        <div>
            <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
            <p className="text-3xl font-bold text-gray-900 tracking-tight">{value}</p>
        </div>
    </div>
);

const StatusPill = ({ status }) => {
    const styles = {
        SUCCESS: "bg-emerald-100 text-emerald-700 border-emerald-200",
        FAILED: "bg-rose-100 text-rose-700 border-rose-200",
        PENDING: "bg-amber-100 text-amber-700 border-amber-200",
    };

    return (
        <span className={clsx(
            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
            styles[status] || styles.PENDING
        )}>
            {status}
        </span>
    );
};

export default AdminDashboard;
