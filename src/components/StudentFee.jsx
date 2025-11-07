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
import { X, RefreshCcw, Check, XCircle } from "lucide-react";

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

export default function StudentFee({ onClose }) {
  const { currentUser } = userAuth();
  const [fees, setFees] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🎓 Fetch student fee record from Supabase by email
  const fetchFees = async () => {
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
        .from("fee")
        .select("*")
        .eq("email", email)
        .single();

      if (error) {
        console.error("Error fetching fees:", error.message);
        setError(error.message);
      } else {
        setFees(data || {});
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("Unexpected error fetching fee data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, [currentUser]);

  // 💰 Handle Pay Button (mock)
  const handlePay = (sem) => {
    alert(`Mock payment initiated for ${sem.toUpperCase()}`);
  };

  return (
    <>
      <Card className="w-full max-w-2xl bg-white shadow-xl max-h-[60vh] flex flex-col">
        {/* Header */}
        <CardHeader className="flex justify-between items-center border-b border-neutral-200">
          <div>
            <CardTitle className="text-xl font-semibold text-neutral-900">
              Fee Details
            </CardTitle>
            <CardDescription>
              Check your semester fee payment status
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={fetchFees}
              disabled={loading}
              title="Refresh"
            >
              <RefreshCcw
                className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
              />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X />
            </Button>
          </div>
        </CardHeader>

        {/* Content */}
        <CardContent className="pt-6 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-400 scrollbar-track-neutral-100">
          {loading ? (
            <p className="text-center text-muted-foreground py-8">
              Loading fee data...
            </p>
          ) : error ? (
            <p className="text-center text-red-500 py-8">{error}</p>
          ) : fees ? (
            <div className="space-y-3">
              {SEM_FIELDS.map((sem, index) => {
                const isPaid = fees[sem] === true;
                return (
                  <div
                    key={index}
                    className="p-4 border border-neutral-200 rounded-lg flex justify-between items-center hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center gap-3">
                      {isPaid ? (
                        <Check className="text-green-600 w-5 h-5" />
                      ) : (
                        <XCircle className="text-red-600 w-5 h-5" />
                      )}
                      <p className="font-medium text-neutral-900">
                        {sem.toUpperCase()} Fee
                      </p>
                    </div>

                    {isPaid ? (
                      <span className="text-green-700 font-semibold">
                        Paid
                      </span>
                    ) : (
                      <Button
                        className="bg-yellow-300 text-neutral-900 hover:bg-yellow-400"
                        onClick={() => handlePay(sem)}
                      >
                        Pay Now
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No fee record found
            </p>
          )}
        </CardContent>

        {/* Close Button */}
        
      </Card>
   </>
  );
}
