"use client";

import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Search,
  Filter,
  MoreHorizontal,
  Plus,
  AlertCircle,
  CheckCircle2,
  Hourglass,
  ArrowRight,
  User,
} from "lucide-react";
import { format, addDays } from "date-fns";
import { DateRange } from "react-day-picker"; // Import tipe DateRange

// --- Shadcn UI Components ---
// Pastikan path import ini sesuai dengan struktur project Anda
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// --- Types & Mock Data ---

type LoanStatus = "pending" | "active" | "returned" | "overdue";

interface Borrower {
  name: string;
  email: string;
  avatar: string;
}

interface Loan {
  id: string;
  assetName: string;
  assetTag: string;
  borrower: Borrower;
  startDate: Date;
  endDate: Date;
  status: LoanStatus;
  purpose: string;
}

const loans: Loan[] = [
  {
    id: "LN-001",
    assetName: "Epson Projector 4K",
    assetTag: "PRJ-001",
    borrower: {
      name: "Alice Johnson",
      email: "alice@company.com",
      avatar: "https://github.com/shadcn.png",
    },
    startDate: new Date(),
    endDate: addDays(new Date(), 2),
    status: "active",
    purpose: "Client Presentation Room A",
  },
  {
    id: "LN-002",
    assetName: "Sony Alpha a7 III Camera",
    assetTag: "CAM-004",
    borrower: { name: "Bob Smith", email: "bob@company.com", avatar: "" },
    startDate: addDays(new Date(), -5),
    endDate: addDays(new Date(), -1),
    status: "overdue",
    purpose: "Annual Event Documentation",
  },
  {
    id: "LN-003",
    assetName: "Test Device iPhone 14",
    assetTag: "mob-test-02",
    borrower: { name: "Charlie Day", email: "charlie@company.com", avatar: "" },
    startDate: addDays(new Date(), 1),
    endDate: addDays(new Date(), 3),
    status: "pending",
    purpose: "QA Testing App Release v2.1",
  },
];

// --- Helper Components ---

function StatusBadge({ status }: { status: LoanStatus }) {
  const styles: Record<LoanStatus, string> = {
    pending: "bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200",
    active:
      "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200",
    overdue:
      "bg-rose-100 text-rose-700 hover:bg-rose-100 border-rose-200 font-bold animate-pulse",
    returned: "bg-slate-100 text-slate-600 hover:bg-slate-100 border-slate-200",
  };

  const labels: Record<LoanStatus, string> = {
    pending: "Upcoming / Pending",
    active: "Active (In Use)",
    overdue: "OVERDUE",
    returned: "Returned",
  };

  return (
    <Badge variant="outline" className={styles[status]}>
      {labels[status]}
    </Badge>
  );
}

export default function AssetLoanPage() {
  // Menggunakan tipe DateRange dari react-day-picker agar strict
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 3),
  });

  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen bg-muted/10">
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Loan Management</h1>
          <p className="text-muted-foreground">
            Track temporary asset lending, schedule returns, and monitor overdue
            items.
          </p>
        </div>

        {/* New Loan Button triggers a Sheet */}
        <Sheet>
          <SheetTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Loan Request
            </Button>
          </SheetTrigger>
          <SheetContent className="min-w-[400px] sm:w-[540px]">
            <SheetHeader>
              <SheetTitle>Create New Loan</SheetTitle>
              <SheetDescription>
                Fill in the details to book an asset for a temporary period.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-6 py-6">
              {/* Form Fields inside Sheet */}
              <div className="grid gap-2">
                <Label>Borrower</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Alice Johnson</SelectItem>
                    <SelectItem value="2">Bob Smith</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Asset</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select available asset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prj">
                      Projector 4K (Available)
                    </SelectItem>
                    <SelectItem value="cam">Camera Sony (Available)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Loan Duration</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="date"
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dateRange && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange?.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "LLL dd, y")} -{" "}
                            {format(dateRange.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(dateRange.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date range</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={dateRange?.from}
                      selected={dateRange}
                      onSelect={setDateRange}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label>Purpose of Loan</Label>
                <Textarea placeholder="E.g. For client meeting in Room B..." />
              </div>
            </div>
            <SheetFooter>
              <Button type="submit">Confirm Booking</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* 2. Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
            <Clock className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Assets currently out
            </p>
          </CardContent>
        </Card>
        <Card className="border-rose-200 bg-rose-50/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-rose-700">
              Overdue
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-rose-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-700">3</div>
            <p className="text-xs text-rose-600/80">
              Requires immediate return
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Request
            </CardTitle>
            <Hourglass className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              Waiting for approval
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Returned Today
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              Processed successfully
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 3. Main Content (Tabs & Table) */}
      <Tabs defaultValue="active" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="active">Active & Pending</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search borrower or tag..."
                className="pl-8 w-[250px] bg-background"
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="active" className="mt-0">
          <Card className="shadow-sm">
            <CardHeader className="py-4 border-b bg-muted/20">
              <CardTitle className="text-base">Current Loans</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset Details</TableHead>
                  <TableHead>Borrower</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loans.map((loan) => (
                  <TableRow key={loan.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{loan.assetName}</span>
                        <span className="text-xs text-muted-foreground uppercase">
                          {loan.assetTag}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={loan.borrower.avatar} />
                          <AvatarFallback>
                            <User className="h-3 w-3" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            {loan.borrower.name}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {loan.borrower.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <span>{format(loan.startDate, "MMM dd")}</span>
                          <ArrowRight className="h-3 w-3" />
                          <span
                            className={
                              loan.status === "overdue"
                                ? "text-rose-600 font-bold"
                                : ""
                            }
                          >
                            {format(loan.endDate, "MMM dd, yyyy")}
                          </span>
                        </div>
                        {loan.status === "overdue" && (
                          <span className="text-[10px] text-rose-600 font-medium">
                            Late by{" "}
                            {Math.ceil(
                              (new Date().getTime() - loan.endDate.getTime()) /
                                (1000 * 3600 * 24),
                            )}{" "}
                            days
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={loan.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Manage Loan</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {loan.status === "pending" && (
                            <DropdownMenuItem className="text-emerald-600">
                              Approve & Handover
                            </DropdownMenuItem>
                          )}
                          {loan.status !== "pending" && (
                            <DropdownMenuItem className="text-blue-600">
                              Mark as Returned
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>
                            Send Reminder Email
                          </DropdownMenuItem>
                          {loan.status === "overdue" && (
                            <DropdownMenuItem className="text-rose-600 font-medium">
                              Report Lost
                            </DropdownMenuItem>
                          )}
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
  );
}
