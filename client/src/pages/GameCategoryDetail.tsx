import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Download, BookOpen } from "lucide-react";
import type { GameCategory } from "@shared/schema";

export default function GameCategoryDetail() {
  const [, params] = useRoute("/game-categories/:slug");
  const slug = params?.slug;

  const { data: category, isLoading } = useQuery<GameCategory>({
    queryKey: ["/api/game-categories", slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <LoadingSpinner text="Loading game category..." />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-2">Category not found</h2>
              <p className="text-muted-foreground">The game category you're looking for doesn't exist.</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-b from-primary/5 to-background py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: "Game Category Units", href: "/game-categories" },
                { label: category.name },
              ]}
            />

            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-2 mb-4">
                {category.stage && (
                  <Badge variant="outline" className="text-sm" data-testid="badge-stage">
                    {category.stage}
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-category-name">
                {category.name}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {category.description}
              </p>

              {category.relatedSports && (
                <div className="mb-6">
                  <div className="flex items-start gap-2">
                    <BookOpen className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium mb-1">Related Sports</p>
                      <p 
                        className="text-sm text-muted-foreground"
                        data-testid="text-related-sports"
                      >
                        {category.relatedSports}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {category.activityCardsUrl && (
                <div>
                  <Button 
                    asChild 
                    size="lg"
                    data-testid="button-download-activity-cards"
                  >
                    <a 
                      href={category.activityCardsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Activity Cards
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="max-w-3xl mx-auto">
            <CardHeader>
              <h2 className="text-xl font-semibold">Teaching Resources</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                This game category includes comprehensive teaching resources with weekly lesson plans organized in a progressive sequence.
                Download the activity cards above to access complete teaching materials including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Week-by-week lesson progressions (typically 4-5 weeks)</li>
                <li>Modelled, guided, and independent learning activities</li>
                <li>Gala day celebration activities</li>
                <li>Equipment lists and safety considerations</li>
                <li>Links to Sport Australia "Playing for Life" resources</li>
              </ul>
              <p className="text-muted-foreground text-sm mt-4">
                The activities have been adapted from the Playing for Life activity cards, designed for everyday use by teachers, coaches, and parents.
                These game-based activities are aligned with the Australian Curriculum and Australian Physical Literacy Framework.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
