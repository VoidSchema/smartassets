"use client";

import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  UserCog,
  Plus,
  Search,
  Filter, // Ikon Filter
  FileDown,
  Mail,
  AlertCircle,
  Briefcase,
  X, // Ikon Close/Clear
  Eye, // Read
  Pencil, // Update
  Trash2, // Delete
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
  DropdownMenuRadioGroup, // Untuk pilihan filter
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// --- 1. Definisi Tipe Data ---

type ManagerStatus = "Active" | "On Leave" | "Warning";

interface Manager {
  id: string;
  name: string;
  email: string;
  role: string;
  assetsManaged: number;
  maxCapacity: number;
  region: string;
  status: ManagerStatus;
  lastAudit: string;
  avatar?: string;
}

// --- 2. Mock Data ---

const managers: Manager[] = [
  {
    id: "MGR-001",
    name: "Andi Saputra",
    email: "andi@company.com",
    role: "Head of IT Assets",
    assetsManaged: 450,
    maxCapacity: 500,
    region: "Jakarta HQ",
    status: "Active",
    lastAudit: "2 days ago",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: "MGR-002",
    name: "Bella Pratiwi",
    email: "bella@company.com",
    role: "Field Technician",
    assetsManaged: 12,
    maxCapacity: 50,
    region: "Bandung Branch",
    status: "Active",
    lastAudit: "Yesterday",
  },
  {
    id: "MGR-003",
    name: "Charlie Van Houten",
    email: "charlie@company.com",
    role: "Procurement Officer",
    assetsManaged: 0,
    maxCapacity: 100,
    region: "Surabaya Branch",
    status: "On Leave",
    lastAudit: "1 week ago",
  },
  {
    id: "MGR-004",
    name: "Diana Prince",
    email: "diana@company.com",
    role: "Warehouse Keeper",
    assetsManaged: 890,
    maxCapacity: 1000,
    region: "Central Warehouse",
    status: "Warning",
    lastAudit: "Overdue",
  },
];

// --- 3. Komponen Utama ---

