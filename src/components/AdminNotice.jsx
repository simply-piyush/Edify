import { useState, useEffect } from "react";
import { supabase } from "@/supabase-client"; 
import NoticeCard from "./NoticeCard";
import NoticeAdd from "./NoticeAdd";
import {userAuth} from "@/context/AuthContext"
export default function AdminNotice() {
            const { currentUser } = userAuth(); 
const [Iname, setIname] = useState("");
  const [error, setError] = useState("");




  const fetchIname = async () => {
    try {
      const userEmail = currentUser?.email;

      if (!userEmail) {
        setError("No logged-in user found");
        return;
      }

      const { data, error } = await supabase
        .from("admins")
        .select("institution_name")
        .eq("email", userEmail)
        .single();

      if (error) {
        console.error("Error fetching institution name:", error.message);
        setError(error.message);
      } else {
        setIname(data?.institution_name || "");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("Unexpected error fetching institution name");
    }
  };

  useEffect(() => {
    fetchIname();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-6 pb-0">
     
      <div>
        {/* Pass institution name to NoticeCard */}
        <NoticeCard Iname={Iname} />

        <NoticeAdd Iname={Iname} />

        {error && (
          <p className="text-red-500 text-sm mt-2">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
