"use client";

import React, { useState } from "react";
import {
  Trash2,
  AlertTriangle,
  FileWarning,
  DollarSign,
  Calendar,
  Search,
  ArrowRight,
  HardDrive,
  FileSignature,
  History,
} from "lucide-react";

// --- Shadcn UI Components ---
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// --- Types & Mock Data ---

interface Asset {
  id: string;
  name: string;
  tag: string;
  purchaseDate: string;
  purchasePrice: number;
  currentBookValue: number; // Nilai sisa buku saat ini
  usefulLife: number; // Umur ekonomis (tahun)
  image: string;
}

const assets: Asset[] = [
  {
    id: "1",
    name: "Server Rack Dell PowerEdge R740",
    tag: "SRV-HQ-004",
    purchaseDate: "2020-05-10",
    purchasePrice: 12000,
    currentBookValue: 4500,
    usefulLife: 5,
    image: "/server.png",
  },
  {
    id: "2",
    name: "MacBook Pro 16 Intel (2019)",
    tag: "LPT-Des-088",
    purchaseDate: "2019-11-20",
    purchasePrice: 2800,
    currentBookValue: 600,
    usefulLife: 4,
    image: "/macbook.png",
  },
];

export default function AssetDisposalPage() {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [disposalMethod, setDisposalMethod] = useState<string>("");
  const [resaleValue, setResaleValue] = useState<number>(0);

  // Hitung Rugi/Laba (Gain/Loss)
  const gainLoss = selectedAsset
    ? resaleValue - selectedAsset.currentBookValue
    : 0;
  const isGain = gainLoss >= 0;

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl min-h-screen bg-muted/10">
      {/* 1. Header with Warning Tone */}
      <div className="flex items-start gap-4 mb-8">
        <div className="p-3 bg-red-100 text-red-700 rounded-lg border border-red-200">
          <Trash2 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Asset Disposal & Write-off
          </h1>
          <p className="text-muted-foreground mt-1">
            Permanently remove assets from inventory. This action has financial
            and audit implications.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- LEFT COLUMN: INPUT FORM --- */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Identify Asset */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle>1. Select Asset to Dispose</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Label>Search Asset by Tag or Serial Number</Label>
                <Select
                  onValueChange={(val) =>
                    setSelectedAsset(assets.find((a) => a.id === val) || null)
                  }
                >
                  <SelectTrigger className="h-14">
                    <SelectValue placeholder="Select asset..." />
                  </SelectTrigger>
                  <SelectContent>
                    {assets.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        <div className="flex items-center justify-between w-full min-w-[300px]">
                          <div className="flex flex-col text-left">
                            <span className="font-semibold">{item.name}</span>
                            <span className="text-xs text-muted-foreground">
                              TAG: {item.tag}
                            </span>
                          </div>
                          <Badge variant="outline" className="ml-4">
                            ${item.currentBookValue.toLocaleString()} Book Value
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedAsset && (
                  <div className="mt-4 p-4 bg-muted/50 rounded-lg flex gap-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase">
                        Purchased
                      </p>
                      <p className="font-medium">
                        {selectedAsset.purchaseDate}
                      </p>
                    </div>
                    <div className="w-px bg-border h-10"></div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase">
                        Initial Cost
                      </p>
                      <p className="font-medium">
                        ${selectedAsset.purchasePrice.toLocaleString()}
                      </p>
                    </div>
                    <div className="w-px bg-border h-10"></div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground text-xs uppercase">
                        Useful Life
                      </p>
                      <p className="font-medium">
                        {selectedAsset.usefulLife} Years
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Step 2: Disposal Details */}
          <Card>
            <CardHeader>
              <CardTitle>2. Disposal Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Disposal Method</Label>
                  <Select onValueChange={(v) => setDisposalMethod(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sold">Sold / Auctioned</SelectItem>
                      <SelectItem value="scrapped">
                        Scrapped / Recycled
                      </SelectItem>
                      <SelectItem value="donated">Donated</SelectItem>
                      <SelectItem value="lost">Lost / Stolen</SelectItem>
                      <SelectItem value="damaged">
                        Damaged beyond repair
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Disposal Date</Label>
                  <Input
                    type="date"
                    className="block"
                    defaultValue={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>

              {disposalMethod === "sold" && (
                <div className="p-4 border rounded-md bg-emerald-50/50 border-emerald-100 animate-in fade-in slide-in-from-top-2">
                  <Label className="text-emerald-800">
                    Resale Price / Auction Value ($)
                  </Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="mt-2 bg-white"
                    onChange={(e) => setResaleValue(Number(e.target.value))}
                  />
                  <p className="text-xs text-emerald-600 mt-1">
                    Enter the final amount received for this asset.
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <Label>Reason / Justification</Label>
                <Textarea placeholder="Explain why this asset is being written off (e.g., motherboard failure, obsolete technology)..." />
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Compliance Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileWarning className="h-5 w-5 text-amber-500" />
                3. Compliance & Safety
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3 p-3 border rounded-md hover:bg-muted/50 transition-colors">
                <Checkbox id="wipe" />
                <div className="grid gap-1.5 leading-none">
                  <Label htmlFor="wipe" className="font-medium cursor-pointer">
                    Data Wipe Verification
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    I certify that all sensitive data has been securely
                    wiped/destroyed from the storage media (Hard Drive/SSD).
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 border rounded-md hover:bg-muted/50 transition-colors">
                <Checkbox id="env" />
                <div className="grid gap-1.5 leading-none">
                  <Label htmlFor="env" className="font-medium cursor-pointer">
                    Environmental Compliance
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Disposal adheres to local e-waste regulations (WEEE
                    directive or equivalent).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* --- RIGHT COLUMN: FINANCIAL IMPACT --- */}
        <div className="space-y-6">
          <Card className="bg-slate-50 border-slate-200 sticky top-6">
            <CardHeader className="border-b bg-white pb-4">
              <CardTitle className="text-lg">Financial Impact</CardTitle>
              <CardDescription>
                Estimated financial result of this transaction.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Purchase Cost</span>
                <span className="font-mono">
                  ${selectedAsset?.purchasePrice.toLocaleString() || "0"}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Accumulated Depreciation
                </span>
                <span className="font-mono text-red-500">
                  - $
                  {selectedAsset
                    ? (
                        selectedAsset.purchasePrice -
                        selectedAsset.currentBookValue
                      ).toLocaleString()
                    : "0"}
                </span>
              </div>

              <Separator />

              <div className="flex justify-between text-sm font-semibold">
                <span>Net Book Value (NBV)</span>
                <span>
                  ${selectedAsset?.currentBookValue.toLocaleString() || "0"}
                </span>
              </div>

              {disposalMethod === "sold" && (
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-sm text-emerald-700">
                    <span>Resale Income</span>
                    <span>+ ${resaleValue.toLocaleString()}</span>
                  </div>
                  <Separator className="bg-slate-300" />
                  <div
                    className={`flex justify-between text-lg font-bold p-2 rounded ${isGain ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}
                  >
                    <span>{isGain ? "GAIN" : "LOSS"}</span>
                    <span>${Math.abs(gainLoss).toLocaleString()}</span>
                  </div>
                </div>
              )}

              {!selectedAsset && (
                <div className="p-4 bg-yellow-50 text-yellow-800 text-xs rounded border border-yellow-200 mt-4 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  Please select an asset to calculate financial impact.
                </div>
              )}
            </CardContent>
            <CardFooter className="bg-white border-t p-6">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    className="w-full h-12 text-md font-semibold"
                    disabled={!selectedAsset}
                  >
                    <Trash2 className="mr-2 h-5 w-5" />
                    Execute Disposal
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-red-600 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      Irreversible Action
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to dispose of{" "}
                      <strong>{selectedAsset?.name}</strong>?
                      <br />
                      <br />
                      This will permanently remove the asset from active
                      inventory and generate a financial write-off journal
                      entry. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                      Confirm Disposal
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
