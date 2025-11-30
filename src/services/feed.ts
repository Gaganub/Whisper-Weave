import { Post, Comment } from '../types';

// Mock in-memory store for now
let posts: Post[] = [
    {
        id: '1',
        content: 'The first whisper of the morning...',
        visibility: 0,
        author: 'alice',
        timestamp: Date.now() - 100000,
        likes: 5,
        comments: []
    },
    {
        id: '2',
        content: 'Encrypted coordinates for the rendezvous.',
        visibility: 2,
        groupIds: ['def-001'],
        author: 'bob',
        timestamp: Date.now() - 50000,
        likes: 2,
        comments: []
    }
];

export const getPosts = async (): Promise<Post[]> => {
    return [...posts].sort((a, b) => b.timestamp - a.timestamp);
};

export const createPost = async (post: Omit<Post, 'id' | 'timestamp' | 'likes' | 'comments'>): Promise<Post> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const newPost: Post = {
        ...post,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        likes: 0,
        comments: []
    };

    posts.unshift(newPost);
    return newPost;
};

export const addComment = async (postId: string, author: string, content: string): Promise<Comment> => {
    await new Promise(resolve => setTimeout(resolve, 300));

    const post = posts.find(p => p.id === postId);
    if (!post) throw new Error("Post not found");

    const newComment: Comment = {
        id: Math.random().toString(36).substr(2, 9),
        author,
        content,
        timestamp: Date.now()
    };

    post.comments.push(newComment);
    return newComment;
};
