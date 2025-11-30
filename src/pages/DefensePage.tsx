import React, { useEffect, useState, useRef } from 'react';
import { Layout } from '../components/Layout';
import { getPosts } from '../services/feed';
import { Post } from '../types';
import { Shield, Lock, AlertTriangle, Radio, Map as MapIcon, Send, Wifi, WifiOff, Activity, BarChart2, PieChart as PieChartIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { addPostTx } from '../services/midnight';
import { useAuth } from '../auth/AuthContext';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend
} from 'recharts';

export const DefensePage: React.FC = () => {
    const { user } = useAuth();
    const [securePosts, setSecurePosts] = useState<Post[]>([]);
    const [activeTab, setActiveTab] = useState<'feed' | 'map' | 'comms' | 'analytics'>('feed');
    const [commsInput, setCommsInput] = useState('');
    const [intelInput, setIntelInput] = useState('');
    const [tacticalInput, setTacticalInput] = useState('');
    const [selectedRank, setSelectedRank] = useState('General');
    const [commsLog, setCommsLog] = useState<{ sender: string, msg: string, time: number, rank: string }[]>([]);
    const [isSendingSOS, setIsSendingSOS] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const ranks = ['General', 'Captain', 'Lieutenant', 'Sergeant', 'Private'];

    useEffect(() => {
        loadSecurePosts();
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [commsLog]);

    const loadSecurePosts = async () => {
        const allPosts = await getPosts();
        const defensePosts = allPosts.filter(p => p.groupIds?.some(gid => gid.startsWith('def-')));
        setSecurePosts(defensePosts);
    };


    const handleSendComms = async () => {
        if (!commsInput.trim() || !user) return;

        const newMsg = { sender: user.username, msg: commsInput, time: Date.now(), rank: selectedRank };
        setCommsLog(prev => [...prev, newMsg]);
        setCommsInput('');

        // Simulate Midnight Transaction
        console.log(`[Defense] Encrypting message for ${selectedRank} via Midnight...`);
        await addPostTx(newMsg.msg, 2, 'def-ops');
    };

    const handleSubmitIntel = async () => {
        if (!intelInput.trim() || !user) return;
        console.log(`[Defense] Submitting Intel to ${selectedRank}...`);
        await addPostTx(`[INTEL REPORT] ${intelInput}`, 2, 'def-intel');
        setIntelInput('');
        alert("Intel Report Submitted to " + selectedRank);
    };

    const handleSubmitTactical = async () => {
        if (!tacticalInput.trim() || !user) return;
        console.log(`[Defense] Submitting Tactical Plan to ${selectedRank}...`);
        await addPostTx(`[TACTICAL PLAN] ${tacticalInput}`, 2, 'def-tactical');
        setTacticalInput('');
        alert("Tactical Plan Submitted to " + selectedRank);
    };

    const handleSOS = async () => {
        if (!confirm("CONFIRM SOS SIGNAL? This will be permanently recorded on the blockchain.")) return;
        setIsSendingSOS(true);
        try {
            console.log("[Defense] Generating High-Priority ZK Proof...");
            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log("[Defense] SOS Broadcasted to Midnight Sidechain.");
            alert("SOS SIGNAL BROADCASTED SUCCESSFULLY. ID: " + Math.random().toString(36).substr(2, 9).toUpperCase());
        } finally {
            setIsSendingSOS(false);
        }
    };

    // Mock Data for Analytics
    const threatData = [
        { time: '00:00', level: 20 }, { time: '04:00', level: 35 },
        { time: '08:00', level: 15 }, { time: '12:00', level: 60 },
        { time: '16:00', level: 45 }, { time: '20:00', level: 80 },
        { time: '24:00', level: 30 },
    ];

    const defenseAllocationData = [
        { name: 'Cyber', value: 400 },
        { name: 'Physical', value: 300 },
        { name: 'Intel', value: 300 },
        { name: 'R&D', value: 200 },
    ];
    const COLORS = ['#EF4444', '#B91C1C', '#7F1D1D', '#450A0A'];

    const radarData = [
        { subject: 'Network Security', A: 120, fullMark: 150 },
        { subject: 'Encryption', A: 98, fullMark: 150 },
        { subject: 'Response Time', A: 86, fullMark: 150 },
        { subject: 'Resource Availability', A: 99, fullMark: 150 },
        { subject: 'Threat Detection', A: 85, fullMark: 150 },
        { subject: 'User Awareness', A: 65, fullMark: 150 },
    ];

    return (
        <Layout>
            <div className="relative min-h-[calc(100vh-100px)] overflow-hidden rounded-xl border border-red-900/30 bg-black/90 font-mono">
                {/* CRT Scanline Effect */}
                <div className="absolute inset-0 pointer-events-none z-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat opacity-20" />
                <div className="absolute inset-0 pointer-events-none z-20 animate-scanline bg-gradient-to-b from-transparent via-red-500/5 to-transparent h-[100px] w-full" />

                <div className="max-w-6xl mx-auto relative z-10 p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8 border-b border-red-500/30 pb-4">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Shield className="text-red-500 w-10 h-10" />
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute inset-0 bg-red-500 rounded-full blur-lg -z-10"
                                />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-red-500 tracking-widest">DEFENSE DASHBOARD</h1>
                                <p className="text-xs text-red-400/70 flex items-center gap-2">
                                    <Lock size={10} /> SECURE CHANNEL • MIDNIGHT ENCRYPTED • LEVEL 4
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={handleSOS}
                                disabled={isSendingSOS}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded animate-pulse flex items-center gap-2 mr-4"
                            >
                                <AlertTriangle size={16} /> {isSendingSOS ? 'BROADCASTING...' : 'SOS SIGNAL'}
                            </button>

                            {[
                                { id: 'feed', icon: Radio, label: 'INTEL' },
                                { id: 'map', icon: MapIcon, label: 'TACTICAL' },
                                { id: 'comms', icon: Wifi, label: 'SECURE COMMS' },
                                { id: 'analytics', icon: Activity, label: 'ANALYTICS' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`px-4 py-2 rounded border transition-all flex items-center gap-2 text-sm ${activeTab === tab.id ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-transparent border-red-900/30 text-red-900/50 hover:text-red-500 hover:border-red-500/50'}`}
                                >
                                    <tab.icon size={14} /> {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="min-h-[500px]">
                        {activeTab === 'feed' && (
                            <div className="space-y-6">
                                <div className="bg-black/60 border border-red-500/20 rounded-lg p-4">
                                    <h3 className="text-red-400 text-sm font-bold mb-3 flex items-center gap-2">
                                        <Send size={14} /> SUBMIT INTEL REPORT
                                    </h3>
                                    <div className="flex gap-2 mb-2">
                                        <select
                                            value={selectedRank}
                                            onChange={(e) => setSelectedRank(e.target.value)}
                                            className="bg-black border border-red-500/30 text-red-400 text-xs rounded px-2 py-1 outline-none"
                                        >
                                            {ranks.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
                                        </select>
                                        <input
                                            type="text"
                                            value={intelInput}
                                            onChange={(e) => setIntelInput(e.target.value)}
                                            placeholder="ENTER CLASSIFIED INTEL..."
                                            className="flex-1 bg-black border border-red-500/30 rounded px-3 py-1 text-red-100 text-sm outline-none focus:border-red-500"
                                        />
                                        <button onClick={handleSubmitIntel} className="bg-red-600 hover:bg-red-700 text-white px-4 rounded text-xs font-bold">
                                            SUBMIT
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {securePosts.map((post, index) => (
                                        <motion.div
                                            key={post.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="bg-black/60 border border-red-500/20 rounded-lg p-5 relative overflow-hidden group hover:border-red-500/60 transition-all"
                                        >
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="font-mono text-xs text-red-400 bg-red-950/50 px-2 py-0.5 rounded border border-red-900">
                                                    [ENCRYPTED]
                                                </span>
                                                <span className="text-xs text-red-300/70">//{post.author}</span>
                                            </div>
                                            <p className="font-mono text-sm text-red-100/90 mb-4 border-l-2 border-red-500/30 pl-3 py-1 group-hover:border-red-500 transition-colors">
                                                {post.content}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'map' && (
                            <div className="space-y-4">
                                <div className="bg-black/60 border border-red-500/20 rounded-lg p-4 flex gap-2 items-center">
                                    <span className="text-red-400 text-xs font-bold whitespace-nowrap">TACTICAL COMMAND:</span>
                                    <select
                                        value={selectedRank}
                                        onChange={(e) => setSelectedRank(e.target.value)}
                                        className="bg-black border border-red-500/30 text-red-400 text-xs rounded px-2 py-1 outline-none"
                                    >
                                        {ranks.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
                                    </select>
                                    <input
                                        type="text"
                                        value={tacticalInput}
                                        onChange={(e) => setTacticalInput(e.target.value)}
                                        placeholder="ENTER COORDINATES / ORDERS..."
                                        className="flex-1 bg-black border border-red-500/30 rounded px-3 py-1 text-red-100 text-sm outline-none focus:border-red-500"
                                    />
                                    <button onClick={handleSubmitTactical} className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded text-xs font-bold">
                                        EXECUTE
                                    </button>
                                </div>
                                <div className="relative h-[500px] bg-red-950/10 rounded-lg border border-red-500/20 overflow-hidden">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_70%)]" />
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.1)_1px,transparent_1px)] bg-[length:50px_50px]" />
                                    {/* Mock Targets */}
                                    {[
                                        { x: '20%', y: '30%', label: 'UNIT ALPHA' },
                                        { x: '60%', y: '50%', label: 'TARGET BRAVO' },
                                        { x: '40%', y: '80%', label: 'OUTPOST 7' }
                                    ].map((target, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: i * 0.5 }}
                                            className="absolute flex flex-col items-center gap-2"
                                            style={{ left: target.x, top: target.y }}
                                        >
                                            <div className="relative">
                                                <div className="w-3 h-3 bg-red-500 rounded-full" />
                                                <div className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                                            </div>
                                            <span className="text-[10px] text-red-400 bg-black/80 px-1 rounded border border-red-500/30">{target.label}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'comms' && (
                            <div className="h-[500px] flex flex-col bg-black/40 border border-red-500/30 rounded-lg overflow-hidden">
                                <div className="bg-red-950/30 p-3 border-b border-red-500/20 flex justify-between items-center">
                                    <span className="text-xs text-red-400 font-bold flex items-center gap-2">
                                        <Wifi size={14} /> LIVE FEED // ENCRYPTED
                                    </span>
                                    <span className="text-[10px] text-red-500/50">MIDNIGHT PROTOCOL ACTIVE</span>
                                </div>
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono">
                                    {commsLog.length === 0 && (
                                        <div className="text-center text-red-500/30 mt-20">
                                            <WifiOff size={48} className="mx-auto mb-2" />
                                            <p>NO ACTIVE TRANSMISSIONS</p>
                                        </div>
                                    )}
                                    {commsLog.map((log, i) => (
                                        <div key={i} className={`flex flex-col ${log.sender === user?.username ? 'items-end' : 'items-start'}`}>
                                            <div className={`max-w-[80%] p-3 rounded ${log.sender === user?.username ? 'bg-red-900/20 border border-red-500/40 text-red-100' : 'bg-zinc-900 border border-zinc-700 text-zinc-300'}`}>
                                                <p className="text-sm">{log.msg}</p>
                                            </div>
                                            <span className="text-[10px] text-red-500/40 mt-1">{log.sender} [TO: {log.rank?.toUpperCase()}] • {new Date(log.time).toLocaleTimeString()}</span>
                                        </div>
                                    ))}
                                    <div ref={chatEndRef} />
                                </div>
                                <div className="p-4 bg-red-950/10 border-t border-red-500/20 flex gap-2">
                                    <select
                                        value={selectedRank}
                                        onChange={(e) => setSelectedRank(e.target.value)}
                                        className="bg-black border border-red-500/30 text-red-400 text-xs rounded px-2 py-2 outline-none"
                                    >
                                        {ranks.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
                                    </select>
                                    <input
                                        type="text"
                                        value={commsInput}
                                        onChange={(e) => setCommsInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSendComms()}
                                        placeholder="ENTER ENCRYPTED MESSAGE..."
                                        className="flex-1 bg-black border border-red-500/30 rounded px-4 py-2 text-red-100 text-sm outline-none focus:border-red-500 transition-colors placeholder:text-red-900/50"
                                    />
                                    <button
                                        onClick={handleSendComms}
                                        className="bg-red-500/20 hover:bg-red-500/40 text-red-400 border border-red-500/50 rounded px-4 py-2 transition-all"
                                    >
                                        <Send size={16} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'analytics' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
                                {/* Threat Level Chart */}
                                <div className="bg-black/60 border border-red-500/20 rounded-lg p-4">
                                    <h3 className="text-red-400 text-sm font-bold mb-4 flex items-center gap-2">
                                        <Activity size={16} /> THREAT LEVEL HISTORY
                                    </h3>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={threatData}>
                                                <defs>
                                                    <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8} />
                                                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                                <XAxis dataKey="time" stroke="#666" fontSize={12} />
                                                <YAxis stroke="#666" fontSize={12} />
                                                <Tooltip
                                                    contentStyle={{ backgroundColor: '#000', borderColor: '#EF4444', color: '#EF4444' }}
                                                    itemStyle={{ color: '#EF4444' }}
                                                />
                                                <Area type="monotone" dataKey="level" stroke="#EF4444" fillOpacity={1} fill="url(#colorLevel)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* Defense Allocation Pie Chart */}
                                <div className="bg-black/60 border border-red-500/20 rounded-lg p-4">
                                    <h3 className="text-red-400 text-sm font-bold mb-4 flex items-center gap-2">
                                        <PieChartIcon size={16} /> RESOURCE ALLOCATION
                                    </h3>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={defenseAllocationData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    fill="#8884d8"
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    {defenseAllocationData.map((_entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip
                                                    contentStyle={{ backgroundColor: '#000', borderColor: '#EF4444', color: '#EF4444' }}
                                                    itemStyle={{ color: '#EF4444' }}
                                                />
                                                <Legend />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* Defense Metrics Radar Chart */}
                                <div className="bg-black/60 border border-red-500/20 rounded-lg p-4 md:col-span-2">
                                    <h3 className="text-red-400 text-sm font-bold mb-4 flex items-center gap-2">
                                        <BarChart2 size={16} /> SYSTEM READINESS METRICS
                                    </h3>
                                    <div className="h-[300px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                                <PolarGrid stroke="#333" />
                                                <PolarAngleAxis dataKey="subject" stroke="#999" fontSize={12} />
                                                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#666" />
                                                <Radar
                                                    name="Current Status"
                                                    dataKey="A"
                                                    stroke="#EF4444"
                                                    fill="#EF4444"
                                                    fillOpacity={0.6}
                                                />
                                                <Tooltip
                                                    contentStyle={{ backgroundColor: '#000', borderColor: '#EF4444', color: '#EF4444' }}
                                                    itemStyle={{ color: '#EF4444' }}
                                                />
                                            </RadarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout >
    );
};

