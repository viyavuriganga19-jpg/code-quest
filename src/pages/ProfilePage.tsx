import { motion } from "framer-motion";
import { Zap, Star, Flame, CheckCircle, Clock, Code, Brain, Shield, Trophy } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const achievements = [
  { name: "First Puzzle Solved", icon: CheckCircle, earned: true },
  { name: "Speed Coder", icon: Zap, earned: true },
  { name: "Logic Master", icon: Brain, earned: true },
  { name: "Algorithm Ninja", icon: Shield, earned: false },
  { name: "7-Day Streak", icon: Flame, earned: true },
  { name: "100 XP Club", icon: Star, earned: true },
  { name: "Puzzle Legend", icon: Trophy, earned: false },
  { name: "Code Marathoner", icon: Code, earned: false },
];

const recentActivity = [
  { action: "Solved 'Reverse a String'", xp: "+50 XP", time: "2 hours ago" },
  { action: "Completed Daily Challenge", xp: "+200 XP", time: "5 hours ago" },
  { action: "Solved 'Two Sum'", xp: "+100 XP", time: "1 day ago" },
  { action: "Unlocked Level 2", xp: "+0 XP", time: "1 day ago" },
  { action: "Earned 'Speed Coder' badge", xp: "+0 XP", time: "2 days ago" },
];

const skills = [
  { name: "Strings", pct: 85 },
  { name: "Arrays", pct: 70 },
  { name: "Recursion", pct: 45 },
  { name: "Dynamic Prog.", pct: 25 },
  { name: "Trees", pct: 15 },
  { name: "Graphs", pct: 10 },
];

const ProfilePage = () => (
  <div className="min-h-screen pt-24 pb-16">
    <div className="container mx-auto px-4">
      {/* Profile Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center text-4xl mx-auto mb-4 neon-glow-purple">
          🧑‍💻
        </div>
        <h1 className="font-display text-3xl font-bold mb-1">CodeWarrior42</h1>
        <p className="text-muted-foreground font-mono text-sm">Level 2 — Logic Warrior</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
        {[
          { icon: Zap, label: "Total XP", val: "2,450", color: "text-neon-cyan" },
          { icon: CheckCircle, label: "Solved", val: "8", color: "text-neon-green" },
          { icon: Flame, label: "Streak", val: "7 days", color: "text-neon-orange" },
          { icon: Trophy, label: "Rank", val: "#42", color: "text-neon-purple" },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.1} hover={false}>
            <s.icon size={20} className={`${s.color} mb-2`} />
            <p className="font-mono text-[10px] text-muted-foreground">{s.label}</p>
            <p className="font-display text-xl font-bold">{s.val}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* XP Bar */}
        <GlassCard glow="cyan" hover={false}>
          <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap size={16} className="text-neon-cyan" /> XP Progress
          </h3>
          <div className="h-3 bg-muted rounded-full overflow-hidden mb-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "63%" }}
              transition={{ duration: 1.2 }}
              className="h-full rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan"
            />
          </div>
          <p className="font-mono text-xs text-muted-foreground">2,450 / 3,000 XP to Level 3</p>
        </GlassCard>

        {/* Skill Radar (simplified bars) */}
        <GlassCard glow="blue" hover={false}>
          <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
            <Brain size={16} className="text-neon-blue" /> Skill Breakdown
          </h3>
          <div className="space-y-3">
            {skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-[10px] text-muted-foreground">{s.name}</span>
                  <span className="font-mono text-[10px] text-neon-cyan">{s.pct}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan"
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Achievements */}
        <GlassCard glow="purple" hover={false}>
          <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
            <Star size={16} className="text-neon-orange" /> Achievements
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((a) => (
              <div
                key={a.name}
                className={`flex items-center gap-2 p-2 rounded-lg text-xs font-mono ${
                  a.earned
                    ? "bg-neon-orange/10 text-neon-orange border border-neon-orange/20"
                    : "bg-muted/30 text-muted-foreground border border-border"
                }`}
              >
                <a.icon size={12} />
                <span className="truncate">{a.name}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Activity */}
        <GlassCard glow="cyan" hover={false}>
          <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-neon-cyan" /> Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="text-foreground font-body truncate mr-2">{a.action}</span>
                <div className="flex items-center gap-2 shrink-0">
                  {a.xp !== "+0 XP" && <span className="text-neon-cyan font-mono">{a.xp}</span>}
                  <span className="text-muted-foreground font-mono">{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  </div>
);

export default ProfilePage;
