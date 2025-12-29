import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayCircle, Clock, Star, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const courses = [
  {
    title: "Data Structures & Algorithms in C++",
    instructor: "Code Vimarsh Team",
    rating: 4.9,
    duration: "40 Hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80"
  },
  {
    title: "Full Stack Web Development",
    instructor: "Web Team",
    rating: 4.8,
    duration: "60 Hours",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80"
  },
  {
    title: "Machine Learning Basics",
    instructor: "AI/ML Wing",
    rating: 4.7,
    duration: "35 Hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80"
  },
  {
    title: "System Design for Interviews",
    instructor: "Senior Alumni",
    rating: 5.0,
    duration: "20 Hours",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
  }
];

export default function Learning() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex flex-col font-sans">
      <Navbar />
      <div className="bg-primary text-black py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl font-bold mb-4">Learn Without Limits</h1>
          <p className="text-xl opacity-90 mb-8 max-w-2xl">
            World-class tech courses, curated playlists, and resources. Free for Code Vimarsh members.
          </p>
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
            <Input 
              className="bg-white pl-10 h-12 text-lg border-0 focus-visible:ring-0 text-black" 
              placeholder="What do you want to learn today?" 
            />
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 text-foreground">Featured Courses</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-0 shadow-sm bg-card">
              <div className="h-40 overflow-hidden relative">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform hover:scale-105" />
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  Free
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{course.instructor}</p>
                <div className="flex items-center gap-1 text-yellow-500 text-sm mb-3">
                  <Star className="fill-current h-4 w-4" />
                  <span className="font-bold text-foreground">{course.rating}</span>
                  <span className="text-muted-foreground">(450 reviews)</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {course.duration}</span>
                  <span>{course.level}</span>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Start Learning
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <h2 className="text-2xl font-bold mt-16 mb-6 text-foreground">Curated Playlists</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4 items-start p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="h-24 w-40 bg-muted rounded-md flex items-center justify-center shrink-0">
                <PlayCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Web Dev Bootcamp 2025</h3>
                <p className="text-sm text-muted-foreground mb-2">Complete roadmap from HTML to Next.js</p>
                <p className="text-xs font-medium text-primary">View Playlist</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
