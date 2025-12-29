import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useLocation, useRoute } from "wouter";
import { cn } from "@/lib/utils";
import { Calendar, Clock, MapPin, User } from "lucide-react";

export default function Events() {
  // Use manual location check since I need to handle the dropdown redirect logic
  // But the prompt asked for separate "dashboards" per status with different background colors.
  // I will use a single component that adapts based on the route param.
  const [match, params] = useRoute("/events/:status");
  const status = params?.status || "live";
  
  // Theme configuration based on status
  const themes = {
    live: {
      bg: "bg-red-950/30",
      border: "border-red-500/50",
      text: "text-red-500",
      badge: "bg-red-500 text-white",
      title: "Live Events",
      items: [
        {
          title: "Hack-a-thon 2025: Grand Finale",
          date: "Today",
          time: "Now Live",
          venue: "Main Auditorium",
          guest: "Dr. Sundar Pichai (Remote)"
        }
      ]
    },
    upcoming: {
      bg: "bg-green-950/30",
      border: "border-green-500/50",
      text: "text-green-500",
      badge: "bg-green-500 text-black",
      title: "Upcoming Events",
      items: [
        {
          title: "AI Workshop Series",
          date: "Jan 10, 2026",
          time: "10:00 AM",
          venue: "Lab 3",
          guest: "Mr. Sam Altman"
        },
        {
          title: "Code Treasure Hunt",
          date: "Feb 15, 2026",
          time: "2:00 PM",
          venue: "Campus Grounds",
          guest: "Club Core Team"
        }
      ]
    },
    finished: {
      bg: "bg-gray-900/50",
      border: "border-gray-500/50",
      text: "text-gray-400",
      badge: "bg-gray-500 text-white",
      title: "Past Events",
      items: [
        {
          title: "Intro to Python",
          date: "Dec 10, 2025",
          time: "Completed",
          venue: "Seminar Hall",
          guest: "Prof. Sharma"
        },
        {
          title: "Web Dev Bootcamp",
          date: "Nov 01, 2025",
          time: "Completed",
          venue: "Online",
          guest: "Web Team"
        }
      ]
    }
  };

  const currentTheme = themes[status as keyof typeof themes] || themes.live;

  return (
    <div className={cn("min-h-screen flex flex-col transition-colors duration-500", currentTheme.bg)}>
      <Navbar />
      
      {/* Navigation for Events */}
      <div className="container mx-auto py-8 flex justify-center gap-4">
        <Button 
          variant={status === 'live' ? 'default' : 'outline'}
          className={status === 'live' ? 'bg-red-600 hover:bg-red-700' : ''}
          onClick={() => window.location.href = '/events/live'}
        >
          Live
        </Button>
        <Button 
          variant={status === 'upcoming' ? 'default' : 'outline'}
          className={status === 'upcoming' ? 'bg-green-600 hover:bg-green-700' : ''}
          onClick={() => window.location.href = '/events/upcoming'}
        >
          Upcoming
        </Button>
        <Button 
          variant={status === 'finished' ? 'default' : 'outline'}
          onClick={() => window.location.href = '/events/finished'}
        >
          Finished
        </Button>
      </div>

      <main className="flex-1 container mx-auto px-4 pb-20">
        <h1 className={cn("text-4xl font-bold mb-12 text-center", currentTheme.text)}>
          {currentTheme.title} Dashboard
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentTheme.items.map((item, idx) => (
            <div 
              key={idx} 
              className={cn(
                "p-6 rounded-xl border bg-background/50 backdrop-blur-sm shadow-xl hover:scale-105 transition-transform", 
                currentTheme.border
              )}
            >
              <div className="flex justify-between items-start mb-4">
                <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide", currentTheme.badge)}>
                  {status}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5" />
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5" />
                  <span>{item.venue}</span>
                </div>
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5" />
                  <span>Guest: {item.guest}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
