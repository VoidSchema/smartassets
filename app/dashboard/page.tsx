import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Boxes,
  Laptop,
  Wrench,
  Archive,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Filter,
  Download,
  Activity,
  Calendar,
} from "lucide-react";
import React, { JSX } from "react";

export default function Page(): JSX.Element {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 bg-muted/10 min-h-screen">
      {/* Header & Breadcrumbs */}

      {/* Stats Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Assets"
          value="1,245"
          trend="+12%"
          trendUp={true}
          icon={<Boxes className="h-5 w-5 text-blue-600" />}
          bgClass="bg-blue-50"
        />
        <StatCard
          title="Active Assets"
          value="1,102"
          trend="+5%"
          trendUp={true}
          icon={<Laptop className="h-5 w-5 text-emerald-600" />}
          bgClass="bg-emerald-50"
        />
        <StatCard
          title="In Maintenance"
          value="87"
          trend="-2%"
          trendUp={false}
          icon={<Wrench className="h-5 w-5 text-amber-600" />}
          bgClass="bg-amber-50"
        />
        <StatCard
          title="Retired Assets"
          value="56"
          trend="+1%"
          trendUp={true}
          icon={<Archive className="h-5 w-5 text-rose-600" />}
          bgClass="bg-rose-50"
        />
      </section>

      {/* Main Content: Chart & Activity */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Chart Section */}
        <Card className="xl:col-span-2 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Asset Growth</CardTitle>
                <CardDescription>
                  Total assets acquired over the last 6 months
                </CardDescription>
              </div>
              <Button variant="ghost" size="icon">
                <Filter className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Visual Placeholder for Chart - Recharts Recommended */}
            <div className="h-72 w-full rounded-lg bg-gradient-to-b from-muted/50 to-muted/10 border border-dashed flex flex-col items-center justify-center text-muted-foreground relative overflow-hidden">
              <div className="absolute inset-0 flex items-end justify-around px-6 pb-6 opacity-30">
                {/* Fake bars for visual styling */}
                <div className="w-12 h-[40%] bg-primary rounded-t-md"></div>
                <div className="w-12 h-[60%] bg-primary rounded-t-md"></div>
                <div className="w-12 h-[55%] bg-primary rounded-t-md"></div>
                <div className="w-12 h-[75%] bg-primary rounded-t-md"></div>
                <div className="w-12 h-[90%] bg-primary rounded-t-md"></div>
              </div>
              <span className="z-10 font-medium text-sm bg-background px-3 py-1 rounded shadow-sm border">
                Chart Visualization
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <Card className="shadow-sm flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest movements today</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="relative border-l border-muted ml-2 space-y-6 pb-2">
              <TimelineItem
                title="New Asset Added"
                desc="MacBook Pro M3 allocated to Design Team"
                time="2h ago"
                active
              />
              <TimelineItem
                title="Maintenance Request"
                desc="Printer HP-202 reported jamming"
                time="5h ago"
              />
              <TimelineItem
                title="Asset Retired"
                desc="Old Router Cisco-X decommissioned"
                time="1d ago"
              />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Enhanced Table */}
      <Card className="overflow-hidden shadow-sm">
        <div className="p-6 flex items-center justify-between border-b bg-card">
          <div>
            <h3 className="text-lg font-semibold">Latest Assets</h3>
            <p className="text-sm text-muted-foreground">
              Manage and view recently added items.
            </p>
          </div>
          <Button size="sm" variant="outline">
            View All Assets
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground font-medium">
              <tr>
                <th className="px-6 py-4 text-left tracking-wider">
                  Asset Details
                </th>
                <th className="px-6 py-4 text-left tracking-wider">Category</th>
                <th className="px-6 py-4 text-left tracking-wider">Status</th>
                <th className="px-6 py-4 text-left tracking-wider">Location</th>
                <th className="px-6 py-4 text-right tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              <TableRow
                name="Dell XPS 15"
                id="AST-001"
                category="Electronics"
                status="Active"
                location="Office A"
              />
              <TableRow
                name="Herman Miller Chair"
                id="AST-002"
                category="Furniture"
                status="In Use"
                location="Meeting Room 2"
              />
              <TableRow
                name="iPad Pro 12.9"
                id="AST-003"
                category="Tablet"
                status="Maintenance"
                location="IT Dept"
              />
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ===== Components (Styled) ===== */

type StatCardProps = {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
  bgClass: string;
};

function StatCard({
  title,
  value,
  trend,
  trendUp,
  icon,
  bgClass,
}: StatCardProps): JSX.Element {
  return (
    <Card className="hover:shadow-md transition-all duration-200 border-l-4 border-l-transparent hover:border-l-primary">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className={`p-2.5 rounded-xl ${bgClass} bg-opacity-50`}>
            {icon}
          </div>
          {trendUp ? (
            <div className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              {trend}
            </div>
          ) : (
            <div className="flex items-center text-xs font-medium text-rose-600 bg-rose-50 px-2 py-1 rounded-full">
              <ArrowDownRight className="h-3 w-3 mr-1" />
              {trend}
            </div>
          )}
        </div>
        <div className="mt-4">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h2 className="text-2xl font-bold tracking-tight mt-1">{value}</h2>
        </div>
      </CardContent>
    </Card>
  );
}

type TimelineItemProps = {
  title: string;
  desc: string;
  time: string;
  active?: boolean;
};

function TimelineItem({
  title,
  desc,
  time,
  active,
}: TimelineItemProps): JSX.Element {
  return (
    <div className="relative pl-6 group">
      <div
        className={`absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border border-background ring-2 ${active ? "bg-primary ring-primary/20" : "bg-muted-foreground/30 ring-muted"}`}
      />
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
            {title}
          </p>
          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            {time}
          </span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-1">{desc}</p>
      </div>
    </div>
  );
}

function TableRow({ name, id, category, status, location }: any) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case "Active":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "In Use":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Maintenance":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <tr className="hover:bg-muted/30 transition-colors group">
      <td className="px-6 py-4">
        <div className="flex flex-col">
          <span className="font-medium text-foreground">{name}</span>
          <span className="text-xs text-muted-foreground">{id}</span>
        </div>
      </td>
      <td className="px-6 py-4 text-muted-foreground">{category}</td>
      <td className="px-6 py-4">
        <span
          className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${getStatusColor(status)}`}
        >
          {status}
        </span>
      </td>
      <td className="px-6 py-4 text-muted-foreground">{location}</td>
      <td className="px-6 py-4 text-right">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </td>
    </tr>
  );
}
