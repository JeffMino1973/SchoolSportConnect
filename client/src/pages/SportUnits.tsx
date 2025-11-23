import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SportCard } from "@/components/SportCard";
import { SearchBar } from "@/components/SearchBar";
import { LoadingSpinner, CardSkeleton } from "@/components/LoadingSpinner";
import { EmptyState } from "@/components/EmptyState";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import type { SportUnit } from "@shared/schema";

export default function SportUnits() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: sports, isLoading } = useQuery<SportUnit[]>({
    queryKey: ["/api/sports"],
  });

  const filteredSports = useMemo(() => {
    if (!sports) return [];
    if (!searchQuery.trim()) return sports;
    
    const query = searchQuery.toLowerCase();
    return sports.filter(sport =>
      sport.name.toLowerCase().includes(query) ||
      sport.description?.toLowerCase().includes(query)
    );
  }, [sports, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Sport Specific Units" }]} />
          
          <div className="mb-8 space-y-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                Sport Specific Units
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Stage 2 and Stage 3 sport-specific teaching units. Each unit contains 5 weeks of
                structured lessons with fast starts, skill development games, and modified small-sided games.
              </p>
            </div>

            <div className="max-w-md">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search sports..."
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : filteredSports.length === 0 ? (
            <EmptyState
              title={searchQuery ? "No sports found" : "No sports available"}
              description={
                searchQuery
                  ? `No sports match "${searchQuery}". Try a different search term.`
                  : "Sport units are currently being loaded. Please check back later."
              }
              actionLabel={searchQuery ? "Clear search" : undefined}
              actionHref={searchQuery ? "/sport-units" : undefined}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSports.map((sport) => (
                <SportCard key={sport.id} sport={sport} />
              ))}
            </div>
          )}

          {!isLoading && filteredSports.length > 0 && (
            <div className="mt-8 text-center text-sm text-muted-foreground">
              Showing {filteredSports.length} {filteredSports.length === 1 ? 'sport' : 'sports'}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
