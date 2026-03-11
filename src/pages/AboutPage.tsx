import { motion } from "framer-motion";
import { Code, Target, Trophy, Users, Rocket, Heart } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const timeline = [
  { step: "1", title: "Choose a Puzzle", desc: "Pick from 100+ challenges across all difficulty levels.", icon: Target },
  { step: "2", title: "Write Your Solution", desc: "Code in our built-in editor with syntax highlighting.", icon: Code },
  { step: "3", title: "Earn XP & Level Up", desc: "Gain experience and unlock new challenges.", icon: Rocket },
  { step: "4", title: "Compete & Grow", desc: "Climb the leaderboard and become a coding legend.", icon: Trophy },
];

const AboutPage = () => (
  <div className="min-h-screen pt-24 pb-16">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          About <span className="neon-text-purple">CodeQuest</span>
        </h1>
        <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto">
          Making coding fun through gamified challenges.
        </p>
      </motion.div>

      {/* Mission */}
      <GlassCard glow="cyan" className="max-w-2xl mx-auto mb-16 text-center" hover={false}>
        <Heart size={28} className="text-neon-pink mx-auto mb-4" />
        <h2 className="font-display text-xl font-bold mb-3">Our Mission</h2>
        <p className="text-muted-foreground font-body leading-relaxed">
          We believe that learning to code should feel like an adventure, not a chore.
          CodeQuest Arena transforms programming challenges into an immersive game experience
          where every puzzle solved brings you closer to mastery.
        </p>
      </GlassCard>

      {/* How It Works - Timeline */}
      <div className="max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-2xl font-bold text-center mb-10">
          How It <span className="neon-text-blue">Works</span>
        </h2>
        <div className="space-y-6">
          {timeline.map((t, i) => (
            <GlassCard key={t.step} delay={i * 0.1} glow="blue">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-neon-blue/20 text-neon-blue flex items-center justify-center font-display font-bold text-sm shrink-0">
                  {t.step}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold mb-1 flex items-center gap-2">
                    <t.icon size={14} className="text-neon-cyan" /> {t.title}
                  </h3>
                  <p className="text-muted-foreground text-xs font-body">{t.desc}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {[
          { icon: Code, val: "100+", label: "Puzzles" },
          { icon: Users, val: "10K+", label: "Players" },
          { icon: Trophy, val: "5", label: "Levels" },
          { icon: Target, val: "50K+", label: "Solutions" },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.1} hover={false}>
            <s.icon size={20} className="text-neon-purple mb-2" />
            <p className="font-display text-2xl font-bold">{s.val}</p>
            <p className="font-mono text-[10px] text-muted-foreground">{s.label}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  </div>
);

export default AboutPage;
