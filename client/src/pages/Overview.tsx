import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Clock, Users, Trophy, Calendar, FileText, Star } from "lucide-react";
import type { OverviewContent } from "@shared/schema";

export default function Overview() {
  const { data: overviewSections, isLoading } = useQuery<OverviewContent[]>({
    queryKey: ["/api/overview"],
  });

  const sportCharacteristics = [
    {
      icon: Calendar,
      title: "Seasons",
      description: "5-week programs including practice, competitive games, and a finals series",
    },
    {
      icon: Users,
      title: "Affiliation",
      description: "Students are members of teams throughout the season",
    },
    {
      icon: Trophy,
      title: "Formal Competition",
      description: "Structured competitions interspersed with practice sessions",
    },
    {
      icon: Star,
      title: "Culminating Event",
      description: "Gala-day finals to celebrate and determine winning teams",
    },
    {
      icon: FileText,
      title: "Record Keeping",
      description: "Tracking scores and progress throughout the season",
    },
    {
      icon: Users,
      title: "Festivity",
      description: "Celebrating teams and creating a sense of belonging",
    },
  ];

  const sessionStructure = [
    { phase: "Fast Start", duration: "10 minutes", description: "Engage in moderate to vigorous physical activity" },
    { phase: "Skill Development", duration: "20 minutes", description: "Practice skills through game-based activities" },
    { phase: "Modified Games", duration: "30 minutes", description: "Apply skills in small-sided game situations" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-b from-primary/5 to-background py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: "Overview" }]} />

            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                Overview of Sport Education Teaching Resource
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Supporting schools in providing 150 minutes of planned moderate to vigorous physical
                activity per week for all years K-10, including a minimum of 60 minutes of sport per
                week for Years 3-6.
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-6">Major Characteristics of Sport</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The Sport Education teaching resource has been written based on the major characteristics
                of sport, creating an authentic sport experience for students.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sportCharacteristics.map((characteristic) => (
                  <Card key={characteristic.title} className="overflow-hidden">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-3">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 shrink-0">
                        <characteristic.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg">{characteristic.title}</h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{characteristic.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Session Structure</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Each session has been created to ensure students participate in a minimum of 60 minutes
                of school sport each week. The recommended session structure is:
              </p>

              <Card className="overflow-hidden">
                <div className="divide-y">
                  {sessionStructure.map((phase, index) => (
                    <div key={index} className="p-6 flex gap-6 items-start">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 shrink-0">
                        <Clock className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{phase.phase}</h3>
                          <span className="text-sm font-medium text-primary">{phase.duration}</span>
                        </div>
                        <p className="text-muted-foreground">{phase.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="mt-6 p-6 bg-muted/30 rounded-lg">
                <h4 className="font-semibold mb-2">Total Session Duration</h4>
                <p className="text-sm text-muted-foreground">
                  60 minutes minimum per week for Years 3-6, as per curriculum requirements.
                  Sessions can be extended based on school organization and needs.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Implementation Flexibility</h2>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Customizable Organization</h4>
                      <p className="text-sm text-muted-foreground">
                        Schools can implement units in any order and run multiple sports simultaneously
                        to ensure equipment availability and meet organizational needs.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Flexible Staff Ratios</h4>
                      <p className="text-sm text-muted-foreground">
                        Units are designed for two teachers or one teacher and one SLSO per group of 35-40 students.
                        Schools may adapt activities and timings based on available staff.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Activity Circuit Modifications</h4>
                      <p className="text-sm text-muted-foreground">
                        The number and timing of skill development games can be adjusted to suit your
                        school's context and equipment availability.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {isLoading ? (
              <LoadingSpinner text="Loading additional content..." />
            ) : (
              overviewSections && overviewSections.length > 0 && (
                <section>
                  {overviewSections.map((section) => (
                    <div key={section.id} className="mb-8">
                      <h3 className="text-xl font-semibold mb-3">{section.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-3">{section.content}</p>
                      {section.bulletPoints && section.bulletPoints.length > 0 && (
                        <ul className="space-y-2 ml-6">
                          {section.bulletPoints.map((point, index) => (
                            <li key={index} className="text-muted-foreground list-disc">
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>
              )
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
