import React, { useState, useRef } from 'react';
import { Send, Image as ImageIcon, Lock, Globe, Users, ChevronDown, X, Check } from 'lucide-react';
import groupsData from '../data/groups.json';
import { motion, AnimatePresence } from 'framer-motion';

export const PostCreator: React.FC<{ onPost: (content: string, visibility: number, groupIds?: string[], media?: File) => void }> = ({ onPost }) => {
    const [content, setContent] = useState('');
    const [visibility, setVisibility] = useState(0); // 0=Public, 1=Private, 2=Group
    const [selectedGroups, setSelectedGroups] = useState<string[]>([groupsData[0].groupId]);
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [showGroupSelector, setShowGroupSelector] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            setIsExpanded(true);
        }
    };

    const clearFile = () => {
        setSelectedFile(null);
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const toggleGroup = (groupId: string) => {
        setSelectedGroups(prev =>
            prev.includes(groupId)
                ? prev.filter(id => id !== groupId)
                : [...prev, groupId]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim() && !selectedFile) return;
        onPost(content, visibility, visibility === 2 ? selectedGroups : undefined, selectedFile || undefined);
        setContent('');
        clearFile();
        setIsExpanded(false);
    };

    return (
        <motion.div
            layout
            className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-1 mb-8 shadow-xl overflow-visible z-30 relative"
        >
            <form onSubmit={handleSubmit} className="relative">
                <motion.textarea
                    layout
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onFocus={() => setIsExpanded(true)}
                    placeholder="What's your story?"
                    className={`w-full bg-transparent rounded-xl p-4 outline-none resize-none text-lg placeholder:text-muted-foreground/50 transition-all ${isExpanded || previewUrl ? 'min-h-[120px]' : 'min-h-[60px]'}`}
                />

                <AnimatePresence>
                    {previewUrl && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="px-4 pb-2 relative"
                        >
                            <div className="relative inline-block">
                                {selectedFile?.type.startsWith('video/') ? (
                                    <video src={previewUrl} className="h-32 rounded-lg border border-border/50 object-cover" controls />
                                ) : (
                                    <img src={previewUrl} alt="Preview" className="h-32 rounded-lg border border-border/50 object-cover" />
                                )}
                                <button
                                    type="button"
                                    onClick={clearFile}
                                    className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 shadow-lg hover:bg-destructive/90 transition-colors"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="px-4 pb-4"
                        >
                            <div className="h-px w-full bg-border/50 mb-4" />

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileSelect}
                                        accept="image/*,video/*"
                                        className="hidden"
                                    />
                                    <motion.button
                                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                                        whileTap={{ scale: 0.9 }}
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className={`p-2 rounded-full transition-colors ${selectedFile ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
                                    >
                                        <ImageIcon size={20} />
                                    </motion.button>

                                    <div className="h-6 w-px bg-border mx-1" />

                                    <div className="flex items-center gap-1 bg-secondary/50 rounded-full p-1 border border-border/50">
                                        {[
                                            { id: 0, icon: Globe, label: 'Public' },
                                            { id: 1, icon: Lock, label: 'Private' },
                                            { id: 2, icon: Users, label: 'Group' }
                                        ].map((opt) => (
                                            <button
                                                key={opt.id}
                                                type="button"
                                                onClick={() => setVisibility(opt.id)}
                                                className={`p-2 rounded-full transition-all relative ${visibility === opt.id ? 'text-white' : 'text-muted-foreground hover:text-foreground'}`}
                                                title={opt.label}
                                            >
                                                {visibility === opt.id && (
                                                    <motion.div
                                                        layoutId="visibility-pill"
                                                        className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/30"
                                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                    />
                                                )}
                                                <span className="relative z-10">
                                                    <opt.icon size={16} />
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    {visibility === 2 && (
                                        <div className="relative">
                                            <button
                                                type="button"
                                                onClick={() => setShowGroupSelector(!showGroupSelector)}
                                                className="flex items-center gap-2 bg-secondary/50 text-sm rounded-lg pl-3 pr-3 py-2 border border-border/50 hover:bg-secondary transition-colors"
                                            >
                                                <span>{selectedGroups.length} Group{selectedGroups.length !== 1 ? 's' : ''}</span>
                                                <ChevronDown size={14} className={`transition-transform ${showGroupSelector ? 'rotate-180' : ''}`} />
                                            </button>

                                            <AnimatePresence>
                                                {showGroupSelector && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50"
                                                    >
                                                        <div className="p-2 space-y-1 max-h-48 overflow-y-auto">
                                                            {groupsData.map(g => (
                                                                <button
                                                                    key={g.groupId}
                                                                    type="button"
                                                                    onClick={() => toggleGroup(g.groupId)}
                                                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${selectedGroups.includes(g.groupId) ? 'bg-primary/20 text-primary' : 'hover:bg-secondary'}`}
                                                                >
                                                                    <span>{g.name}</span>
                                                                    {selectedGroups.includes(g.groupId) && <Check size={14} />}
                                                                </button>
                                                            ))}
                                                            <div className="h-px bg-border/50 my-1" />
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    const name = prompt("Enter new group name:");
                                                                    if (name) alert(`Group "${name}" created! (Mock)`);
                                                                }}
                                                                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
                                                            >
                                                                <Users size={14} />
                                                                <span>Create New Group</span>
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="submit"
                                    disabled={!content.trim() && !selectedFile}
                                    className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary to-purple-600 text-white rounded-full font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <span>Weave</span>
                                    <Send size={16} />
                                </motion.button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </motion.div>
    );
};
