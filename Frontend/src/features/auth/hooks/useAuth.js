import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async (email, password) => {
        setLoading(true);

        try {
            const data = await login({ email, password });

            if (!data?.user) return false;

            setUser(data.user);
            return true;

        } catch (error) {
            console.error("Login failed:", error);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (username, email, password) => {
        setLoading(true);

        try {
            const data = await register({ username, email, password });

            if (!data?.user) return false;

            setUser(data.user);
            return true;

        } catch (error) {
            console.error("Register failed:", error);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);

        try {
            await logout();
            setUser(null);
            return true;

        } catch (error) {
            console.error("Logout failed:", error);
            return false;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe();
                setUser(data?.user || null);

            } catch (error) {
                console.error("Get user failed:", error);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        getAndSetUser();
    }, [setUser, setLoading]);

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout
    };
};

