import { motion } from "framer-motion";
import { Trophy, Star, Zap, Medal } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const players = [
  { rank: 1, name: "ByteNinja", xp: 12450, level: 5, solved: 89, avatar: "🥷" },
  { rank: 2, name: "CodePhoenix", xp: 11200, level: 5, solved: 82, avatar: "🔥" },
  { rank: 3, name: "AlgoQueen", xp: 10890, level: 4, solved: 78, avatar: "👑" },
  { rank: 4, name: "DataDragon", xp: 9500, level: 4, solved: 71, avatar: "🐉" },
  { rank: 5, name: "PixelPunk", xp: 8700, level: 4, solved: 65, avatar: "🎮" },
  { rank: 6, name: "LoopLord", xp: 7800, level: 3, solved: 58, avatar: "♾️" },
  { rank: 7, name: "StackSamurai", xp: 7200, level: 3, solved: 53, avatar: "⚔️" },
  { rank: 8, name: "BitWizard", xp: 6500, level: 3, solved: 48, avatar: "🧙" },
  { rank: 9, name: "RecursiveRex", xp: 5900, level: 3, solved: 44, avatar: "🦖" },
  { rank: 10, name: "HashHero", xp: 5200, level: 2, solved: 39, avatar: "🦸" },
];

const podiumColors = ["neon-cyan", "neon-blue", "neon-purple"];
const podiumGlow = ["cyan", "blue", "purple"] as const;

const LeaderboardPage = () => (
  <div className="min-h-screen pt-24 pb-16">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          <span className="neon-text-cyan">Leaderboard</span>
        </h1>
        <p className="text-muted-foreground font-body text-lg">The arena's finest warriors.</p>
      </motion.div>

      {/* Podium */}
      <div className="flex justify-center items-end gap-4 mb-16 max-w-lg mx-auto">
        {[1, 0, 2].map((idx) => {
          const p = players[idx];
          const heights = ["h-32", "h-40", "h-24"];
          return (
            <motion.div
              key={p.rank}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="flex-1 text-center"
            >
              <span className="text-3xl mb-2 block">{p.avatar}</span>
              <p className="font-display text-xs font-semibold mb-1 truncate">{p.name}</p>
              <p className="font-mono text-[10px] text-muted-foreground mb-2">{p.xp.toLocaleString()} XP</p>
              <div className={`${heights[idx]} glass-card rounded-t-xl flex items-center justify-center neon-glow-${podiumGlow[idx]}`}>
                <span className={`font-display text-2xl font-black text-${podiumColors[idx]}`}>#{p.rank}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full List */}
      <div className="max-w-2xl mx-auto space-y-3">
        {players.map((p, i) => (
          <GlassCard
            key={p.rank}
            delay={i * 0.05}
            glow={i < 3 ? podiumGlow[i] : "purple"}
            className={i < 3 ? "border-primary/30" : ""}
          >
            <div className="flex items-center gap-4">
              <span className={`font-display text-lg font-black w-8 ${i < 3 ? `text-${podiumColors[i]}` : "text-muted-foreground"}`}>
                {i < 3 ? <Medal size={20} className={`text-${podiumColors[i]}`} /> : `#${p.rank}`}
              </span>
              <span className="text-xl">{p.avatar}</span>
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm font-semibold truncate">{p.name}</p>
                <p className="font-mono text-[10px] text-muted-foreground">Level {p.level} • {p.solved} solved</p>
              </div>
              <div className="flex items-center gap-1">
                <Zap size={12} className="text-neon-cyan" />
                <span className="font-mono text-sm text-neon-cyan font-bold">{p.xp.toLocaleString()}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  </div>
);

export default LeaderboardPage;
