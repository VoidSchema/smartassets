import React, { JSX } from "react";
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  FileDown,
  Users,
  Building2,
  UserCheck,
  Briefcase,
} from "lucide-react";

// Shadcn UI Imports (Pastikan komponen ini sudah diinstall)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// --- Mock Data Types & Data ---
type EmployeeStatus = "Active" | "On Leave" | "Probation" | "Resigned";

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  joinDate: string;
  avatarUrl?: string;
}

const employees: Employee[] = [
  {
    id: "EMP-001",
    name: "Dimas Anggara",
    email: "dimas@company.com",
    role: "Senior Frontend Dev",
    department: "Engineering",
    status: "Active",
    joinDate: "Jan 12, 2023",
    avatarUrl: "https://github.com/shadcn.png",
  },
  {
    id: "EMP-002",
    name: "Sarah Wijaya",
    email: "sarah.w@company.com",
    role: "Product Manager",
    department: "Product",
    status: "Active",
    joinDate: "Mar 10, 2023",
  },
  {
    id: "EMP-003",
    name: "Budi Santoso",
    email: "budi.s@company.com",
    role: "QA Engineer",
    department: "Engineering",
    status: "On Leave",
    joinDate: "Feb 05, 2024",
  },
  {
    id: "EMP-004",
    name: "Citra Lestari",
    email: "citra@company.com",
    role: "HR Specialist",
    department: "Human Resources",
    status: "Probation",
    joinDate: "Jan 02, 2025",
  },
  {
    id: "EMP-005",
    name: "Eko Prasetyo",
    email: "eko.p@company.com",
    role: "Backend Developer",
    department: "Engineering",
    status: "Resigned",
    joinDate: "Jun 15, 2022",
  },
];

export default function EmployeePage(): JSX.Element {
  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen bg-muted/10">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Employee Management
          </h1>
          <p className="text-muted-foreground">
            Manage your team members, permissions, and roles here.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </div>

      <Separator />

      {/* 2. Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Employees"
          value="124"
          icon={<Users className="h-4 w-4 text-blue-600" />}
          desc="+4 from last month"
        />
        <StatsCard
          title="Active Now"
          value="112"
          icon={<UserCheck className="h-4 w-4 text-emerald-600" />}
          desc="90% of total workforce"
        />
        <StatsCard
          title="Departments"
          value="8"
          icon={<Building2 className="h-4 w-4 text-amber-600" />}
          desc="Engineering has most headcount"
        />
        <StatsCard
          title="Open Positions"
          value="12"
          icon={<Briefcase className="h-4 w-4 text-purple-600" />}
          desc="Hiring across 3 departments"
        />
      </div>

      {/* 3. Main Content: Filter & Table */}
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-lg font-medium">All Employees</CardTitle>

            {/* Toolbar */}
            <div className="flex flex-1 md:justify-end items-center gap-2">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name or email..."
                  className="pl-8 bg-background"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead className="w-[300px]">Employee</TableHead>
                  <TableHead>Role & Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined Date</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id} className="group">
                    {/* User Info Column */}
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border">
                          <AvatarImage
                            src={employee.avatarUrl}
                            alt={employee.name}
                          />
                          <AvatarFallback className="font-medium bg-primary/10 text-primary">
                            {getInitials(employee.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            {employee.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {employee.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Role Column */}
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">
                          {employee.role}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {employee.department}
                        </span>
                      </div>
                    </TableCell>

                    {/* Status Column */}
                    <TableCell>
                      <StatusBadge status={employee.status} />
                    </TableCell>

                    {/* Date Column */}
                    <TableCell className="text-muted-foreground text-sm">
                      {employee.joinDate}
                    </TableCell>

                    {/* Actions Column */}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Details</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-rose-600">
                            Terminate / Archive
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination (Mockup) */}
          <div className="flex items-center justify-between py-4 text-xs text-muted-foreground">
            <div>
              Showing <strong>1-5</strong> of <strong>124</strong> employees
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// --- Helper Components ---

function StatsCard({
  title,
  value,
  icon,
  desc,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  desc: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="h-8 w-8 bg-muted/50 rounded-full flex items-center justify-center">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{desc}</p>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: EmployeeStatus }) {
  const styles = {
    Active:
      "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
    "On Leave":
      "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100",
    Probation: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100",
    Resigned: "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-100",
  };

  return (
    <Badge variant="outline" className={`${styles[status]} font-medium border`}>
      {status}
    </Badge>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
