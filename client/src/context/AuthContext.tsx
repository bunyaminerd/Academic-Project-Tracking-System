/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';

interface User {
    sub: string;
    email: string;
    fullName: string;
    role?: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (token: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

function decodeToken(token: string): User | null {
    try {
        const decoded: unknown = jwtDecode(token);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const d = decoded as any;
        if (d.exp * 1000 < Date.now()) return null;
        return {
            sub: d.sub,
            email: d.email,
            fullName: d.FullName,
            role: d.role,
        };
    } catch {
        return null;
    }
}

const storedToken = localStorage.getItem('token');
const initialUser = storedToken ? decodeToken(storedToken) : null;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(initialUser ? storedToken : null);
    const [user, setUser] = useState<User | null>(initialUser);

    const login = (newToken: string) => {
        const decoded = decodeToken(newToken);
        if (decoded) {
            localStorage.setItem('token', newToken);
            setToken(newToken);
            setUser(decoded);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};
