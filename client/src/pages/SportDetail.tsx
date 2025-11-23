import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Download, Clock, FileText, Video } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import type { SportUnit } from "@shared/schema";
import { generateSportPDF } from "@/lib/pdfGenerator";
import { sportImages } from "@/lib/sportImages";
import { VideoPlayer } from "@/components/VideoPlayer";

export default function SportDetail() {
  const [, params] = useRoute("/sport-units/:slug");
  const slug = params?.slug;

  const { data: sport, isLoading } = useQuery<SportUnit>({
    queryKey: ["/api/sports", slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <LoadingSpinner text="Loading sport unit..." />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!sport) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-2">Sport unit not found</h2>
              <p className="text-muted-foreground">The sport unit you're looking for doesn't exist.</p>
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
                { label: "Sport Specific Units", href: "/sport-units" },
                { label: sport.name },
              ]}
            />

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-64 shrink-0">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                  {(sport.imageUrl || sportImages[sport.slug]) ? (
                    <img
                      src={sport.imageUrl || sportImages[sport.slug]}
                      alt={sport.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                      <span className="text-6xl font-bold text-primary/20">{sport.name[0]}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-sport-name">
                      {sport.name}
                    </h1>
                    <Badge variant="secondary" className="text-sm">
                      {sport.stage}
                    </Badge>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => generateSportPDF(sport)}
                      data-testid="button-download-pdf"
                    >
                      <FileText className="mr-2 h-5 w-5" />
                      Download PDF
                    </Button>
                    <a href={sport.activityCardsUrl} target="_blank" rel="noopener noreferrer">
                      <Button size="lg" data-testid="button-download-cards">
                        <Download className="mr-2 h-5 w-5" />
                        Activity Cards
                      </Button>
                    </a>
                  </div>
                </div>

                {sport.description && (
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {sport.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {sport.weeks && sport.weeks.length > 0 ? (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">5-Week Unit Plan</h2>
              </div>

              <div className="bg-muted/30 rounded-lg p-6 mb-8">
                <h3 className="font-semibold mb-3">Session Structure</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-primary">Fast Start</div>
                    <div className="text-muted-foreground">10 minutes</div>
                  </div>
                  <div>
                    <div className="font-medium text-primary">Skill Development</div>
                    <div className="text-muted-foreground">20 minutes</div>
                  </div>
                  <div>
                    <div className="font-medium text-primary">Modified Games</div>
                    <div className="text-muted-foreground">30 minutes</div>
                  </div>
                </div>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                {sport.weeks.map((week) => (
                  <AccordionItem
                    key={week.week}
                    value={`week-${week.week}`}
                    className="border rounded-lg px-6 bg-card"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-4 text-left">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold shrink-0">
                          {week.week}
                        </div>
                        <div>
                          <div className="font-semibold text-base">Week {week.week}</div>
                          <div className="text-sm text-muted-foreground">{week.focus}</div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 pb-2">
                      <div className="space-y-6">
                        {week.videoUrl && (
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <Video className="h-4 w-4 text-primary" />
                              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                                Video Demonstration
                              </h4>
                            </div>
                            <VideoPlayer 
                              videoUrl={week.videoUrl} 
                              title={`Week ${week.week} - ${week.focus}`}
                            />
                          </div>
                        )}

                        <div>
                          <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                            Fast Start
                          </h4>
                          <p className="text-foreground">{week.fastStart}</p>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                            Skill Development Games
                          </h4>
                          <ul className="space-y-2">
                            {week.skillDevelopment.map((activity, index) => (
                              <li key={index} className="flex gap-2">
                                <span className="text-primary font-medium shrink-0">{index + 1}.</span>
                                <span className="text-foreground">{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                            Modified Small-Sided Games
                          </h4>
                          <p className="text-foreground">{week.modifiedGames}</p>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                            Reflection
                          </h4>
                          <p className="text-foreground">{week.reflection}</p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <h2 className="text-xl font-semibold">Weekly Units</h2>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Detailed weekly lesson plans will be available soon. In the meantime,
                  please download the activity cards to access teaching resources for this sport.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
