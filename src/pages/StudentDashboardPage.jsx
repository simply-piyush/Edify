import Border from "@/components/border"
import {Header} from "@/components/Header"
import StudentDashboard from "@/components/StudentDashboard"
import SidebarLayoutStudent from "@/components/SidebarLayoutStudent";
export function StudentDashboardPage() {    
    return (
      <>
      <SidebarLayoutStudent>
        <Border>
          <Header/>  
          <StudentDashboard/>
        </Border>

      </SidebarLayoutStudent>
      </>
    );
}