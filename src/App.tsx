import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Programs from "./pages/Programs.tsx";
import WhyGyra from "./pages/WhyGyra.tsx";
import About from "./pages/About.tsx";
import Events from "./pages/Events.tsx";
import IgniteSeries from "./pages/IgniteSeries.tsx";
import IgniteEventThrissur from "./pages/IgniteEventThrissur.tsx";
import Donate from "./pages/Donate.tsx";
import Contact from "./pages/Contact.tsx";
// Institutions page temporarily hidden from the public
// import Institutions from "./pages/Institutions.tsx";
import NotFound from "./pages/NotFound.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
// Loading screen temporarily disabled
// import Loader from "./components/Loader.tsx";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {/* Loading screen temporarily disabled — see Loader.tsx */}
        <div className="animate-fade-in">
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/why-gyra" element={<WhyGyra />} />
              <Route path="/about" element={<About />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/ignite" element={<IgniteSeries />} />
              <Route path="/events/ignite/thrissur-2026" element={<IgniteEventThrissur />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
