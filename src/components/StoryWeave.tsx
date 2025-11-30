import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createStory, contributeToStory, getStoryState, getAllStories, seedStories } from '../services/midnight';
import { useAuth } from '../auth/AuthContext';
import { BookOpen, Feather, Lock, Eye, Sparkles, Loader2 } from 'lucide-react';

export const StoryWeave: React.FC = () => {
    const { user } = useAuth();
    const [stories, setStories] = useState<any[]>([]);
    const [activeStory, setActiveStory] = useState<any>(null);
    const [whisperInput, setWhisperInput] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showNewStoryModal, setShowNewStoryModal] = useState(false);

    useEffect(() => {
        seedStories();
        loadStories();
        const interval = setInterval(loadStories, 5000); // Poll for updates
        return () => clearInterval(interval);
    }, []);

    const loadStories = async () => {
        const all = await getAllStories();
        setStories(all);
        if (activeStory) {
            const updated = await getStoryState(activeStory.id);
            setActiveStory(updated);
        }
    };

    const handleCreateStory = async () => {
        if (!whisperInput.trim() || !user) return;
        setIsSubmitting(true);
        try {
            await createStory(whisperInput, user.username);
            setWhisperInput('');
            setShowNewStoryModal(false);
            loadStories();
        } catch (e) {
            console.error(e);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleContribute = async () => {
        if (!whisperInput.trim() || !user || !activeStory) return;
        setIsSubmitting(true);
        try {
            await contributeToStory(activeStory.id, whisperInput, user.username);
            setWhisperInput('');
            const updated = await getStoryState(activeStory.id);
            setActiveStory(updated);
            loadStories();
        } catch (e) {
            console.error(e);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                        Whisper Weave
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Collaborative, anonymous storytelling secured by Midnight.
                    </p>
                </div>
                <button
                    onClick={() => setShowNewStoryModal(true)}
                    className="px-4 py-2 bg-primary hover:bg-primary/90 rounded-full flex items-center gap-2 transition-all"
                >
                    <Feather size={16} /> Start New Weave
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Story List */}
                <div className="space-y-4 md:sticky md:top-24 md:max-h-[calc(100vh-8rem)] md:overflow-y-auto pr-2 custom-scrollbar">
                    <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Active Weaves</h2>
                    {stories.map(story => (
                        <motion.div
                            key={story.id}
                            layoutId={story.id}
                            onClick={async () => setActiveStory(await getStoryState(story.id))}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${activeStory?.id === story.id ? 'bg-primary/10 border-primary' : 'bg-card/50 border-border hover:border-primary/50'}`}
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-mono text-xs text-muted-foreground">#{story.id}</span>
                                {story.isComplete ? (
                                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <Eye size={10} /> REVEALED
                                    </span>
                                ) : (
                                    <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <Lock size={10} /> ENCRYPTED
                                    </span>
                                )}
                            </div>
                            <div className="flex gap-1 mt-3">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`h-1.5 flex-1 rounded-full ${i < story.whisperCount ? 'bg-primary' : 'bg-secondary'}`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Active Story View */}
                <div className="md:col-span-2 bg-card/30 backdrop-blur-xl border border-border rounded-2xl p-8 min-h-[500px] relative overflow-hidden">
                    {activeStory ? (
                        <AnimatePresence mode="wait">
                            {activeStory.isComplete ? (
                                <motion.div
                                    key="complete"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="space-y-6"
                                >
                                    <div className="flex items-center gap-2 text-green-400 mb-6">
                                        <Sparkles size={20} />
                                        <span className="font-bold tracking-widest">STORY REVEALED</span>
                                    </div>
                                    <div className="prose prose-invert max-w-none">
                                        {activeStory.content.map((whisper: string, i: number) => (
                                            <motion.p
                                                key={i}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.2 }}
                                                className="text-lg leading-relaxed"
                                            >
                                                {whisper}
                                            </motion.p>
                                        ))}
                                    </div>
                                    <div className="pt-8 border-t border-border/50 text-center">
                                        <p className="text-sm text-muted-foreground italic">
                                            "A story woven by 5 strangers in the dark."
                                        </p>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="incomplete"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex flex-col h-full"
                                >
                                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
                                        <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center relative">
                                            <Lock size={32} className="text-muted-foreground" />
                                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                                                <circle cx="48" cy="48" r="46" stroke="currentColor" strokeWidth="4" fill="none" className="text-secondary" />
                                                <circle cx="48" cy="48" r="46" stroke="currentColor" strokeWidth="4" fill="none" className="text-primary" strokeDasharray="289" strokeDashoffset={289 - (289 * activeStory.whisperCount) / 5} />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold">The Weave is Incomplete</h3>
                                            <p className="text-muted-foreground">
                                                {5 - activeStory.whisperCount} more whispers needed to reveal the truth.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-6 border-t border-border/50">
                                        <textarea
                                            value={whisperInput}
                                            onChange={(e) => setWhisperInput(e.target.value)}
                                            placeholder="Add your whisper to the thread..."
                                            className="w-full bg-secondary/50 rounded-xl p-4 min-h-[100px] outline-none border border-transparent focus:border-primary/50 transition-all resize-none mb-4"
                                        />
                                        <button
                                            onClick={handleContribute}
                                            disabled={isSubmitting || !whisperInput.trim()}
                                            className="w-full py-3 bg-primary hover:bg-primary/90 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            {isSubmitting ? <Loader2 className="animate-spin" /> : <Feather size={18} />}
                                            Contribute Whisper (Encrypt & Prove)
                                        </button>
                                        <p className="text-xs text-center text-muted-foreground mt-3">
                                            Your contribution is encrypted and anonymized via ZK-proofs.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                            <BookOpen size={48} className="mb-4 opacity-20" />
                            <p>Select a weave to view or contribute</p>
                        </div>
                    )}
                </div>
            </div>

            {/* New Story Modal */}
            <AnimatePresence>
                {showNewStoryModal && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-2xl"
                        >
                            <h3 className="text-xl font-bold mb-4">Start a New Weave</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                You are starting a new chain. Write the opening line. It will be encrypted until 4 others join you.
                            </p>
                            <textarea
                                value={whisperInput}
                                onChange={(e) => setWhisperInput(e.target.value)}
                                placeholder="Once upon a time in the digital void..."
                                className="w-full bg-secondary/50 rounded-xl p-4 min-h-[120px] outline-none border border-transparent focus:border-primary/50 transition-all resize-none mb-6"
                            />
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowNewStoryModal(false)}
                                    className="flex-1 py-2 rounded-lg hover:bg-secondary transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreateStory}
                                    disabled={isSubmitting || !whisperInput.trim()}
                                    className="flex-1 py-2 bg-primary hover:bg-primary/90 rounded-lg font-bold disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Encrypting...' : 'Start Weave'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};
