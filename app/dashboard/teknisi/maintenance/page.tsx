"use client";

import React, { useState } from "react";
import {
  Wrench,
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  MapPin,
  ChevronRight,
} from "lucide-react";

// --- Types & Mock Data (Simulasi Database) ---

type Priority = "High" | "Medium" | "Low";
type Status = "Pending" | "In Progress" | "Completed";

interface MaintenanceTask {
  id: string;
  title: string;
  location: string;
  priority: Priority;
  status: Status;
  date: string;
  technician?: string;
}

const mockTasks: MaintenanceTask[] = [
  {
    id: "MT-001",
    title: "Perbaikan AC Server Room A",
    location: "Lantai 2 - Ruang Server",
    priority: "High",
    status: "In Progress",
    date: "02 Feb 2026",
  },
  {
    id: "MT-002",
    title: "Cek Kelistrikan Panel Utama",
    location: "Basement",
    priority: "High",
    status: "Pending",
    date: "02 Feb 2026",
  },
  {
    id: "MT-003",
    title: "Ganti Filter Air Pantry",
    location: "Lantai 3 - Pantry",
    priority: "Low",
    status: "Completed",
    date: "01 Feb 2026",
  },
  {
    id: "MT-004",
    title: "Inspeksi Fire Alarm",
    location: "Lobby Utama",
    priority: "Medium",
    status: "Pending",
    date: "03 Feb 2026",
  },
  {
    id: "MT-005",
    title: "Perbaikan Pintu Otomatis",
    location: "Pintu Masuk Barat",
    priority: "Medium",
    status: "In Progress",
    date: "02 Feb 2026",
  },
];

// --- Components Kecil (Untuk Kerapihan) ---

const StatusBadge = ({ status }: { status: Status }) => {
  const styles = {
    Pending: "bg-amber-100 text-amber-700 border-amber-200",
    "In Progress": "bg-blue-100 text-blue-700 border-blue-200",
    Completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };

  const icons = {
    Pending: <Clock size={14} className="mr-1" />,
    "In Progress": <Wrench size={14} className="mr-1" />,
    Completed: <CheckCircle2 size={14} className="mr-1" />,
  };

  return (
    <span
      className={`flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      {icons[status]}
      {status}
    </span>
  );
};

const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const colors = {
    High: "text-red-600 bg-red-50",
    Medium: "text-orange-600 bg-orange-50",
    Low: "text-slate-600 bg-slate-100",
  };
  return (
    <span
      className={`px-2 py-0.5 rounded text-xs font-semibold ${colors[priority]}`}
    >
      {priority}
    </span>
  );
};

// --- Main Page Component ---

export default function MaintenanceDashboard() {
  const [filterStatus, setFilterStatus] = useState<Status | "All">("All");

  // Logic filter sederhana
  const filteredTasks = mockTasks.filter((task) =>
    filterStatus === "All" ? true : task.status === filterStatus,
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Maintenance Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Halo Teknisi, berikut jadwal perbaikan hari ini.
          </p>
        </div>
        <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center transition-colors shadow-sm">
          <Wrench size={16} className="mr-2" />
          Laporan Baru
        </button>
      </div>

      {/* 2. KPI / Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Pending</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">12</h3>
            <span className="text-xs text-amber-600 font-medium flex items-center mt-2">
              <AlertCircle size={12} className="mr-1" /> Butuh Perhatian
            </span>
          </div>
          <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
            <Clock size={20} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">
              Sedang Dikerjakan
            </p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">5</h3>
            <span className="text-xs text-blue-600 font-medium flex items-center mt-2">
              <Wrench size={12} className="mr-1" /> Active Now
            </span>
          </div>
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            <Wrench size={20} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">
              Selesai Hari Ini
            </p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">8</h3>
            <span className="text-xs text-emerald-600 font-medium flex items-center mt-2">
              <CheckCircle2 size={12} className="mr-1" /> Target Tercapai
            </span>
          </div>
          <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
            <CheckCircle2 size={20} />
          </div>
        </div>
      </div>

      {/* 3. Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Cari ID tiket, lokasi, atau masalah..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {(["All", "Pending", "In Progress", "Completed"] as const).map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  filterStatus === status
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {status}
              </button>
            ),
          )}
        </div>
      </div>

      {/* 4. Task List (Card Layout for Responsiveness) */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="group bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col sm:flex-row gap-4 justify-between sm:items-center"
          >
            {/* Left Content */}
            <div className="flex items-start gap-4">
              {/* Icon Box */}
              <div
                className={`hidden sm:flex items-center justify-center w-12 h-12 rounded-full shrink-0 ${
                  task.priority === "High"
                    ? "bg-red-50 text-red-600"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Wrench size={20} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-slate-400">
                    #{task.id}
                  </span>
                  <PriorityBadge priority={task.priority} />
                </div>
                <h4 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {task.title}
                </h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} /> {task.location}
                  </span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} /> {task.date}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content / Status */}
            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              <StatusBadge status={task.status} />
              <ChevronRight
                size={18}
                className="text-slate-300 group-hover:text-slate-600 transition-colors"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
