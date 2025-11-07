import { supabase} from "@/supabase-client";
import { useState } from "react";   
import { Button } from "./ui/button";
import {Card, CardContent} from "./ui/card";
import { CirclePlus } from "lucide-react";
export default function NoticeAdd({Iname}){
    const [notices,setNotices]=useState({title:"",content:""});
    const handleSubmit = async (e) => {
        e.preventDefault();
        const {error}= await supabase.from("notices")
        .insert([{
            notice_title : notices.title,
            notice_content: notices.content,
            created_at: new Date(),
            institution_name: Iname

        }

        ]);
        if(error) console.log(error.message);
        else console.log("Notice inserted")
    };
    return(
        <>
        <div className="justify-center sticky bottom-0 flex  mb">
        <div className=" w-screen mb-2">
       
               <Card>
      <form
        onSubmit={handleSubmit}
        action="add task"
        className=" flex sm:flex-row flex-col px-6 items-center justify-around"
      >
        <div className="flex flex-col  text-black">
        <input
          className="p-3 w-[75vw] rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff] mb-5 "
          type="text"
          onChange={(e) =>
            setNotices((prev) => ({ ...prev, title: e.target.value }))
          }
          placeholder="Enter Title"
        />
        <textarea
          className="p-3 rounded-lg border border-[#cfc5ff] focus:outline-none focus:ring-2 focus:ring-[#a58bff]"
          onChange={(e) =>
            setNotices((prev) => ({ ...prev, content: e.target.value }))
          }
          placeholder="Enter Content"
        /></div>
        <div className="mt-5 sm:m-0">
       <Button type="submit" variant={"pr"}  ><CirclePlus/> Add </Button></div>
      </form></Card>
    </div></div>
        </>
    );
}