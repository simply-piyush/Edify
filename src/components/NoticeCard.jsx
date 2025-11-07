/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { supabase } from "@/supabase-client";
import { Button } from "./ui/button";
import { Trash } from "lucide-react";
import {Card } from "./ui/card"
export default function NoticeCard({Iname}) {
    const [notices, setNotices] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (!Iname) return; 
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .eq("institution_name", Iname); 

    if (error) {
      console.error("Error fetching notices:", error.message);
      setError(error.message);
    } else {
      setNotices(data);
      setError("");
    }
  };

  useEffect(() => {
    fetchData();
  }, [Iname]); 

  const deleteNotices = async (id) => {
    const { error } = await supabase.from("notices").delete().eq("id", id);
    if (error) console.log("Error deleting task:", error.message);
    else fetchData();
    console.log(id);
  };
  return (
    <>
      <div>
         <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-semibold text-slate-900">Notice Board</h1>
        <Button 
        className="bg-purple-600 hover:bg-purple-700 text-white"
        onClick={fetchData}>Refresh</Button>
      </div>

        <div className="flex flex-wrap gap-4 justify-center p-6 expand-transition ">
          {notices.length === 0 ? (
            <p className="">No tasks found</p>
          ) : (
            notices.map((notices) => (
              <Card>
              <div
                key={notices.id}
                className={`px-6`}
              >
                <div className="sm:flex sm:justify-between gap-5">
          
                  <div className="flex gap-5  mb-4">
                    <div>
                      <h2 className="text-xl font-semibold mb-1 text-black">
                        {notices.notice_title}
                      </h2>
                      <p className="sm:w-[70vw]">{notices.notice_content}</p>
                    </div>
                  </div>
                  <div className="flex justify-around items-center md:flex-col lg:flex-row">
                    <Button
                      variant={"pr"}
                      onClick={() => 
                        deleteNotices(notices.id)
                      }
                    >
                      <Trash/> Delete
                    </Button>
                  </div>{" "}
                </div>
                <div></div>
              </div></Card>
            ))
          )}
        </div>
      </div>
    </>
  );
}
