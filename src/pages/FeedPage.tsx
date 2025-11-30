import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { PostCreator } from '../components/PostCreator';
import { getPosts, createPost, addComment } from '../services/feed';
import { useAuth } from '../auth/AuthContext';
import { Post } from '../types';
import { MessageSquare, Heart, Share2, MoreHorizontal, Copy, Check, Trash2, Flag, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FeedPage: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const { user } = useAuth();
    const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [activeCommentPost, setActiveCommentPost] = useState<string | null>(null);
    const [commentText, setCommentText] = useState('');
    const [activeMenuPost, setActiveMenuPost] = useState<string | null>(null);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        const allPosts = await getPosts();
        setPosts(allPosts);
    };

    const handlePost = async (content: string, visibility: number, groupIds?: string[], media?: File) => {
        if (!user) return;

        // In a real app, we'd upload the media to IPFS here
        let mediaUrl;
        let mediaType: 'image' | 'video' | undefined;
        if (media) {
            mediaUrl = URL.createObjectURL(media);
            mediaType = media.type.startsWith('video/') ? 'video' : 'image';
        }

        await createPost({
            content,
            visibility,
            groupIds,
            author: user.username,
            mediaUrl,
            mediaType
        });
        loadPosts();
    };

    const handleComment = async (postId: string) => {
        if (!user || !commentText.trim()) return;
        await addComment(postId, user.username, commentText);
        setCommentText('');
        loadPosts(); // Reload to see new comment
    };

    const toggleLike = (postId: string) => {
        setLikedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
            } else {
                newSet.add(postId);
            }
            return newSet;
        });
    };

    const handleShare = (postId: string) => {
        navigator.clipboard.writeText(`https://whisper-weave.app/post/${postId}`);
        setCopiedId(postId);
        setTimeout(() => setCopiedId(null), 2000);
        setActiveMenuPost(null);
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <PostCreator onPost={handlePost} />

                <motion.div layout className="space-y-6">
                    <AnimatePresence>
                        {posts.map((post, index) => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:border-primary/30 hover:bg-card/60 transition-all group relative"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-full flex items-center justify-center font-bold text-sm text-primary border border-primary/20">
                                            {post.author[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-sm">{post.author}</span>
                                                {post.groupIds && post.groupIds.map(gid => (
                                                    <span key={gid} className="text-[10px] px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20 font-mono uppercase tracking-wider">
                                                        {gid}
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="text-xs text-muted-foreground">
                                                {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <button
                                            onClick={() => setActiveMenuPost(activeMenuPost === post.id ? null : post.id)}
                                            className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-secondary"
                                        >
                                            <MoreHorizontal size={16} />
                                        </button>

                                        <AnimatePresence>
                                            {activeMenuPost === post.id && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    className="absolute right-0 top-8 bg-card border border-border rounded-lg shadow-xl py-1 w-32 z-20"
                                                >
                                                    <button onClick={() => handleShare(post.id)} className="w-full text-left px-4 py-2 text-sm hover:bg-secondary flex items-center gap-2">
                                                        <Copy size={14} /> Copy Link
                                                    </button>
                                                    <button onClick={() => { alert('Post reported for review.'); setActiveMenuPost(null); }} className="w-full text-left px-4 py-2 text-sm hover:bg-secondary flex items-center gap-2 text-red-400">
                                                        <Flag size={14} /> Report
                                                    </button>
                                                    {user?.username === post.author && (
                                                        <button onClick={() => { alert('Post deleted.'); setActiveMenuPost(null); }} className="w-full text-left px-4 py-2 text-sm hover:bg-secondary flex items-center gap-2 text-red-500">
                                                            <Trash2 size={14} /> Delete
                                                        </button>
                                                    )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                <p className="text-base mb-4 leading-relaxed text-foreground/90 font-light tracking-wide whitespace-pre-wrap">
                                    {post.content}
                                </p>

                                {post.mediaUrl && (
                                    <div className="mb-6 rounded-xl overflow-hidden border border-border/50 bg-black">
                                        {post.mediaType === 'video' || post.mediaUrl.match(/\.(mp4|webm|ogg)$/i) ? (
                                            <video src={post.mediaUrl} controls className="w-full h-auto max-h-[500px]" />
                                        ) : (
                                            <img src={post.mediaUrl} alt="Attachment" className="w-full h-auto max-h-[400px] object-cover" />
                                        )}
                                    </div>
                                )}

                                <div className="flex items-center gap-6 text-muted-foreground text-sm">
                                    <button
                                        onClick={() => toggleLike(post.id)}
                                        className={`flex items-center gap-2 transition-all hover:scale-110 active:scale-95 ${likedPosts.has(post.id) ? 'text-pink-500' : 'hover:text-pink-400'}`}
                                    >
                                        <Heart size={18} fill={likedPosts.has(post.id) ? "currentColor" : "none"} />
                                        <span>{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                                    </button>

                                    <button
                                        onClick={() => setActiveCommentPost(activeCommentPost === post.id ? null : post.id)}
                                        className={`flex items-center gap-2 transition-all hover:scale-110 active:scale-95 ${activeCommentPost === post.id ? 'text-blue-400' : 'hover:text-blue-400'}`}
                                    >
                                        <MessageSquare size={18} />
                                        <span>{post.comments?.length || 0}</span>
                                    </button>

                                    <button
                                        onClick={() => handleShare(post.id)}
                                        className="flex items-center gap-2 hover:text-green-400 transition-all hover:scale-110 active:scale-95 ml-auto"
                                    >
                                        {copiedId === post.id ? <Check size={18} /> : <Share2 size={18} />}
                                        {copiedId === post.id && <span className="text-xs text-green-400">Copied</span>}
                                    </button>
                                </div>

                                <AnimatePresence>
                                    {activeCommentPost === post.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="mt-4 pt-4 border-t border-border/50 overflow-hidden"
                                        >
                                            <div className="space-y-4 mb-4">
                                                {post.comments?.map(comment => (
                                                    <div key={comment.id} className="flex gap-3 text-sm">
                                                        <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-xs font-bold">
                                                            {comment.author[0].toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-bold">{comment.author}</span>
                                                                <span className="text-xs text-muted-foreground">{new Date(comment.timestamp).toLocaleTimeString()}</span>
                                                            </div>
                                                            <p className="text-muted-foreground">{comment.content}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={commentText}
                                                    onChange={(e) => setCommentText(e.target.value)}
                                                    placeholder="Write a reply..."
                                                    className="flex-1 bg-secondary/50 rounded-full px-4 py-2 text-sm outline-none border border-transparent focus:border-primary/50 transition-all"
                                                    onKeyDown={(e) => e.key === 'Enter' && handleComment(post.id)}
                                                />
                                                <button
                                                    onClick={() => handleComment(post.id)}
                                                    disabled={!commentText.trim()}
                                                    className="p-2 bg-primary text-primary-foreground rounded-full disabled:opacity-50"
                                                >
                                                    <Send size={14} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </Layout>
    );
};
