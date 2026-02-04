import { createContext,useEffect, useState } from "react";


export const AuthContext = createContext();

export function AuthProvider(props) {
    const { children } = props;
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            setLoading(false);
        })();
    }, []);

    const relogin = async (refreshToken) => {

    };

    const login = async (accessToken) => {

    };

    const logout = async () => { 

    };

    const updateUser = async (key, value) => {

    };

    const data = {
        accessToken: token,
        user,
        login,
        logout,
        updateUser,
    };
    if (loading) return null;
    return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
}