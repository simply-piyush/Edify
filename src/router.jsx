import { createBrowserRouter } from "react-router-dom";

export const router= createBrowserRouter([
    {path:"/", element:<LandingPage />},
    {path:"/auth", element:<AuthStudents />},
    {path:"/authadmin", element:<AuthAdmin />},
    {path:"/dashboard", element:
    <PrivateRoute><StudentDashboardPage /></PrivateRoute> },
    {path: "/update", element:
        <PrivateRoute> <StudentUpdatePage/> </PrivateRoute>
    },
    {path:"/admin/dashboard", element:
   <PrivateRoute><AdminDashboard /></PrivateRoute>  },
   {path:"/admin/notice", element:
    <PrivateRoute> <AdminNoticePage/> </PrivateRoute>
   },
   {path:"/admin/attendance",element:
   <PrivateRoute><AdminAttendancePage/></PrivateRoute>  },
   {path:"/admin/fees",element:
   <PrivateRoute><AdminFeePage/></PrivateRoute>  },
]);

import { LandingPage } from "@/pages/LandingPage";
import  AuthStudents  from "@/pages/AuthStudents";
import {  StudentDashboardPage } from "@/pages/StudentDashboardPage";
import  AdminDashboard  from "@/pages/AdminDashboardPage";
import AuthAdmin from "@/pages/AuthAdmin";
import  PrivateRoute  from "@/components/PrivateRoute";
import  AdminAttendancePage  from "@/pages/AdminAttendancePage";
import  {AdminFeePage} from "@/pages/AdminFeePage";
import { AdminNoticePage } from "./pages/AdminNoticePage";
import StudentUpdate from "./components/StudentUpdate";
import { StudentUpdatePage } from "./pages/StudentUpdatePage";

