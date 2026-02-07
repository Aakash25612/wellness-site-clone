import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import MeetTheTeam from "./pages/MeetTheTeam";
import OurTeam from "./pages/OurTeam";
import ProgramStructure from "./pages/ProgramStructure";
import Therapies from "./pages/Therapies";
import FAQ from "./pages/FAQ";
import Admissions from "./pages/Admissions";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/meet-the-team" element={<MeetTheTeam />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/program-structure" element={<ProgramStructure />} />
          <Route path="/therapies" element={<Therapies />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/admissions" element={<Admissions />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
