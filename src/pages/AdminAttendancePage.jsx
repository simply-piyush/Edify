import { AdminAttendance } from "@/components/AdminAttendance";
import SidebarLayout from "@/components/SidebarLayout";
import { Sidebar } from "lucide-react";

export default function AdminAttendancePage(){
    return (
        <>
        <SidebarLayout>
        <AdminAttendance />
        </SidebarLayout>
        </>
    );
}