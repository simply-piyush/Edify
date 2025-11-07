/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/supabase-client";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "./ui/card";
import { AlertCircle } from "lucide-react";

export default function StudentNotice({ Iname }) {
  const [notices, setNotices] = useState([]);
  const [error, setError] = useState("");

  // Fetch notices from Supabase
  const fetchData = async () => {
    if (!Iname) return;
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .eq("institution_name", Iname)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching notices:", error.message);
      setError(error.message);
    } else {
      setNotices(data || []);
      setError("");
    }
  };

  useEffect(() => {
    fetchData();
  }, [Iname]);

  return (
    <Card className="w-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-sm">
      <CardHeader className="border-b border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center">
        <div>
          <CardTitle className="flex items-center gap-2 text-xl mb-1">
            <AlertCircle className="w-6 h-6 text-yellow-300" />
            Notices & Announcements
          </CardTitle>
          <CardDescription>
            Important updates from your institution
          </CardDescription>
        </div>
        <Button
          onClick={fetchData}
          className="bg-purple-700 hover:bg-purple-800 text-white text-sm px-4 py-2"
        >
          Refresh
        </Button>
      </CardHeader>

      <CardContent className="pt-6">
        {error ? (
          <p className="text-red-500 text-center py-8">{error}</p>
        ) : notices.length > 0 ? (
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="p-4 border-l-4 border-yellow-300 bg-yellow-50 dark:from-yellow-900/20 dark:to-transparent rounded-r-lg hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-neutral-900 dark:text-white">
                      {notice.notice_title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notice.notice_content}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(notice.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">
            No notices available
          </p>
        )}
      </CardContent>
    </Card>
  );
}
