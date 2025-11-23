import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookOpen, GraduationCap } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ProfessionalLearningResource } from "@shared/schema";

export default function Resources() {
  const { data: resources, isLoading } = useQuery<ProfessionalLearningResource[]>({
    queryKey: ["/api/resources"],
  });

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "e-learning":
        return GraduationCap;
      case "course":
        return BookOpen;
      default:
        return ExternalLink;
    }
  };

  const getResourceBadge = (type: string) => {
    const labels = {
      "e-learning": "E-Learning",
      "course": "Course",
      "external-link": "External Resource",
    };
    return labels[type as keyof typeof labels] || "Resource";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-b from-primary/5 to-background py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: "Professional Learning Resources" }]} />

            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                Professional Learning Opportunities
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Enhance your knowledge and skills in delivering engaging, inclusive sport and physical
                activity programs through these professional learning opportunities.
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {isLoading ? (
            <LoadingSpinner text="Loading resources..." />
          ) : resources && resources.length > 0 ? (
            <div className="max-w-4xl mx-auto space-y-6">
              {resources.map((resource) => {
                const Icon = getResourceIcon(resource.type);
                return (
                  <Card key={resource.id} className="overflow-hidden hover-elevate transition-all">
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 shrink-0">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="font-semibold text-lg leading-tight">
                            {resource.title}
                          </h3>
                          <Badge variant="secondary" className="shrink-0">
                            {getResourceBadge(resource.type)}
                          </Badge>
                        </div>
                        {resource.provider && (
                          <p className="text-sm text-muted-foreground">
                            Provider: {resource.provider}
                          </p>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {resource.description}
                      </p>
                      
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          className="w-full sm:w-auto"
                          data-testid={`button-resource-${resource.id}`}
                        >
                          Access Resource
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">No Resources Available</h2>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Professional learning resources are currently being updated.
                    Please check back later or visit the School Sport Unit website for more information.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="max-w-4xl mx-auto mt-12 p-6 bg-muted/30 rounded-lg">
            <h3 className="font-semibold mb-3">Additional Resources</h3>
            <p className="text-sm text-muted-foreground mb-4">
              The activities used throughout the School sport teacher resource have been adapted from the
              Sport Australia Playing for Life activity cards and companion books.
            </p>
            <a
              href="https://www.sportaus.gov.au/p4l"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline inline-flex items-center gap-1"
            >
              Visit Sport Australia Playing for Life
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="max-w-4xl mx-auto mt-6 text-xs text-muted-foreground italic">
            <p>
              <strong>Disclaimer:</strong> These links are provided with the intention of increasing the
              information available to you. The NSW Department of Education has no control over linked websites,
              and is not responsible for the views, opinions, standards or information expressed on linked websites.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
