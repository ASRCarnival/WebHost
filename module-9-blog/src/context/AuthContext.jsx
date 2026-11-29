/* Part 1, Step 2: Use (useContext) to create the authentication context. */
import { createContext } from "react";

// Create a shared authentication context.
const AuthContext = createContext(null);

export default AuthContext;