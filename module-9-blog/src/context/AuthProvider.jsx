/* Part 1, Step 1: Manage authentication state and provide the login/logout functions. */
import { useState } from "react";
import AuthContext from "./AuthContext"

// Provide the authentication context to the application.
export function AuthProvider({ children }) {

    // Recover the previous authenticated user information.
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    // Identify if the user is authenticated.
    const isAuthenticated = user !== null;

    // Authenticate the user and store their information in local storage.
    function login(username, password) {
        // Validate the credentials.
        if (username === "student" && password === "blog123") {
            const userDetails = {
                username: username
            };
            setUser(userDetails);
            localStorage.setItem("user", JSON.stringify(userDetails));
            return true;
        }
        return false;
    }

    // Log out the user and clear their information from local storage.
    function logout() {
        setUser(null);
        localStorage.removeItem("user");
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;