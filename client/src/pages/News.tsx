import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

const news = [
  {
    title: "The Future of AI: GPT-5 Rumors Swirl",
    category: "AI & ML",
    date: "2 hours ago",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    excerpt: "Industry insiders suggest the next generation model will feature reasoning capabilities that surpass human benchmarks in STEM fields."
  },
  {
    title: "Rust Becomes Core Part of Linux Kernel",
    category: "Systems",
    date: "5 hours ago",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    excerpt: "In a historic move, Linux 6.1 adds native support for Rust drivers, marking a major shift in OS development safety."
  },
  {
    title: "React 19 Release Date Announced",
    category: "Web Dev",
    date: "1 day ago",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    excerpt: "The React team unveils the compiler we've all been waiting for. No more useMemo? Here's what you need to know."
  },
  {
    title: "Quantum Supremacy Achieved by Google?",
    category: "Quantum",
    date: "2 days ago",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    excerpt: "Sycamore processor completes a calculation in 47 years that would take the world's fastest supercomputer 10,000 years."
  }
];

export default function News() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <header className="py-12 border-b border-border/40">
        <div className="container px-4">
          <h1 className="text-5xl font-heading font-bold mb-4">Tech<span className="text-primary">News</span></h1>
          <p className="text-xl text-muted-foreground">The latest updates from the world of bits and bytes.</p>
        </div>
      </header>
      <main className="flex-1 container px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {news.map((item, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl mb-4 aspect-video">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="outline" className="text-primary border-primary/50">{item.category}</Badge>
                <span className="text-sm text-muted-foreground">{item.date}</span>
              </div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {item.excerpt}
              </p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
