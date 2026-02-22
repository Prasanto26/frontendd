"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    User,
    Mail,
    Phone,
    Lock,
    ShieldCheck,
    Smartphone,
    Download,
    Camera,
    ChevronRight,
    CircleUser,
    Key,
    Activity,
    Save,
    Droplets,
    Briefcase,
    Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "./glowing-effect";

export const SettingsPage: React.FC = () => {
    const [user, setUser] = useState<any>({
        name: "Member 1",
        email: "frontend@aidocare.com",
        age: 28,
        gender: "Male",
        phone: "+91 98765 43210",
        profession: "Software Engineer",
        physicalActivity: "Moderate",
        waterIntake: 2.5
    });
    const [profilePic, setProfilePic] = useState("https://assets.aceternity.com/manu.png");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));

        const storedPic = localStorage.getItem("profilePic");
        if (storedPic) setProfilePic(storedPic);
    }, []);

    const handleUpdateProfile = (field: string, value: string | number) => {
        setUser((prev: any) => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            localStorage.setItem("user", JSON.stringify(user));
            setIsSaving(false);
            // Optional: Show success toast or feedback
        }, 1000);
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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

    const SettingSection = ({ title, children, icon: Icon }: any) => (
        <section className="space-y-4">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-orange-500/10 text-orange-500">
                    <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
            </div>
            <div className="relative rounded-[2.5rem] p-1">
                <GlowingEffect spread={40} glow={true} proximity={64} borderWidth={1} disabled={false} />
                <div className="relative overflow-hidden rounded-[2.3rem] border border-white/10 bg-neutral-900/50 backdrop-blur-md p-6 md:p-8 space-y-6">
                    {children}
                </div>
            </div>
        </section>
    );

    const InputField = ({ label, icon: Icon, value, onChange, type = "text" }: any) => (
        <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest pl-1">{label}</label>
            <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-orange-500 transition-colors">
                    <Icon className="w-4 h-4" />
                </div>
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all font-medium"
                />
            </div>
        </div>
    );

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 border-white/10">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-white tracking-tighter">Profile Settings</h1>
                    <p className="text-white/50 text-sm mt-1 font-medium">Manage your personal health profile and security preferences.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="group relative px-6 py-3 bg-orange-500 hover:bg-orange-400 disabled:bg-orange-800 text-black font-bold rounded-2xl transition-all shadow-xl shadow-orange-500/20 active:scale-95 flex items-center gap-2 overflow-hidden"
                >
                    {isSaving ? (
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Save className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    )}
                    <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-10">
                    {/* Profile Information */}
                    <SettingSection title="Profile Information" icon={CircleUser}>
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="relative group">
                                <div className="h-32 w-32 rounded-[2.5rem] border-4 border-white/5 overflow-hidden relative shadow-2xl">
                                    <img src={profilePic} alt="Profile" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Camera className="w-8 h-8 text-white" />
                                    </div>
                                    <input
                                        type="file"
                                        onChange={handlePhotoUpload}
                                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                    />
                                </div>
                                <div className="absolute -bottom-2 -right-2 p-2 bg-orange-500 rounded-xl shadow-xl border border-black/20">
                                    <Camera className="w-4 h-4 text-black" />
                                </div>
                            </div>
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                <InputField label="Full Name" icon={User} value={user.name} onChange={(v: string) => handleUpdateProfile("name", v)} />
                                <InputField label="Age" icon={Activity} value={user.age} onChange={(v: string) => handleUpdateProfile("age", v)} type="number" />
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest pl-1">Gender</label>
                                    <select
                                        value={user.gender}
                                        onChange={(e) => handleUpdateProfile("gender", e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all font-medium appearance-none appearance-none cursor-pointer"
                                    >
                                        <option value="Male" className="bg-neutral-900">Male</option>
                                        <option value="Female" className="bg-neutral-900">Female</option>
                                        <option value="Other" className="bg-neutral-900">Other</option>
                                    </select>
                                </div>
                                <InputField label="Birth Date" icon={Activity} value="1995-08-24" onChange={() => { }} type="date" />
                                <InputField label="Working Profession" icon={Briefcase} value={user.profession} onChange={(v: string) => handleUpdateProfile("profession", v)} />
                            </div>
                        </div>
                    </SettingSection>

                    {/* Lifestyle & Habits */}
                    <SettingSection title="Lifestyle & Habits" icon={Zap}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white/40 uppercase tracking-widest pl-1">Physical Activity</label>
                                <select
                                    value={user.physicalActivity}
                                    onChange={(e) => handleUpdateProfile("physicalActivity", e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/50 transition-all font-medium appearance-none cursor-pointer"
                                >
                                    <option value="Sedentary" className="bg-neutral-900">Sedentary (Little/no exercise)</option>
                                    <option value="Light" className="bg-neutral-900">Light (1-3 days/week)</option>
                                    <option value="Moderate" className="bg-neutral-900">Moderate (3-5 days/week)</option>
                                    <option value="Active" className="bg-neutral-900">Active (6-7 days/week)</option>
                                    <option value="Very Active" className="bg-neutral-900">Very Active (Heavy exercise)</option>
                                </select>
                            </div>
                            <InputField
                                label="Daily Water Intake (Liters)"
                                icon={Droplets}
                                value={user.waterIntake}
                                onChange={(v: string) => handleUpdateProfile("waterIntake", v)}
                                type="number"
                                step="0.1"
                            />
                        </div>
                    </SettingSection>

                    {/* Account Details */}
                    <SettingSection title="Account Details" icon={Key}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField label="Email Address" icon={Mail} value={user.email} onChange={(v: string) => handleUpdateProfile("email", v)} />
                            <InputField label="Phone Number" icon={Phone} value={user.phone} onChange={(v: string) => handleUpdateProfile("phone", v)} />
                        </div>
                        <div className="pt-4 border-t border-white/5">
                            <button className="text-sm font-bold text-orange-500 hover:text-orange-400 flex items-center gap-2 transition-colors">
                                <Lock className="w-4 h-4" />
                                Change Account Password
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </SettingSection>

                    {/* Privacy & Security */}
                    <SettingSection title="Privacy & Security" icon={ShieldCheck}>
                        <div className="space-y-6">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-center">
                                        <div className="flex gap-3">
                                            <Activity className="w-4 h-4 text-orange-500" />
                                            <span className="text-sm font-bold text-white">Login Activity</span>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-center">
                                        <div className="flex gap-3">
                                            <Smartphone className="w-4 h-4 text-blue-400" />
                                            <span className="text-sm font-bold text-white">Device Management</span>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SettingSection>
                </div>

                {/* Right Column - Side Panels */}
                <div className="space-y-10">
                    {/* Data Ownership */}
                    <div className="p-8 rounded-[2.3rem] border border-white/5 bg-white/5 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                                <Download className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg font-bold text-white">Your Health Data</h3>
                        </div>
                        <p className="text-sm text-white/40 leading-relaxed font-medium">
                            Downloand a complete archive of your clinical intelligence, medical reports, and AI scan history.
                        </p>
                        <button className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-bold text-sm tracking-tight transition-all active:scale-95 flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" />
                            Download Personal Data
                        </button>
                    </div>

                    {/* Quick Stats */}
                    <div className="p-8 rounded-[2.3rem] border border-white/5 bg-gradient-to-br from-orange-500/5 to-transparent space-y-4">
                        <h4 className="text-xs font-bold text-orange-400 uppercase tracking-widest italic">Security Insight</h4>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Your account security score is currently <span className="text-white font-bold">High</span>. Your biometric identity is encrypted across all devices.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
