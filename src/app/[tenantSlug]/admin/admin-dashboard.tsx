"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Trash2, 
  Database, 
  CheckCircle2, 
  Clock,
  LogOut,
  Settings,
  Save,
  Building2,
  MessageSquareQuote,
  HandHeart,
  FileText,
  ShieldCheck,
  AlertTriangle,
  MessageSquare,
  Eye,
  EyeOff,
  RefreshCcw,
  QrCode,
  Wifi,
  WifiOff,
  Unplug
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  uploadDocument, 
  deleteDocument, 
  toggleDocumentActive, 
  updateTenantProfile,
  verifyAdminAccess,
  fetchWaSessions 
} from "@/lib/ai/knowledge-actions";
import { 
  createWaInstance, 
  fetchWaQrCode, 
  getWaConnectionStatus, 
  logoutWaInstance 
} from "@/lib/ai/whatsapp-actions";
import { cn } from "@/lib/utils";

type Tenant = {
  id: string;
  slug: string;
  name: string;
  logoUrl: string | null;
  primaryColor: string | null;
  adminPassword: string | null;
  adminPhone: string | null;
  isActive: boolean | null;
};

type Doc = {
  id: string;
  name: string;
  size: number | null;
  googleFileUri: string;
  googleFileName: string;
  category: string | null;
  isActive: boolean | null;
  expirationTime: string | null;
  createdAt: string | null;
};

type WASession = {
  id: string;
  waNumber: string;
  lastMessage: string | null;
  isAgreed: boolean | null;
  updatedAt: string | null;
};

