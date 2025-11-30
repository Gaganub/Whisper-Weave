import users from '../data/users.json';
import { User } from '../types/index';

export const login = async (username: string, password: string): Promise<User | null> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        const { password: _, ...safeUser } = user;
        return safeUser as User;
    }
    return null;
};

export const getUser = (username: string): User | undefined => {
    const user = users.find(u => u.username === username);
    if (user) {
        const { password: _, ...safeUser } = user;
        return safeUser as User;
    }
    return undefined;
};
