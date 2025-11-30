import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Search, UserPlus, Users as UsersIcon, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import usersData from '../data/users.json';
import { useAuth } from '../auth/AuthContext';

export const UsersPage: React.FC = () => {
    const { user: currentUser } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [followedUsers, setFollowedUsers] = useState<string[]>([]);
    const [displayedUsers, setDisplayedUsers] = useState(usersData.slice(0, 50)); // Initial load

    useEffect(() => {
        // Load followed users from local storage
        const stored = localStorage.getItem('followed_users');
        if (stored) {
            setFollowedUsers(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        const filtered = usersData.filter(u =>
            u.username.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setDisplayedUsers(filtered.slice(0, 50)); // Limit to 50 for performance
    }, [searchTerm]);

    const handleFollow = (username: string) => {
        let newFollowed;
        if (followedUsers.includes(username)) {
            newFollowed = followedUsers.filter(u => u !== username);
        } else {
            newFollowed = [...followedUsers, username];
        }
        setFollowedUsers(newFollowed);
        localStorage.setItem('followed_users', JSON.stringify(newFollowed));
    };

    const handleCreateGroup = () => {
        const groupName = prompt("Enter group name:");
        if (groupName) {
            alert(`Group "${groupName}" created successfully! (Mock)`);
        }
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                            Community
                        </h1>
                        <p className="text-muted-foreground">Discover and connect with other weavers.</p>
                    </div>
                    <button
                        onClick={handleCreateGroup}
                        className="px-4 py-2 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
                    >
                        <UsersIcon size={18} /> Create Group
                    </button>
                </div>

                {/* Search Bar */}
                <div className="relative mb-8">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-card border border-border rounded-xl py-3 pl-12 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
                    />
                </div>

                {/* Users Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {displayedUsers.map((u, index) => (
                        <motion.div
                            key={u.username}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-card border border-border rounded-xl p-4 flex items-center justify-between hover:border-primary/30 transition-all group"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center text-foreground font-bold border border-border">
                                    {u.username[0].toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground">{u.username}</h3>
                                    <p className="text-xs text-muted-foreground truncate max-w-[100px]">
                                        {u.pkh.slice(0, 8)}...
                                    </p>
                                </div>
                            </div>

                            {currentUser?.username !== u.username && (
                                <button
                                    onClick={() => handleFollow(u.username)}
                                    className={`p-2 rounded-full transition-all ${followedUsers.includes(u.username)
                                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                                        : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                                        }`}
                                >
                                    {followedUsers.includes(u.username) ? <Check size={16} /> : <UserPlus size={16} />}
                                </button>
                            )}
                        </motion.div>
                    ))}
                </div>

                {displayedUsers.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No users found matching "{searchTerm}"
                    </div>
                )}
            </div>
        </Layout>
    );
};
