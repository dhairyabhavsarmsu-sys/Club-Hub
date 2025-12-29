import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import logo from "@assets/generated_images/code_vimarsh_logo_orange_white.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Code, Users, Zap, Trophy, Laptop } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 lg:py-32">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center text-center space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={logo}
                  alt="Code Vimarsh Logo"
                  className="h-32 w-32 md:h-48 md:w-48 mb-8 mx-auto drop-shadow-[0_0_15px_rgba(255,215,0,0.3)]"
                />
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter font-heading text-white">
                  CODE <span className="text-primary">VIMARSH</span>
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-muted-foreground max-w-[700px] mx-auto">
                  Where learning happens by doing. Join the revolution of student-driven innovation.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/recruitment">
                  <Button size="lg" className="bg-primary text-black hover:bg-primary/90 text-lg px-8 font-bold">
                    Join Us <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/events/live">
                  <Button size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 text-lg px-8">
                    View Events
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
          {/* Background Grid */}
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
        </section>

        {/* History Section */}
        <section className="py-20 bg-card/50 border-y border-border/50">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Our Legacy</h2>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    Code Vimarsh began as a small study group of passionate coders determined to bridge the gap between academic theory and industry application.
                  </p>
                  <p>
                    Founded in 2020, we have grown into the campus's premier technical society, fostering a culture of peer-to-peer learning and innovation. From our first hackathon to our latest AI workshops, our mission has remained unchanged: <strong>Empower through Code.</strong>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background p-6 rounded-xl border border-border/50 text-center">
                  <Trophy className="h-10 w-10 text-primary mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-white">50+</h3>
                  <p className="text-muted-foreground">Hackathons Won</p>
                </div>
                <div className="bg-background p-6 rounded-xl border border-border/50 text-center">
                  <Users className="h-10 w-10 text-primary mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-white">500+</h3>
                  <p className="text-muted-foreground">Active Members</p>
                </div>
                <div className="bg-background p-6 rounded-xl border border-border/50 text-center">
                  <Zap className="h-10 w-10 text-primary mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-white">100+</h3>
                  <p className="text-muted-foreground">Events Hosted</p>
                </div>
                <div className="bg-background p-6 rounded-xl border border-border/50 text-center">
                  <Laptop className="h-10 w-10 text-primary mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-white">20+</h3>
                  <p className="text-muted-foreground">Projects Shipped</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us */}
        <section className="py-20">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">What We Do</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-2xl border border-border hover:border-primary/50 transition-all hover:bg-primary/5">
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Code className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">DSA & Development</h3>
                <p className="text-muted-foreground">
                  Master Data Structures & Algorithms through peer learning sessions and build real-world web/app projects.
                </p>
              </div>
              <div className="group p-8 rounded-2xl border border-border hover:border-primary/50 transition-all hover:bg-primary/5">
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Trophy className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Hackathons & Contests</h3>
                <p className="text-muted-foreground">
                  Organize and participate in national-level hackathons, coding contests, and competitive programming sprints.
                </p>
              </div>
              <div className="group p-8 rounded-2xl border border-border hover:border-primary/50 transition-all hover:bg-primary/5">
                <div className="h-14 w-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Zap className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Workshops & Seminars</h3>
                <p className="text-muted-foreground">
                  Hands-on workshops on AI/ML, Cloud Computing, Cybersecurity, and industry expert talks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-primary text-black">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
                <p className="text-xl font-medium opacity-90">
                  Join Code Vimarsh today and shape the future of tech.
                </p>
              </div>
              <div className="flex flex-col gap-4 min-w-[300px]">
                <a href="mailto:contact@codevimarsh.com" className="bg-black text-white px-6 py-4 rounded-lg font-bold text-center hover:bg-black/80 transition-colors">
                  Contact Us via Email
                </a>
                <div className="flex justify-center gap-6 mt-2">
                  <a href="#" className="hover:text-white/80 transition-colors font-bold">Instagram</a>
                  <a href="#" className="hover:text-white/80 transition-colors font-bold">Facebook</a>
                  <a href="#" className="hover:text-white/80 transition-colors font-bold">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
