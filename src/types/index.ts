export interface User {
    username: string;
    pkh: string;
    profilePicture?: string;
    bio?: string;
}

export interface Group {
    groupId: string;
    name: string;
    members: string[];
}

export interface Comment {
    id: string;
    author: string;
    content: string;
    timestamp: number;
}

export interface Post {
    id: string;
    author: string;
    content: string;
    timestamp: number;
    likes: number;
    visibility: number; // 0: Public, 1: Private, 2: Group
    groupIds?: string[];
    mediaUrl?: string;
    mediaType?: 'image' | 'video';
    comments: Comment[];
}

