/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import StudentNotice from "@/components/StudentNotice"
import { useState, useEffect } from "react";
import { supabase } from "@/supabase-client";
import { userAuth } from "@/context/AuthContext";
import AttendanceModal from "@/components/StudentAttendance";
import FeeModal from "@/components/StudentFee";
import StudentFee from "@/components/StudentFee";
import StudentAttendance from "@/components/StudentAttendance";

export default function StudentDashboard() {
  const { currentUser } = userAuth();
  const [Iname, setIname] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);
  const [feeData, setFeeData] = useState([]);
  const [attendanceError, setAttendanceError] = useState("");
  const [feeError, setFeeError] = useState("");
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [error, setError] = useState("");

  // Fetch Institution Name
  const fetchInstitutionName = async () => {
    try {
      const userEmail = currentUser?.email;
      if (!userEmail) {
        setError("No logged-in user found");
        return;
      }

      const { data, error } = await supabase
        .from("user_data")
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

  //  Fetch Attendance & Fee Data
  const fetchAttendance = async (email) => {
    const { data, error } = await supabase
      .from("attendance")
      .select("*")
      .eq("email", email);

    if (error) setAttendanceError(error.message);
    else setAttendanceData(data || []);
  };

  const fetchFees = async (email) => {
    const { data, error } = await supabase
      .from("fee")
      .select("*")
      .eq("email", email);

    if (error) setFeeError(error.message);
    else setFeeData(data || []);
  };

  //Load Data
  useEffect(() => {
    if (currentUser?.email) {
      fetchInstitutionName();
      fetchAttendance(currentUser.email);
      fetchFees(currentUser.email);
    }
  }, [currentUser]);

  return (
    <div className="min-h-screen  bg-background p-4 md:p-8 text-foreground">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
           Welcome back, {currentUser?.email || "Student"}!
          </h1>
          
          {error && (
            <p className="text-red-500 mt-1 text-sm">
              {error}
            </p>
          )}
        </div>

        {/* 🧾 Notice Board */}
        {Iname && <StudentNotice Iname={Iname} />}

        {/* 📊 Stats Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attendance */}
          <StudentAttendance/>

          {/* Fees */}
          <StudentFee/>
        </div>
      </div>

      {/* Modals */}
      {showAttendanceModal && (
        <AttendanceModal
          data={attendanceData}
          onClose={() => setShowAttendanceModal(false)}
        />
      )}
      {showFeeModal && (
        <FeeModal data={feeData} onClose={() => setShowFeeModal(false)} />
      )}
    </div>
  );
}
