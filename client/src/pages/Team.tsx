import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import presImg from "@assets/generated_images/animated_cartoon_avatar_president.png";
import vpImg from "@assets/generated_images/animated_cartoon_avatar_vp.png";
import memberImg from "@assets/generated_images/generic_team_member_avatar.png";
import { motion } from "framer-motion";

export default function Team() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20">
        {/* Leadership */}
        <section className="py-20 bg-primary/5">
          <div className="container px-4 text-center">
            <h1 className="text-4xl font-bold mb-16 font-heading">Our Leadership</h1>
            <div className="flex flex-col md:flex-row justify-center gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center group"
              >
                <div className="relative mb-6 mx-auto w-64 h-64">
                  <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <img src={presImg} alt="President" className="relative w-full h-full object-cover rounded-full border-4 border-primary shadow-2xl" />
                </div>
                <h2 className="text-3xl font-bold">Shivam Parmar</h2>
                <p className="text-xl text-primary font-medium">President</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center group"
              >
                <div className="relative mb-6 mx-auto w-64 h-64">
                  <div className="absolute inset-0 bg-primary rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <img src={vpImg} alt="Vice President" className="relative w-full h-full object-cover rounded-full border-4 border-primary shadow-2xl" />
                </div>
                <h2 className="text-3xl font-bold">Vyom Shah</h2>
                <p className="text-xl text-primary font-medium">Vice President</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Team */}
        <section className="py-20 container px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Core Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[...Array(6)].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                 <div className="mb-4 mx-auto w-32 h-32 overflow-hidden rounded-full border-2 border-border hover:border-primary transition-colors">
                  <img src={memberImg} alt="Core Member" className="w-full h-full object-cover" />
                </div>
                <div className="h-6 w-32 bg-secondary/50 rounded mx-auto mb-2 animate-pulse"></div>
                <p className="text-sm text-muted-foreground">Core Member</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Random Members List */}
        <section className="py-20 bg-secondary/10 container px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Club Members</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="px-6 py-3 rounded-full bg-background border border-border text-sm font-medium hover:bg-primary hover:text-black transition-colors cursor-default">
                Member Name {i + 1}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
