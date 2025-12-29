import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import RecruitmentLogin from "@/pages/recruitment/Login";
import RecruitmentInfo from "@/pages/recruitment/Info";
import RecruitmentTask from "@/pages/recruitment/Task";
import RecruitmentError from "@/pages/recruitment/Error";
import Learning from "@/pages/Learning";
import Events from "@/pages/Events";
import News from "@/pages/News";
import Team from "@/pages/Team";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Recruitment Routes */}
      <Route path="/recruitment" component={RecruitmentLogin} />
      <Route path="/recruitment/info" component={RecruitmentInfo} />
      <Route path="/recruitment/task" component={RecruitmentTask} />
      <Route path="/recruitment/error" component={RecruitmentError} />
      
      {/* Other Routes */}
      <Route path="/learning" component={Learning} />
      <Route path="/events/:status" component={Events} />
      <Route path="/news" component={News} />
      <Route path="/team" component={Team} />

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
