import Border from "@/components/border";
import  AdminDashboard  from "@/components/AdminDashboard";
import SidebarLayout from "@/components/SidebarLayout";
import { Header } from "@/components/Header";
export default function AdminDashboardPage() {
    return (
        <>
        <SidebarLayout>
          <Border>
            <Header/>
        <AdminDashboard />
        </Border>
        </SidebarLayout>
        </>
    );
}