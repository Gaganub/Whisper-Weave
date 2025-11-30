import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, User, Shield, Radio, Menu, X, Feather, Wallet, Loader2, Sun, Moon, Users } from 'lucide-react';

import { CosmicBackground } from './CosmicBackground';
import { MouseSpotlight } from './MouseSpotlight';
import { motion, AnimatePresence } from 'framer-motion';
import { useWallet } from '../context/WalletContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const { walletAddress, isConnecting, connect, disconnect } = useWallet();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleConnectWallet = async () => {
        await connect();
    };

    const handleDisconnectWallet = () => {
        disconnect();
    };

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden relative transition-colors duration-300">
            {theme === 'dark' && <CosmicBackground />}
            <MouseSpotlight />

            {/* Background Ambient Glow - Only show in Light Mode or if Cosmic is hidden */}
            {theme !== 'dark' && (
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px]" />
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150 mix-blend-overlay" />
                </div>
            )}

            <header className="border-b border-border/40 bg-background/80 backdrop-blur-xl sticky top-0 z-40 supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300 relative overflow-hidden">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 relative z-10">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                            </svg>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-none">
                                Whisper
                            </span>
                            <span className="text-sm font-medium text-muted-foreground tracking-widest leading-none">
                                WEAVE
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {user ? (
                            <>
                                <Link to="/feed" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/feed') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>
                                    Feed
                                    {isActive('/feed') && (
                                        <motion.div layoutId="nav-pill" className="absolute inset-0 bg-primary/10 rounded-full -z-10" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                                    )}
                                </Link>
                                <Link to="/stories" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/stories') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>
                                    Stories
                                    {isActive('/stories') && (
                                        <motion.div layoutId="nav-pill" className="absolute inset-0 bg-primary/10 rounded-full -z-10" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                                    )}
                                </Link>
                                <Link to="/defense" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${isActive('/defense') ? 'text-red-500' : 'text-muted-foreground hover:text-red-500 hover:bg-red-500/10'}`}>
                                    <Shield size={14} />
                                    Defense
                                    {isActive('/defense') && (
                                        <motion.div layoutId="nav-pill" className="absolute inset-0 bg-red-500/10 rounded-full -z-10" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                                    )}
                                </Link>

                                <div className="w-px h-6 bg-border/50 mx-2" />

                                <div className="w-px h-6 bg-border/50 mx-2" />

                                <div className="w-px h-6 bg-border/50 mx-2" />

                                <button
                                    onClick={toggleTheme}
                                    className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                                >
                                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                                </button>

                                <Link to="/users" className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive('/users') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>
                                    <Users size={18} />
                                </Link>

                                {/* Wallet Connection */}
                                {walletAddress ? (
                                    <button
                                        onClick={handleDisconnectWallet}
                                        className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-mono hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all"
                                        title="Disconnect Wallet"
                                    >
                                        <Wallet size={12} />
                                        {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleConnectWallet}
                                        disabled={isConnecting}
                                        className="flex items-center gap-2 px-3 py-1.5 bg-secondary hover:bg-primary hover:text-white rounded-full text-xs font-medium transition-all"
                                    >
                                        {isConnecting ? <Loader2 size={12} className="animate-spin" /> : <Wallet size={12} />}
                                        Connect Wallet
                                    </button>
                                )}

                                <Link to="/profile" className="flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full hover:bg-muted/50 transition-all border border-transparent hover:border-border/50">
                                    <div className="w-8 h-8 bg-gradient-to-tr from-primary/80 to-purple-500/80 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-inner overflow-hidden">
                                        {user.profilePicture ? (
                                            <img src={user.profilePicture} alt={user.username} className="w-full h-full object-cover" />
                                        ) : (
                                            user.username[0].toUpperCase()
                                        )}
                                    </div>
                                    <span className="text-sm font-medium">{user.username}</span>
                                </Link>
                                <button onClick={handleLogout} className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors ml-2">
                                    <LogOut size={18} />
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-full text-sm font-medium transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5">
                                Login
                            </Link>
                        )}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden p-2 text-muted-foreground hover:text-foreground" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </header>


            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && user && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/50 p-4 z-30 flex flex-col gap-2 shadow-2xl"
                    >
                        <Link to="/feed" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-lg hover:bg-muted/50 flex items-center gap-3">
                            <Radio size={18} /> Feed
                        </Link>
                        <Link to="/stories" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-lg hover:bg-muted/50 flex items-center gap-3">
                            <Feather size={18} /> Stories
                        </Link>
                        <Link to="/defense" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-lg hover:bg-red-500/10 text-red-500 flex items-center gap-3">
                            <Shield size={18} /> Defense
                        </Link>
                        <Link to="/users" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-lg hover:bg-muted/50 flex items-center gap-3">
                            <Users size={18} /> Community
                        </Link>
                        <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="p-3 rounded-lg hover:bg-muted/50 flex items-center gap-3">
                            <User size={18} /> Profile
                        </Link>
                        <button onClick={handleLogout} className="p-3 rounded-lg hover:bg-destructive/10 text-destructive flex items-center gap-3 text-left">
                            <LogOut size={18} /> Logout
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
                {children}
            </main>
        </div>
    );
};
