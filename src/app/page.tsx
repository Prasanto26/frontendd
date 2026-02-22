"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SparklesCore } from "@/components/ui/sparkles";

export default function LandingPage() {
  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden relative">
      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
          speed={1}
        />
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center px-4">
        <motion.h1
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20 tracking-tighter"
        >
          <span className="drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">AI DO</span> <span className="text-blue-500 relative inline-block drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            CARE
            <span className="absolute inset-0 bg-blue-500/5 blur-[20px] -z-10" />
          </span>
        </motion.h1>

        <p className="mt-4 text-neutral-300 max-w-lg text-center text-base md:text-xl relative z-20">
          AI-Powered Medical Report Intelligence & Personalized Explanation System.
          Safe, grounded, and human-verified medical insights.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mt-8 relative z-20">
          <Link
            href="/signup"
            className="px-8 py-3 bg-white text-black rounded-lg font-bold hover:bg-neutral-200 transition duration-200"
          >
            Get Started
          </Link>
          <Link
            href="/signin"
            className="px-8 py-3 border border-white text-white rounded-lg font-bold hover:bg-white hover:text-black transition duration-200"
          >
            Sign In
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 w-full flex justify-center z-20">
        <div className="w-[40rem] h-40 relative">
          {/* Gradients */}
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

          {/* Radial Gradient to prevent sharp edges */}
          <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
        </div>
      </div>
    </div>
  );
}
