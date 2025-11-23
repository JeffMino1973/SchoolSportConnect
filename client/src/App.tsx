import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import SportUnits from "@/pages/SportUnits";
import SportDetail from "@/pages/SportDetail";
import GameCategories from "@/pages/GameCategories";
import GameCategoryDetail from "@/pages/GameCategoryDetail";
import Overview from "@/pages/Overview";
import Resources from "@/pages/Resources";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sport-units" component={SportUnits} />
      <Route path="/sport-units/:slug" component={SportDetail} />
      <Route path="/game-categories" component={GameCategories} />
      <Route path="/game-categories/:slug" component={GameCategoryDetail} />
      <Route path="/overview" component={Overview} />
      <Route path="/resources" component={Resources} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