export default function AssetManagerPage(): React.ReactElement {
  // --- STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [activeTab, setActiveTab] = useState("all"); // State untuk Tabs

  // --- LOGIC: Extract Unique Roles ---
  const uniqueRoles = useMemo(() => {
    const roles = managers.map((mgr) => mgr.role);
    return ["All", ...Array.from(new Set(roles))];
  }, []);

  // --- LOGIC: Filter Data ---
  const filteredManagers = managers.filter((mgr) => {
    // 1. Filter by Tab (Kategori)
    if (activeTab === "active" && mgr.status !== "Active") return false;
    // Logika sederhana: Field staff diasumsikan memiliki role "Technician" atau "Branch"
    if (
      activeTab === "field" &&
      !mgr.role.includes("Technician") &&
      !mgr.region.includes("Branch")
    )
      return false;

    // 2. Filter by Search (Name/Email)
    const matchesSearch =
      mgr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mgr.email.toLowerCase().includes(searchQuery.toLowerCase());

    // 3. Filter by Dropdown Role
    const matchesRole = selectedRole === "All" || mgr.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  // --- CRUD Handlers ---
  const handleCreate = () => console.log("Create triggered");
  const handleRead = (mgr: Manager) => alert(`Details: ${mgr.name}`);
  const handleUpdate = (mgr: Manager) => alert(`Edit: ${mgr.name}`);
  const handleDelete = (id: string) => {
    if (confirm("Delete manager?")) alert(`Deleted ${id}`);
  };

  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen bg-muted/10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <UserCog className="h-6 w-6 text-primary" />
            Asset Custodians
          </h1>
          <p className="text-muted-foreground">
            Monitor workloads, assign permissions, and track asset
            responsibility.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" /> Export Report
          </Button>
          <Button className="shadow-sm" onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Manager
          </Button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Total Custodians"
          value={managers.length.toString()}
          desc="Across 5 Regions"
          icon={<Briefcase className="h-4 w-4 text-blue-600" />}
        />
        <KPICard
          title="Assets Coverage"
          value="98.5%"
          desc="1.5% Unassigned Assets"
          icon={<ShieldCheck className="h-4 w-4 text-emerald-600" />}
        />
        <KPICard
          title="Pending Audits"
          value="3"
          desc="Requires immediate attention"
          icon={<AlertCircle className="h-4 w-4 text-rose-600" />}
          alert={true}
        />
      </div>

      {/* Main Content Area */}
      <div className="grid gap-6">
        <Tabs
          defaultValue="all"
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >
          {/* Controls Bar: Tabs + Search + Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <TabsList>
              <TabsTrigger value="all">All Managers</TabsTrigger>
              <TabsTrigger value="active">Active Only</TabsTrigger>
              <TabsTrigger value="field">Field Staff</TabsTrigger>
            </TabsList>

            <div className="flex flex-1 md:justify-end items-center gap-2">
              {/* SEARCH INPUT */}
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search manager..."
                  className="pl-8 bg-background"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* DROPDOWN FILTER ROLE */}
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
                    {selectedRole === "All" ? "Role" : selectedRole}
                    {selectedRole !== "All" && (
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

          {/* Table Content - Note: We render the same table structure for all tabs, but data is filtered */}
          <TabsContent value={activeTab} className="mt-0">
            <Card className="shadow-sm">
              <CardHeader className="border-b bg-muted/20 py-4">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">Manager List</CardTitle>
                  <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded border">
                    Sorted by: Workload (High-Low)
                  </span>
                </div>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Manager Profile</TableHead>
                    <TableHead>Role & Region</TableHead>
                    <TableHead className="w-[200px]">
                      Current Workload
                    </TableHead>
                    <TableHead>Audit Status</TableHead>
                    <TableHead className="text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredManagers.length > 0 ? (
                    filteredManagers.map((mgr) => (
                      <TableRow
                        key={mgr.id}
                        className="group hover:bg-muted/50 transition-colors"
                      >
                        {/* 1. Profile */}
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={mgr.avatar} />
                              <AvatarFallback>
                                {mgr.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-medium text-sm text-foreground">
                                {mgr.name}
                              </span>
                              <div className="flex items-center text-xs text-muted-foreground">
                                <Mail className="h-3 w-3 mr-1" />
                                {mgr.email}
                              </div>
                            </div>
                          </div>
                        </TableCell>

                        {/* 2. Role */}
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <Badge
                              variant="outline"
                              className="w-fit font-normal"
                            >
                              {mgr.role}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {mgr.region}
                            </span>
                          </div>
                        </TableCell>

                        {/* 3. Workload (Unique to Asset Page) */}
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">
                                Assets
                              </span>
                              <span className="font-medium">
                                {mgr.assetsManaged} / {mgr.maxCapacity}
                              </span>
                            </div>
                            <Progress
                              value={
                                (mgr.assetsManaged / mgr.maxCapacity) * 100
                              }
                              className={`h-2 [&>*]:transition-all ${getLoadColor(mgr.assetsManaged, mgr.maxCapacity)}`}
                            />
                          </div>
                        </TableCell>

                        {/* 4. Status */}
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {mgr.status === "Warning" ? (
                              <Badge
                                variant="destructive"
                                className="rounded-sm px-2"
                              >
                                Action Needed
                              </Badge>
                            ) : mgr.status === "On Leave" ? (
                              <Badge
                                variant="secondary"
                                className="bg-amber-100 text-amber-800 border-amber-200"
                              >
                                On Leave
                              </Badge>
                            ) : (
                              <Badge
                                variant="secondary"
                                className="bg-emerald-100 text-emerald-800 border-emerald-200"
                              >
                                Active
                              </Badge>
                            )}
                            <span
                              className={`text-xs ml-1 ${mgr.lastAudit === "Overdue" ? "text-rose-600 font-bold" : "text-muted-foreground"}`}
                            >
                              • Audit: {mgr.lastAudit}
                            </span>
                          </div>
                        </TableCell>

                        {/* 5. Actions */}
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-blue-600 hover:bg-blue-50"
                                    onClick={() => handleRead(mgr)}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>View Details</p>
                                </TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-amber-600 hover:bg-amber-50"
                                    onClick={() => handleUpdate(mgr)}
                                  >
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Edit Manager</p>
                                </TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-rose-600 hover:bg-rose-50"
                                    onClick={() => handleDelete(mgr.id)}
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
                      <TableCell
                        colSpan={5}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No managers found matching your filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// --- Helpers ---
function KPICard({ title, value, desc, icon, alert = false }: any) {
  return (
    <Card className={alert ? "border-rose-200 bg-rose-50/50" : ""}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div
            className={`p-2 rounded-full ${alert ? "bg-rose-100" : "bg-muted"}`}
          >
            {icon}
          </div>
        </div>
        <div className="mt-2">
          <h2
            className={`text-2xl font-bold ${alert ? "text-rose-700" : "text-foreground"}`}
          >
            {value}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">{desc}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function getLoadColor(current: number, max: number): string {
  if (max === 0) return "[&>*]:bg-emerald-500";
  const percentage = (current / max) * 100;
  if (percentage > 90) return "[&>*]:bg-rose-500";
  if (percentage > 75) return "[&>*]:bg-amber-500";
  return "[&>*]:bg-emerald-500";
}
