import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flame, Clock, Zap, Star, Play, Trophy } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const DailyChallengePage = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6">
            <Flame size={14} className="text-neon-orange" />
            <span className="font-mono text-xs text-neon-orange tracking-wider">DAILY CHALLENGE</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Today's <span className="neon-text-purple">Challenge</span>
          </h1>
          <p className="text-muted-foreground font-body text-lg">Complete it for double XP rewards!</p>
        </motion.div>

        {/* Countdown */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="flex justify-center gap-4 mb-16">
          {[
            { val: pad(timeLeft.hours), label: "HOURS" },
            { val: pad(timeLeft.minutes), label: "MINUTES" },
            { val: pad(timeLeft.seconds), label: "SECONDS" },
          ].map((t) => (
            <div key={t.label} className="glass-card px-6 py-4 text-center neon-glow-purple">
              <Clock size={12} className="text-neon-cyan mx-auto mb-2" />
              <span className="font-display text-3xl md:text-4xl font-black text-foreground block">{t.val}</span>
              <span className="font-mono text-[10px] text-muted-foreground">{t.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Challenge Card */}
        <div className="max-w-2xl mx-auto">
          <GlassCard glow="pink">
            <div className="flex items-center justify-between mb-4">
              <span className="badge-hard text-[10px] font-mono px-2 py-0.5 rounded-full">Hard</span>
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-neon-cyan" />
                <span className="font-mono text-sm text-neon-cyan font-bold">200 XP (2x)</span>
              </div>
            </div>

            <h2 className="font-display text-2xl font-bold mb-3">Longest Common Subsequence</h2>
            <p className="text-muted-foreground font-body mb-6">
              Given two strings, find the length of their longest common subsequence.
              A subsequence is a sequence that can be derived from another sequence by deleting some elements without changing the order.
            </p>

            <div className="glass-card p-4 mb-6">
              <p className="font-mono text-xs text-muted-foreground mb-2">Example:</p>
              <p className="font-mono text-sm text-neon-green">Input: "ABCBDAB", "BDCAB"</p>
              <p className="font-mono text-sm text-neon-cyan">Output: 4 (BCAB)</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="btn-neon text-primary-foreground flex items-center gap-2 text-sm">
                <Play size={14} /> Start Challenge
              </button>
              <div className="flex items-center gap-2 glass-card px-4 py-2">
                <Trophy size={14} className="text-neon-orange" />
                <span className="font-mono text-xs text-muted-foreground">1,247 solvers today</span>
              </div>
            </div>
          </GlassCard>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { icon: Flame, label: "Your Streak", val: "7 days", color: "text-neon-orange" },
              { icon: Star, label: "Best Streak", val: "14 days", color: "text-neon-cyan" },
              { icon: Trophy, label: "Global Rank", val: "#42", color: "text-neon-purple" },
            ].map((s) => (
              <GlassCard key={s.label} hover={false}>
                <s.icon size={20} className={`${s.color} mb-2`} />
                <p className="font-mono text-xs text-muted-foreground">{s.label}</p>
                <p className="font-display text-lg font-bold">{s.val}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyChallengePage;
