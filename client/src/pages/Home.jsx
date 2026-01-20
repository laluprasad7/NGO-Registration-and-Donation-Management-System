import { useNavigate } from 'react-router-dom';
import { Heart, ShieldCheck, Users, ArrowRight, Zap, Activity, Globe } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    // Mock stats data
    const stats = [
        { label: 'Active Donors', value: '500+', icon: Users, color: 'text-neon-blue' },
        { label: 'Funds Raised', value: '₹10L+', icon: Zap, color: 'text-neon-purple' },
        { label: 'Global Impact', value: '20+', icon: Globe, color: 'text-accent' },
    ];

    return (
        <div className="flex flex-col relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-full h-[100vh] overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-neon-blue/10 rounded-full blur-[150px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-neon-purple/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center p-4">
                <div className="container relative z-10 text-center max-w-6xl mx-auto">

                    {/* Floating Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 backdrop-blur-md border border-neon-blue/30 text-neon-blue font-display text-xs tracking-widest mb-10 animate-fade-in shadow-[0_0_15px_rgba(0,243,255,0.1)]">
                        <span className="w-2 h-2 rounded-full bg-neon-blue animate-ping"></span>
                        NSS IIT ROORKEE • SYSTEM V2.0
                    </div>

                    {/* Main Title */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-display tracking-tight mb-8 leading-tight animate-fade-in drop-shadow-2xl">
                        <span className="block text-white mb-2">Generosity</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple animate-glow-pulse">Re-Imagined.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in font-light" style={{ animationDelay: '0.2s' }}>
                        The future of social impact is here. Use our secure, transparent, and <span className="text-neon-blue font-medium">decentralized-ready</span> platform to empower the next generation of changemakers.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in relative z-20" style={{ animationDelay: '0.3s' }}>
                        <button
                            onClick={() => navigate('/register')}
                            className="group relative px-8 py-4 bg-neon-blue text-black font-bold font-display tracking-wide rounded-none clip-path-polygon hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_40px_rgba(0,243,255,0.6)]"
                            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                INITIALIZE CONTRIBUTION
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                            </span>
                        </button>

                        <button
                            onClick={() => navigate('/login')}
                            className="px-8 py-4 rounded-none border border-white/20 text-white font-display font-medium hover:bg-white/5 hover:border-neon-purple/50 hover:text-neon-purple transition-all duration-300 backdrop-blur-sm"
                            style={{ clipPath: 'polygon(0 0, 90% 0, 100% 30%, 100% 100%, 10% 100%, 0 70%)' }}
                        >
                            ACCESS TERMINAL
                        </button>
                    </div>
                </div>

                {/* Hero Graphic/Grid - Decorative */}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_40%,transparent_100%)]"></div>
            </section>

            {/* Stats Hologram Section */}
            <section className="py-20 relative z-10">
                <div className="container mx-auto px-4">
                    <div className="glass-panel p-1 rounded-2xl max-w-5xl mx-auto">
                        <div className="bg-slate-950/80 rounded-xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
                            {/* Scanning Line Animation */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent animate-[scan_4s_ease-in-out_infinite]"></div>

                            <div className="grid md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
                                {stats.map((stat, index) => (
                                    <div key={index} className="flex flex-col items-center justify-center p-4 text-center group hover:bg-white/5 rounded-lg transition-colors">
                                        <stat.icon size={32} className={`mb-4 ${stat.color} opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`} />
                                        <div className="text-4xl font-bold font-display text-white mb-2 tracking-wider">{stat.value}</div>
                                        <div className="text-sm font-medium text-slate-400 uppercase tracking-widest">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 relative z-10">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-4xl font-black font-display text-white mb-4 tracking-tight">System <span className="text-neon-blue">Protocols</span></h2>
                        <p className="text-slate-400 text-lg">Advanced architecture ensuring security, transparency, and efficiency.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={ShieldCheck}
                            title="Zero-Knowledge Transparency"
                            description="Every transaction is cryptographically verifiable. Complete visibility from source to destination without compromising privacy."
                            color="neon-blue"
                        />
                        <FeatureCard
                            icon={Users}
                            title="Decentralized Governance"
                            description="Community-driven decision making. The power resides with the students and the collective."
                            color="neon-purple"
                        />
                        <FeatureCard
                            icon={Heart}
                            title="Direct Impact Channels"
                            description="Optimized routing ensures 100% of contributions reach the intended social initiatives instantly."
                            color="accent"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, description, color }) => {
    // Map colors to tailwind classes dynamically
    const colors = {
        'neon-blue': 'text-neon-blue group-hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] border-neon-blue/30',
        'neon-purple': 'text-neon-purple group-hover:shadow-[0_0_20px_rgba(191,0,255,0.4)] border-neon-purple/30',
        'accent': 'text-accent group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] border-accent/30',
    };

    return (
        <div className={`group relative p-8 rounded-xl bg-slate-900/40 backdrop-blur-sm border border-white/10 hover:border-opacity-100 transition-all duration-500 overflow-hidden hover:-translate-y-2`}>
            {/* Hover Gradient Background */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-${color}`}></div>

            <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 bg-slate-950 border ${colors[color]} group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                <Icon size={28} />
            </div>

            <h3 className="text-xl font-bold font-display mb-4 text-white relative z-10 group-hover:text-neon-blue transition-colors">{title}</h3>

            <p className="text-slate-400 leading-relaxed text-sm relative z-10 group-hover:text-slate-300 transition-colors">
                {description}
            </p>

            {/* Corner Accents */}
            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Activity size={16} className="text-white/20" />
            </div>
        </div>
    );
}

export default Home;
