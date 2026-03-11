import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import FloatingParticles from "@/components/FloatingParticles";
import HomePage from "./pages/HomePage";
import PuzzleArenaPage from "./pages/PuzzleArenaPage";
import LevelsPage from "./pages/LevelsPage";
import DailyChallengePage from "./pages/DailyChallengePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <FloatingParticles />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/arena" element={<PuzzleArenaPage />} />
          <Route path="/levels" element={<LevelsPage />} />
          <Route path="/daily" element={<DailyChallengePage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
