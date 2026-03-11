import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Zap, Trophy, Target, Flame, Code, Brain, Shield, Rocket,
  ArrowRight, Clock, Star, ChevronDown
} from "lucide-react";
import GlassCard from "@/components/GlassCard";

const features = [
  { icon: Brain, title: "AI Hints", desc: "Get smart clues, not answers", color: "text-neon-purple" },
  { icon: Target, title: "Puzzle Arena", desc: "100+ coding challenges", color: "text-neon-blue" },
  { icon: Zap, title: "XP System", desc: "Earn points, level up", color: "text-neon-cyan" },
  { icon: Trophy, title: "Leaderboard", desc: "Compete globally", color: "text-neon-orange" },
  { icon: Flame, title: "Daily Streak", desc: "Stay consistent", color: "text-neon-pink" },
  { icon: Shield, title: "Achievements", desc: "Unlock epic badges", color: "text-neon-green" },
];

const levelPreviews = [
  { level: 1, name: "Code Apprentice", xp: "0-500", color: "neon-green", unlocked: true },
  { level: 2, name: "Logic Warrior", xp: "500-1500", color: "neon-blue", unlocked: true },
  { level: 3, name: "Algorithm Knight", xp: "1500-3000", color: "neon-purple", unlocked: false },
  { level: 4, name: "Data Master", xp: "3000-5000", color: "neon-orange", unlocked: false },
  { level: 5, name: "Coding Legend", xp: "5000+", color: "neon-pink", unlocked: false },
];

const topPlayers = [
  { rank: 1, name: "ByteNinja", xp: 12450, avatar: "🥷" },
  { rank: 2, name: "CodePhoenix", xp: 11200, avatar: "🔥" },
  { rank: 3, name: "AlgoQueen", xp: 10890, avatar: "👑" },
];

