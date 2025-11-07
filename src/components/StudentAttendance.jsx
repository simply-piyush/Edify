/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/supabase-client";
import { userAuth } from "@/context/AuthContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { X, RefreshCcw } from "lucide-react";

export default function StudentAttendance() {
  const { currentUser } = userAuth();
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDetails, setShowDetails] = useState(false);

  const SEM_FIELDS = [
    "sem1",
    "sem2",
    "sem3",
    "sem4",
    "sem5",
    "sem6",
    "sem7",
    "sem8",
  ];

  // 🎓 Fetch Attendance Data
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError("");

      const email = currentUser?.email;
      if (!email) {
        setError("User email not found. Please log in again.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .eq("email", email)
        .single();

      if (error) {
        console.error("Error fetching attendance:", error.message);
        setError(error.message);
      } else {
        setAttendance(data);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("Unexpected error fetching attendance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [currentUser]);

  // 🧮 Convert to Chart Data (each out of 30)
  const chartData =
    attendance &&
    SEM_FIELDS.map((sem) => {
      const value = attendance[sem];
      const attended =
        value === null || value === undefined || value === "" ? 0 : Number(value);
      return {
        name: sem.toUpperCase(),
        attended,
        percentage: attended ? (attended / 30) * 100 : 0,
        isEmpty: value === null || value === undefined || value === "",
      };
    });

  return (
    <>
      <Card>
        <CardHeader className="flex justify-between items-center">
          <div>
            <CardTitle className={"text-xl"}>Attendance Overview</CardTitle>
            <CardDescription>Semester-wise attendance performance</CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={fetchAttendance}
            disabled={loading}
            title="Refresh"
          >
            <RefreshCcw
              className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
            />
          </Button>
        </CardHeader>

        <CardContent>
          {loading ? (
            <p className="text-center py-8 text-muted-foreground">Loading...</p>
          ) : error ? (
            <p className="text-center text-red-500 py-8">{error}</p>
          ) : attendance ? (
            <>
              <div className="flex justify-stretch w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 30]} />
                    <Tooltip
                    
                      formatter={(value, name, { payload }) => {
                        if (payload.isEmpty) return ["–", "No data"];
                        return [`${value}/30`, "Classes Attended"];
                      }}
                    />
                    <Bar dataKey="attended" radius={[8, 8, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry.isEmpty
                              ? "#d1d5db"
                              : 
                              "#6b21a8"
                             
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 flex justify-center">
                <Button
                  onClick={() => setShowDetails(true)}
                  className="bg-yellow-300 text-neutral-900 hover:bg-yellow-400"
                >
                  Show Details
                </Button>
              </div>
            </>
          ) : (
            <p className="text-center py-8 text-muted-foreground">
              No attendance data available
            </p>
          )}
        </CardContent>
      </Card>

      {/* Modal */}
      {showDetails && (
        <AttendanceDetailsModal
          attendance={attendance}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}

// 🪟 Attendance Details Modal
function AttendanceDetailsModal({ attendance, onClose }) {
  const SEM_FIELDS = [
    "sem1",
    "sem2",
    "sem3",
    "sem4",
    "sem5",
    "sem6",
    "sem7",
    "sem8",
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl bg-white shadow-xl">
        {/* Header */}
        <CardHeader className="flex justify-between items-center border-b border-neutral-200">
          <div>
            <CardTitle className=" font-semibold text-neutral-900 text-xl">
              Attendance Details
            </CardTitle>
            <CardDescription>Semester-wise breakdown</CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X />
          </Button>
        </CardHeader>

        {/* Content */}
        <CardContent className="pt-6">
          <div className="max-h-[60vh] overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-neutral-400 scrollbar-track-neutral-100">
            {SEM_FIELDS.map((sem, i) => {
              const value = attendance?.[sem];
              const attended =
                value === null || value === undefined || value === ""
                  ? null
                  : Number(value);
              const percentage = attended
                ? ((attended / 30) * 100).toFixed(1)
                : null;

              return (
                <div
                  key={i}
                  className="p-4 border border-neutral-200 rounded-lg flex justify-between items-center hover:shadow-sm transition-shadow"
                >
                  <p className="font-medium text-neutral-900 uppercase">{sem}</p>
                  <div className="flex items-center gap-3">
                    {attended === null ? (
                      <span className="text-gray-500 text-sm font-semibold">–</span>
                    ) : (
                      <span
                        className={`text-sm font-semibold ${
                          percentage >= 75
                            ? "text-green-700"
                            : percentage >= 50
                            ? "text-yellow-700"
                            : "text-red-700"
                        }`}
                      >
                        {attended}/30 ({percentage}%)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

         
        </CardContent>
      </Card>
    </div>
  );
}
