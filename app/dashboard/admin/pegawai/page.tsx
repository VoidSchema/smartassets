"use client";

import React, { JSX, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  FileDown,
  Users,
  Building2,
  UserCheck,
  Briefcase,
  Eye,
  Pencil,
  Trash2,
  X, // Icon untuk clear filter
  Check, // Icon checklist
} from "lucide-react";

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
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// --- Types & Mock Data ---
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
    name: "Citra Kirana",
    email: "citra@company.com",
    role: "HR Specialist",
    department: "Human Resources",
    status: "Probation",
    joinDate: "Dec 01, 2024",
  },
  {
    id: "EMP-005",
    name: "Eko Patrio",
    email: "eko@company.com",
    role: "Senior Frontend Dev",
    department: "Engineering",
    status: "Active",
    joinDate: "Jan 15, 2023",
  },
];

export default function EmployeePage(): JSX.Element {
  // --- STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");

  // --- LOGIC: Extract Unique Roles ---
  // Mengambil daftar role unik dari data employees untuk opsi filter
  const uniqueRoles = useMemo(() => {
    const roles = employees.map((emp) => emp.role);
    return ["All", ...Array.from(new Set(roles))];
  }, []);

  // --- LOGIC: Filter Data ---
  // Menggabungkan filter Search Query + Selected Role
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole =
      selectedRole === "All" || employee.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  // --- CRUD Handlers ---
  const handleCreate = () => alert("Create Modal Triggered");
  const handleRead = (emp: Employee) => alert(`View details: ${emp.name}`);
  const handleUpdate = (emp: Employee) => alert(`Edit user: ${emp.id}`);
  const handleDelete = (id: string) => {
    if (window.confirm("Delete this employee?")) alert(`Deleted ${id}`);
  };

  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen bg-muted/10">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Employee Management
          </h1>
          <p className="text-muted-foreground">
            Manage your team members permissions and roles.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" /> Add Employee
          </Button>
        </div>
      </div>

      <Separator />

      {/* 2. Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard
          title="Total Staff"
          value={employees.length}
          icon={<Users className="h-4 w-4 text-blue-600" />}
        />
        <StatsCard
          title="Filtered Results"
          value={filteredEmployees.length}
          icon={<Filter className="h-4 w-4 text-emerald-600" />}
        />
        <StatsCard
          title="Departments"
          value="8"
          icon={<Building2 className="h-4 w-4 text-amber-600" />}
        />
        <StatsCard
          title="Hiring"
          value="12"
          icon={<Briefcase className="h-4 w-4 text-purple-600" />}
        />
      </div>

      {/* 3. Main Content */}
      <Card className="shadow-sm border-0">
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-lg font-medium">All Employees</CardTitle>
            <div className="flex flex-1 md:justify-end items-center gap-2">
              {/* SEARCH INPUT */}
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search name or email..."
                  className="pl-8 bg-background"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* FILTER DROPDOWN */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className={`gap-2 ${
                      selectedRole !== "All"
                        ? "bg-primary/10 border-primary text-primary hover:bg-primary/20"
                        : ""
                    }`}
                  >
                    <Filter className="h-4 w-4" />
                    {selectedRole === "All" ? "Filter Role" : selectedRole}
                    {selectedRole !== "All" && (
                      // Tombol kecil X untuk reset filter cepat
                      <span
                        className="ml-1 rounded-full p-0.5 hover:bg-primary/20"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRole("All");
                        }}
                      >
                        <X className="h-3 w-3" />
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Filter by Role</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup
                    value={selectedRole}
                    onValueChange={setSelectedRole}
                  >
                    {uniqueRoles.map((role) => (
                      <DropdownMenuRadioItem key={role} value={role}>
                        {role}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-md border bg-white">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => (
                    <TableRow
                      key={employee.id}
                      className="group hover:bg-muted/5"
                    >
                      <TableCell className="py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9 border">
                            <AvatarImage src={employee.avatarUrl} />
                            <AvatarFallback>
                              {getInitials(employee.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">
                              {employee.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {employee.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-sm">{employee.role}</p>
                        <p className="text-xs text-muted-foreground">
                          {employee.department}
                        </p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={employee.status} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {employee.joinDate}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-blue-600 hover:bg-blue-50"
                                  onClick={() => handleRead(employee)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>View</p>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-amber-600 hover:bg-amber-50"
                                  onClick={() => handleUpdate(employee)}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Edit</p>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-red-600 hover:bg-red-50"
                                  onClick={() => handleDelete(employee.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Delete</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      No employees found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// --- Helpers ---
function StatsCard({ title, value, icon }: any) {
  return (
    <Card className="shadow-none border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="h-8 w-8 bg-muted/50 rounded-full flex items-center justify-center">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: EmployeeStatus }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "On Leave": "bg-amber-50 text-amber-700 border-amber-200",
    Probation: "bg-blue-50 text-blue-700 border-blue-200",
    Resigned: "bg-slate-50 text-slate-700 border-slate-200",
  };
  return (
    <Badge
      variant="outline"
      className={`${styles[status]} font-medium border-0`}
    >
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
