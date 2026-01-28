"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronsUpDown,
  Calendar as CalendarIcon,
  UploadCloud,
  PenTool,
  User,
  Box,
  FileText,
  AlertCircle,
  Smartphone,
  Laptop,
} from "lucide-react";

// --- Shadcn UI Components ---
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

// --- Types & Mock Data ---

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatar: string;
}

interface Asset {
  id: string;
  name: string;
  tag: string;
  serial: string;
  type: "Laptop" | "Mobile" | "Accessory";
  specs: string;
  image: string;
}

const employees: Employee[] = [
  {
    id: "1",
    name: "Rian Hidayat",
    role: "Frontend Dev",
    department: "Engineering",
    email: "rian@company.com",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: "2",
    name: "Sarah Amalia",
    role: "Product Designer",
    department: "Design",
    email: "sarah@company.com",
    avatar: "https://github.com/shadcn.png",
  },
];

const assets: Asset[] = [
  {
    id: "A1",
    name: "MacBook Pro 14 M3",
    tag: "AST-Lap-001",
    serial: "FVFF223",
    type: "Laptop",
    specs: "16GB RAM / 512GB SSD",
    image: "/macbook.png",
  },
  {
    id: "A2",
    name: "iPhone 15 Pro",
    tag: "AST-Mob-099",
    serial: "IP15-221",
    type: "Mobile",
    specs: "Testing Device / 256GB",
    image: "/iphone.png",
  },
];