export function AdminDashboard({ 
  tenant, 
  initialDocuments, 
  initialWaSessions = [] 
}: { 
  tenant: Tenant, 
  initialDocuments: Doc[],
  initialWaSessions?: WASession[]
}) {
  const [isAuth, setIsAuth] = useState(false);
  const [password, setPassword] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isUploading, setIsGenerating] = useState(false);
  const [uploadCategory, setUploadCategory] = useState<string>("official");
  const [isSaving, setIsSaving] = useState(false);
  
  // WhatsApp States
  const [waSessions, setWaSessions] = useState<WASession[]>(initialWaSessions);
  const [waStatus, setWaStatus] = useState<string>("checking");
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [isRefreshingWA, setIsRefreshingWA] = useState(false);
  const [isPrivacyMasked, setIsPrivacyMasked] = useState(true);

  const [profileData, setProfileData] = useState({
    name: tenant.name,
    customGreeting: "", // Will be filled from tenant if added
    adabAgreementText: "",
  });

  // Check WA status on mount
  useEffect(() => {
    if (isAuth) {
      checkWaStatus();
    }
  }, [isAuth]);

  const checkWaStatus = async () => {
    const res = await getWaConnectionStatus(tenant.slug);
    if (res.success) {
      setWaStatus(res.state);
      if (res.state !== "open") {
        const qrRes = await fetchWaQrCode(tenant.slug);
        if (qrRes.success) setQrCode(qrRes.qr);
      }
    } else {
      setWaStatus("disconnected");
    }
  };

  const handleConnectWA = async () => {
    setWaStatus("connecting");
    const res = await createWaInstance(tenant.slug);
    if (res.success) {
      const qrRes = await fetchWaQrCode(tenant.slug);
      if (qrRes.success) setQrCode(qrRes.qr);
    }
    checkWaStatus();
  };

  const handleLogoutWA = async () => {
    if (confirm("Putuskan koneksi WhatsApp?")) {
      await logoutWaInstance(tenant.slug);
      setWaStatus("disconnected");
      setQrCode(null);
    }
  };

  const handleLogin = async () => {
    setIsAuthenticating(true);
    const result = await verifyAdminAccess(tenant.slug, password);
    setIsAuthenticating(false);
    
    if (result.success) {
      setIsAuth(true);
    } else {
      alert("Kata sandi salah.");
    }
  };

  const maskPhone = (phone: string) => {
    if (!isPrivacyMasked) return phone;
    return phone.substring(0, 4) + "****" + phone.substring(phone.length - 4);
  };

  if (!isAuth) {
    return (
      <Card className="max-w-md mx-auto mt-20 border-emerald-100 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-emerald-800">Admin Lembaga</CardTitle>
          <CardDescription>Masukkan kata sandi {tenant.name}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <input 
            type="password" 
            className="w-full p-3 border rounded-xl"
            placeholder="Sandi admin..."
            value={password}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button 
            disabled={isAuthenticating}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={handleLogin}
          >
            Masuk Dashboard
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <header className="flex justify-between items-center bg-white p-6 rounded-2xl border shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-stone-800">Admin Panel: {tenant.name}</h1>
            <p className="text-xs text-stone-500 uppercase tracking-widest">Chat-ZIS Digital Hub</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setIsAuth(false)} className="text-stone-400 hover:text-red-600">
          <LogOut className="w-4 h-4 mr-2" /> Keluar
        </Button>
      </header>

      <Tabs defaultValue="knowledge" className="w-full">
        <TabsList className="grid w-full max-w-3xl grid-cols-3 bg-stone-100 p-1 rounded-xl mb-6">
          <TabsTrigger value="knowledge" className="data-[state=active]:bg-white rounded-lg gap-2">
            <Database className="w-4 h-4" /> Rujukan PDF
          </TabsTrigger>
          <TabsTrigger value="whatsapp" className="data-[state=active]:bg-white rounded-lg gap-2">
            <MessageSquare className="w-4 h-4" /> WhatsApp Center
          </TabsTrigger>
          <TabsTrigger value="profile" className="data-[state=active]:bg-white rounded-lg gap-2">
            <Settings className="w-4 h-4" /> Profil & Akad
          </TabsTrigger>
        </TabsList>

        {/* --- Tab: Rujukan PDF --- */}
        <TabsContent value="knowledge">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 border-stone-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Grounding PDF</CardTitle>
                  <CardDescription>Dokumen yang digunakan asisten AI.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={uploadCategory} onValueChange={setUploadCategory}>
                    <SelectTrigger className="w-[120px] h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="official">Resmi</SelectItem>
                      <SelectItem value="scripture">Dalil</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="relative">
                    <input type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer" onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setIsGenerating(true);
                      const formData = new FormData();
                      formData.append("file", file);
                      await uploadDocument(formData, tenant.id, tenant.slug, uploadCategory as any);
                      setIsGenerating(false);
                    }} disabled={isUploading} />
                    <Button disabled={isUploading} size="sm" className="bg-emerald-600 text-white">
                      <Plus className="w-4 h-4 mr-1" /> {isUploading ? "..." : "Upload"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {initialDocuments.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="text-sm font-medium">{doc.name}</TableCell>
                        <TableCell className="text-[10px] uppercase font-bold text-emerald-600">{doc.category}</TableCell>
                        <TableCell>
                          <Switch checked={!!doc.isActive} onCheckedChange={() => toggleDocumentActive(doc.id, !!doc.isActive, tenant.slug)} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            
            <Card className="bg-stone-900 text-white border-none shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldCheck className="w-20 h-20" /></div>
               <CardHeader><CardTitle className="text-emerald-400">Grounding Health</CardTitle></CardHeader>
               <CardContent className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase text-stone-500">Active Docs</p>
                    <p className="text-2xl font-mono text-emerald-400">{initialDocuments.filter(d => d.isActive).length} / 5</p>
                  </div>
                  <p className="text-[10px] italic text-stone-400">"Semakin banyak rujukan, semakin cerdas jawaban Ustadz."</p>
               </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* --- Tab: WhatsApp Center (Integrated) --- */}
        <TabsContent value="whatsapp" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-stone-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wifi className={cn("w-5 h-5", waStatus === "open" ? "text-emerald-500" : "text-stone-300")} />
                  Status Koneksi
                </CardTitle>
                <CardDescription>Hubungkan nomor resmi {tenant.name}.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-6 gap-4 text-center">
                {waStatus === "open" ? (
                  <>
                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div>
                      <p className="font-bold text-emerald-700">WhatsApp Terhubung</p>
                      <p className="text-xs text-stone-500">Bot aktif melayani muzakki.</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleLogoutWA} className="text-red-600 border-red-100 hover:bg-red-50">
                      <Unplug className="w-4 h-4 mr-2" /> Putuskan Koneksi
                    </Button>
                  </>
                ) : qrCode ? (
                  <>
                    <div className="p-4 bg-white border-2 border-dashed border-emerald-200 rounded-2xl shadow-inner">
                      <img src={qrCode} alt="Scan QR" className="w-48 h-48" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-stone-700">Scan QR Code dengan WhatsApp</p>
                      <p className="text-[10px] text-stone-400 px-4">Buka WhatsApp &rarr; Perangkat Tertaut &rarr; Tautkan Perangkat.</p>
                    </div>
                    <Button size="sm" onClick={checkWaStatus} variant="ghost" className="text-emerald-600">
                      <RefreshCcw className="w-3 h-3 mr-2" /> Cek Status
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
                      <WifiOff className="w-10 h-10" />
                    </div>
                    <Button onClick={handleConnectWA} className="bg-emerald-600 text-white">
                      Mulai Koneksi Baru
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>

            <Card className="md:col-span-2 border-stone-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Monitor Chat Real-time</CardTitle>
                  <CardDescription>Obrolan terakhir dari WhatsApp.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                   <Button variant="ghost" size="sm" onClick={() => setIsPrivacyMasked(!isPrivacyMasked)} className="h-8 text-[10px]">
                      {isPrivacyMasked ? <EyeOff className="w-3 h-3 mr-1" /> : <Eye className="w-3 h-3 mr-1" />}
                      {isPrivacyMasked ? "Sensor Aktif" : "Terbuka"}
                   </Button>
                   <Button variant="outline" size="sm" onClick={async () => {
                     setIsRefreshingWA(true);
                     const res = await fetchWaSessions(tenant.id);
                     if (res.success && res.data) setWaSessions(res.data as any);
                     setIsRefreshingWA(false);
                   }} disabled={isRefreshingWA}>
                     <RefreshCcw className={cn("w-3 h-3", isRefreshingWA && "animate-spin")} />
                   </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nomor</TableHead>
                      <TableHead>Pesan Terakhir</TableHead>
                      <TableHead className="text-right">Waktu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {waSessions.length === 0 ? (
                      <TableRow><TableCell colSpan={3} className="text-center py-10 text-stone-400 italic">Belum ada aktivitas.</TableCell></TableRow>
                    ) : (
                      waSessions.map((s) => (
                        <TableRow key={s.id}>
                          <TableCell className="font-mono text-xs text-emerald-700 font-bold">{maskPhone(s.waNumber)}</TableCell>
                          <TableCell className="text-xs text-stone-600 max-w-[200px] truncate">{s.lastMessage}</TableCell>
                          <TableCell className="text-right text-[9px] text-stone-400">{s.updatedAt ? new Date(s.updatedAt).toLocaleTimeString() : "-"}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* --- Tab: Profil --- */}
        <TabsContent value="profile">
          <Card className="max-w-2xl border-stone-200">
            <CardHeader><CardTitle>Profil Lembaga</CardTitle></CardHeader>
            <CardContent className="space-y-4">
               <div className="space-y-1">
                 <label className="text-xs font-bold text-stone-500">Nama Lembaga</label>
                 <input className="w-full p-3 border rounded-xl" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} />
               </div>
               <Button className="bg-emerald-600 text-white w-full"><Save className="w-4 h-4 mr-2" /> Simpan</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
