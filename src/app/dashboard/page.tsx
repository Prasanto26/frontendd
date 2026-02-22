"use client";

import React, { Suspense } from "react";
import {
    Heart,
    Activity,
    Moon,
    Footprints
} from "lucide-react";
import {
    StatCard,
    WeeklyTrends,
    AIAnalysis,
    RecentActivity,
    AlertsReminders
} from "@/components/ui/health-metrics";
import { useSearchParams } from "next/navigation";

import { MedicalReports } from "@/components/ui/medical-reports";
import { SettingsPage } from "@/components/ui/settings-page";

function DashboardContent() {
    const searchParams = useSearchParams();
    const tab = searchParams.get("tab") || "overview";

    // Mock data for sparklines
    const heartRateData = [
        { val: 65 }, { val: 72 }, { val: 68 }, { val: 75 }, { val: 82 }, { val: 72 }, { val: 70 }
    ];

    const bpData = [
        { val: 118 }, { val: 122 }, { val: 120 }, { val: 119 }, { val: 121 }, { val: 120 }, { val: 120 }
    ];

    if (tab === "reports") {
        return <MedicalReports />;
    }

    if (tab === "profile") {
        return <SettingsPage />;
    }

    if (tab !== "overview" && tab !== "logout") {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 text-center">
                <div className="w-20 h-20 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 mb-4">
                    <Activity className="w-10 h-10 text-orange-500" />
                </div>
                <h2 className="text-3xl font-bold capitalize text-white tracking-tighter">{tab.replace("-", " ")}</h2>
                <p className="text-white/50 max-w-md">This feature is currently being optimized for your medical intelligence profile. New insights will be available soon.</p>
                <div className="mt-8 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-orange-400 tracking-widest uppercase">
                    Coming Soon
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-12 animate-in fade-in duration-700">
            <header className="flex justify-between items-center mb-2">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tighter">Health Overview</h1>
                    <p className="text-white/50 text-sm">Welcome back! Your health metrics are looking stable today.</p>
                </div>
            </header>

            {/* Top Row: Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Heart Rate"
                    value="72"
                    unit="bpm"
                    status="NORMAL"
                    statusText="NORMAL"
                    trend="+2 vs yesterday"
                    icon={<Heart className="w-5 h-5" />}
                    color="#f43f5e"
                    chartData={heartRateData}
                />
                <StatCard
                    title="Blood Pressure (mmHg)"
                    value="120"
                    unit="/80"
                    status="NORMAL"
                    statusText="NORMAL"
                    trend="Stable today"
                    icon={<Activity className="w-5 h-5" />}
                    color="#a855f7"
                    chartData={bpData}
                />
                <StatCard
                    title="Sleep Duration"
                    value="7.5"
                    unit="hrs"
                    status="GOOD"
                    statusText="GOOD"
                    trend="+45 min vs avg"
                    icon={<Moon className="w-5 h-5" />}
                    color="#3b82f6"
                    progress={85}
                />
                <StatCard
                    title="Daily Steps"
                    value="8,430"
                    unit=""
                    status="ACTIVE"
                    statusText="ACTIVE"
                    trend="+1.2K vs avg"
                    icon={<Footprints className="w-5 h-5" />}
                    color="#10b981"
                    progress={82}
                />
            </div>

            {/* Middle Row: Trends & AI Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <WeeklyTrends />
                </div>
                <div className="lg:col-span-1">
                    <AIAnalysis />
                </div>
            </div>

            {/* Bottom Row: Activity & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentActivity />
                <AlertsReminders />
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-[60vh] text-white/20">Loading intelligence...</div>}>
            <DashboardContent />
        </Suspense>
    );
}
