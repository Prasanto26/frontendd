"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Heart,
    Activity,
    FileText,
    Upload,
    Search,
    Filter,
    Download,
    Trash2,
    Calendar,
    User,
    CheckCircle2,
    Clock,
    ImageIcon,
    Stethoscope,
    Plus,
    MessageSquare,
    Send,
    Sparkles,
    Brain,
    X,
    Info
} from "lucide-react";
import { GlowingEffect } from "./glowing-effect";
import { SearchBar } from "./search-bar";
import { InteractiveHoverButton } from "./interactive-hover-button";
import { cn } from "@/lib/utils";

interface MedicalRecord {
    id: string;
    name: string;
    date: string;
    doctor: string;
    type: string; // File type (e.g., "Image", "PDF")
    category: "Report" | "Prescription";
    fileContent?: string; // Base64 content
    isVerified: boolean;
    verificationStatus: "idle" | "pending" | "verified";
    doctorNotes?: string;
    analysis?: {
        summary: string;
        findings: string[];
        recommendations: string[];
        severity: "Normal" | "Attention" | "Urgent";
    };
}

interface Message {
    role: "user" | "assistant";
    content: string;
    timestamp: string;
}

export const MedicalReports: React.FC = () => {
    const [records, setRecords] = useState<MedicalRecord[]>([
        {
            id: "demo-1",
            name: "Cardiology Prescription",
            date: new Date().toISOString().split('T')[0],
            doctor: "Dr. Sarah Chen",
            type: "Digital",
            category: "Prescription",
            isVerified: true,
            verificationStatus: "verified",
            doctorNotes: "Patient is responding well to Lisinopril. No adverse effects reported. Encouraged to continue lifestyle changes.",
            analysis: {
                summary: "Medication plan for hypertension management. Dosages are standard for initial therapy.",
                findings: [
                    "Lisinopril 10mg prescribed for daily intake",
                    "Amlodipine 5mg added for synergistic effect",
                    "Baseline blood pressure recorded at 145/92"
                ],
                recommendations: [
                    "Monitor blood pressure daily at home",
                    "Reduce sodium intake to <2300mg/day",
                    "Follow up in 4 weeks for adjustment"
                ],
                severity: "Attention"
            }
        },
        {
            id: "demo-2",
            name: "Annual Blood Test",
            date: "2026-01-20",
            doctor: "Dr. Michael Ross",
            type: "PDF",
            category: "Report",
            isVerified: false,
            verificationStatus: "idle",
            analysis: {
                summary: "Comprehensive metabolic panel and lipid profile. Most values are within optimal range.",
                findings: [
                    "LDL cholesterol slightly elevated (130 mg/dL)",
                    "Vitamin D levels low (22 ng/mL)",
                    "Blood glucose (fasting) normal at 88 mg/dL"
                ],
                recommendations: [
                    "Increase intake of fatty fish and leafy greens",
                    "Vitamin D3 supplement (2000 IU daily) recommended",
                    "Continue regular aerobic exercise"
                ],
                severity: "Normal"
            }
        }
    ]);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState<{ show: boolean; type: string }>({ show: false, type: "" });
    const [showAIChat, setShowAIChat] = useState(false);
    const [chatInput, setChatInput] = useState("");
    const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Hello! I'm your Medical AI Assistant. I've analyzed your latest reports and prescriptions. How can I help you today?", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);

    useEffect(() => {
        const storedRecords = localStorage.getItem("medical_records");
        if (storedRecords) {
            try {
                const parsed = JSON.parse(storedRecords);
                if (parsed && parsed.length > 0) {
                    setRecords(parsed);
                }
            } catch (e) {
                console.error("Failed to parse medical records", e);
            }
        }
    }, []);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, category: "Report" | "Prescription") => {
        const file = e.target.files?.[0];
        if (file) {
            setIsUploading(true);
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                const newRecord: MedicalRecord = {
                    id: Date.now().toString(),
                    name: file.name.split('.')[0] || `New ${category}`,
                    date: new Date().toISOString().split('T')[0],
                    doctor: "Self Uploaded",
                    type: file.type.includes("image") ? "Image" : "Document",
                    category,
                    fileContent: base64String,
                    isVerified: false,
                    verificationStatus: "idle",
                    analysis: {
                        summary: `AI Analysis of ${file.name}. This is a simulated output of the medical analysis engine.`,
                        findings: [
                            "Structural integrity within normal limits",
                            "No immediate acute pathologies detected",
                            "Regular follow-up recommended"
                        ],
                        recommendations: [
                            "Maintain current hydration levels",
                            "Review with your primary physician"
                        ],
                        severity: "Normal"
                    }
                };

                const updated = [newRecord, ...records];
                setRecords(updated);
                localStorage.setItem("medical_records", JSON.stringify(updated));

                setTimeout(() => {
                    setIsUploading(false);
                    setUploadSuccess({ show: true, type: category });
                    setTimeout(() => setUploadSuccess({ show: false, type: "" }), 3000);
                }, 1500);
            };
            reader.readAsDataURL(file);
        }
    };

    const requestVerification = (id: string) => {
        const updated = records.map(r =>
            r.id === id ? { ...r, verificationStatus: "pending" as const } : r
        );
        setRecords(updated);
        localStorage.setItem("medical_records", JSON.stringify(updated));

        // Simulate doctor approval after 5 seconds for demo purposes
        setTimeout(() => {
            const approved = updated.map(r =>
                r.id === id ? {
                    ...r,
                    verificationStatus: "verified" as const,
                    isVerified: true,
                    doctorNotes: "I have reviewed your report and prescription. Your progress is excellent. Please continue the current medication as prescribed."
                } : r
            );
            setRecords(approved);
            localStorage.setItem("medical_records", JSON.stringify(approved));
        }, 5000);
    };

    const removeRecord = (id: string) => {
        const updated = records.filter(r => r.id !== id);
        setRecords(updated);
        localStorage.setItem("medical_records", JSON.stringify(updated));
    };

    const handleSendMessage = () => {
        if (!chatInput.trim()) return;

        const userMsg: Message = {
            role: "user",
            content: chatInput,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setChatInput("");

        // Simulate AI response
        setTimeout(() => {
            const aiMsg: Message = {
                role: "assistant",
                content: `Based on your ${records.length} medical records, including the recent ${records[0]?.name || "upload"}, I've noted some interesting trends. Would you like a detailed summary?`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMsg]);
        }, 1000);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700 relative pb-20">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tighter">Medical Intelligence Repository</h1>
                    <p className="text-white/50 text-sm italic">Manage your medical reports and prescriptions securely.</p>
                </div>

                <div className="flex flex-wrap gap-4">
                    {/* AI Assistant Toggle Button */}
                    <InteractiveHoverButton
                        text="AI Assistant"
                        icon={<Brain className={cn("w-5 h-5", showAIChat ? "text-white" : "text-purple-400")} />}
                        onClick={() => setShowAIChat(!showAIChat)}
                        className={cn(
                            "relative z-10 transition-all",
                            showAIChat
                                ? "bg-purple-600 border-purple-500 text-white shadow-[0_0_20px_rgba(147,51,234,0.4)]"
                                : "bg-neutral-900 border-white/10 text-white hover:border-purple-500/50"
                        )}
                    />

                    {/* Upload Report Button */}
                    <div className="relative group">
                        <input
                            type="file"
                            onChange={(e) => handleFileUpload(e, "Report")}
                            className="absolute inset-0 opacity-0 cursor-pointer z-20"
                            accept="image/*,.pdf"
                        />
                        <InteractiveHoverButton
                            text="Upload Report"
                            icon={<FileText className="w-5 h-5 text-blue-400" />}
                            className="bg-neutral-900 border-white/10 text-white hover:border-blue-500/50"
                        />
                    </div>

                    {/* Upload Prescription Button */}
                    <div className="relative group">
                        <input
                            type="file"
                            onChange={(e) => handleFileUpload(e, "Prescription")}
                            className="absolute inset-0 opacity-0 cursor-pointer z-20"
                            accept="image/*,.pdf"
                        />
                        <InteractiveHoverButton
                            text="Upload Prescription"
                            icon={<Stethoscope className="w-5 h-5" />}
                            className="bg-orange-500 text-black border-orange-600/50"
                        />
                    </div>
                </div>
            </header>

            <AnimatePresence mode="wait">
                {uploadSuccess.show && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-3 text-green-400"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-sm font-bold">{uploadSuccess.type} uploaded successfully to your intelligence profile!</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AI Chat Bar (Conditional) */}
                <AnimatePresence>
                    {showAIChat && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:col-span-3 overflow-hidden"
                        >
                            <div className="relative rounded-[2.5rem] p-2">
                                <GlowingEffect spread={60} glow={true} proximity={80} borderWidth={2} className="opacity-40" disabled={false} />
                                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/80 backdrop-blur-xl p-6 flex flex-col h-[400px]">
                                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                                                <Sparkles className="w-5 h-5 text-purple-400" />
                                            </div>
                                            <div>
                                                <h3 className="text-white font-bold leading-none">AI Assistant</h3>
                                                <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest mt-1 inline-block">Online • Processing Records</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setShowAIChat(false)}
                                            className="p-2 text-white/30 hover:text-white transition-colors"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-white/10">
                                        {messages.map((msg, idx) => (
                                            <div key={idx} className={cn(
                                                "flex flex-col max-w-[80%]",
                                                msg.role === "user" ? "ml-auto items-end" : "items-start"
                                            )}>
                                                <div className={cn(
                                                    "p-4 rounded-2xl text-sm leading-relaxed",
                                                    msg.role === "user"
                                                        ? "bg-white/10 text-white rounded-br-none border border-white/5"
                                                        : "bg-purple-500/10 text-white/90 rounded-bl-none border border-purple-500/20"
                                                )}>
                                                    {msg.content}
                                                </div>
                                                <span className="text-[9px] text-white/20 mt-1 uppercase font-bold">{msg.timestamp}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6">
                                        <SearchBar
                                            placeholder="Ask about your health records..."
                                            value={chatInput}
                                            onChange={setChatInput}
                                            onSearch={handleSendMessage}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                {/* Statistics / Category Breakdown */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="relative rounded-[2.5rem] p-2">
                        <GlowingEffect spread={40} glow={true} proximity={64} borderWidth={2} disabled={false} />
                        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-md p-6">
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-widest text-white/70">
                                Repository Overview
                            </h3>
                            <div className="space-y-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center">
                                    <div>
                                        <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Reports</p>
                                        <p className="text-2xl font-bold text-blue-400">{records.filter(r => r.category === "Report").length}</p>
                                    </div>
                                    <FileText className="w-8 h-8 text-blue-400/20" />
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center">
                                    <div>
                                        <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Prescriptions</p>
                                        <p className="text-2xl font-bold text-orange-500">{records.filter(r => r.category === "Prescription").length}</p>
                                    </div>
                                    <Stethoscope className="w-8 h-8 text-orange-500/20" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 rounded-3xl border border-white/5 bg-white/5 flex flex-col gap-4">
                        <h4 className="text-white font-bold text-sm">Intelligence Processing</h4>
                        <div className="flex gap-3 text-xs text-white/40 leading-relaxed">
                            <Clock className="w-4 h-4 flex-shrink-0 text-purple-400" />
                            <p>Our AI analyzes every upload to extract key biomarkers and medication insights for your dashboard.</p>
                        </div>
                    </div>
                </div>

                {/* Combined Records List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center px-2">
                        <h2 className="text-xl font-bold text-white tracking-tight">Recent Records</h2>
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-white/40 hover:text-white transition-colors bg-white/5 rounded-lg border border-white/10">
                                <Search className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-white/40 hover:text-white transition-colors bg-white/5 rounded-lg border border-white/10">
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {isUploading && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-6 rounded-3xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm flex items-center justify-center gap-4"
                            >
                                <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                                <span className="text-orange-500 font-bold text-sm tracking-wide">Synthesizing Medical Data...</span>
                            </motion.div>
                        )}

                        {records.map((r) => (
                            <motion.div
                                layout
                                key={r.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="group relative list-none"
                            >
                                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-1 md:rounded-[1.5rem]">
                                    <GlowingEffect
                                        spread={40}
                                        glow={true}
                                        disabled={false}
                                        proximity={64}
                                        inactiveZone={0.01}
                                        borderWidth={2}
                                    />
                                    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/40 hover:bg-neutral-900/60 p-4 transition-all duration-300 h-full backdrop-blur-sm shadow-2xl">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className={cn(
                                                    "w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 transition-colors",
                                                    r.category === "Prescription" ? "bg-orange-500/10 text-orange-500" : "bg-blue-500/10 text-blue-400"
                                                )}>
                                                    {r.type === "Image" ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h4 className="text-white font-bold group-hover:text-white transition-colors">{r.name}</h4>
                                                        <span className={cn(
                                                            "px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-tighter border",
                                                            r.category === "Prescription"
                                                                ? "bg-orange-500/10 text-orange-500 border-orange-500/20"
                                                                : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                                        )}>
                                                            {r.category}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-3 mt-1 opacity-50">
                                                        <span className="flex items-center gap-1 text-[10px] font-medium">
                                                            <Calendar className="w-3 h-3" /> {r.date}
                                                        </span>
                                                        <span className="flex items-center gap-1 text-[10px] font-medium">
                                                            <User className="w-3 h-3" /> {r.doctor}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 text-white/30 hover:text-white transition-colors">
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => removeRecord(r.id)}
                                                    className="p-2 text-white/30 hover:text-red-400 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {r.analysis && (
                                            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                                                        <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest italic">AI Analysis Complete</span>
                                                    </div>
                                                    {r.isVerified && (
                                                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20">
                                                            <Stethoscope className="w-2.5 h-2.5 text-green-400" />
                                                            <span className="text-[8px] font-bold text-green-400 uppercase tracking-tighter">Verified</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-1.5 ml-auto">
                                                    {r.verificationStatus === "idle" && (
                                                        <button
                                                            onClick={() => requestVerification(r.id)}
                                                            className="text-[9px] bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 px-2 py-1 rounded-md font-bold transition-all border border-blue-500/20 active:scale-95 flex items-center gap-1"
                                                        >
                                                            <User className="w-2.5 h-2.5" />
                                                            Verify from Doctor
                                                        </button>
                                                    )}
                                                    {r.verificationStatus === "pending" && (
                                                        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-amber-500/10 border border-amber-500/20">
                                                            <Clock className="w-2.5 h-2.5 text-amber-500 animate-pulse" />
                                                            <span className="text-[8px] font-bold text-amber-500 uppercase tracking-tighter">Pending Doctor Review</span>
                                                        </div>
                                                    )}
                                                    <button
                                                        onClick={() => setSelectedRecord(r)}
                                                        className="text-[10px] bg-white/5 hover:bg-purple-600/20 text-white/70 hover:text-purple-400 px-4 py-1.5 rounded-full font-bold transition-all border border-white/5 hover:border-purple-500/30 active:scale-95 flex items-center gap-1.5 group/btn"
                                                    >
                                                        <Brain className="w-3 h-3 group-hover/btn:animate-pulse" />
                                                        View Analysis
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {records.length === 0 && !isUploading && (
                            <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 opacity-20">
                                <div className="p-6 rounded-full bg-white/5">
                                    <Plus className="w-12 h-12" />
                                </div>
                                <h3 className="text-xl font-bold">No medical records</h3>
                                <p className="text-sm max-w-[200px]">Upload reports or prescriptions to populate your medical profile.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {/* AI Analysis Modal */}
            <AnimatePresence>
                {selectedRecord && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedRecord(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-3xl bg-neutral-900 border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl"
                        >
                            <div className="p-1 relative">
                                <GlowingEffect spread={40} glow={true} proximity={64} borderWidth={2} disabled={false} />
                                <div className="relative bg-neutral-900 rounded-[2.8rem] p-6 md:p-10 space-y-8 max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
                                    {/* Modal Header */}
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-5">
                                            <div className={cn(
                                                "w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner",
                                                selectedRecord.category === "Prescription" ? "bg-orange-500/10 text-orange-500" : "bg-blue-500/10 text-blue-400"
                                            )}>
                                                <Brain className="w-7 h-7" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3">
                                                    <h3 className="text-3xl font-bold text-white tracking-tighter leading-none">{selectedRecord.name}</h3>
                                                    {selectedRecord.isVerified && (
                                                        <span className="px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-400 uppercase tracking-widest">Medical Grade Verification</span>
                                                    )}
                                                </div>
                                                <p className="text-white/40 text-sm mt-1 font-medium italic tracking-wide">Synthesized Intelligence Intelligence Deep Scan • v2.4.0</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSelectedRecord(null)}
                                            className="p-3 hover:bg-white/5 rounded-full transition-all text-white/20 hover:text-white border border-white/0 hover:border-white/10"
                                        >
                                            <X className="w-6 h-6" />
                                        </button>
                                    </div>

                                    {/* Main Content Grid */}
                                    <div className="grid lg:grid-cols-12 gap-8 mt-4">
                                        {/* Left Column: AI Findings */}
                                        <div className="lg:col-span-8 space-y-8">
                                            {/* Executive Summary */}
                                            <section className="space-y-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1 h-4 bg-purple-500 rounded-full" />
                                                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-purple-400 flex items-center gap-2">
                                                        Executive Intelligence Summary
                                                    </h4>
                                                </div>
                                                <div className="relative group">
                                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                                                    <div className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-sm">
                                                        <p className="text-white/80 text-base leading-relaxed font-medium">
                                                            {selectedRecord.analysis?.summary}
                                                        </p>
                                                    </div>
                                                </div>
                                            </section>

                                            {/* Doctor's Review (Conditional) */}
                                            {selectedRecord.isVerified && (
                                                <section className="space-y-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-1 h-4 bg-green-500 rounded-full" />
                                                        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-green-400 flex items-center gap-2">
                                                            Professional Physician Verification
                                                        </h4>
                                                    </div>
                                                    <div className="p-6 rounded-2xl bg-green-500/5 border border-green-500/10 flex gap-5">
                                                        <div className="w-12 h-12 rounded-full border-2 border-green-500/30 flex items-center justify-center bg-green-500/10 flex-shrink-0">
                                                            <User className="w-6 h-6 text-green-400" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <p className="text-xs font-bold text-green-400 uppercase tracking-widest opacity-70">Review by {selectedRecord.doctor}</p>
                                                            <p className="text-white/70 text-sm leading-relaxed italic">
                                                                "{selectedRecord.doctorNotes || "Analysis confirmed. No adjustments needed to current treatment plan."}"
                                                            </p>
                                                        </div>
                                                    </div>
                                                </section>
                                            )}

                                            {/* Key Clinical Findings */}
                                            <section className="space-y-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1 h-4 bg-blue-500 rounded-full" />
                                                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                                                        Key Clinical Findings
                                                    </h4>
                                                </div>
                                                <div className="grid gap-3">
                                                    {selectedRecord.analysis?.findings.map((finding, i) => (
                                                        <motion.div
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: i * 0.1 }}
                                                            key={i}
                                                            className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group"
                                                        >
                                                            <div className="w-2 h-2 rounded-full bg-blue-500/50 group-hover:scale-125 transition-transform" />
                                                            <p className="text-white/60 text-sm font-medium">{finding}</p>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </section>
                                        </div>

                                        {/* Right Column: Recommendations & Status */}
                                        <div className="lg:col-span-4 space-y-6">
                                            <section className="space-y-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1 h-4 bg-orange-500 rounded-full" />
                                                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                                                        Action Plan
                                                    </h4>
                                                </div>
                                                <div className="space-y-3">
                                                    {selectedRecord.analysis?.recommendations.map((rec, i) => (
                                                        <div key={i} className="relative p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 overflow-hidden group">
                                                            <div className="absolute top-0 right-0 w-8 h-8 opacity-10 group-hover:scale-150 transition-transform">
                                                                <Activity className="w-full h-full text-orange-500" />
                                                            </div>
                                                            <p className="text-white/60 text-[11px] leading-relaxed font-bold italic">
                                                                {rec}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>

                                            {/* Severity Badge */}
                                            <div className={cn(
                                                "p-6 rounded-2xl border text-center space-y-2 shadow-lg",
                                                selectedRecord.analysis?.severity === "Normal"
                                                    ? "bg-green-500/10 border-green-500/20 text-green-500 shadow-green-500/5"
                                                    : selectedRecord.analysis?.severity === "Attention"
                                                        ? "bg-orange-500/10 border-orange-500/20 text-orange-500 shadow-orange-500/5"
                                                        : "bg-red-500/10 border-red-500/20 text-red-500 shadow-red-500/5"
                                            )}>
                                                <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-60">Insight Status</p>
                                                <p className="text-2xl font-black italic tracking-tighter">{selectedRecord.analysis?.severity}</p>
                                            </div>

                                            {/* Quick Actions */}
                                            <button
                                                className="w-full p-4 rounded-2xl bg-white text-black font-bold text-sm flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors shadow-xl active:scale-95"
                                                onClick={() => {
                                                    const btn = document.activeElement as HTMLElement;
                                                    btn.innerHTML = `<span class="animate-spin w-4 h-4 border-2 border-black border-t-transparent rounded-full"></span> Generating PDF...`;
                                                    setTimeout(() => {
                                                        btn.innerHTML = `<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg> Download Complete`;
                                                        setTimeout(() => {
                                                            btn.innerHTML = `<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-download"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg> Download Intelligence Report`;
                                                        }, 2000);
                                                    }, 1500);
                                                }}
                                            >
                                                <Download className="w-4 h-4" />
                                                Download Intelligence Report
                                            </button>
                                        </div>
                                    </div>

                                    {/* Footer Meta */}
                                    <div className="pt-8 mt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-6">
                                        <div className="flex items-center gap-8">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-white/20" />
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Medical Professional</span>
                                                    <span className="text-xs font-bold text-white/50">{selectedRecord.doctor}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-white/20" />
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Synthesis Date</span>
                                                    <span className="text-xs font-bold text-white/50">{selectedRecord.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                                                SECURE ENCRYPTED DATA
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};