export default function AssetHandoverPage() {
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handler simulasi submit
  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl min-h-screen bg-muted/5">
      {/* 1. Header Page */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Asset Handover
        </h1>
        <p className="text-muted-foreground mt-1">
          Create a new assignment record and generate a digital receipt.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- LEFT COLUMN: THE FORM --- */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section A: Receiver Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Receiver Information
              </CardTitle>
              <CardDescription>
                Select the employee receiving the asset.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label>Select Employee</Label>
                  <Select
                    onValueChange={(val) =>
                      setSelectedEmp(
                        employees.find((e) => e.id === val) || null,
                      )
                    }
                  >
                    <SelectTrigger className="h-14">
                      <SelectValue placeholder="Search employee..." />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((emp) => (
                        <SelectItem key={emp.id} value={emp.id}>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={emp.avatar} />
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col text-left">
                              <span className="font-medium">{emp.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {emp.role} • {emp.department}
                              </span>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section B: Asset Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Box className="h-5 w-5 text-emerald-600" />
                Asset Details
              </CardTitle>
              <CardDescription>
                Identify the hardware being handed over.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Select Asset by Tag / Serial</Label>
                <Select
                  onValueChange={(val) =>
                    setSelectedAsset(assets.find((a) => a.id === val) || null)
                  }
                >
                  <SelectTrigger className="h-14">
                    <SelectValue placeholder="Scan or select asset..." />
                  </SelectTrigger>
                  <SelectContent>
                    {assets.map((asset) => (
                      <SelectItem key={asset.id} value={asset.id}>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-muted rounded flex items-center justify-center">
                            {asset.type === "Laptop" ? (
                              <Laptop className="h-4 w-4" />
                            ) : (
                              <Smartphone className="h-4 w-4" />
                            )}
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-medium">{asset.name}</span>
                            <span className="text-xs text-muted-foreground">
                              TAG: {asset.tag} | SN: {asset.serial}
                            </span>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Condition Checklist */}
              <div className="space-y-3">
                <Label>Asset Condition at Handover</Label>
                <RadioGroup
                  defaultValue="new"
                  className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                  <div>
                    <RadioGroupItem
                      value="new"
                      id="new"
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor="new"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                    >
                      <span className="mb-2 text-xl">✨</span>
                      Brand New
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem
                      value="good"
                      id="good"
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor="good"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                    >
                      <span className="mb-2 text-xl">👍</span>
                      Good / Used
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem
                      value="minor"
                      id="minor"
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor="minor"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-amber-500 peer-data-[state=checked]:text-amber-600 cursor-pointer transition-all"
                    >
                      <span className="mb-2 text-xl">⚠️</span>
                      Minor Scratch
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Accessories & Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Accessories Included</Label>
                  <Textarea
                    placeholder="E.g. Charger 65W, Sleeve case, Mouse..."
                    className="h-24 resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Handover Notes</Label>
                  <Textarea
                    placeholder="Any specific remarks about software or configuration..."
                    className="h-24 resize-none"
                  />
                </div>
              </div>

              {/* Photo Upload */}
              <div className="space-y-2">
                <Label>Evidence Photos (Optional)</Label>
                <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 cursor-pointer transition-colors">
                  <UploadCloud className="h-8 w-8 mb-2" />
                  <span className="text-sm font-medium">
                    Click to upload photos
                  </span>
                  <span className="text-xs">JPG, PNG up to 5MB</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* --- RIGHT COLUMN: SUMMARY & SIGNATURE --- */}
        <div className="space-y-6">
          {/* Summary Card (Sticky like a receipt) */}
          <Card className="sticky top-6 border-blue-100 bg-blue-50/30 shadow-md">
            <CardHeader className="bg-blue-100/50 pb-4">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Handover Summary</span>
                <Badge variant="outline" className="bg-background">
                  Draft
                </Badge>
              </CardTitle>
              <CardDescription className="text-xs">
                Ref: HO-{new Date().getFullYear()}-0023
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Receiver Preview */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Receiver
                  </p>
                  {selectedEmp ? (
                    <div className="text-sm">
                      <p className="font-semibold">{selectedEmp.name}</p>
                      <p className="text-muted-foreground">
                        {selectedEmp.role}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {selectedEmp.department}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">
                      No employee selected
                    </p>
                  )}
                </div>
                {selectedEmp && (
                  <Avatar>
                    <AvatarImage src={selectedEmp.avatar} />
                  </Avatar>
                )}
              </div>

              <Separator />

              {/* Asset Preview */}
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Asset
                </p>
                {selectedAsset ? (
                  <div className="text-sm space-y-1">
                    <p className="font-semibold">{selectedAsset.name}</p>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tag:</span>
                      <span className="font-mono">{selectedAsset.tag}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">SN:</span>
                      <span className="font-mono">{selectedAsset.serial}</span>
                    </div>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {selectedAsset.specs}
                    </Badge>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No asset selected
                  </p>
                )}
              </div>

              <Separator />

              {/* Legal Checkbox */}
              <div className="flex items-start space-x-2 pt-2">
                <Checkbox id="terms" className="mt-1" />
                <div className="grid gap-1.5 leading-none">
                  <Label
                    htmlFor="terms"
                    className="text-xs font-medium leading-relaxed text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    I acknowledge receipt of the asset described above and agree
                    to the
                    <a href="#" className="text-blue-600 underline mx-1">
                      Acceptable Use Policy
                    </a>
                    . I am responsible for its care and safe return.
                  </Label>
                </div>
              </div>

              {/* Signature Pad Placeholder */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase">
                  Digital Signature
                </Label>
                <div className="h-32 bg-white border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center text-muted-foreground hover:border-blue-400 transition-colors cursor-crosshair relative">
                  <PenTool className="h-4 w-4 mb-2 opacity-50" />
                  <span className="text-xs">Sign Here</span>

                  {/* Mock signature interaction */}
                  <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground">
                    Powered by DocuSign™
                  </div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Date: {new Date().toLocaleDateString()}</span>
                  <button className="text-blue-600 hover:underline">
                    Clear
                  </button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3 bg-white/50 pt-6">
              <Button
                className="w-full bg-blue-700 hover:bg-blue-800"
                size="lg"
                disabled={!selectedEmp || !selectedAsset || isSubmitting}
                onClick={handleSubmit}
              >
                {isSubmitting ? "Processing..." : "Confirm Handover"}
              </Button>
              <Button variant="ghost" className="w-full" size="sm">
                Cancel & Return
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
