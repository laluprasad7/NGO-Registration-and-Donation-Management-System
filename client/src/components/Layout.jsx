import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Menu, X, Heart, LayoutDashboard, User } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const NavLink = ({ to, children, icon: Icon }) => (
        <Link
            to={to}
            className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 relative group overflow-hidden",
                location.pathname === to
                    ? "text-neon-blue bg-white/5 border border-neon-blue/20 shadow-[0_0_15px_rgba(0,243,255,0.1)]"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
            onClick={() => setIsMenuOpen(false)}
        >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>

            {Icon && <Icon size={18} className={clsx(location.pathname === to ? "text-neon-blue" : "group-hover:text-neon-blue transition-colors")} />}
            <span className="relative z-10 font-medium tracking-wide">{children}</span>
        </Link>
    );

    return (
        <div className="min-h-screen flex flex-col bg-cyber-black bg-tech-grid text-gray-200 font-sans selection:bg-neon-blue selection:text-black overflow-x-hidden">
            <header className="fixed top-0 left-0 right-0 z-50 glass-header h-20 transition-all duration-300">
                <div className="container mx-auto h-full flex items-center justify-between px-6">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative w-10 h-10 flex items-center justify-center">
                            <div className="absolute inset-0 bg-neon-blue rounded-lg blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <div className="relative w-full h-full bg-slate-900 border border-neon-blue/30 rounded-lg flex items-center justify-center text-neon-blue overflow-hidden group-hover:scale-105 transition-transform">
                                <Heart size={20} fill="currentColor" className="drop-shadow-[0_0_5px_rgba(0,243,255,0.8)]" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10"></div>
                            </div>
                        </div>
                        <div>
                            <span className="font-display font-bold text-xl tracking-wider text-white">NSS <span className="text-neon-blue">IITR</span></span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-4">
                        <NavLink to="/">Home</NavLink>
                        {user ? (
                            <>
                                {user.role === 'ADMIN' ? (
                                    <NavLink to="/admin" icon={LayoutDashboard}>Admin</NavLink>
                                ) : (
                                    <NavLink to="/dashboard" icon={User}>Dashboard</NavLink>
                                )}
                                <div className="h-8 w-px bg-white/10 mx-2"></div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium text-gray-300 font-display tracking-wide">{user.name}</span>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 px-4 py-2 rounded-md border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/50 transition-all shadow-[0_0_10px_rgba(239,68,68,0)] hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                                    >
                                        <LogOut size={16} /> <span className="text-sm font-medium">Logout</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="px-5 py-2 text-gray-300 hover:text-white font-medium transition-colors hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] rounded-md">Login</Link>
                                <Link to="/register" className="relative px-6 py-2 bg-neon-blue text-black font-bold rounded-md overflow-hidden group hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all">
                                    <span className="relative z-10 flex items-center gap-2">Join Now</span>
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                </Link>
                            </>
                        )}
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-neon-blue hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-neon-blue/30"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Nav */}
                <div className={clsx(
                    "md:hidden fixed inset-x-0 top-20 bg-cyber-black/95 backdrop-blur-xl border-b border-white/5 shadow-2xl transition-all duration-300 overflow-hidden",
                    isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                )}>
                    <div className="flex flex-col gap-2 p-6">
                        <NavLink to="/">Home</NavLink>
                        {user ? (
                            <>
                                {user.role === 'ADMIN' ? (
                                    <NavLink to="/admin">Admin Dashboard</NavLink>
                                ) : (
                                    <NavLink to="/dashboard">My Dashboard</NavLink>
                                )}
                                <div className="h-px w-full bg-white/10 my-2"></div>
                                <div className="flex items-center justify-between px-4 py-2 text-gray-400">
                                    <span>Signed in as <span className="text-white font-display">{user.name}</span></span>
                                </div>
                                <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-md w-full text-left transition-colors border border-red-500/10 hover:border-red-500/30">
                                    <LogOut size={18} /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login">Login</NavLink>
                                <NavLink to="/register">Register</NavLink>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full relative pt-20">
                {children}
            </main>

            <footer className="border-t border-white/5 bg-slate-900/30 backdrop-blur-sm py-12 relative overflow-hidden">
                {/* Footer Glow */}
                <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent"></div>

                <div className="container px-6 text-center text-gray-500 text-sm relative z-10">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Heart size={16} className="text-neon-purple animate-pulse" />
                        <span className="tracking-widest uppercase text-xs font-semibold text-gray-400">Powered by Compassion</span>
                        <Heart size={16} className="text-neon-purple animate-pulse" />
                    </div>
                    <p className="font-display text-gray-400">&copy; 2026 NSS IIT Roorkee. <span className="text-gray-600">All rights reserved.</span></p>
                    <p className="mt-4 text-xs tracking-widest opacity-50 uppercase">Not for me, but for the nation</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;

