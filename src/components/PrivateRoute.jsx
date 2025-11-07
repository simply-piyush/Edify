import { Navigate } from "react-router-dom";
import { userAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

function PrivateRoute({ children }) {
  const { session, supabase } = userAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      if (session) {
        setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        setLoading(false);
      } else {
        setLoading(false);
      }
    };

    checkSession();
  }, [session, supabase]);

  if (loading) return <div>Loading...</div>;

  return session ? <>{children}</> : <Navigate to="/" replace />;
}

export default PrivateRoute;
