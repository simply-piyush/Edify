import { useState } from "react";
import { Header } from "@/components/Header";
import { userAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/supabase-client";
import { Button } from "@/components/ui/button";

export default function AuthStudents() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [fathers_name, setFathers_name] = useState("");
  const [mothers_name, setMothers_name] = useState("");
  const [roll, setRoll] = useState("");
  const [institution_name, setInstitution_name] = useState("");
  const [stream, setStream] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();
  const { signUp, signIn } = userAuth();

  // ✅ SIGN-IN FUNCTION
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
      if (result.success) navigate("/dashboard");
      else setError(result.error?.message || "Invalid email or password.");
    } catch (err) {
      console.error(err);
      setError("Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ SIGN-UP FUNCTION
  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (
      !email ||
      !password ||
      !confirmPassword ||
      !name ||
      !mothers_name ||
      !fathers_name ||
      !address ||
      !roll
    ) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      setLoading(false);
      return;
    }

    const timestamp = new Date();

    try {
      // ✅ Step 1: Check if data already exists
      const { data: existingUser } = await supabase
        .from("user_data")
        .select("email")
        .eq("email", email)
        .maybeSingle();

      const { data: existingAttendance } = await supabase
        .from("attendance")
        .select("email")
        .eq("email", email)
        .maybeSingle();

      const { data: existingFee } = await supabase
        .from("fee")
        .select("email")
        .eq("email", email)
        .maybeSingle();

      if (existingUser || existingAttendance || existingFee) {
        throw new Error("Account with this email already exists in database.");
      }

      // ✅ Step 2: Insert into all 3 tables
      const { error: userError } = await supabase.from("user_data").insert([
        {
          email,
          name,
          mothers_name,
          fathers_name,
          address,
          roll,
          role_is: "student",
          institution_name,
          stream,
          created_at: timestamp,
        },
      ]);
      if (userError)
        throw new Error(`user_data insert failed: ${userError.message}`);

      const { error: attendanceError } = await supabase
        .from("attendance")
        .insert([
          {
            email,
            name,
            roll,
            institution_name,
            stream,
            created_at: timestamp,
          },
        ]);
      if (attendanceError)
        throw new Error(`attendance insert failed: ${attendanceError.message}`);

      const { error: feeError } = await supabase.from("fee").insert([
        {
          email,
          name,
          roll,
          institution_name,
          stream,
          created_at: timestamp,
        },
      ]);
      if (feeError)
        throw new Error(`fee insert failed: ${feeError.message}`);

      // ✅ Step 3: Only sign up auth after successful inserts
      const result = await signUp({ email, password });
      if (!result.success)
        throw new Error(result.error?.message || "Auth sign-up failed");

      // ✅ Step 4: Success
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    } catch (err) {
      console.error("❌ Sign-up failed:", err.message);
      setError(err.message || "Sign-up failed. Please try again.");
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

          {/* ✅ SIGN-IN FORM */}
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
              <Button variant={"pr"} type="submit" disabled={loading}>
                {loading ? "Signing In..." : "Sign In"}
              </Button>
              {error && (
                <p className="text-red-500 text-center text-sm mt-2">{error}</p>
              )}
            </form>
          )}

          {/* ✅ SIGN-UP FORM */}
          {isSignUp && (
            <form
              className="flex flex-col sm:grid sm:grid-cols-2 gap-4 w-[80vw] sm:w-2xl"
              onSubmit={handleSignUp}
            >
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="text"
                placeholder="Enter Institution Name"
                value={institution_name}
                onChange={(e) => setInstitution_name(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="text"
                placeholder="Enter Stream [CAPS]"
                value={stream}
                onChange={(e) => setStream(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="text"
                placeholder="Enter roll number"
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="text"
                placeholder="Enter address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="text"
                placeholder="Enter mother's name"
                value={mothers_name}
                onChange={(e) => setMothers_name(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="text"
                placeholder="Enter father's name"
                value={fathers_name}
                onChange={(e) => setFathers_name(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="password"
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
              />
              <div className="col-span-full flex justify-center">
                <Button type="submit" variant={"pr"} disabled={loading}>
                  {loading ? "Signing Up..." : "Sign Up"}
                </Button>
              </div>
              {error && (
                <p className="text-red-500 text-center text-sm mt-2">{error}</p>
              )}
            </form>
          )}

          <p className="text-center mt-6 text-[#7a6ce0]">
            {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setPassword("");
                setConfirmPassword("");
                setError("");
              }}
              className="underline font-semibold hover:text-[#5a3ee8] transition"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>

      {showToast && (
        <div className="fixed bottom-5 right-5 bg-white/90 border border-[#d6ccff] text-[#5a3ee8] px-4 py-3 rounded-xl shadow-lg animate-fade-in">
          Verification email sent! Please check your inbox.
        </div>
      )}
    </div>
  );
}
