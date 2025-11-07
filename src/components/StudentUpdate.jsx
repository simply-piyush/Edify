import React, { useState, useEffect } from "react";
import { supabase } from "@/supabase-client";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";

export default function StudentUpdate() {
  const [profile, setProfile] = useState({
    name: "",
    institution_name: "",
    stream: "",
    roll: "",
    email: "",
    address: "",
    mothers_name: "",
    fathers_name: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // ✅ Fetch logged-in user data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return setMessage({ text: "User not found.", type: "error" });

        const { data, error } = await supabase
          .from("user_data")
          .select("*")
          .eq("email", user.email)
          .single();

        if (error) throw error;
        setProfile(data);
      } catch (err) {
        console.error("Error loading profile:", err.message);
        setMessage({
          text: "⚠️ Failed to load profile. Try again.",
          type: "error",
        });
      }
    };
    fetchProfile();
  }, []);

  // ✅ Update user profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from("user_data")
        .update({
          name: profile.name,
          institution_name: profile.institution_name,
          stream: profile.stream,
          roll: profile.roll,
          address: profile.address,
          mothers_name: profile.mothers_name,
          fathers_name: profile.fathers_name,
          updated_at: new Date(),
        })
        .eq("email", profile.email);

      if (error) throw error;

      setMessage({
        text: "✅ Profile updated successfully!",
        type: "success",
      });
      setTimeout(() => setMessage(null), 4000);
    } catch (err) {
      console.error("Update failed:", err.message);
      setMessage({
        text: "❌ Failed to update profile.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-t from-white via-[#dfd1ff8b] to-white" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#d3c4ffbc_1px,transparent_1px),linear-gradient(to_bottom,#d3c4ffbc_1px,transparent_1px)] bg-size-[24px_24px]" />

     
      {/* Main content */}
      <div className="flex items-center justify-center min-h-[90vh] relative p-4 sm:p-8">
        <div className="relative bg-white/90 backdrop-blur-xl border border-neutral-900/10 rounded-3xl shadow-[0_0_40px_rgba(147,51,234,0.2)] p-6 sm:p-10 w-full max-w-lg sm:max-w-3xl transition-all duration-300 hover:shadow-[0_0_60px_rgba(147,51,234,0.3)]">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-purple-700 mb-6">
            Update Profile
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
          >
            <input
              type="text"
              placeholder="Enter name"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <input
              type="text"
              placeholder="Enter Institution Name"
              value={profile.institution_name}
              onChange={(e) =>
                setProfile({ ...profile, institution_name: e.target.value })
              }
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <input
              type="text"
              placeholder="Enter Stream [CAPS]"
              value={profile.stream}
              onChange={(e) =>
                setProfile({ ...profile, stream: e.target.value })
              }
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <input
              type="text"
              placeholder="Enter Roll Number"
              value={profile.roll}
              onChange={(e) => setProfile({ ...profile, roll: e.target.value })}
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              disabled
              className="p-3 rounded-lg border border-purple-700/30 bg-gray-100 cursor-not-allowed text-neutral-500"
            />
            <input
              type="text"
              placeholder="Enter Address"
              value={profile.address}
              onChange={(e) =>
                setProfile({ ...profile, address: e.target.value })
              }
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <input
              type="text"
              placeholder="Enter Mother's Name"
              value={profile.mothers_name}
              onChange={(e) =>
                setProfile({ ...profile, mothers_name: e.target.value })
              }
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />
            <input
              type="text"
              placeholder="Enter Father's Name"
              value={profile.fathers_name}
              onChange={(e) =>
                setProfile({ ...profile, fathers_name: e.target.value })
              }
              className="p-3 rounded-lg border border-purple-700/30 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />

            <div className="col-span-full flex justify-center mt-4">
              <Button
                type="submit"
                disabled={loading}
                className="bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                {loading ? "Updating..." : "Update Profile"}
              </Button>
            </div>
          </form>
        </div>

        {/* ✅ Floating message box */}
        {message && (
          <div
            className={`fixed bottom-5 right-5 bg-white/90 border ${
              message.type === "success"
                ? "border-yellow-300 text-purple-700"
                : "border-red-300 text-red-600"
            } px-4 py-3 rounded-xl shadow-lg animate-fade-in`}
          >
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
}
