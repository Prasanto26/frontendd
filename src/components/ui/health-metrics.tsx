"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Heart,
    Activity,
    Moon,
    Footprints,
    TrendingUp,
    TrendingDown,
    CheckCircle2,
    AlertCircle,
    Info,
    Clock,
    Calendar,
    MoreHorizontal,
    ChevronRight,
    Brain,
    FileText
} from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "./glowing-effect";

// --- Types ---

interface StatCardProps {
    title: string;
    value: string | number;
    unit: string;
    status: "NORMAL" | "GOOD" | "ACTIVE" | "WARNING";
    statusText: string;
    trend: string;
    trendIcon?: React.ReactNode;
    icon: React.ReactNode;
    color: string;
    chartData?: any[];
    progress?: number;
}

// --- Stat Card Component ---

export const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    unit,
    statusText,
    trend,
    icon,
    color,
    chartData,
    progress,
}) => {
    return (
        <div className="relative h-full rounded-[2.5rem] p-2 md:p-3">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
            />
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md p-6 transition-all duration-300 group hover:border-white/20">
                {/* Background Accent Gradient */}
                <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:opacity-20 transition-opacity"
                    style={{ backgroundColor: color }}
                />

                <div className="flex justify-between items-start mb-6">
                    <div
                        className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white"
                        style={{ color: color }}
                    >
                        {icon}
                    </div>
                    <div className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold tracking-wider",
                        "bg-white/5 border border-white/10 text-white/70"
                    )}>
                        {statusText}
                    </div>
                </div>

                <div className="space-y-1 mb-4">
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white tracking-tighter">{value}</span>
                        <span className="text-sm text-white/50 font-medium">{unit}</span>
                    </div>
                    <p className="text-sm text-white/50 font-medium">{title}</p>
                </div>

                <div className="h-16 w-full opacity-60">
                    {chartData ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area
                                    type="monotone"
                                    dataKey="val"
                                    stroke={color}
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill={`url(#gradient-${color})`}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : progress !== undefined ? (
                        <div className="flex items-center gap-4 h-full">
                            <div className="relative w-12 h-12">
                                <svg className="w-12 h-12 transform -rotate-90">
                                    <circle
                                        cx="24"
                                        cy="24"
                                        r="20"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="transparent"
                                        className="text-white/5"
                                    />
                                    <motion.circle
                                        cx="24"
                                        cy="24"
                                        r="20"
                                        stroke={color}
                                        strokeWidth="4"
                                        fill="transparent"
                                        strokeDasharray={2 * Math.PI * 20}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                                        animate={{ strokeDashoffset: 2 * Math.PI * 20 * (1 - progress / 100) }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-[10px] font-bold text-white">{progress}%</span>
                                </div>
                            </div>
                            <div className="text-[10px] text-white/40 leading-tight">
                                Goal: 10,000<br />
                                <span className="text-white/60 font-bold">{progress}%</span>
                            </div>
                        </div>
                    ) : null}
                </div>

                <div className="mt-4 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" style={{ color: color }} />
                    <span className="text-xs font-semibold" style={{ color: color }}>{trend}</span>
                </div>
            </div>
        </div>
    );
};

// --- Weekly Trends Component ---

