import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from 'react';
import * as SecureStore from 'expo-secure-store';

const ACCESS_KEY = 'access_token';
const REFRESH_KEY = 'refresh_token';

export function getAccessToken() {
    return SecureStore.getItemAsync(ACCESS_KEY);
}

async function saveTokens(accessToken: string, refreshToken: string) {
    await SecureStore.setItemAsync(ACCESS_KEY, accessToken);
    await SecureStore.setItemAsync(REFRESH_KEY, refreshToken);
}

async function clearTokens() {
    await SecureStore.deleteItemAsync(ACCESS_KEY);
    await SecureStore.deleteItemAsync(REFRESH_KEY);
}

type AuthContextValue = {
    token: string | null;
    loading: boolean;
    setSession: (accessToken: string, refreshToken: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAccessToken()
            .then(setToken)
            .finally(() => setLoading(false));
    }, []);

    async function setSession(accessToken: string, refreshToken: string) {
        await saveTokens(accessToken, refreshToken);
        setToken(accessToken);
    }

    async function logout() {
        await clearTokens();
        setToken(null);
    }

    return (
        <AuthContext.Provider value={{ token, loading, setSession, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider');
    return ctx;
}
