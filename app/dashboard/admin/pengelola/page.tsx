"use client";

import React, { useState, useMemo } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserPlus, ShieldCheck, Trash2, UserX, User } from "lucide-react";

// --- DUMMY DATA ---

// 1. Data Master Pegawai (Anggap ini semua pegawai di kantor)
const DUMMY_PEGAWAI = [
  { id: 1, nama: "Budi Santoso", username: "budisan", gender: "LAKI_LAKI" },
  { id: 2, nama: "Siti Aminah", username: "siti_ami", gender: "PEREMPUAN" },
  { id: 3, nama: "Rahmat Hidayat", username: "rahmath", gender: "LAKI_LAKI" },
  { id: 4, nama: "Dewi Persik", username: "dewipe", gender: "PEREMPUAN" },
  { id: 5, nama: "Joko Anwar", username: "jokoan", gender: "LAKI_LAKI" },
  { id: 6, nama: "Agus Ringgo", username: "agusr", gender: "LAKI_LAKI" },
];

// 2. Data Awal Pengelola (Sebagian pegawai sudah jadi pengelola)
const INITIAL_PENGELOLA = [
  { idPengelola: 101, idPegawai: 1, level: "ADMIN", pegawai: DUMMY_PEGAWAI[0] }, // Budi
  { idPengelola: 102, idPegawai: 2, level: "STAFF", pegawai: DUMMY_PEGAWAI[1] }, // Siti
];

