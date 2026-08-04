// src/components/hero.tsx
"use client";

import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Infinity as InfinityIcon } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full bg-card overflow-hidden">
      {/* Background Banner */}
      <div className="relative h-48 md:h-64 w-full bg-slate-900 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, #0284c7 0%, #0f172a 70%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-600/30 to-purple-600/20 blur-xl" />
      </div>

      {/* Profile Info Bar */}
      <div className="relative px-6 pb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between -mt-16 sm:-mt-20 gap-4">
          {/* Avatar and Name */}
          <div className="flex items-end space-x-4">
            <Avatar className="w-28 h-28 sm:w-36 sm:h-36 border-4 border-background bg-black text-cyan-400 shadow-md">
              <AvatarFallback className="bg-black flex flex-col items-center justify-center border-2 border-cyan-400 rounded-full w-full h-full">
                <InfinityIcon className="w-10 h-10 stroke-[2.5]" />
                <span className="text-xs font-semibold tracking-widest text-cyan-400 -mt-1">
                  mc
                </span>
              </AvatarFallback>
            </Avatar>

            <div className="mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Mauro Castillo
              </h1>
            </div>
          </div>

          {/* Action Button */}
          <div className="mb-2 self-end sm:self-auto">
            <Button className="bg-cyan-300 text-slate-950 hover:bg-cyan-400 font-semibold px-6 py-2 rounded-xl shadow-sm transition-all">
              CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

