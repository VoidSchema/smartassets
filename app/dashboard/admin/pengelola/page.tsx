import React from "react";
import {
  ShieldCheck,
  UserCog,
  MoreVertical,
  Plus,
  Search,
  SlidersHorizontal,
  Mail,
  AlertCircle,
  Briefcase,
} from "lucide-react";

// Pastikan komponen UI ini sudah terinstall via shadcn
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
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// --- 1. Definisi Tipe Data (TypeScript Interfaces) ---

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

interface KPICardProps {
  title: string;
  value: string;
  desc: string;
  icon: React.ReactNode;
  alert?: boolean;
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
        <Button className="shadow-sm">
          <Plus className="mr-2 h-4 w-4" />
          Add New Manager
        </Button>
      </div>

      {/* Key Performance Indicators (KPI) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Total Custodians"
          value="24"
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
        <Tabs defaultValue="all" className="w-full">
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="all">All Managers</TabsTrigger>
              <TabsTrigger value="active">Active Only</TabsTrigger>
              <TabsTrigger value="field">Field Staff</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Filter managers..."
                  className="pl-8 w-[200px] lg:w-[300px] bg-background"
                />
              </div>
              <Button variant="outline" size="icon">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <TabsContent value="all" className="mt-0">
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
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {managers.map((mgr) => (
                    <TableRow
                      key={mgr.id}
                      className="hover:bg-muted/50 transition-colors"
                    >
                      {/* User Profile */}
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

                      {/* Role */}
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

                      {/* Workload Progress */}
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
                            value={(mgr.assetsManaged / mgr.maxCapacity) * 100}
                            className={`h-2 [&>*]:transition-all ${getLoadColor(mgr.assetsManaged, mgr.maxCapacity)}`}
                          />
                        </div>
                      </TableCell>

                      {/* Status */}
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
                              className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-amber-200"
                            >
                              On Leave
                            </Badge>
                          ) : (
                            <Badge
                              variant="secondary"
                              className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200"
                            >
                              Active
                            </Badge>
                          )}

                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span
                                  className={`cursor-help text-xs ${mgr.lastAudit === "Overdue" ? "text-rose-600 font-bold" : "text-muted-foreground"}`}
                                >
                                  ({mgr.lastAudit})
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Last Asset Audit Date</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>

                      {/* Actions (FIXED SYNTAX HERE) */}
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                            >
                              <span className="sr-only">Open menu</span>
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Manage Access</DropdownMenuLabel>
                            <DropdownMenuItem>
                              View Assigned Assets
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              Reassign Workload
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-rose-600">
                              Revoke Access
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

/* --- Helper Components & Logic --- */

// Typed Props for KPICard
function KPICard({ title, value, desc, icon, alert = false }: KPICardProps) {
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

// Typed Helper Function for Progress Bar Color
function getLoadColor(current: number, max: number): string {
  if (max === 0) return "[&>*]:bg-emerald-500"; // Avoid division by zero

  const percentage = (current / max) * 100;

  // Menggunakan arbitrary variant selector [&>*] untuk menargetkan inner indicator shadcn
  if (percentage > 90) return "[&>*]:bg-rose-500"; // Critical load
  if (percentage > 75) return "[&>*]:bg-amber-500"; // Heavy load
  return "[&>*]:bg-emerald-500"; // Healthy load
}