export default function PengelolaAssetPage() {
  // State untuk menyimpan daftar pengelola aktif
  const [pengelolaList, setPengelolaList] = useState(INITIAL_PENGELOLA);

  // State untuk form
  const [selectedPegawaiId, setSelectedPegawaiId] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("STAFF");

  // --- LOGIC UTAMA ---
  // Filter Pegawai: Hanya tampilkan pegawai yang ID-nya TIDAK ada di pengelolaList
  const candidates = useMemo(() => {
    const existingIds = new Set(pengelolaList.map((p) => p.idPegawai));
    return DUMMY_PEGAWAI.filter((pegawai) => !existingIds.has(pegawai.id));
  }, [pengelolaList]);

  // Helper untuk Avatar Initials
  const getInitials = (name: string) => name.substring(0, 2).toUpperCase();

  // Handler Tambah
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPegawaiId) return;

    const pegawaiTarget = DUMMY_PEGAWAI.find(
      (p) => p.id === parseInt(selectedPegawaiId),
    );
    if (!pegawaiTarget) return;

    const newPengelola = {
      idPengelola: Math.random(), // Random ID untuk simulasi
      idPegawai: pegawaiTarget.id,
      level: selectedLevel,
      pegawai: pegawaiTarget,
    };

    setPengelolaList([newPengelola, ...pengelolaList]); // Tambah ke atas
    setSelectedPegawaiId(""); // Reset form
  };

  // Handler Hapus
  const handleDelete = (idPengelola: number) => {
    setPengelolaList(
      pengelolaList.filter((item) => item.idPengelola !== idPengelola),
    );
  };

  return (
    <div className="container mx-auto py-10 space-y-8 animate-in fade-in duration-500">
      {/* Header Page */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Manajemen Akses Aset
          </h2>
          <p className="text-muted-foreground mt-1">
            Atur siapa saja pegawai yang berhak mengelola inventaris perusahaan.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* KOLOM KIRI: Tabel (Lebar 2/3) */}
        <section className="lg:col-span-2 space-y-4">
          <Card className="border-t-4 border-t-blue-600 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                    Daftar Pengelola Aktif
                  </CardTitle>
                  <CardDescription>
                    Total {pengelolaList.length} pegawai memiliki akses.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[70px] pl-6">Foto</TableHead>
                    <TableHead>Identitas Pegawai</TableHead>
                    <TableHead>Level Akses</TableHead>
                    <TableHead className="text-right pr-6">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pengelolaList.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="h-32 text-center text-muted-foreground"
                      >
                        <div className="flex flex-col items-center justify-center gap-2">
                          <UserX className="h-8 w-8 text-slate-300" />
                          <p>Belum ada pengelola aset.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    pengelolaList.map((item) => (
                      <TableRow
                        key={item.idPengelola}
                        className="group hover:bg-slate-50 transition-colors"
                      >
                        <TableCell className="pl-6">
                          <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                            <AvatarImage
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.pegawai.username}`}
                            />
                            <AvatarFallback className="bg-blue-100 text-blue-700 font-bold">
                              {getInitials(item.pegawai.nama)}
                            </AvatarFallback>
                          </Avatar>
                        </TableCell>
                        <TableCell>
                          <div className="font-semibold text-slate-800">
                            {item.pegawai.nama}
                          </div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <User className="w-3 h-3" /> @
                            {item.pegawai.username}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              item.level === "ADMIN" ? "default" : "secondary"
                            }
                            className={
                              item.level === "ADMIN"
                                ? "bg-blue-600 hover:bg-blue-700"
                                : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                            }
                          >
                            {item.level}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                            onClick={() => handleDelete(item.idPengelola)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* KOLOM KANAN: Form (Lebar 1/3) */}
        <section className="lg:col-span-1">
          <div className="sticky top-6">
            <Card className="border-t-4 border-t-emerald-600 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <UserPlus className="w-5 h-5 text-emerald-600" />
                  Tambah Akses Baru
                </CardTitle>
                <CardDescription>
                  Pilih pegawai untuk diberikan hak akses pengelolaan aset.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdd} className="space-y-5">
                  {/* INPUT 1: PILIH PEGAWAI */}
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">
                      Kandidat Pegawai
                    </Label>

                    {candidates.length > 0 ? (
                      <Select
                        value={selectedPegawaiId}
                        onValueChange={setSelectedPegawaiId}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Pilih Pegawai..." />
                        </SelectTrigger>
                        <SelectContent>
                          {candidates.map((p) => (
                            <SelectItem key={p.id} value={p.id.toString()}>
                              <div className="flex flex-col text-left">
                                <span className="font-medium">{p.nama}</span>
                                <span className="text-xs text-muted-foreground">
                                  @{p.username}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="p-3 text-sm text-amber-800 bg-amber-50 rounded-md border border-amber-200 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Semua pegawai sudah terdaftar.</span>
                      </div>
                    )}
                  </div>

                  {/* INPUT 2: LEVEL */}
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground">
                      Level Otoritas
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div
                        onClick={() => setSelectedLevel("STAFF")}
                        className={`cursor-pointer border rounded-md p-3 text-center transition-all ${selectedLevel === "STAFF" ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500" : "hover:bg-slate-50"}`}
                      >
                        <div className="font-semibold text-sm">STAFF</div>
                        <div className="text-[10px] text-muted-foreground">
                          Input & Update
                        </div>
                      </div>
                      <div
                        onClick={() => setSelectedLevel("ADMIN")}
                        className={`cursor-pointer border rounded-md p-3 text-center transition-all ${selectedLevel === "ADMIN" ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500" : "hover:bg-slate-50"}`}
                      >
                        <div className="font-semibold text-sm">ADMIN</div>
                        <div className="text-[10px] text-muted-foreground">
                          Full Control
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SUBMIT */}
                  <Button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 h-11 text-base shadow-emerald-200 shadow-lg"
                    disabled={!selectedPegawaiId}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Berikan Akses
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info Card Kecil di Bawah Form */}
            <div className="mt-4 p-4 rounded-lg bg-slate-100 text-slate-500 text-xs leading-relaxed">
              <p>
                <strong>Catatan:</strong> Pegawai yang ditambahkan akan hilang
                dari daftar pilihan di form ini dan muncul di tabel kiri. Hapus
                dari tabel untuk mengembalikan ke daftar pilihan.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
