"use client";

import React, { useState, useEffect } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar";
import {
    LayoutDashboard,
    UserCog,
    Settings,
    LogOut,
    Search,
    Bell,
    HeartPulse,
    FileText,
    MessageSquare,
    Calendar
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [profilePic, setProfilePic] = useState("https://assets.aceternity.com/manu.png");
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));

        // Check if user has uploaded a profile pic
        const storedPic = localStorage.getItem("profilePic");
        if (storedPic) setProfilePic(storedPic);
    }, []);

    const handleProfileUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setProfilePic(base64String);
                localStorage.setItem("profilePic", base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const confirmLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("profilePic");
        window.location.href = "/";
    };

    const searchParams = useSearchParams();
    const activeTab = searchParams.get("tab") || "overview";

    const links = [
        { label: "Overview", href: "/dashboard?tab=overview", id: "overview", icon: <LayoutDashboard className="h-5 w-5" /> },
        { label: "Medical Reports", href: "/dashboard?tab=reports", id: "reports", icon: <FileText className="h-5 w-5" /> },
        { label: "Profile Settings", href: "/dashboard?tab=profile", id: "profile", icon: <Settings className="h-5 w-5" /> },
        { label: "Logout", href: "#", id: "logout", icon: <LogOut className="h-5 w-5" />, onClick: () => setShowLogoutConfirm(true) },
    ];

    return (
        <div className="flex h-screen bg-black overflow-hidden font-sans text-white">
            <Sidebar open={open} setOpen={setOpen}>
                <SidebarBody className="justify-between gap-10 bg-neutral-900/50 backdrop-blur-xl border-r border-white/10">
                    <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
                        <Logo open={open} />
                        <div className="mt-8 flex flex-col gap-2">
                            {links.map((link, idx) => (
                                <SidebarLink
                                    key={idx}
                                    link={link}
                                    className={cn(
                                        "text-white/70 hover:text-white hover:bg-white/5 rounded-lg px-2 transition-colors",
                                        activeTab === link.id ? "bg-white/10 text-white border-r-2 border-orange-500 rounded-r-none" : "",
                                        link.label === "Logout" ? "mt-auto text-red-400 hover:text-red-300 hover:bg-red-500/10" : ""
                                    )}
                                    onClick={link.onClick}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="border-t border-white/10 pt-4 relative">
                        <div className="flex items-center gap-2 px-2 py-2">
                            <div className="relative group cursor-pointer">
                                <Image
                                    src={profilePic}
                                    className="h-8 w-8 rounded-full object-cover border border-white/20"
                                    width={32}
                                    height={32}
                                    alt="User"
                                />
                                <input
                                    type="file"
                                    onChange={handleProfileUpdate}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    title="Update Profile Picture"
                                />
                            </div>
                            {open && (
                                <div className="flex flex-col overflow-hidden">
                                    <span className="text-sm font-medium text-white truncate">{user?.name || "Member 1"}</span>
                                    <span className="text-xs text-white/50 truncate">{user?.email || "frontend@aidocare.com"}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </SidebarBody>
            </Sidebar>

            <div className="flex flex-col flex-1 relative min-w-0">

                {/* Top bar */}
                <header className="h-16 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between px-8 z-20">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold text-white tracking-tighter hidden md:block">
                            AI DO <span className="text-orange-500">CARE</span>
                        </h2>
                    </div>

                    <div className="flex-1 max-w-2xl mx-4 flex justify-center">
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-white/70 hover:text-white bg-white/5 rounded-full border border-white/10 transition hover:bg-white/10 hover:border-white/20">
                            <Bell className="h-5 w-5" />
                        </button>
                        <Link href="/dashboard" className="h-8 w-8 rounded-full bg-gradient-to-tr from-orange-500 to-yellow-500 flex items-center justify-center text-black font-bold text-xs ring-2 ring-orange-500/20 hover:ring-orange-500/40 transition-all">
                            {user?.name?.[0] || "U"}
                        </Link>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8 relative z-10">
                    <Suspense fallback={<div className="flex items-center justify-center h-full text-white/20">Loading...</div>}>
                        <div className="max-w-[1400px] mx-auto w-full">
                            {children}
                        </div>
                    </Suspense>
                </main>
            </div>

            {/* Logout Confirmation Modal */}
            <AnimatePresence>
                {showLogoutConfirm && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowLogoutConfirm(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md bg-neutral-900 border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10" />

                            <div className="relative space-y-6 text-center">
                                <div className="mx-auto w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                                    <LogOut className="w-8 h-8 text-red-500" />
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold text-white tracking-tighter">Confirm Logout</h3>
                                    <p className="text-white/50 text-sm">Are you sure you want to end your secure session? Your data is safe and will be here when you return.</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <button
                                        onClick={() => setShowLogoutConfirm(false)}
                                        className="py-3 px-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmLogout}
                                        className="py-3 px-6 rounded-2xl bg-red-500 hover:bg-red-400 text-black font-bold transition-all shadow-xl shadow-red-500/20 active:scale-95"
                                    >
                                        Log Out
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

const Logo = ({ open }: { open: boolean }) => (
    <Link href="/" className="flex items-center gap-3 py-1 relative z-30 group">
        <motion.div
            animate={{ y: [-2, 2, -2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-3"
        >
            <div className="h-8 w-8 flex-shrink-0 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors relative">
                <div className="absolute inset-0 bg-orange-500/20 blur-lg rounded-full" />
                <HeartPulse className="h-5 w-5 text-white relative z-10" />
            </div>
            {open && (
                <span className="font-bold text-xl text-white whitespace-pre tracking-tighter">
                    <span className="drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">AI DO</span> <span className="text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]">CARE</span>
                </span>
            )}
        </motion.div>
    </Link>
);
