import React, { useEffect, useState, useMemo } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { supabase } from "@/supabase-client";
import { Info, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";


// 30 working days per semester
const SEM_WORKING_DAYS = 30;

const AdminDashboard = () => {
  const [attendance, setAttendance] = useState([]);
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedAttendanceType, setSelectedAttendanceType] =
    useState("Lowest");
  const [selectedAttendanceSem, setSelectedAttendanceSem] = useState("sem1");
  const [selectedFeesSem, setSelectedFeesSem] = useState("sem1");
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const semesters = [
    "sem1",
    "sem2",
    "sem3",
    "sem4",
    "sem5",
    "sem6",
    "sem7",
    "sem8",
  ];
  
  const COLORS = ["#facc15", "#c084fc"];

  useEffect(() => {
    const fetchData = async () => {
      const { data: attendance } = await supabase.from("attendance").select("*");
      const { data: feesData } = await supabase.from("fee").select("*");
      const { data: studentData } = await supabase
        .from("user_data")
        .select("*")
        .eq("role_is", "student");
      if (attendance) setAttendance(attendance);
      if (feesData) setFees(feesData);
      if (studentData) setStudents(studentData);
      setLoading(false);
    };
    fetchData();
  }, []);

  // --- Average Attendance per Semester (30 days each) ---
  const avgAttendance = useMemo(() => {
    if (!attendance || attendance.length === 0) return [];

    return semesters.map((sem) => {
      const totalDaysAttended = attendance.reduce((sum, s) => {
        const val = Number(s[sem]) || 0;
        return sum + val;
      }, 0);

      const totalPossibleDays = attendance.length * SEM_WORKING_DAYS;
      const avg = totalPossibleDays
        ? (totalDaysAttended / totalPossibleDays) * 100
        : 0;

      return { semester: sem.toUpperCase(), avg: avg.toFixed(1) };
    });
  }, [attendance, semesters]);

  // --- Best/Worst Attendance Students for Selected Semester ---
  const rankedStudents = useMemo(() => {
    const list = attendance.map((s) => {
      const total = Number(s[selectedAttendanceSem]) || 0;
      const avg = (total / SEM_WORKING_DAYS) * 100;
      return { name: s.name, avg };
    });
    return selectedAttendanceType === "Highest"
      ? list.sort((a, b) => b.avg - a.avg).slice(0, 5)
      : list.sort((a, b) => a.avg - b.avg).slice(0, 5);
  }, [attendance, selectedAttendanceType, selectedAttendanceSem]);

  // --- Fees Data for Selected Semester ---
  const semFeesData = useMemo(() => {
    const paid = fees.filter((s) => s[selectedFeesSem]).length;
    const notPaid = fees.filter((s) => !s[selectedFeesSem]).length;
    return [
      { status: "Paid", count: paid },
      { status: "Not Paid", count: notPaid },
    ];
  }, [fees, selectedFeesSem]);

  const unpaidStudents = useMemo(() => {
    return fees.filter((s) => !s[selectedFeesSem]).map((s) => s.name);
  }, [fees, selectedFeesSem]);

  // --- Search Students ---
  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name?.toLowerCase().includes(q) ||
        s.email?.toLowerCase().includes(q) ||
        String(s.roll).includes(q)
    );
  }, [students, query]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Loading Dashboard...
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-slate-900 mb-4"> Welcome, Admin</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <Card className="shadow-md border border-gray-200 bg-white">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold">
              Average Attendance
            </CardTitle>
            <div className="flex gap-2">
              {/* Semester Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="pr" className="uppercase">
                    {selectedAttendanceSem}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {semesters.map((sem) => (
                    <DropdownMenuItem
                      key={sem}
                      onClick={() => setSelectedAttendanceSem(sem)}
                    >
                      {sem.toUpperCase()}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Best/Worst Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="pr">
                    {selectedAttendanceType} Attendance
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem
                    onClick={() => setSelectedAttendanceType("Highest")}
                  >
                    Highest
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setSelectedAttendanceType("Lowest")}
                  >
                    Lowest
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="h-72 flex flex-col bg-gray-50 rounded-lg border p-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={avgAttendance}>
                  <XAxis dataKey="semester" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="avg"
                    fill="#facc15"
                    name="Avg Attendance (%)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 text-center mt-1">
                Total Working Days per Semester: {SEM_WORKING_DAYS}
              </p>
            </div>

            {/* Scrollable List */}
            <div className="bg-gray-50 p-4 rounded-lg border h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-yellow-100">
              <p className="font-semibold text-purple-500 mb-3 text-center">
                {selectedAttendanceType} Attendance ({selectedAttendanceSem.toUpperCase()})
              </p>
              <hr />
              <ul className="space-y-2">
                {rankedStudents.map((s, i) => (
                  <li
                    key={i}
                    className="flex justify-between items-center text-sm text-gray-700 border-b pt-1"
                  >
                    <span>{s.name}</span>
                    <span className="font-medium text-yellow-500">
                      {s.avg.toFixed(1)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* === Fees Card === */}
        <Card className="shadow-md border border-gray-200 bg-white">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold">
              Fee Payment Overview
            </CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="pr" className="uppercase">
                  {selectedFeesSem}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {semesters.map((sem) => (
                  <DropdownMenuItem
                    key={sem}
                    onClick={() => setSelectedFeesSem(sem)}
                  >
                    {sem.toUpperCase()}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="h-72 bg-gray-50 border rounded-lg p-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={semFeesData}
                    dataKey="count"
                    nameKey="status"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {semFeesData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Scrollable List */}
            <div className="bg-gray-50 p-4 rounded-lg border h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-yellow-100">
              <p className="font-semibold text-purple-500 mb-3 text-center">
                Students Who Didn’t Pay ({selectedFeesSem.toUpperCase()})
              </p>
              <hr />
              <ul className="space-y-2">
                {unpaidStudents.length > 0 ? (
                  unpaidStudents.map((name, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-700 border-b pt-1 flex justify-between"
                    >
                      <span>{name}</span>
                      <span className="text-red-500 font-medium">Unpaid</span>
                    </li>
                  ))
                ) : (
                  <h2 className="text-sm text-gray-500 text-center flex justify-center p-2">
                    All paid <Check size={18} />
                  </h2>
                )}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* === Student Directory === */}
      <Card className="mt-8 shadow-md border border-gray-200">
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold">
            Student Directory
          </CardTitle>
          <Input
            placeholder="Search by name, email, or roll..."
            className="w-64 "
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Father's Name</TableHead>
                <TableHead>Mother's Name</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((s, i) => (
                  <TableRow key={i}>
                    <TableCell>{s.roll}</TableCell>
                    <TableCell>{s.name}</TableCell>
                    <TableCell>{s.email}</TableCell>
                    <TableCell>{s.fathers_name}</TableCell>
                    <TableCell>{s.mothers_name}</TableCell>
                    <TableCell>{s.address}</TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedStudent(s)}
                          >
                            <Info /> View
                          </Button>
                        </DialogTrigger>
                        {selectedStudent && selectedStudent.roll === s.roll && (
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Student Details</DialogTitle>
                              <DialogDescription>

                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-2 text-md text-gray-700 mt-2">
                              <p>
                                <strong>Name:</strong> {selectedStudent.name}
                              </p>
                              <p>
                                <strong>Roll:</strong> {selectedStudent.roll}
                              </p>
                              <p>
                                <strong>Email:</strong> {selectedStudent.email}
                              </p>
                              <p>
                                <strong>Father's Name:</strong>{" "}
                                {selectedStudent.fathers_name}
                              </p>
                              <p>
                                <strong>Mother's Name:</strong>{" "}
                                {selectedStudent.mothers_name}
                              </p>
                              <p>
                                <strong>Address:</strong>{" "}
                                {selectedStudent.address}
                              </p>
                              
                            </div>
                            <DialogFooter>
                              <Button variant={"pr"} onClick={() => setSelectedStudent(null)}>
                                Close
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        )}
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500">
                    No students found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;
