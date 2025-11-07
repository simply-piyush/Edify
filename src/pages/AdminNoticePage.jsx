import Border from "@/components/border";
import { Header } from "@/components/Header";
import SidebarLayout from "@/components/SidebarLayout";
import AdminNotice from "@/components/AdminNotice";

export function AdminNoticePage() {
  
  return (
    <SidebarLayout>
      <Border>
        <Header />
        <AdminNotice/>
      </Border>
    </SidebarLayout>
  );
}
