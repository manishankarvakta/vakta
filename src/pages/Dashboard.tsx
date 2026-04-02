import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
// Data is now fetched from our own API endpoints
import { usePlugins, Plugin } from "@/contexts/PluginContext";

import Footer from "@/components/Footer";
import FloatingShapes from "@/components/FloatingShapes";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  User,
  Package,
  Settings,
  Download,
  LogOut,
  CreditCard,
  Shield,
  UploadCloud,
  Loader2,
  Users,
  LayoutDashboard,
  ShoppingCart,
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  Search,
  ExternalLink,
  Eye,
  X,
  FileText,
  Mail,
  Smartphone,
  Globe,
  TrendingUp,
  Activity,
  Lock,
  Trash2,
  BarChart3,
  Edit,
  FileArchive
} from "lucide-react";

// 🛡️ Admin Email Configuration
const ADMIN_EMAIL = "Parthosamadder00@gmail.com";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { plugins: availablePlugins, addPlugin, removePlugin, updatePlugin } = usePlugins();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Set default tab based on user type
  const [activeTab, setActiveTab] = useState<string>("profile");

  // Functional Modal States
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [isPluginModalOpen, setIsPluginModalOpen] = useState(false);
  const [configurePlugin, setConfigurePlugin] = useState<Plugin | null>(null);
  const [analyticsPlugin, setAnalyticsPlugin] = useState<Plugin | null>(null);
  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const [siteConfigs, setSiteConfigs] = useState({ google_client_id: "", google_client_secret: "" });
  const [updateLoading, setUpdateLoading] = useState(false);
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [zipUploading, setZipUploading] = useState(false);
  const [deployPricing, setDeployPricing] = useState<"free" | "paid">("paid");
  const [configPricing, setConfigPricing] = useState<"free" | "paid">("paid");
  const [deployFeatures, setDeployFeatures] = useState<string[]>([""]);
  const [deployTechSpecs, setDeployTechSpecs] = useState<string[]>([""]);
  const [configFeatures, setConfigFeatures] = useState<string[]>([""]);
  const [configTechSpecs, setConfigTechSpecs] = useState<string[]>([""]);


  // 📝 Manage Orders State
  const [allOrders, setAllOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // 📋 Real Clients from Database
  const [clients, setClients] = useState<any[]>([]);
  const [clientsLoading, setClientsLoading] = useState(false);

  const isAdmin = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    checkUser();
  }, []);

  useEffect(() => {
    if (user) {
      setActiveTab(isAdmin ? "admin_stats" : "profile");
      if (isAdmin) {
        fetchClients();
        fetchAllOrders();
        fetchSiteConfigs();
      } else {
        fetchUserOrders();
      }
    }
  }, [user, isAdmin]);

  const fetchClients = async () => {
    setClientsLoading(true);
    try {
      const res = await fetch("/api/profiles");
      if (res.ok) {
        const data = await res.json();
        setClients(data);
      }
    } catch (e) { console.error(e); }
    setClientsLoading(false);
  };

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate("/");
    } else {
      setUser(user);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
    toast({ title: "Logged out", description: "Come back soon!" });
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      return toast({ title: "Error", description: "Passwords do not match!", variant: "destructive" });
    }
    setUpdateLoading(true);
    const { error } = await supabase.auth.updateUser({ password: passwords.new });
    setUpdateLoading(false);
    if (error) {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Password updated successfully!" });
      setPasswords({ new: "", confirm: "" });
    }
  };

  const fetchSiteConfigs = async () => {
    // Site configs removed — not stored in local DB
  };

  const handleSiteConfigUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Info", description: "Site config storage not applicable in this environment." });
  };

  const fetchAllOrders = async () => {
    setOrdersLoading(true);
    try {
      const [ordersRes, profilesRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/profiles"),
      ]);
      const ordersData = ordersRes.ok ? await ordersRes.json() : [];
      const profilesData = profilesRes.ok ? await profilesRes.json() : [];
      const profileMap: any = {};
      profilesData.forEach((p: any) => { profileMap[p.user_id] = p; });
      setAllOrders(ordersData.map((o: any) => {
        const profile = profileMap[o.user_id] || {};
        return {
          id: o.id,
          name: profile.full_name || "Unknown",
          email: profile.email || "",
          phone: profile.phone || "",
          plugin: o.plugin_name,
          price: `৳${o.amount}`,
          status: o.status === "completed" ? "Completed" : o.status === "rejected" ? "Rejected" : "Pending",
          payment: o.payment_method || "—",
          txid: o.transaction_id || "—",
          date: new Date(o.created_at).toLocaleDateString(),
          dbStatus: o.status,
        };
      }));
    } catch (e) { console.error(e); }
    setOrdersLoading(false);
  };

  const fetchUserOrders = async () => {
    if (!user) return;
    setOrdersLoading(true);
    try {
      const res = await fetch(`/api/orders/user/${user.id}`);
      const data = res.ok ? await res.json() : [];
      setAllOrders(data.map((o: any) => ({
        id: o.id,
        plugin: o.plugin_name,
        price: `৳${o.amount}`,
        status: o.status === "completed" ? "Completed" : o.status === "rejected" ? "Rejected" : "Pending",
        payment: o.payment_method || "—",
        txid: o.transaction_id || "—",
        date: new Date(o.created_at).toLocaleDateString(),
      })));
    } catch (e) { console.error(e); }
    setOrdersLoading(false);
  };

  const confirmOrder = async (orderId: string) => {
    const res = await fetch(`/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "completed" }),
    });
    if (res.ok) {
      setAllOrders(orders => orders.map(o => o.id === orderId ? { ...o, status: "Completed", dbStatus: "completed" } : o));
      toast({ title: "Order Confirmed", description: "Order has been approved." });
    } else {
      toast({ title: "Error", description: "Failed to update order.", variant: "destructive" });
    }
  };

  const rejectOrder = async (orderId: string) => {
    const res = await fetch(`/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "rejected" }),
    });
    if (res.ok) {
      setAllOrders(orders => orders.map(o => o.id === orderId ? { ...o, status: "Rejected", dbStatus: "rejected" } : o));
      toast({ title: "Order Rejected", description: "Order has been cancelled.", variant: "destructive" });
    } else {
      toast({ title: "Error", description: "Failed to update order.", variant: "destructive" });
    }
  };

  const addNewPlugin = async (e: any) => {
    e.preventDefault();
    const form = e.target;
    setUpdateLoading(true);

    let zipUrl = "";
    let imageUrl = "";

    // Upload image file
    if (imageFile) {
      const imgForm = new FormData();
      imgForm.append("file", imageFile);
      const imgRes = await fetch("/api/upload", { method: "POST", body: imgForm });
      if (!imgRes.ok) {
        const err = await imgRes.json();
        toast({ title: "Image Upload Failed", description: err.error || "Upload failed", variant: "destructive" });
        setUpdateLoading(false);
        return;
      }
      const imgData = await imgRes.json();
      imageUrl = imgData.url;
    }

    // Upload zip file
    if (zipFile) {
      setZipUploading(true);
      const zipForm = new FormData();
      zipForm.append("file", zipFile);
      const zipRes = await fetch("/api/upload", { method: "POST", body: zipForm });
      setZipUploading(false);
      if (!zipRes.ok) {
        const err = await zipRes.json();
        toast({ title: "Upload Failed", description: err.error || "Upload failed", variant: "destructive" });
        setUpdateLoading(false);
        return;
      }
      const zipData = await zipRes.json();
      zipUrl = zipData.url;
    }

    const newPlugin = {
      name: form.name.value,
      tagline: form.taglines.value.split(',').map((t: string) => t.trim()).filter(Boolean)[0] || "",
      description: form.description.value,
      price: deployPricing === "free" ? "Free" : "৳" + form.price.value,
      originalPrice: deployPricing === "free" ? "" : "৳" + form.originalPrice.value,
      badge: form.badge.value,
      badgeColor: "bg-primary text-primary-foreground",
      icon: form.icon.value || "📦",
      image_url: imageUrl,
      zip_url: zipUrl,
      stars: parseInt(form.stars.value) || 5,
      sales: form.sales.value + "+",
      version: "v" + form.version.value,
      features: deployFeatures.filter(f => f.trim() !== ""),
      techSpecs: deployTechSpecs.filter(s => s.trim() !== ""),
    };

    await addPlugin(newPlugin);
    setIsPluginModalOpen(false);
    setZipFile(null);
    setImageFile(null);
    setDeployFeatures([""]);
    setDeployTechSpecs([""]);
    toast({ title: "✅ Plugin Deployed!", description: `${newPlugin.name} is now live on the Plugins page.` });
    form.reset();
    setUpdateLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const userOrders = isAdmin ? allOrders : allOrders;

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      <Helmet>
        <title>Dashboard | Manishankar Portfolio</title>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://pnscode.com/dashboard" />
      </Helmet>
      <FloatingShapes />


      <main className="max-w-6xl mx-auto pt-24 md:pt-32 pb-10 md:pb-20 px-4">
        <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr] gap-6 md:gap-8">

          {/* 🧊 Sidebar - Responsive Layout */}
          <aside className="space-y-4 lg:sticky lg:top-32 h-fit">
            <div className="p-4 md:p-6 bg-card border border-border rounded-2xl md:rounded-[2rem] text-center shadow-xl shadow-black/10 flex lg:flex-col items-center gap-4 lg:gap-0">
              <div className="relative w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex-shrink-0 group cursor-pointer">
                <div className="w-full h-full rounded-2xl md:rounded-3xl bg-primary/10 flex items-center justify-center border-2 border-dashed border-primary/40 group-hover:border-primary transition-all overflow-hidden">
                  {user?.user_metadata?.avatar_url ? (
                    <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                  )}
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <UploadCloud className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="text-left lg:text-center space-y-1 lg:mt-4 min-w-0 flex-grow">
                <h3 className="font-heading font-bold text-foreground truncate text-sm md:text-base">
                  {user?.user_metadata?.full_name || "Guest User"}
                </h3>
                <div className="flex flex-col items-start lg:items-center gap-1 px-0 lg:px-2">
                  <p className="text-[9px] md:text-[10px] text-muted-foreground truncate w-full">{user?.email}</p>
                  {isAdmin && (
                    <span className="bg-amber-500/20 text-amber-500 text-[8px] md:text-[9px] font-black px-2 py-0.5 rounded border border-amber-500/20 uppercase tracking-tighter">Admin</span>
                  )}
                </div>
              </div>
            </div>

            <nav className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
              {/* 👤 User Only Menu */}
              {!isAdmin && (
                <>
                  {[
                    { id: "profile", label: "My Profile", icon: User },
                    { id: "orders", label: "Downloads", icon: Download },
                    { id: "settings", label: "Security", icon: Shield },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${activeTab === item.id
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]"
                        : "text-muted-foreground hover:bg-card hover:text-foreground border border-transparent hover:border-border"
                        }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-bold text-xs uppercase tracking-wider">{item.label}</span>
                    </button>
                  ))}
                </>
              )}

              {/* 🛡️ Admin Only Menu */}
              {isAdmin && (
                <>
                  {[
                    { id: "admin_stats", label: "Stats", icon: Activity },
                    { id: "admin_orders", label: "Orders", icon: ShoppingCart },
                    { id: "admin_users", label: "Clients", icon: Users },
                    { id: "admin_plugins", label: "Store", icon: Package },
                    { id: "admin_settings", label: "Site Config", icon: Globe },
                    { id: "settings", label: "Security", icon: Shield },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex-shrink-0 lg:w-full flex items-center gap-2 lg:gap-3 px-4 py-2.5 lg:py-3.5 rounded-xl transition-all duration-300 ${activeTab === item.id
                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20 lg:scale-[1.02]"
                        : "text-muted-foreground hover:bg-card hover:text-foreground border border-transparent hover:border-border"
                        }`}
                    >
                      <item.icon className="w-4 h-4 lg:w-5 lg:h-5" />
                      <span className="font-bold text-[10px] lg:text-xs uppercase tracking-wider">{item.label}</span>
                    </button>
                  ))}
                </>
              )}

              <button
                onClick={handleLogout}
                className="flex-shrink-0 lg:w-full flex items-center gap-2 lg:gap-3 px-4 py-2.5 lg:py-3.5 rounded-xl text-destructive hover:bg-destructive/10 transition-all border border-transparent hover:border-destructive/20 lg:mt-12 bg-red-500/5"
              >
                <LogOut className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="font-bold text-[10px] lg:text-xs uppercase tracking-wider">Logout</span>
              </button>
            </nav>
          </aside>

          {/* 🌈 Main Content Area */}
          <div className="min-h-[700px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >

                {/* 🛡️ Admin Only Dashboard Home */}
                {activeTab === "admin_stats" && isAdmin && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-8 bg-card border border-border rounded-[2.5rem] shadow-xl shadow-black/5">
                        <TrendingUp className="w-8 h-8 text-green-500 mb-4" />
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Total Revenue</p>
                        <p className="text-3xl font-black">৳{allOrders.filter(o => o.status === "Completed").reduce((a, c) => a + parseInt(c.price.replace(/[^\d]/g, "")), 0).toLocaleString()}</p>
                      </div>
                      <div className="p-8 bg-card border border-border rounded-[2.5rem] shadow-xl shadow-black/5">
                        <Users className="w-8 h-8 text-primary mb-4" />
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Total Clients</p>
                        <p className="text-3xl font-black">{clients.length || new Set(allOrders.map(o => o.email)).size}</p>
                      </div>
                      <div className="p-8 bg-card border border-border rounded-[2.5rem] shadow-xl shadow-black/5">
                        <ShoppingCart className="w-8 h-8 text-amber-500 mb-4" />
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Pending Orders</p>
                        <p className="text-3xl font-black">{allOrders.filter(o => o.status === "Pending").length}</p>
                      </div>
                    </div>

                    <div className="p-6 md:p-10 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-3xl md:rounded-[2.5rem] relative overflow-hidden">
                      <Activity className="absolute -right-10 -bottom-10 w-48 h-48 md:w-64 md:h-64 text-primary/5 -rotate-12" />
                      <div className="relative z-10">
                        <h2 className="font-heading font-black text-2xl md:text-4xl mb-4 text-balance">Welcome Admin.</h2>
                        <p className="text-sm md:text-base text-muted-foreground font-bold max-w-lg">Everything is synchronized. Manage global transactions and assets.</p>
                        <div className="flex flex-wrap gap-3 mt-8">
                          <Button onClick={() => setActiveTab("admin_orders")} className="rounded-xl md:rounded-2xl px-6 md:px-8 font-black uppercase text-[10px] md:text-xs h-10 md:h-12 text-white">Orders</Button>
                          <Button onClick={() => setActiveTab("admin_plugins")} variant="outline" className="rounded-xl md:rounded-2xl px-6 md:px-8 font-black uppercase text-[10px] md:text-xs border-2 h-10 md:h-12">Store</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 👤 User: Dashboard Overview (Profile) */}
                {activeTab === "profile" && !isAdmin && (
                  <div className="space-y-8">
                    <div className="p-4 md:p-10 bg-card border border-border rounded-3xl md:rounded-[2.5rem] shadow-xl shadow-black/5 flex flex-col sm:flex-row items-center gap-4 md:gap-8 text-center sm:text-left">
                      <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-primary/10 flex items-center justify-center border-4 border-background shadow-xl">
                        <User className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                      </div>
                      <div className="min-w-0 w-full">
                        <h2 className="text-xl md:text-3xl font-black mb-1 truncate">{user?.user_metadata?.full_name || "Member"}</h2>
                        <p className="text-xs md:text-sm text-muted-foreground font-bold mb-4 truncate">{user?.email}</p>
                        <Button onClick={() => setActiveTab("settings")} variant="outline" size="sm" className="rounded-xl font-black text-[10px] uppercase tracking-widest border-2 w-full sm:w-auto">Security Settings</Button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="p-8 bg-card border border-border rounded-3xl shadow-xl shadow-black/5">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Total Investments</p>
                        <p className="text-4xl font-heading font-black text-foreground">
                          ৳{userOrders.reduce((acc, curr) => acc + parseInt(curr.price.replace(/[^\d]/g, "")), 0).toLocaleString()}
                        </p>
                      </div>
                      <div className="p-8 bg-card border border-border rounded-3xl shadow-xl shadow-black/5">
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Authorized Assets</p>
                        <p className="text-4xl font-heading font-black text-foreground">
                          {userOrders.filter(o => o.status === "Completed").length}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 👤 User: Downloads */}
                {activeTab === "orders" && !isAdmin && (
                  <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
                    <div className="p-8 border-b border-border flex justify-between items-center bg-muted/5">
                      <h2 className="font-heading font-bold text-xl flex items-center gap-3 text-primary">
                        <Download className="w-6 h-6" />
                        Personal Library
                      </h2>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-muted/30">
                          <tr className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.15em]">
                            <th className="px-8 py-6">Digital Asset</th>
                            <th className="px-8 py-6">Status</th>
                            <th className="px-8 py-6 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {userOrders.length === 0 ? (
                            <tr><td colSpan={3} className="px-8 py-32 text-center text-muted-foreground font-bold">No assets found.</td></tr>
                          ) : (
                            userOrders.map((order) => (
                              <tr key={order.id} className="text-sm group hover:bg-muted/10 transition-all">
                                <td className="px-8 py-6">
                                  <div className="font-black text-foreground text-base mb-1">{order.plugin}</div>
                                  <div className="text-[10px] text-muted-foreground font-mono">CODE: {order.txid}</div>
                                </td>
                                <td className="px-8 py-6">
                                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase ${order.status === "Completed" ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                                    }`}>
                                    {order.status}
                                  </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                  {order.status === "Completed" ? (
                                    <Button size="sm" className="rounded-xl bg-primary px-6 font-black text-[10px] shadow-lg shadow-primary/20 uppercase tracking-widest">Download Zip</Button>
                                  ) : (
                                    <span className="text-[10px] font-bold text-muted-foreground italic uppercase">Waiting for verification</span>
                                  )}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 🛡️ Admin: Global Order Management */}
                {activeTab === "admin_orders" && isAdmin && (
                  <div className="space-y-8">
                    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
                      <div className="p-8 border-b border-border flex justify-between items-center bg-muted/5">
                        <h2 className="font-heading font-black text-xl">Order Management</h2>
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input type="text" placeholder="Filter orders..." className="bg-background border border-border text-sm rounded-xl pl-11 pr-6 py-3 outline-none focus:ring-2 focus:ring-primary/20 w-[260px]" />
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-muted/20 text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em]">
                              <th className="px-8 py-6">Transaction</th>
                              <th className="px-8 py-6">Client</th>
                              <th className="px-8 py-6">System Status</th>
                              <th className="px-8 py-6 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {allOrders.map((order) => (
                              <tr key={order.id} className="text-sm hover:bg-muted/5 transition-all">
                                <td className="px-8 py-7">
                                  <div className="font-black text-foreground mb-1">{order.plugin}</div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[9px] bg-amber-500/10 text-amber-600 px-2.5 py-1 rounded-lg font-black uppercase">{order.payment}</span>
                                    <code className="text-[10px] text-muted-foreground font-mono">{order.txid}</code>
                                  </div>
                                </td>
                                <td className="px-8 py-7">
                                  <div className="font-black text-foreground">{order.name}</div>
                                  <div className="text-[10px] font-bold text-muted-foreground/80">{order.email}</div>
                                </td>
                                <td className="px-8 py-7">
                                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase ${order.status === "Completed" ? "bg-green-500/10 text-green-500" : "bg-amber-500/10 text-amber-500"
                                    }`}>
                                    {order.status}
                                  </span>
                                </td>
                                <td className="px-8 py-7 text-right">
                                  {order.status === "Pending" ? (
                                    <div className="flex items-center justify-end gap-3">
                                      <button onClick={() => confirmOrder(order.id)} className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-green-500/20 transition-all active:scale-95">
                                        <CheckCircle className="w-4 h-4" /> Confirm
                                      </button>
                                      <button onClick={() => rejectOrder(order.id)} className="p-2.5 border-2 border-red-500/20 text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
                                        <XCircle className="w-5 h-5" />
                                      </button>
                                    </div>
                                  ) : <span className="text-[10px] font-black uppercase tracking-widest opacity-30 italic">Processed</span>}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* 🛡️ Admin: Client Records */}
                {activeTab === "admin_users" && isAdmin && (
                  <div className="space-y-8">
                    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
                      <div className="p-8 border-b border-border bg-muted/5 flex justify-between items-center">
                        <h2 className="font-heading font-black text-xl flex items-center gap-3">
                          <Users className="w-7 h-7 text-primary" />
                          Global Client Base
                        </h2>
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{clients.length} Registered</span>
                      </div>
                      <div className="overflow-x-auto">
                        {clientsLoading ? (
                          <div className="flex items-center justify-center py-20">
                            <Loader2 className="w-6 h-6 animate-spin text-primary" />
                          </div>
                        ) : clients.length === 0 ? (
                          <div className="text-center py-20 text-muted-foreground font-bold text-sm">No registered clients yet.</div>
                        ) : (
                          <table className="w-full text-left">
                            <thead>
                              <tr className="bg-muted/10 text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em]">
                                <th className="px-8 py-6">Unique Client Identity</th>
                                <th className="px-8 py-6">Contact</th>
                                <th className="px-8 py-6">Registered</th>
                                <th className="px-8 py-6 text-right">Detail View</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                              {clients.map((client) => (
                                <tr key={client.id} className="text-sm group hover:bg-muted/5 transition-all">
                                  <td className="px-8 py-7 flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-xl border-2 border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                      {(client.full_name || client.email || "U")[0].toUpperCase()}
                                    </div>
                                    <div>
                                      <div className="font-black text-foreground text-base mb-0.5">{client.full_name || "Unknown"}</div>
                                      <div className="text-[11px] font-bold text-muted-foreground/60">{client.email}</div>
                                    </div>
                                  </td>
                                  <td className="px-8 py-7">
                                    <div className="text-sm font-bold text-foreground">{client.phone || "—"}</div>
                                  </td>
                                  <td className="px-8 py-7">
                                    <div className="text-[11px] font-bold text-muted-foreground">{new Date(client.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</div>
                                  </td>
                                  <td className="px-8 py-7 text-right">
                                    <button onClick={() => setSelectedClient({ name: client.full_name || "Unknown", email: client.email, phone: client.phone, date: new Date(client.created_at).toLocaleDateString() })} className="p-3 bg-card border border-border hover:border-primary hover:bg-primary/10 hover:text-primary text-muted-foreground rounded-2xl transition-all shadow-sm active:scale-90">
                                      <Eye className="w-5 h-5" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 🛡️ Admin: Cloud Store (Plugin Vault) */}
                {activeTab === "admin_plugins" && isAdmin && (
                  <div className="space-y-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                      <div className="space-y-2">
                        <h2 className="font-heading font-black text-2xl md:text-4xl uppercase">Cloud Vault</h2>
                        <p className="text-xs md:text-sm text-muted-foreground font-bold leading-relaxed max-w-md">Manage premium digital assets, pricing and versions.</p>
                      </div>
                      <Button onClick={() => setIsPluginModalOpen(true)} className="w-full md:w-auto rounded-xl md:rounded-2xl gap-3 font-black py-6 md:py-8 px-8 md:px-10 shadow-xl shadow-primary/30 bg-primary text-white">
                        <Plus className="w-5 h-5 md:w-6 md:h-6" />
                        <span className="uppercase tracking-widest text-[10px] md:text-xs">Deploy Asset</span>
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      {availablePlugins.map(p => (
                        <div key={p.id} className="p-10 bg-card border border-border rounded-[2.5rem] group hover:border-primary/40 transition-all duration-500 shadow-2xl shadow-black/5 relative overflow-hidden">
                          <Package className="absolute -right-6 -top-6 w-32 h-32 text-primary opacity-5 -rotate-12 group-hover:scale-125 transition-transform" />
                          <button
                            onClick={async () => {
                              await removePlugin(p.id);
                              toast({ title: "🗑️ Plugin Deleted", description: `${p.name} has been removed.`, variant: "destructive" });
                            }}
                            className="absolute top-6 right-6 z-20 p-2.5 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all opacity-0 group-hover:opacity-100 active:scale-90"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="relative z-10">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center border-2 border-primary/20 mb-8 group-hover:rotate-12 transition-all">
                              <Package className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="font-heading font-black text-2xl mb-2 group-hover:text-primary transition-colors">{p.name}</h3>
                            <div className="flex items-center gap-4 text-[11px] text-muted-foreground font-black mb-6 uppercase tracking-widest">
                              <span className="font-mono text-primary/80">{p.version}</span>
                              <span className="w-1 h-1 bg-muted-foreground/30 rounded-full" />
                              <span className="text-foreground">{p.price} BASE PRICE</span>
                            </div>
                            <div className="flex items-center gap-3 pt-8 border-t border-border mt-8">
                              <Button onClick={() => { setConfigurePlugin(p); setConfigPricing(p.price === "Free" ? "free" : "paid"); setConfigFeatures(p.features.length > 0 ? [...p.features] : [""]); setConfigTechSpecs(p.techSpecs.length > 0 ? [...p.techSpecs] : [""]); }} variant="outline" className="flex-1 rounded-2xl py-6 text-[10px] font-black uppercase tracking-widest border-2 gap-2">
                                <Edit className="w-3.5 h-3.5" /> Configure
                              </Button>
                              <Button onClick={() => setAnalyticsPlugin(p)} variant="secondary" className="flex-1 rounded-2xl py-6 text-[10px] font-black uppercase tracking-widest bg-muted/40 gap-2">
                                <BarChart3 className="w-3.5 h-3.5" /> Analytics
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 🛡️ Admin: Site Settings (Google Auth etc) */}
                {activeTab === "admin_settings" && isAdmin && (
                  <div className="space-y-10 max-w-2xl">
                    <div className="p-10 bg-card border border-border rounded-[2.5rem] space-y-10 shadow-2xl shadow-black/5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                          <Globe className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-heading font-black text-2xl uppercase tracking-tighter">Site Configuration</h3>
                          <p className="text-xs text-muted-foreground font-bold">Manage external APIs and Authentication secrets.</p>
                        </div>
                      </div>

                      <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-black uppercase tracking-widest text-primary">Google OAuth Setup</h4>
                          <a
                            href="https://console.cloud.google.com/apis/credentials"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] bg-primary text-white font-black px-3 py-1.5 rounded-lg flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/20"
                          >
                            <ExternalLink className="w-3 h-3" /> Create Credentials
                          </a>
                        </div>
                        <div className="space-y-2">
                          <p className="text-[10px] font-black text-muted-foreground uppercase opacity-70">Redirect URI (Callback URL)</p>
                          <div className="bg-background border border-border rounded-xl p-3 flex items-center justify-between gap-4">
                            <code className="text-[10px] font-mono text-primary truncate">https://dbogiobzhfooftgavaac.supabase.co/auth/v1/callback</code>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText("https://dbogiobzhfooftgavaac.supabase.co/auth/v1/callback");
                                toast({ title: "Copied!", description: "URL copied to clipboard" });
                              }}
                              className="text-[9px] font-black text-primary hover:underline flex-shrink-0"
                            >
                              COPY
                            </button>
                          </div>
                        </div>
                      </div>

                      <form onSubmit={handleSiteConfigUpdate} className="space-y-8">
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] pl-1 opacity-70">Google Client ID</label>
                            <div className="relative group">
                              <Shield className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                              <input
                                type="text"
                                value={siteConfigs.google_client_id}
                                onChange={(e) => setSiteConfigs({ ...siteConfigs, google_client_id: e.target.value })}
                                placeholder="Enter Google Client ID"
                                className="w-full bg-background border border-border rounded-[1.5rem] pl-14 pr-6 py-4 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-bold"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] pl-1 opacity-70">Google Client Secret</label>
                            <div className="relative group">
                              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                              <input
                                type="password"
                                value={siteConfigs.google_client_secret}
                                onChange={(e) => setSiteConfigs({ ...siteConfigs, google_client_secret: e.target.value })}
                                placeholder="Enter Google Client Secret"
                                className="w-full bg-background border border-border rounded-[1.5rem] pl-14 pr-6 py-4 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-bold"
                              />
                            </div>
                            <p className="text-[9px] text-muted-foreground italic pl-2">* These values are used to configure Google OAuth in your Supabase Dashboard.</p>
                          </div>
                        </div>

                        <Button disabled={updateLoading} className="w-full rounded-[1.5rem] py-8 mt-4 font-black text-sm uppercase tracking-widest shadow-2xl shadow-primary/30 flex items-center justify-center gap-3">
                          {updateLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><CheckCircle className="w-5 h-5" /> Save Configuration</>}
                        </Button>
                      </form>
                    </div>
                  </div>
                )}

                {/* ⚙️ Shared: Security Settings */}
                {activeTab === "settings" && (
                  <div className="space-y-10 max-w-2xl">
                    <div className="p-10 bg-card border border-border rounded-[2.5rem] space-y-10 shadow-2xl shadow-black/5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                          <Shield className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-heading font-black text-2xl uppercase tracking-tighter">System Security</h3>
                          <p className="text-xs text-muted-foreground font-bold">Manage credentials for system access.</p>
                        </div>
                      </div>

                      <form onSubmit={handlePasswordUpdate} className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] pl-1 opacity-70">Define New Secret Key</label>
                          <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                            <input type="password" required value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} placeholder="New security sequence" className="w-full bg-background border border-border rounded-[1.5rem] pl-14 pr-6 py-4 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-bold" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] pl-1 opacity-70">Verify Sequence</label>
                          <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                            <input type="password" required value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} placeholder="Repeat sequence" className="w-full bg-background border border-border rounded-[1.5rem] pl-14 pr-6 py-4 outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-bold" />
                          </div>
                        </div>
                        <Button disabled={updateLoading} className="w-full rounded-[1.5rem] py-8 mt-4 font-black text-sm uppercase tracking-widest shadow-2xl shadow-primary/30 flex items-center justify-center gap-3">
                          {updateLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Shield className="w-5 h-5" /> Execute Security Pulse</>}
                        </Button>
                      </form>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* 🚀 Modals Core */}
      <AnimatePresence>
        {selectedClient && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedClient(null)} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative z-10 w-full max-w-2xl bg-card border border-border rounded-[3rem] shadow-2xl overflow-hidden p-10">
              <div className="flex justify-between items-start mb-10">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary font-black text-4xl border-2 border-primary/20">{selectedClient.name[0]}</div>
                  <div>
                    <h2 className="font-heading font-black text-3xl">{selectedClient.name}</h2>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{selectedClient.email}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedClient(null)} className="p-3 bg-muted/50 hover:bg-muted text-muted-foreground rounded-full transition-all"><X className="w-6 h-6" /></button>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="p-6 bg-muted/20 border border-border rounded-2xl">
                  <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Telephone</p>
                  <p className="font-black text-sm">{selectedClient.phone || "Not Linked"}</p>
                </div>
                <div className="p-6 bg-muted/20 border border-border rounded-2xl">
                  <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Registered Since</p>
                  <p className="font-black text-sm">{selectedClient.date}</p>
                </div>
              </div>
              <Button onClick={() => setSelectedClient(null)} className="w-full rounded-2xl py-8 font-black uppercase tracking-widest">Close Access Log</Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPluginModalOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsPluginModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
            <motion.form onSubmit={addNewPlugin} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative z-10 w-full max-w-2xl bg-card border border-border rounded-3xl md:rounded-[2.5rem] shadow-2xl p-6 md:p-10 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <div className="space-y-1">
                  <h2 className="font-heading font-black text-3xl uppercase tracking-tighter">Deploy Asset</h2>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-60">Inject new repository core</p>
                </div>
                <button type="button" onClick={() => setIsPluginModalOpen(false)} className="p-3 bg-muted/50 hover:bg-muted text-muted-foreground rounded-full transition-all"><X className="w-6 h-6" /></button>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Plugin Name</label>
                    <input name="name" required placeholder="WP Smart SEO Pro" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Taglines (Comma separated)</label>
                    <input name="taglines" required placeholder="Rank #1, Boost Speed, etc." className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Description</label>
                  <textarea name="description" required rows={3} placeholder="Detailed plugin description..." className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold resize-none" />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Pricing Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {(["free", "paid"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setDeployPricing(type)}
                          className={`p-3 rounded-2xl border-2 font-black text-sm uppercase tracking-wider transition-all ${deployPricing === type ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:border-primary/40"}`}
                        >
                          {type === "free" ? "🆓 Free" : "💰 Paid"}
                        </button>
                      ))}
                    </div>
                  </div>
                  {deployPricing === "paid" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Sale Price</label>
                        <input name="price" required type="number" placeholder="1499" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Reg. Price</label>
                        <input name="originalPrice" required type="number" placeholder="2999" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Ver.</label>
                    <input name="version" required placeholder="2.1.0" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Sales count</label>
                    <input name="sales" required type="number" placeholder="120" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Badge</label>
                    <input name="badge" required placeholder="Best Seller" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Icon (Fallback)</label>
                    <input name="icon" placeholder="🔍" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                {/* Plugin Photo Upload */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Plugin Photo (Replaces Icon)</label>
                  <div
                    onClick={() => document.getElementById("imageUpload")?.click()}
                    className={`w-full bg-background border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all hover:border-primary ${imageFile ? "border-primary bg-primary/5" : "border-border"}`}
                  >
                    <input
                      id="imageUpload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    />
                    {imageFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <img src={URL.createObjectURL(imageFile)} alt="Preview" className="w-12 h-12 rounded-xl object-cover" />
                        <div className="text-left">
                          <p className="font-black text-sm text-foreground">{imageFile.name}</p>
                          <p className="text-[10px] text-muted-foreground font-bold">{(imageFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                        <button type="button" onClick={(e) => { e.stopPropagation(); setImageFile(null); }} className="p-1.5 rounded-full hover:bg-destructive/10 text-destructive">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <UploadCloud className="w-8 h-8 text-muted-foreground" />
                        <p className="text-xs font-bold text-muted-foreground">Click to upload <span className="text-primary">image</span></p>
                        <p className="text-[10px] text-muted-foreground/60">JPG, PNG, WebP</p>
                      </div>
                    )}
                  </div>
                </div>
                {/* Zip File Upload */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Plugin Zip File</label>
                  <div
                    onClick={() => document.getElementById("zipUpload")?.click()}
                    className={`w-full bg-background border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all hover:border-primary ${zipFile ? "border-primary bg-primary/5" : "border-border"}`}
                  >
                    <input
                      id="zipUpload"
                      type="file"
                      accept=".zip,.rar,.7z"
                      className="hidden"
                      onChange={(e) => setZipFile(e.target.files?.[0] || null)}
                    />
                    {zipFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileArchive className="w-6 h-6 text-primary" />
                        <div className="text-left">
                          <p className="font-black text-sm text-foreground">{zipFile.name}</p>
                          <p className="text-[10px] text-muted-foreground font-bold">{(zipFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                        <button type="button" onClick={(e) => { e.stopPropagation(); setZipFile(null); }} className="p-1.5 rounded-full hover:bg-destructive/10 text-destructive">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <UploadCloud className="w-8 h-8 text-muted-foreground" />
                        <p className="text-xs font-bold text-muted-foreground">Click to upload <span className="text-primary">.zip</span> file</p>
                        <p className="text-[10px] text-muted-foreground/60">Max 20MB</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Stars (1-5)</label>
                    <input name="stars" required type="number" min="1" max="5" defaultValue="5" className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                {/* Features - Dynamic Add */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Features</label>
                  {deployFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        value={feat}
                        onChange={(e) => {
                          const updated = [...deployFeatures];
                          updated[i] = e.target.value;
                          setDeployFeatures(updated);
                        }}
                        placeholder={`Feature ${i + 1}`}
                        className="flex-1 bg-background border-2 border-border focus:border-primary outline-none p-3 rounded-xl font-bold text-sm"
                      />
                      {deployFeatures.length > 1 && (
                        <button type="button" onClick={() => setDeployFeatures(deployFeatures.filter((_, idx) => idx !== i))} className="p-2 rounded-xl text-destructive hover:bg-destructive/10 transition-all">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={() => setDeployFeatures([...deployFeatures, ""])} className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/10 px-4 py-2 rounded-xl transition-all">
                    <Plus className="w-4 h-4" /> Add Feature
                  </button>
                </div>
                {/* Tech Specs - Dynamic Add */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Tech Specs</label>
                  {deployTechSpecs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        value={spec}
                        onChange={(e) => {
                          const updated = [...deployTechSpecs];
                          updated[i] = e.target.value;
                          setDeployTechSpecs(updated);
                        }}
                        placeholder={`Tech Spec ${i + 1}`}
                        className="flex-1 bg-background border-2 border-border focus:border-primary outline-none p-3 rounded-xl font-bold text-sm"
                      />
                      {deployTechSpecs.length > 1 && (
                        <button type="button" onClick={() => setDeployTechSpecs(deployTechSpecs.filter((_, idx) => idx !== i))} className="p-2 rounded-xl text-destructive hover:bg-destructive/10 transition-all">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={() => setDeployTechSpecs([...deployTechSpecs, ""])} className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/10 px-4 py-2 rounded-xl transition-all">
                    <Plus className="w-4 h-4" /> Add Tech Spec
                  </button>
                </div>
              </div>
              <Button type="submit" disabled={updateLoading} className="w-full rounded-2xl py-8 font-black uppercase tracking-widest mt-10 shadow-2xl shadow-primary/30">
                {updateLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Deploy to Repository"}
              </Button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Configure Plugin Modal (Editable) */}
      <AnimatePresence>
        {configurePlugin && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setConfigurePlugin(null)} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
            <motion.form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                updatePlugin(configurePlugin.id, {
                  name: (form.elements.namedItem("cfg_name") as HTMLInputElement).value,
                  tagline: (form.elements.namedItem("cfg_tagline") as HTMLInputElement).value,
                  price: configPricing === "free" ? "Free" : "৳" + (form.elements.namedItem("cfg_price") as HTMLInputElement)?.value,
                  originalPrice: configPricing === "free" ? "" : "৳" + (form.elements.namedItem("cfg_originalPrice") as HTMLInputElement)?.value,
                  version: "v" + (form.elements.namedItem("cfg_version") as HTMLInputElement).value,
                  badge: (form.elements.namedItem("cfg_badge") as HTMLInputElement).value,
                  description: (form.elements.namedItem("cfg_description") as HTMLTextAreaElement).value,
                  features: configFeatures.filter(f => f.trim() !== ""),
                  techSpecs: configTechSpecs.filter(s => s.trim() !== ""),
                  sales: (form.elements.namedItem("cfg_sales") as HTMLInputElement).value,
                  stars: parseInt((form.elements.namedItem("cfg_stars") as HTMLInputElement).value) || 5,
                });
                toast({ title: "✅ Plugin Updated!", description: `${(form.elements.namedItem("cfg_name") as HTMLInputElement).value} has been updated.` });
                setConfigurePlugin(null);
              }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-2xl bg-card border border-border rounded-[2.5rem] shadow-2xl p-8 md:p-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="font-heading font-black text-2xl md:text-3xl uppercase tracking-tighter">Configure</h2>
                  <p className="text-xs font-bold text-muted-foreground mt-1">Edit plugin details</p>
                </div>
                <button type="button" onClick={() => setConfigurePlugin(null)} className="p-3 bg-muted/50 hover:bg-muted text-muted-foreground rounded-full transition-all"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Plugin Name</label>
                    <input name="cfg_name" required defaultValue={configurePlugin.name} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Tagline</label>
                    <input name="cfg_tagline" required defaultValue={configurePlugin.tagline} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Pricing Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {(["free", "paid"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setConfigPricing(type)}
                          className={`p-3 rounded-2xl border-2 font-black text-sm uppercase tracking-wider transition-all ${configPricing === type ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:border-primary/40"}`}
                        >
                          {type === "free" ? "🆓 Free" : "💰 Paid"}
                        </button>
                      ))}
                    </div>
                  </div>
                  {configPricing === "paid" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Sale Price</label>
                        <input name="cfg_price" type="number" defaultValue={configurePlugin.price.replace(/[^\d]/g, "")} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Reg. Price</label>
                        <input name="cfg_originalPrice" type="number" defaultValue={configurePlugin.originalPrice.replace(/[^\d]/g, "")} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Version</label>
                    <input name="cfg_version" required defaultValue={configurePlugin.version.replace("v", "")} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Badge</label>
                    <input name="cfg_badge" required defaultValue={configurePlugin.badge} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Sales Count</label>
                    <input name="cfg_sales" required defaultValue={configurePlugin.sales} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Stars (1-5)</label>
                    <input name="cfg_stars" required type="number" min="1" max="5" defaultValue={configurePlugin.stars} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Description</label>
                  <textarea name="cfg_description" required rows={3} defaultValue={configurePlugin.description} className="w-full bg-background border-2 border-border focus:border-primary outline-none p-4 rounded-2xl font-bold resize-none" />
                </div>
                {/* Features - Dynamic Add */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Features</label>
                  {configFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        value={feat}
                        onChange={(e) => {
                          const updated = [...configFeatures];
                          updated[i] = e.target.value;
                          setConfigFeatures(updated);
                        }}
                        placeholder={`Feature ${i + 1}`}
                        className="flex-1 bg-background border-2 border-border focus:border-primary outline-none p-3 rounded-xl font-bold text-sm"
                      />
                      {configFeatures.length > 1 && (
                        <button type="button" onClick={() => setConfigFeatures(configFeatures.filter((_, idx) => idx !== i))} className="p-2 rounded-xl text-destructive hover:bg-destructive/10 transition-all">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={() => setConfigFeatures([...configFeatures, ""])} className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/10 px-4 py-2 rounded-xl transition-all">
                    <Plus className="w-4 h-4" /> Add Feature
                  </button>
                </div>
                {/* Tech Specs - Dynamic Add */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase pl-1">Tech Specs</label>
                  {configTechSpecs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        value={spec}
                        onChange={(e) => {
                          const updated = [...configTechSpecs];
                          updated[i] = e.target.value;
                          setConfigTechSpecs(updated);
                        }}
                        placeholder={`Tech Spec ${i + 1}`}
                        className="flex-1 bg-background border-2 border-border focus:border-primary outline-none p-3 rounded-xl font-bold text-sm"
                      />
                      {configTechSpecs.length > 1 && (
                        <button type="button" onClick={() => setConfigTechSpecs(configTechSpecs.filter((_, idx) => idx !== i))} className="p-2 rounded-xl text-destructive hover:bg-destructive/10 transition-all">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={() => setConfigTechSpecs([...configTechSpecs, ""])} className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary/10 px-4 py-2 rounded-xl transition-all">
                    <Plus className="w-4 h-4" /> Add Tech Spec
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full rounded-2xl py-7 font-black uppercase tracking-widest mt-8 shadow-xl shadow-primary/30 gap-2">
                <Edit className="w-4 h-4" /> Save Changes
              </Button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Analytics Plugin Modal */}
      <AnimatePresence>
        {analyticsPlugin && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAnalyticsPlugin(null)} className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative z-10 w-full max-w-2xl bg-card border border-border rounded-[2.5rem] shadow-2xl p-8 md:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="font-heading font-black text-2xl md:text-3xl uppercase tracking-tighter">Analytics</h2>
                  <p className="text-xs font-bold text-muted-foreground mt-1">{analyticsPlugin.name}</p>
                </div>
                <button onClick={() => setAnalyticsPlugin(null)} className="p-3 bg-muted/50 hover:bg-muted text-muted-foreground rounded-full transition-all"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-5 bg-muted/20 border border-border rounded-2xl text-center">
                    <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">Sales</p>
                    <p className="font-black text-2xl text-primary">{analyticsPlugin.sales}</p>
                  </div>
                  <div className="p-5 bg-muted/20 border border-border rounded-2xl text-center">
                    <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">Rating</p>
                    <p className="font-black text-2xl">{"⭐".repeat(analyticsPlugin.stars)}</p>
                  </div>
                  <div className="p-5 bg-muted/20 border border-border rounded-2xl text-center">
                    <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">Base Price</p>
                    <p className="font-black text-2xl">{analyticsPlugin.price}</p>
                  </div>
                  <div className="p-5 bg-muted/20 border border-border rounded-2xl text-center">
                    <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">MRP</p>
                    <p className="font-black text-lg line-through text-muted-foreground">{analyticsPlugin.originalPrice}</p>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl">
                  <p className="text-[10px] font-black text-muted-foreground uppercase mb-3">Revenue Estimate</p>
                  <p className="font-black text-3xl text-primary">
                    ৳{(parseInt(analyticsPlugin.price.replace(/[^\d]/g, "")) * parseInt(analyticsPlugin.sales.replace(/[^\d]/g, ""))).toLocaleString()}
                  </p>
                  <p className="text-[11px] font-bold text-muted-foreground mt-1">Based on {analyticsPlugin.sales} sales × {analyticsPlugin.price}</p>
                </div>
                <div className="p-5 bg-muted/20 border border-border rounded-2xl">
                  <p className="text-[10px] font-black text-muted-foreground uppercase mb-2">Discount</p>
                  <p className="font-black text-xl text-green-500">
                    {Math.round(((parseInt(analyticsPlugin.originalPrice.replace(/[^\d]/g, "")) - parseInt(analyticsPlugin.price.replace(/[^\d]/g, ""))) / parseInt(analyticsPlugin.originalPrice.replace(/[^\d]/g, ""))) * 100)}% OFF
                  </p>
                </div>
              </div>
              <Button onClick={() => setAnalyticsPlugin(null)} className="w-full rounded-2xl py-7 font-black uppercase tracking-widest mt-8 shadow-xl shadow-primary/30">Close</Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Dashboard;
