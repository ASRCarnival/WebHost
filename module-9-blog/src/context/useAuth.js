/* Part 1, Step 2: Provide a reusable hook for accessing the authentication context.*/
import { useContext } from "react";
import AuthContext from "./AuthContext";

// Accessing the authentication context in other components.
function useAuth() {
    return useContext(AuthContext);
}

export default useAuth;