import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryCard } from "@/components/CategoryCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, Users, Award, ExternalLink } from "lucide-react";

export default function Home() {
  const categories = [
    {
      title: "Sport Specific Units",
      subtitle: "Stage 2 & 3",
      description: "Access 17+ sport-specific teaching units including Netball, Football, Cricket, Basketball, Touch Football, and more. Each unit includes 5 weeks of structured lessons with activity cards.",
      href: "/sport-units",
      testId: "button-sport-units",
    },
    {
      title: "Game Category Units",
      subtitle: "Early Stage 1 & Stage 1",
      description: "Explore game-based learning activities organized into 5 categories: Movement Exploration, Net and Court Games, Territorial Games, Striking and Fielding, and Target Games.",
      href: "/game-categories",
      testId: "button-game-categories",
    },
    {
      title: "Inclusive & Adaptive Sport",
      subtitle: "All Stages",
      description: "Comprehensive units designed to deliver quality sport and physical activity lessons for all students, including those with disability, using research-based frameworks.",
      href: "/overview#inclusive",
      testId: "button-inclusive",
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: "45 Units of Learning",
      description: "Comprehensive teaching resources designed for weekly school sport lessons",
    },
    {
      icon: Users,
      title: "Game-Based Approach",
      description: "Evidence-based framework focusing on skill development through play",
    },
    {
      icon: Award,
      title: "Professional Learning",
      description: "Access e-learning courses and resources to enhance your teaching",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="bg-gradient-to-b from-primary/5 to-background py-16 sm:py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Sport Education Teaching Resource
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Welcome to the NSW School Sport Programs teaching resource, containing 45 units of learning
                to support schools in providing 150 minutes of planned moderate to vigorous physical activity per week.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link href="/sport-units">
                  <Button size="lg" data-testid="button-get-started">
                    Get Started
                  </Button>
                </Link>
                <Link href="/overview">
                  <Button size="lg" variant="outline" data-testid="button-learn-more">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Explore Teaching Units
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Select the appropriate unit type below to access comprehensive lesson plans,
                activity cards, and teaching resources.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {categories.map((category) => (
                <CategoryCard key={category.href} {...category} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {features.map((feature) => (
                <div key={feature.title} className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 border-t">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="border-l-4 border-primary bg-primary/5 p-6 rounded-md space-y-3">
                <h3 className="text-xl font-semibold">About the Sport Education Model</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The Sport Education teaching resource is based on the major characteristics of sport including
                  seasons, affiliation, formal competition, culminating events, record keeping, and festivity.
                  Each 5-week season includes practice sessions, competitive games, and a finals series.
                </p>
                <Link href="/overview">
                  <Button variant="link" className="p-0 h-auto text-primary" data-testid="link-overview">
                    Read the full overview
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