const HomePage = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen gradient-hero flex items-center justify-center relative overflow-hidden">
        <div className="animated-grid animate-grid-move absolute inset-0" />

        {/* Floating code blocks */}
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-[10%] glass-card px-4 py-2 font-mono text-xs text-neon-purple/60 hidden lg:block"
        >
          const solve = (n) =&gt; &#123;
        </motion.div>
        <motion.div
          animate={{ y: [20, -20, 20], rotate: [0, -3, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-1/3 right-[8%] glass-card px-4 py-2 font-mono text-xs text-neon-blue/60 hidden lg:block"
        >
          return arr.reverse();
        </motion.div>
        <motion.div
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-1/3 right-[20%] font-mono text-6xl text-primary/10 hidden lg:block"
        >
          &#123; &#125;
        </motion.div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8">
              <Rocket size={14} className="text-neon-cyan" />
              <span className="font-mono text-xs text-neon-cyan tracking-wider">
                VERSION 2.0 — NOW WITH AI HINTS
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              <span className="neon-text-purple">Level Up</span>
              <br />
              <span className="text-foreground">Your Coding</span>
              <br />
              <span className="neon-text-blue">Brain</span>
            </h1>

            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10">
              Solve puzzles. Unlock levels. Become a coding legend.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/arena" className="btn-neon text-primary-foreground flex items-center gap-2">
                Start Playing <ArrowRight size={18} />
              </Link>
              <Link
                to="/daily"
                className="glass-card px-8 py-3 font-display text-sm font-semibold tracking-wider uppercase text-foreground hover:bg-muted/50 transition-colors flex items-center gap-2"
              >
                <Flame size={16} className="text-neon-orange" />
                Daily Challenge
              </Link>
            </div>

            {/* Animated terminal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-16 max-w-lg mx-auto"
            >
              <div className="glass-card overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2 border-b border-glass-border">
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-pink/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-orange/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-green/60" />
                  <span className="font-mono text-[10px] text-muted-foreground ml-2">terminal.js</span>
                </div>
                <div className="p-4 font-mono text-xs text-left leading-relaxed">
                  <TerminalLine delay={0.8} text='> codequest.start("puzzle")' color="text-neon-cyan" />
                  <TerminalLine delay={1.6} text="Loading challenge..." color="text-muted-foreground" />
                  <TerminalLine delay={2.4} text="✓ Puzzle loaded: Reverse a String" color="text-neon-green" />
                  <TerminalLine delay={3.2} text="> solve(input)" color="text-neon-cyan" />
                  <TerminalLine delay={4} text="✓ All tests passed! +50 XP" color="text-neon-green" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16"
          >
            <ChevronDown size={24} className="mx-auto text-muted-foreground" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Why <span className="neon-text-purple">CodeQuest?</span>
            </h2>
            <p className="text-muted-foreground font-body text-lg">
              Not your average coding platform.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <GlassCard key={f.title} delay={i * 0.1}>
                <f.icon size={28} className={f.color} />
                <h3 className="font-display text-lg font-semibold mt-4 mb-2">{f.title}</h3>
                <p className="text-muted-foreground font-body text-sm">{f.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Level Preview */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Level <span className="neon-text-blue">Progression</span>
            </h2>
          </motion.div>

          <div className="flex flex-col gap-4 max-w-2xl mx-auto">
            {levelPreviews.map((l, i) => (
              <GlassCard key={l.level} delay={i * 0.1} glow={l.unlocked ? "cyan" : "purple"}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-sm ${
                      l.unlocked ? `bg-${l.color}/20 text-${l.color}` : "bg-muted text-muted-foreground"
                    }`}>
                      {l.level}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold">{l.name}</h3>
                      <p className="text-muted-foreground text-xs font-mono">{l.xp} XP</p>
                    </div>
                  </div>
                  {l.unlocked ? (
                    <span className="text-neon-green text-xs font-mono">UNLOCKED</span>
                  ) : (
                    <span className="text-muted-foreground text-xs font-mono">🔒 LOCKED</span>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/levels" className="btn-neon text-primary-foreground inline-flex items-center gap-2 text-sm">
              View All Levels <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Challenge Preview */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <GlassCard glow="pink" className="max-w-2xl mx-auto text-center">
            <Flame size={32} className="text-neon-orange mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold mb-2">Daily Challenge</h2>
            <p className="text-muted-foreground font-body mb-4">
              Solve today's puzzle for double XP!
            </p>
            <div className="flex justify-center gap-4 mb-6">
              <div className="glass-card px-4 py-2">
                <Clock size={14} className="text-neon-cyan mx-auto mb-1" />
                <span className="font-mono text-lg font-bold text-foreground">12</span>
                <span className="text-[10px] text-muted-foreground block">HRS</span>
              </div>
              <div className="glass-card px-4 py-2">
                <span className="font-mono text-lg font-bold text-foreground">34</span>
                <span className="text-[10px] text-muted-foreground block">MIN</span>
              </div>
              <div className="glass-card px-4 py-2">
                <span className="font-mono text-lg font-bold text-foreground">56</span>
                <span className="text-[10px] text-muted-foreground block">SEC</span>
              </div>
            </div>
            <Link to="/daily" className="btn-neon text-primary-foreground inline-flex items-center gap-2 text-sm">
              Take Challenge <ArrowRight size={16} />
            </Link>
          </GlassCard>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">
              Top <span className="neon-text-cyan">Players</span>
            </h2>
          </motion.div>

          <div className="flex flex-col gap-3">
            {topPlayers.map((p, i) => (
              <GlassCard key={p.name} delay={i * 0.1} glow={i === 0 ? "cyan" : "purple"}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{p.avatar}</span>
                    <div>
                      <h3 className="font-display text-sm font-semibold">{p.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star size={10} className="text-neon-orange" />
                        <span className="font-mono text-xs text-neon-orange">{p.xp.toLocaleString()} XP</span>
                      </div>
                    </div>
                  </div>
                  <span className={`font-display text-lg font-bold ${
                    i === 0 ? "text-neon-cyan" : i === 1 ? "text-neon-blue" : "text-neon-purple"
                  }`}>
                    #{p.rank}
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/leaderboard" className="btn-neon text-primary-foreground inline-flex items-center gap-2 text-sm">
              Full Leaderboard <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to <span className="neon-text-purple">Quest?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto font-body">
              Join thousands of developers leveling up their skills through gamified coding challenges.
            </p>
            <Link to="/arena" className="btn-neon text-primary-foreground inline-flex items-center gap-2">
              Enter the Arena <Code size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-xs font-mono">
            © 2026 CodeQuest Arena — Level up your coding brain.
          </p>
        </div>
      </footer>
    </div>
  );
};

const TerminalLine = ({ delay, text, color }: { delay: number; text: string; color: string }) => (
  <motion.p
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.4 }}
    className={`${color} mb-1`}
  >
    {text}
  </motion.p>
);

export default HomePage;
