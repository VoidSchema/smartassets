"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Boxes,
  Building2,
  Command,
  Frame,
  GalleryVerticalEnd,
  HomeIcon,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  Users,
  Wrench,
  Component,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import Home from "@/app/page";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Smart Assets",
      logo: Component,
      plan: "Manajemen Asset",
    },
  ],
  navMain: [
    {
      title: "Beranda",
      url: "/dashboard",
      icon: HomeIcon,
    },
    {
      title: "Admin Instansi",
      url: "#",
      icon: Building2,
      isActive: true,
      items: [
        {
          title: "Pegawai",
          url: "/dashboard/admin/pegawai",
        },
        {
          title: "Pengelola Asset",
          url: "/dashboard/admin/pengelola",
        },
      ],
    },
    {
      title: "Pengelola Asset",
      url: "#",
      icon: Boxes,
      items: [
        {
          title: "Asset",
          url: "/dashboard/assets/",
        },
        {
          title: "Serah Terima Asset",
          url: "/dashboard/assets/serahterima",
        },
        {
          title: "Penghapusan Asset",
          url: "/dashboard/assets/penghapusan",
        },
      ],
    },
    {
      title: "Staff",
      url: "#",
      icon: Users,
      items: [
        {
          title: "Peminjaman",
          url: "/dashboard/staff/peminjaman",
        },
      ],
    },
    {
      title: "Teknisi",
      url: "#",
      icon: Wrench,
      items: [
        {
          title: "Maintenance",
          url: "/dashboard/teknisi/maintenance",
        },
      ],
    },
  ],

  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
