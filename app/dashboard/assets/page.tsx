import React from "react";
import {
  Laptop,
  QrCode,
  Search,
  Filter,
  MoreHorizontal,
  ArrowUpDown,
  Download,
  Plus,
  Box,
  History,
  Wrench,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

// --- Shadcn UI Components ---
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// --- 1. TypeScript Interfaces (Strict Typing) ---

type AssetStatus = "Available" | "In Use" | "Maintenance" | "Retired" | "Lost";
type AssetCategory = "Electronics" | "Furniture" | "Vehicle" | "Peripherals";

interface Asset {
  id: string;
  tagId: string; // Barcode/QR value
  name: string;
  model: string;
  category: AssetCategory;
  serialNumber: string;
  purchaseDate: string;
  purchaseCost: number;
  status: AssetStatus;
  assignedTo?: {
    name: string;
    avatar?: string;
    email: string;
  };
  location: string;
  imageUrl?: string;
}

// --- 2. Mock Data ---

const assets: Asset[] = [
  {
    id: "1",
    tagId: "AST-2024-001",
    name: "MacBook Pro 16 M3 Max",
    model: "Apple M3 Max / 32GB / 1TB",
    category: "Electronics",
    serialNumber: "FVFD2342SDF",
    purchaseDate: "2024-01-15",
    purchaseCost: 3200,
    status: "In Use",
    assignedTo: {
      name: "Dimas Anggara",
      email: "dimas@company.com",
      avatar: "https://github.com/shadcn.png",
    },
    location: "Jakarta HQ",
    imageUrl: "/images/macbook.png", // Placeholder logic below
  },
  {
    id: "2",
    tagId: "AST-2023-089",
    name: "Herman Miller Aeron",
    model: "Size B / Graphite",
    category: "Furniture",
    serialNumber: "HM-992-221",
    purchaseDate: "2023-06-10",
    purchaseCost: 1400,
    status: "Available",
    location: "Meeting Room A",
  },
  {
    id: "3",
    tagId: "AST-2022-112",
    name: "Dell Precision 5570",
    model: "i9 / RTX A2000",
    category: "Electronics",
    serialNumber: "DL-552-112",
    purchaseDate: "2022-11-05",
    purchaseCost: 2800,
    status: "Maintenance",
    location: "IT Workshop",
  },
  {
    id: "4",
    tagId: "AST-2021-004",
    name: "Epson Projector EB-FH52",
    model: "1080p Wireless",
    category: "Peripherals",
    serialNumber: "EP-992-001",
    purchaseDate: "2021-02-20",
    purchaseCost: 900,
    status: "Retired",
    location: "Warehouse B",
  },
];

// --- 3. Main Component ---

export default function AssetManagementPage() {
  return (
    <div className="flex flex-col gap-6 p-6 min-h-screen bg-muted/10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Asset Inventory</h1>
          <p className="text-muted-foreground">
            Track physical assets, manage assignments, and monitor lifecycles.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="secondary">
            <QrCode className="mr-2 h-4 w-4" />
            Scan QR
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Asset
          </Button>
        </div>
      </div>

      <Separator />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Valuation"
          value="$145,200"
          icon={<Box className="h-4 w-4 text-primary" />}
          description="+12% from last year"
        />
        <StatsCard
          title="Total Assets"
          value="1,240"
          icon={<Laptop className="h-4 w-4 text-blue-600" />}
          description="854 assigned"
        />
        <StatsCard
          title="In Maintenance"
          value="12"
          icon={<Wrench className="h-4 w-4 text-amber-600" />}
          description="3 critical repairs"
          alert
        />
        <StatsCard
          title="Available Stock"
          value="145"
          icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
          description="Ready for assignment"
        />
      </div>

      {/* Main Table Card */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle>All Assets</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by tag, name, serial..."
                  className="pl-8 bg-background"
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem checked>
                    Active
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>
                    In Maintenance
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem>Retired</DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Asset Details</TableHead>
                <TableHead>Category & ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Value</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => (
                <TableRow key={asset.id} className="group hover:bg-muted/40">
                  {/* Asset Info */}
                  <TableCell>
                    <div className="flex items-center gap-4">
                      {/* Placeholder Image/Icon */}
                      <div className="h-10 w-10 rounded-lg bg-muted border flex items-center justify-center">
                        <Laptop className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm">
                          {asset.name}
                        </span>
                        <span className="text-xs text-muted-foreground line-clamp-1">
                          {asset.model}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Category & Tag */}
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{asset.tagId}</span>
                      <span className="text-xs text-muted-foreground">
                        {asset.category}
                      </span>
                    </div>
                  </TableCell>

                  {/* Status Badge */}
                  <TableCell>
                    <StatusBadge status={asset.status} />
                  </TableCell>

                  {/* Assignment */}
                  <TableCell>
                    {asset.assignedTo ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={asset.assignedTo.avatar} />
                          <AvatarFallback className="text-[10px]">
                            DA
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-xs font-medium">
                            {asset.assignedTo.name}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {asset.location}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground italic flex items-center gap-1">
                        <Box className="h-3 w-3" />
                        In Inventory ({asset.location})
                      </span>
                    )}
                  </TableCell>

                  {/* Value */}
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {new Intl.NumberFormat("en-US", {
                          style: "currency",
                          currency: "USD",
                        }).format(asset.purchaseCost)}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Purchased: {asset.purchaseDate}
                      </span>
                    </div>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <History className="mr-2 h-4 w-4" /> View History
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Wrench className="mr-2 h-4 w-4" /> Schedule
                          Maintenance
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {asset.status === "Available" ? (
                          <DropdownMenuItem className="text-blue-600">
                            Check Out (Assign)
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem className="text-amber-600">
                            Check In (Return)
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-rose-600">
                          Retire / Dispose
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Mockup */}
          <div className="flex items-center justify-end space-x-2 py-4">
            <Button variant="outline" size="sm">
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// --- Helper Components ---

function StatusBadge({ status }: { status: AssetStatus }) {
  const styles = {
    Available:
      "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
    "In Use": "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100",
    Maintenance:
      "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100",
    Retired:
      "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-100 line-through decoration-slate-400",
    Lost: "bg-rose-100 text-rose-700 border-rose-200 hover:bg-rose-100",
  };

  return (
    <Badge
      variant="outline"
      className={`${styles[status]} font-medium border shadow-none`}
    >
      {status}
    </Badge>
  );
}

function StatsCard({ title, value, icon, description, alert }: any) {
  return (
    <Card className={alert ? "border-amber-200 bg-amber-50/50" : ""}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
