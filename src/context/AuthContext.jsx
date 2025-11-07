/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/rules-of-hooks */
import { createContext, useState, useContext, useEffect } from "react";
import { supabase } from "../supabase-client.js";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [currentUser, setCurrentUser] = useState(null); 

  // ✅ Sign up function
  const signUp = async ({ email, password, name, mothers_name, fathers_name, address, roll, role_is }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, mothers_name, fathers_name, address, roll, role_is },
      },
    });
    if (error) {
      console.error("Error signing up:", error.message);
      return { success: false };
    }
    console.log("Sign-up successful!", data);
    return { success: true };
  };

  // ✅ Sign in function
  const signIn = async ({ email, password }) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        console.error("Error signing in:", error.message);
        return { success: false };
      }
      console.log("Sign-in successful!", data);
      return { success: true };
    } catch (err) {
      console.error("Error signing in:", err.message);
      return { success: false };
    }
  };

  // ✅ Listen for auth changes
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setCurrentUser(session?.user || null);
    };

    getSession();

    // listen to sign-in/out events
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setCurrentUser(session?.user || null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // ✅ Sign out function
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.error("Error signing out:", error.message);
    else console.log("Sign-out successful!");
  };

  // ✅ Provide session + currentUser + auth functions
  return (
    <AuthContext.Provider value={{ session, currentUser, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook for easy access
export const userAuth = () => useContext(AuthContext);
