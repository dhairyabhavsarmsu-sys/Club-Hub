import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Code, PenTool, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RecruitmentInfo() {
  const [, setLocation] = useLocation();
  const [role, setRole] = useState("");
  const { toast } = useToast();

  const handleProceed = () => {
    if (!role) {
      toast({
        title: "Please select a role",
        description: "You must choose a team to apply for.",
        variant: "destructive",
      });
      return;
    }

    if (role === "web") {
      setLocation("/recruitment/task");
    } else {
      // Design or Management
      toast({
        title: "Position Filled",
        description: "This role is not available. Please try the Web Team as it is vacant.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container px-4 py-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-primary font-heading">Welcome to Code Vimarsh</h1>
            <p className="text-xl text-muted-foreground">Join the revolution. Build the future.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all">
              <CardContent className="pt-6 text-center space-y-4">
                <Code className="h-10 w-10 text-primary mx-auto" />
                <h3 className="font-bold">Love Coding?</h3>
                <p className="text-sm text-muted-foreground">DSA, problem-solving, contests, and hackathons.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all">
              <CardContent className="pt-6 text-center space-y-4">
                <PenTool className="h-10 w-10 text-primary mx-auto" />
                <h3 className="font-bold">Creative Mind?</h3>
                <p className="text-sm text-muted-foreground">Design, creativity, and tech events.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all">
              <CardContent className="pt-6 text-center space-y-4">
                <Users className="h-10 w-10 text-primary mx-auto" />
                <h3 className="font-bold">Born Leader?</h3>
                <p className="text-sm text-muted-foreground">Leadership, communication, and teamwork skills.</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-secondary/20 border-primary/20 mt-8">
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Why Join Us?</h2>
                <p className="text-muted-foreground">
                  CODE VIMARSH is a student-driven coding club where learning happens by doing.
                  We work on DSA & problem-solving, organize hackathons, coding tests, treasure hunts, workshops, and build real tech experiences together.
                </p>
                <p className="text-muted-foreground">
                  🚀 As a core team member, you’ll gain hands-on experience in event management, designing, coordination, and even contribute to our official website.
                </p>
                <h3 className="text-lg font-bold text-primary">🔥 Ready to grow, collaborate, and stand out?</h3>
              </div>

              <div className="pt-6 border-t border-border/50 space-y-4">
                <label className="text-sm font-medium">Select your preferred team:</label>
                <div className="flex gap-4">
                  <Select onValueChange={setRole}>
                    <SelectTrigger className="w-full md:w-[300px] border-primary/30">
                      <SelectValue placeholder="Choose a role..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="design">Design Team</SelectItem>
                      <SelectItem value="web">Web Team</SelectItem>
                      <SelectItem value="management">Management Team</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={handleProceed} className="bg-primary text-black hover:bg-primary/90 font-bold">
                    Apply Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
