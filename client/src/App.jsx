import { Toaster } from "sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import UserTrips from "./pages/user-trips";
import Activities from "./pages/activities";
import ItineraryView from "./pages/ItineraryView";
// import ShareItinerary from "./pages/ShareItinerary";
// import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster richColors position="top-center" duration={1000} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trips" element={<UserTrips />} />
          <Route path="/activities/:tripId" element={<Activities />} />
          <Route path="/itinerary/:tripId" element={<ItineraryView />} />
          {/* <Route path="/share/:tripId" element={<ShareItinerary />} /> */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          {/* <Route path="*" element={<NotFound />} />  */}
         

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