export const WeeklyTrends: React.FC = () => {
    const [activeMetric, setActiveMetric] = React.useState<"Heart Rate" | "Sleep" | "Steps">("Heart Rate");

    const data = [
        { day: "Mon", hr: 68, sleep: 7.2, steps: 8200 },
        { day: "Tue", hr: 71, sleep: 6.8, steps: 9100 },
        { day: "Wed", hr: 74, sleep: 7.5, steps: 10500 },
        { day: "Thu", hr: 72, sleep: 7.0, steps: 9800 },
        { day: "Fri", hr: 78, sleep: 8.2, steps: 11200 },
        { day: "Sat", hr: 73, sleep: 7.8, steps: 8500 },
        { day: "Sun", hr: 71, sleep: 7.4, steps: 7200 },
    ];

    const metrics = {
        "Heart Rate": { key: "hr", color: "#f43f5e", unit: "bpm" },
        "Sleep": { key: "sleep", color: "#3b82f6", unit: "hrs" },
        "Steps": { key: "steps", color: "#10b981", unit: "steps" },
    } as const;

    return (
        <div className="relative h-full rounded-[2.5rem] p-2 md:p-3">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
            />
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md p-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                    <h2 className="text-2xl font-bold text-white tracking-tighter">Weekly Health Trends</h2>
                    <div className="flex p-1 bg-white/5 rounded-full border border-white/10">
                        {(["Heart Rate", "Sleep", "Steps"] as const).map((metric) => (
                            <button
                                key={metric}
                                onClick={() => setActiveMetric(metric)}
                                className={cn(
                                    "px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300",
                                    activeMetric === metric
                                        ? "bg-blue-500 text-white shadow-lg"
                                        : "text-white/50 hover:text-white"
                                )}
                            >
                                {metric}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="metricGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={metrics[activeMetric].color} stopOpacity={0.2} />
                                    <stop offset="95%" stopColor={metrics[activeMetric].color} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#ffffff50", fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#ffffff50", fontSize: 12 }}
                                domain={['auto', 'auto']}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#171717",
                                    borderColor: "#ffffff10",
                                    borderRadius: "12px",
                                    color: "#fff"
                                }}
                                itemStyle={{ color: metrics[activeMetric].color }}
                            />
                            <Area
                                type="monotone"
                                dataKey={metrics[activeMetric].key}
                                stroke={metrics[activeMetric].color}
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#metricGradient)"
                                dot={{ r: 4, fill: metrics[activeMetric].color, strokeWidth: 2, stroke: "#171717" }}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-8 flex gap-6 text-xs font-medium">
                    <div className="flex items-center gap-2 text-blue-400">
                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                        {activeMetric} ({metrics[activeMetric].unit})
                    </div>
                    <div className="flex items-center gap-2 text-white/30">
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                        Weekly average
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- AI Health Analysis Component ---

export const AIAnalysis: React.FC = () => {
    return (
        <div className="relative h-full rounded-[2.5rem] p-2 md:p-3">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
            />
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                        <Activity className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">AI Health Analysis</h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Updated 5 min ago</p>
                    </div>
                </div>

                <div className="space-y-4 flex-1">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group hover:border-green-500/30 transition-colors">
                        <div className="flex gap-3">
                            <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white mb-1">Cardiovascular Health</h4>
                                <p className="text-xs text-white/50 leading-relaxed mb-3">Your resting heart rate is excellent. AI model detects low cardiac risk score this week.</p>
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 uppercase">Low Risk</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group hover:border-amber-500/30 transition-colors">
                        <div className="flex gap-3">
                            <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                                <AlertCircle className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white mb-1">Hydration Alert</h4>
                                <p className="text-xs text-white/50 leading-relaxed mb-3">Based on your activity level, you may be under-hydrated. Aim for 2.5L water today.</p>
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase">Action Needed</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group hover:border-blue-500/30 transition-colors">
                        <div className="flex gap-3">
                            <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center text-blue-400">
                                <Info className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white mb-1">Sleep Optimization</h4>
                                <p className="text-xs text-white/50 leading-relaxed mb-3">Try sleeping 30 min earlier to improve your deep sleep phase duration by ~18%.</p>
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">Recommendation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Recent Activity Component ---

export const RecentActivity: React.FC = () => {
    const activities = [
        { id: 1, title: "Blood Test Results Uploaded", desc: "CBC panel — all values within reference range", time: "2h ago", icon: <FileText className="w-4 h-4 text-blue-400" />, color: "blue" },
        { id: 2, title: "AI Recommendation Reviewed", desc: "Dietary plan updated based on latest biomarkers", time: "5h ago", icon: <Brain className="w-4 h-4 text-purple-400" />, color: "purple" },
        { id: 3, title: "Appointment Scheduled", desc: "Dr. Sarah Chen — Cardiology, Feb 25", time: "Yesterday", icon: <Calendar className="w-4 h-4 text-green-400" />, color: "green" },
        { id: 4, title: "Medication Reminder Completed", desc: "Omega-3 supplement — morning dose", time: "Yesterday", icon: <CheckCircle2 className="w-4 h-4 text-orange-400" />, color: "orange" },
    ];


    return (
        <div className="relative rounded-[2.5rem] p-2 md:p-3">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md p-8">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-bold text-white tracking-tighter">Recent Activity</h2>
                    <button className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 group">
                        See all <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>

                <div className="relative space-y-8">
                    {/* Timeline Line */}
                    <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10" />

                    {activities.map((item) => (
                        <div key={item.id} className="relative flex gap-6 group">
                            <div className={cn(
                                "z-10 w-10 h-10 rounded-full flex items-center justify-center border border-white/10",
                                "bg-neutral-900 group-hover:scale-110 transition-transform"
                            )}>
                                <div className={cn("opacity-80")}>
                                    {item.icon}
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="text-base font-bold text-white truncate pr-4">{item.title}</h4>
                                    <span className="flex-shrink-0 text-xs text-white/30 font-medium">{item.time}</span>
                                </div>
                                <p className="text-sm text-white/50">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Alerts & Reminders Component ---

export const AlertsReminders: React.FC = () => {
    const alerts = [
        { id: 1, title: "Evening Medication", time: "Tonight at 8:00 PM", icon: <Activity className="w-4 h-4 text-amber-400" />, bgColor: "bg-amber-500/10" },
        { id: 2, title: "Dr. Chen Appointment", time: "Feb 25, 10:30 AM", icon: <Calendar className="w-4 h-4 text-blue-400" />, bgColor: "bg-blue-500/10" },
        { id: 3, title: "Annual Labs Due", time: "Schedule by Mar 1", icon: <Activity className="w-4 h-4 text-purple-400" />, bgColor: "bg-purple-500/10" },
    ];

    return (
        <div className="relative rounded-[2.5rem] p-2 md:p-3">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={2}
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md p-8">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-bold text-white tracking-tighter">Alerts & Reminders</h2>
                    <button className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 group">
                        Manage <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>

                <div className="space-y-4">
                    {alerts.map((alert) => (
                        <div key={alert.id} className="group relative flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                            <div className={cn("p-3 rounded-xl flex items-center justify-center", alert.bgColor)}>
                                {alert.icon}
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-bold text-white">{alert.title}</h4>
                                <p className="text-xs text-white/40">{alert.time}</p>
                            </div>
                            <button className="p-2 text-white/10 hover:text-white/40 transition-colors">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
