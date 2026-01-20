import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CreditCard, History, CheckCircle, XCircle, Clock, DollarSign, Wallet, ArrowUpRight, Calendar, Search } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [donations, setDonations] = useState([]);
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchDonations = async () => {
        try {
            const { data } = await api.get('/payment/my-history');
            setDonations(data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchDonations();
    }, []);

    const handleDonation = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/payment/initiate', { amount: parseFloat(amount) });

            const confirm = window.confirm(`Mock Payment Gateway:\nClick OK to simulate SUCCESS\nClick Cancel to simulate FAILURE`);
            const status = confirm ? 'SUCCESS' : 'FAILED';

            await api.post('/payment/webhook', {
                transactionId: data.transactionId,
                status
            });

            setAmount('');
            fetchDonations();

        } catch (error) {
            alert('Donation failed to initiate');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-12">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
                    <p className="text-gray-500 mt-1">Manage your contributions and view history.</p>
                </div>
                <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full shadow-sm border border-gray-100">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {user.name.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-700">{user.name}</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">
                {/* Donation Form */}
                <div className="lg:col-span-4">
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 shadow-2xl text-white sticky top-24 border border-slate-700/50">
                        <div className="mb-8">
                            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/10 shadow-inner">
                                <Wallet size={28} className="text-blue-300" />
                            </div>
                            <h2 className="text-2xl font-bold">Make a Contribution</h2>
                            <p className="text-slate-300 mt-2 leading-relaxed text-sm">Your support empowers our initiatives. Secure payment processing powered by safe gateways.</p>
                        </div>

                        <form onSubmit={handleDonation} className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Amount</label>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold group-focus-within:text-blue-400 transition-colors">₹</span>
                                    <input
                                        type="number"
                                        min="1"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="w-full pl-10 pr-4 py-4 bg-slate-950/50 border border-slate-700 rounded-xl focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-white text-xl font-medium transition-all"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group"
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : (
                                    <>
                                        Donate Now <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* History Table Container */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                    <History size={20} />
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Donation History</h2>
                            </div>
                            <div className="text-sm text-gray-500 font-medium">
                                {donations.length} total transactions
                            </div>
                        </div>

                        {/* Scrollable Table Area */}

                        {donations.length === 0 ? (
                            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-gray-500">
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <DollarSign size={32} className="opacity-20" />
                                </div>
                                <p className="text-lg font-medium text-gray-900">No donations found</p>
                                <p className="text-sm opacity-70 mt-1">Your generous contributions will appear here.</p>
                            </div>
                        ) : (
                            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                                <table className="w-full text-left border-collapse border border-gray-200">
                                    <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
                                        <tr>
                                            <th className="p-4 text-xs font-bold text-gray-600 uppercase tracking-wider border border-gray-200">Date & Time</th>
                                            <th className="p-4 text-xs font-bold text-gray-600 uppercase tracking-wider border border-gray-200">Transaction ID</th>
                                            <th className="p-4 text-xs font-bold text-gray-600 uppercase tracking-wider border border-gray-200 text-right">Amount</th>
                                            <th className="p-4 text-xs font-bold text-gray-600 uppercase tracking-wider border border-gray-200 text-center">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {donations.map((d, i) => (
                                            <tr key={d.id} className="hover:bg-blue-50/20 transition-colors">
                                                <td className="p-4 border border-gray-200">
                                                    <div className="font-semibold text-gray-900 text-sm">
                                                        {new Date(d.createdAt).toLocaleDateString()}
                                                    </div>
                                                    <div className="text-xs text-gray-500 mt-0.5">
                                                        {new Date(d.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </td>
                                                <td className="p-4 border border-gray-200">
                                                    <span className="font-mono text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded border border-slate-200 select-all">
                                                        {d.transactionId}
                                                    </span>
                                                </td>
                                                <td className="p-4 border border-gray-200 text-right">
                                                    <span className="font-bold text-gray-900">₹{d.amount.toFixed(2)}</span>
                                                </td>
                                                <td className="p-4 border border-gray-200 text-center">
                                                    <div className="flex justify-center">
                                                        <StatusBadge status={d.status} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 8px;
                    height: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #f1f5f9;
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #cbd5e1;
                    border-radius: 4px;
                    border: 2px solid #f1f5f9;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background-color: #94a3b8;
                }
            `}</style>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const config = {
        SUCCESS: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle, label: 'Paid' },
        FAILED: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', icon: XCircle, label: 'Failed' },
        PENDING: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: Clock, label: 'Pending' }
    };

    const style = config[status] || config.PENDING;
    const Icon = style.icon;

    return (
        <div className={`
            inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border
            ${style.bg} ${style.text} ${style.border}
        `}>
            <Icon size={14} strokeWidth={2.5} /> {style.label}
        </div>
    );
}

export default Dashboard;