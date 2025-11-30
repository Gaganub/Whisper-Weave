import React, { useState, useRef } from 'react';
import { useAuth } from '../auth/AuthContext';
import { Layout } from '../components/Layout';
import { Wallet, Shield, Edit2, Check, Copy, ExternalLink, Loader2, Camera, User, Activity, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend
} from 'recharts';

export const ProfilePage: React.FC = () => {
    const { user, updateUser } = useAuth();
    const { walletAddress, isConnecting, connect, isConnected } = useWallet();
    const [isEditing, setIsEditing] = useState(false);
    const [bio, setBio] = useState(user?.bio || "Storyteller & Guardian of the Weave");
    const [activeTab, setActiveTab] = useState<'profile' | 'analytics'>('profile');
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!user) return null;

    const handleConnectWallet = async () => {
        await connect();
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                updateUser({ profilePicture: result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleBioSave = () => {
        updateUser({ bio });
        setIsEditing(false);
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    // Mock Analytics Data
    const engagementData = [
        { day: 'Mon', posts: 2, likes: 10 },
        { day: 'Tue', posts: 4, likes: 25 },
        { day: 'Wed', posts: 1, likes: 8 },
        { day: 'Thu', posts: 5, likes: 40 },
        { day: 'Fri', posts: 3, likes: 20 },
        { day: 'Sat', posts: 8, likes: 60 },
        { day: 'Sun', posts: 6, likes: 45 },
    ];

    const activityDistribution = [
        { name: 'Stories', value: 45 },
        { name: 'Feed', value: 30 },
        { name: 'Defense', value: 15 },
        { name: 'Groups', value: 10 },
    ];
    const COLORS = ['#8b5cf6', '#ec4899', '#ef4444', '#3b82f6'];

    const reputationData = [
        { subject: 'Trust', A: 90, fullMark: 100 },
        { subject: 'Activity', A: 75, fullMark: 100 },
        { subject: 'Quality', A: 85, fullMark: 100 },
        { subject: 'Influence', A: 60, fullMark: 100 },
        { subject: 'Consistency', A: 80, fullMark: 100 },
    ];

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                {/* Tab Navigation */}
                <div className="flex justify-center mb-8 gap-4">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`px-6 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${activeTab === 'profile' ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-card border border-border text-muted-foreground hover:text-foreground'}`}
                    >
                        <User size={18} /> Profile
                    </button>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        className={`px-6 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${activeTab === 'analytics' ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-card border border-border text-muted-foreground hover:text-foreground'}`}
                    >
                        <Activity size={18} /> Analytics
                    </button>
                </div>

                {activeTab === 'profile' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl relative overflow-hidden max-w-2xl mx-auto"
                    >
                        {/* Background Gradient */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg shadow-primary/20 bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center">
                                    {user.profilePicture ? (
                                        <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-4xl font-bold text-white">
                                            {user.username[0].toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                />
                                <button
                                    onClick={triggerFileInput}
                                    className="absolute bottom-0 right-0 p-2 bg-card border border-border rounded-full shadow-lg hover:text-primary transition-colors z-20"
                                >
                                    <Camera size={16} />
                                </button>
                            </div>

                            <div className="flex-1 text-center md:text-left space-y-4">
                                <div>
                                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                                        {user.username}
                                    </h1>
                                    {isEditing ? (
                                        <div className="flex items-center gap-2 mt-2">
                                            <input
                                                value={bio}
                                                onChange={(e) => setBio(e.target.value)}
                                                className="bg-secondary/50 border border-border rounded px-2 py-1 text-sm outline-none focus:border-primary w-full md:w-auto"
                                            />
                                            <button onClick={handleBioSave} className="p-1 hover:text-green-400"><Check size={16} /></button>
                                        </div>
                                    ) : (
                                        <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2 group cursor-pointer" onClick={() => setIsEditing(true)}>
                                            {user.bio || bio}
                                            <Edit2 size={12} className="opacity-0 group-hover:opacity-50 transition-opacity" />
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                                    <div className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs font-mono flex items-center gap-2">
                                        <Shield size={12} />
                                        LEVEL 4 CLEARANCE
                                    </div>
                                    <div className={`px-3 py-1 border rounded-full text-xs font-mono flex items-center gap-2 ${isConnected ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                                        <Wallet size={12} />
                                        {isConnected ? 'CONNECTED' : 'NO WALLET'}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-border/50">
                                    <h3 className="text-sm font-medium mb-3 text-muted-foreground">Wallet Connection</h3>
                                    {isConnected && walletAddress ? (
                                        <div className="bg-secondary/30 rounded-lg p-3 flex items-center justify-between group">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                                                    <Wallet size={18} />
                                                </div>
                                                <div className="text-left">
                                                    <p className="text-xs text-muted-foreground">Connected Address</p>
                                                    <p className="text-sm font-mono break-all">{walletAddress.slice(0, 10)}...{walletAddress.slice(-6)}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="Copy" onClick={() => walletAddress && navigator.clipboard.writeText(walletAddress)}>
                                                    <Copy size={16} />
                                                </button>
                                                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors" title="View on Explorer">
                                                    <ExternalLink size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={handleConnectWallet}
                                            disabled={isConnecting}
                                            className="w-full py-3 bg-primary/10 hover:bg-primary/20 border border-primary/30 border-dashed rounded-xl text-primary font-medium transition-all flex items-center justify-center gap-2"
                                        >
                                            {isConnecting ? (
                                                <>
                                                    <Loader2 size={18} className="animate-spin" />
                                                    Connecting Wallet...
                                                </>
                                            ) : (
                                                <>
                                                    <Wallet size={18} />
                                                    Connect Cardano Wallet
                                                </>
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
                        {/* Engagement Chart */}
                        <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
                                <Activity size={20} className="text-primary" /> Engagement History
                            </h3>
                            <div className="h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={engagementData}>
                                        <defs>
                                            <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                        <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                                        />
                                        <Area type="monotone" dataKey="likes" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorLikes)" />
                                        <Area type="monotone" dataKey="posts" stroke="#ec4899" fillOpacity={1} fill="url(#colorPosts)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Activity Distribution */}
                        <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
                                <BarChart2 size={20} className="text-primary" /> Activity Distribution
                            </h3>
                            <div className="h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={activityDistribution}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {activityDistribution.map((_entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                                        />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Reputation Radar */}
                        <div className="bg-card border border-border rounded-xl p-6 shadow-lg md:col-span-2">
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-foreground">
                                <Shield size={20} className="text-primary" /> Reputation Metrics
                            </h3>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={reputationData}>
                                        <PolarGrid stroke="hsl(var(--border))" />
                                        <PolarAngleAxis dataKey="subject" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="hsl(var(--border))" />
                                        <Radar
                                            name="My Stats"
                                            dataKey="A"
                                            stroke="#8b5cf6"
                                            fill="#8b5cf6"
                                            fillOpacity={0.6}
                                        />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};
