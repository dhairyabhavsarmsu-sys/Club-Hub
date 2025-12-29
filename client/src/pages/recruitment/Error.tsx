import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function RecruitmentError() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="max-w-md border-destructive/50 bg-destructive/10">
            <CardHeader className="text-center">
              <div className="mx-auto bg-destructive/20 p-3 rounded-full w-fit mb-4">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <CardTitle className="text-xl text-destructive font-heading">Student Does Not Exist</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-muted-foreground">
                The details you entered do not match our records. Please try using the default test credentials.
              </p>
              <div className="bg-background/50 p-4 rounded text-sm font-mono text-left space-y-1">
                <p>PRN: 1234567890</p>
                <p>Year: 1st Year</p>
              </div>
              <Link href="/recruitment">
                <Button variant="outline" className="w-full">Try Again</Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
