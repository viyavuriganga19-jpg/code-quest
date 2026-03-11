import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Zap, Lock, Star, Play, X, CheckCircle, AlertCircle, Lightbulb } from "lucide-react";
import GlassCard from "@/components/GlassCard";

interface Puzzle {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  xp: number;
  time: string;
  unlocked: boolean;
  description: string;
  starterCode: string;
  tests: string[];
}

const puzzles: Puzzle[] = [
  { id: 1, title: "Reverse a String", difficulty: "Easy", xp: 50, time: "5 min", unlocked: true, description: "Write a function that reverses a given string.", starterCode: 'function reverse(str) {\n  // Your code here\n}', tests: ['reverse("hello") === "olleh"', 'reverse("world") === "dlrow"'] },
  { id: 2, title: "Two Sum", difficulty: "Medium", xp: 100, time: "15 min", unlocked: true, description: "Find two numbers that add up to a target.", starterCode: 'function twoSum(nums, target) {\n  // Your code here\n}', tests: ['twoSum([2,7,11,15], 9) → [0,1]'] },
  { id: 3, title: "Palindrome Checker", difficulty: "Easy", xp: 50, time: "5 min", unlocked: true, description: "Check if a string is a palindrome.", starterCode: 'function isPalindrome(str) {\n  // Your code here\n}', tests: ['isPalindrome("racecar") === true'] },
  { id: 4, title: "Fibonacci Sequence", difficulty: "Medium", xp: 100, time: "10 min", unlocked: true, description: "Return the nth Fibonacci number.", starterCode: 'function fibonacci(n) {\n  // Your code here\n}', tests: ['fibonacci(6) === 8'] },
  { id: 5, title: "Array Rotation", difficulty: "Medium", xp: 100, time: "10 min", unlocked: false, description: "Rotate array elements by k positions.", starterCode: 'function rotate(arr, k) {\n  // Your code here\n}', tests: ['rotate([1,2,3,4,5], 2) → [4,5,1,2,3]'] },
  { id: 6, title: "Binary Search", difficulty: "Hard", xp: 200, time: "20 min", unlocked: false, description: "Implement binary search algorithm.", starterCode: 'function binarySearch(arr, target) {\n  // Your code here\n}', tests: ['binarySearch([1,3,5,7,9], 5) === 2'] },
];

const diffBadge = { Easy: "badge-easy", Medium: "badge-medium", Hard: "badge-hard" };

const PuzzleArenaPage = () => {
  const [activePuzzle, setActivePuzzle] = useState<Puzzle | null>(null);
  const [code, setCode] = useState("");
  const [result, setResult] = useState<"idle" | "success" | "error">("idle");
  const [showHint, setShowHint] = useState(false);

  const solved = 3;
  const total = puzzles.length;

  const openPuzzle = (p: Puzzle) => {
    if (!p.unlocked) return;
    setActivePuzzle(p);
    setCode(p.starterCode);
    setResult("idle");
    setShowHint(false);
  };

  const runCode = () => {
    setResult(Math.random() > 0.3 ? "success" : "error");
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Puzzle <span className="neon-text-purple">Arena</span>
          </h1>
          <p className="text-muted-foreground font-body text-lg mb-6">Choose your challenge, warrior.</p>

          {/* Progress */}
          <div className="glass-card p-4 max-w-md">
            <div className="flex justify-between mb-2">
              <span className="font-mono text-xs text-muted-foreground">Progress</span>
              <span className="font-mono text-xs text-neon-cyan">{solved}/{total} solved</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(solved / total) * 100}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan"
              />
            </div>
          </div>
        </motion.div>

        {/* Puzzle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {puzzles.map((p, i) => (
            <GlassCard
              key={p.id}
              delay={i * 0.08}
              glow={p.difficulty === "Easy" ? "cyan" : p.difficulty === "Medium" ? "blue" : "pink"}
              className={`cursor-pointer ${!p.unlocked ? "opacity-50" : ""}`}
            >
              <div onClick={() => openPuzzle(p)}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${diffBadge[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                  {!p.unlocked && <Lock size={14} className="text-muted-foreground" />}
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-xs font-body mb-4">{p.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Zap size={12} className="text-neon-cyan" />{p.xp} XP</span>
                  <span className="flex items-center gap-1"><Clock size={12} />{p.time}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {activePuzzle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePuzzle(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card w-full max-w-3xl max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-glass-border">
                <div>
                  <h2 className="font-display text-lg font-bold">{activePuzzle.title}</h2>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${diffBadge[activePuzzle.difficulty]}`}>
                    {activePuzzle.difficulty}
                  </span>
                </div>
                <button onClick={() => setActivePuzzle(null)} className="text-muted-foreground hover:text-foreground">
                  <X size={20} />
                </button>
              </div>

              {/* Description */}
              <div className="p-4 border-b border-glass-border">
                <p className="text-muted-foreground text-sm font-body">{activePuzzle.description}</p>
                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Zap size={12} className="text-neon-cyan" />{activePuzzle.xp} XP</span>
                  <span className="flex items-center gap-1"><Clock size={12} />{activePuzzle.time}</span>
                </div>
              </div>

              {/* Editor */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-pink/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-orange/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-green/60" />
                  <span className="font-mono text-[10px] text-muted-foreground ml-2">solution.js</span>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-48 bg-background/80 rounded-lg p-4 font-mono text-sm text-neon-cyan border border-glass-border focus:border-primary/40 focus:outline-none resize-none"
                  spellCheck={false}
                />
              </div>

              {/* Tests */}
              <div className="px-4 pb-2">
                <p className="font-mono text-xs text-muted-foreground mb-2">Test cases:</p>
                {activePuzzle.tests.map((t, i) => (
                  <p key={i} className="font-mono text-xs text-muted-foreground/70 mb-1">• {t}</p>
                ))}
              </div>

              {/* Result */}
              {result !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mx-4 mb-4 p-3 rounded-lg flex items-center gap-2 font-mono text-sm ${
                    result === "success"
                      ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                      : "bg-destructive/10 text-destructive border border-destructive/20"
                  }`}
                >
                  {result === "success" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                  {result === "success" ? `All tests passed! +${activePuzzle.xp} XP 🎉` : "Some tests failed. Try again!"}
                </motion.div>
              )}

              {/* Hint */}
              {showHint && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mx-4 mb-4 p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/20 font-body text-sm text-neon-purple"
                >
                  <Lightbulb size={14} className="inline mr-2" />
                  Think about iterating from both ends of the input simultaneously.
                </motion.div>
              )}

              {/* Actions */}
              <div className="p-4 border-t border-glass-border flex flex-wrap gap-3">
                <button onClick={runCode} className="btn-neon text-primary-foreground flex items-center gap-2 text-sm">
                  <Play size={14} /> Run Code
                </button>
                <button
                  onClick={() => { setResult("success"); }}
                  className="glass-card px-6 py-2.5 font-display text-xs font-semibold tracking-wider uppercase text-foreground hover:bg-muted/50 transition-colors flex items-center gap-2"
                >
                  <Star size={14} className="text-neon-cyan" /> Submit
                </button>
                <button
                  onClick={() => setShowHint(true)}
                  className="glass-card px-6 py-2.5 font-display text-xs font-semibold tracking-wider uppercase text-neon-purple hover:bg-neon-purple/10 transition-colors flex items-center gap-2"
                >
                  <Lightbulb size={14} /> Hint
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PuzzleArenaPage;
