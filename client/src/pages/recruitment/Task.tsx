import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { AlertCircle, Calendar, ExternalLink, Github, Link as LinkIcon, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RecruitmentTask() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container px-4 py-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-12 w-1 bg-primary rounded-full"></div>
            <div>
              <h1 className="text-3xl font-bold font-heading">Web Team Assessment</h1>
              <p className="text-muted-foreground">Technical Round 1</p>
            </div>
          </div>

          <Card className="border-primary/20 bg-card/40 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-xl text-primary">Hi RANDOM STUDENT,</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p>Greetings from Code Vimarsh.</p>
              <p>As part of the Web Team onboarding process, you are required to complete the following task:</p>

              <div className="bg-secondary/30 p-6 rounded-lg border border-border/50">
                <h3 className="font-bold mb-2 text-white">Task Description</h3>
                <p className="text-muted-foreground">
                  Design and build the website of Code Vimarsh that reflects the club’s identity. The website should include sections such as Home (About Us), Upcoming Events, and Meet the Team. You are free to use any tech stack of your choice.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg">Submission Requirements</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Github className="h-5 w-5 text-primary" />
                    <span>Public GitHub repository link (mandatory)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <LinkIcon className="h-5 w-5 text-primary" />
                    <span>Live deployed link (optional but recommended)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Video className="h-5 w-5 text-primary" />
                    <span>Demo Video (via Google Drive if not deployed)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                <p className="text-sm text-yellow-200/80">
                  *Note : You are permitted to use AI tools; however, you must be capable of modifying your website during the personal assessment round.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-center justify-between border-t border-border/30 pt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-5 w-5" />
                  <span>Deadline: Monday, 29 December 2025</span>
                </div>
                <Button asChild className="bg-primary text-black hover:bg-primary/90 font-bold w-full sm:w-auto">
                  <a href="https://forms.gle/m1rJ187MGDusvWCJ7" target="_blank" rel="noopener noreferrer">
                    Submit Task <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>

              <div className="pt-4 text-sm text-muted-foreground">
                Selection will be based entirely on the evaluation of this task. If you have any doubts or queries regarding the task, feel free to contact the Code Vimarsh Team.
                <br /><br />
                Regards,<br />
                <strong>Code Vimarsh – Web Team</strong>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
