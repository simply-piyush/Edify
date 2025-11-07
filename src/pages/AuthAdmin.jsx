import { useState } from "react";
import { Header } from "@/components/Header";
import { userAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/supabase-client";
import { Button } from "@/components/ui/button";
export default function AuthAdmin() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { signIn } = userAuth();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      const result = await signIn({ email, password });
      if (result.success) {
const { data: profile } = await supabase
      .from("admins")
      .select("role_is")
      .eq("email", email)
      .single();

    if (profile?.role_is === "admin") {
      navigate("/admin/dashboard");
    } 
    if(profile?.role_is!="admin"){
        navigate("/authadmin");
  }
      }
    } catch (err) {
      console.error(err);
      setError("Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-t from-white via-[#dfd1ff8b] to-[#ffffff]" />
      <div className="sticky top-0 z-10">
        <Header />
      </div>

      <div className="flex items-center justify-center min-h-[90vh] relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#d3c4ffbc_1px,transparent_1px),linear-gradient(to_bottom,#d3c4ffbc_1px,transparent_1px)] bg-size-[24px_24px]" />
        <div
          className={`relative bg-white/80 backdrop-blur-xl border border-[#000000]/10 rounded-3xl shadow-[0_0_40px_rgba(157,118,255,0.2)] p-10 w-[90%] transition-all duration-300 hover:shadow-[0_0_60px_rgba(157,118,255,0.3)] ${
            isSignUp ? "max-w-3xl justify-items-center" : "max-w-md"
          }`}
        >
          <h1 className="text-3xl font-semibold text-center text-[#5a3ee8] mb-8 tracking-tight">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h1>

          {!isSignUp && (
            <form className="flex flex-col gap-4" onSubmit={handleSignIn}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <Button variant={"pr"}>
                {loading ? "Signing In..." : "Sign In"}
              </Button>
              {error && (
                <p className="text-red-500 text-center text-sm mt-2">{error}</p>
              )}
            </form>
          )}

          {isSignUp && (
            <div className="text-center text-[#5a3ee8] space-y-4">
              
              <p className="text-sm">
                To request an account, please contact{" "}
                <a
                  href="mailto:Piyush.singh.formal@gmail.com"
                  className="underline font-semibold hover:text-[#3e23e8]"
                >
                  piyush.singh.formal@gmail.com
                </a>
              </p>
            </div>
          )}

          <p className="text-center mt-6 text-[#7a6ce0]">
            {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setPassword("");
                setError("");
              }}
              className="underline font-semibold hover:text-[#5a3ee8] transition"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
