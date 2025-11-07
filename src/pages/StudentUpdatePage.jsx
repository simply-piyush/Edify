import Border from "@/components/border";
import { Header } from "@/components/Header";
import SidebarLayoutStudent from "@/components/SidebarLayoutStudent";
import StudentUpdate from "@/components/StudentUpdate";
export function StudentUpdatePage() {
  return (
    <>
      <SidebarLayoutStudent>
        <Border>
          <Header />
          <StudentUpdate />
        </Border>
      </SidebarLayoutStudent>
    </>
  );
}
