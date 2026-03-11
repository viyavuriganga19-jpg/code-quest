import { motion } from "framer-motion";
import { Lock, CheckCircle, Zap, Star } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const levels = [
  { level: 1, name: "Code Apprentice", xp: "0–500", puzzles: 5, solved: 5, unlocked: true, badges: ["First Steps", "Quick Learner"], color: "neon-green" },
  { level: 2, name: "Logic Warrior", xp: "500–1,500", puzzles: 8, solved: 3, unlocked: true, badges: ["Logic Master"], color: "neon-blue" },
  { level: 3, name: "Algorithm Knight", xp: "1,500–3,000", puzzles: 10, solved: 0, unlocked: false, badges: [], color: "neon-purple" },
  { level: 4, name: "Data Structure Master", xp: "3,000–5,000", puzzles: 12, solved: 0, unlocked: false, badges: [], color: "neon-orange" },
  { level: 5, name: "Coding Legend", xp: "5,000+", puzzles: 15, solved: 0, unlocked: false, badges: [], color: "neon-pink" },
];

const LevelsPage = () => (
  <div className="min-h-screen pt-24 pb-16">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          Level <span className="neon-text-blue">System</span>
        </h1>
        <p className="text-muted-foreground font-body text-lg">Your journey from apprentice to legend.</p>
      </motion.div>

      {/* XP Progress */}
      <div className="max-w-lg mx-auto mb-16">
        <GlassCard glow="cyan">
          <div className="flex items-center gap-3 mb-3">
            <Zap size={20} className="text-neon-cyan" />
            <span className="font-display text-sm font-semibold">Current XP</span>
            <span className="ml-auto font-mono text-neon-cyan text-lg font-bold">2,450</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "63%" }}
              transition={{ duration: 1.2 }}
              className="h-full rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan"
            />
          </div>
          <p className="text-muted-foreground text-xs font-mono mt-2">550 XP to Algorithm Knight</p>
        </GlassCard>
      </div>

      {/* Levels */}
      <div className="max-w-2xl mx-auto space-y-6">
        {levels.map((l, i) => (
          <GlassCard key={l.level} delay={i * 0.1} glow={l.unlocked ? "cyan" : "purple"} className={!l.unlocked ? "opacity-60" : ""}>
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-display text-xl font-black shrink-0 ${
                l.unlocked ? `bg-${l.color}/20 text-${l.color}` : "bg-muted text-muted-foreground"
              }`}>
                {l.unlocked ? l.level : <Lock size={20} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display text-lg font-semibold">{l.name}</h3>
                  {l.unlocked && l.solved === l.puzzles && <CheckCircle size={16} className="text-neon-green" />}
                </div>
                <p className="font-mono text-xs text-muted-foreground mb-3">{l.xp} XP • {l.puzzles} puzzles</p>

                {l.unlocked && (
                  <>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(l.solved / l.puzzles) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan"
                      />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {l.badges.map((b) => (
                        <span key={b} className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-neon-orange/10 text-neon-orange border border-neon-orange/20">
                          <Star size={8} /> {b}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  </div>
);

export default LevelsPage;
