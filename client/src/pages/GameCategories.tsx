import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GameCategoryCard } from "@/components/GameCategoryCard";
import { SearchBar } from "@/components/SearchBar";
import { LoadingSpinner, CardSkeleton } from "@/components/LoadingSpinner";
import { EmptyState } from "@/components/EmptyState";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import type { GameCategory } from "@shared/schema";

export default function GameCategories() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories, isLoading } = useQuery<GameCategory[]>({
    queryKey: ["/api/game-categories"],
  });

  const filteredCategories = useMemo(() => {
    if (!categories) return [];
    if (!searchQuery.trim()) return categories;
    
    const query = searchQuery.toLowerCase();
    return categories.filter(category =>
      category.name.toLowerCase().includes(query) ||
      category.description?.toLowerCase().includes(query)
    );
  }, [categories, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Game Category Units" }]} />
          
          <div className="mb-8 space-y-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                Game Category Units
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Early Stage 1 and Stage 1 game-based learning activities organized into categories.
                Explore movement exploration games, net and court games, territorial games, striking and fielding games, and target games.
              </p>
            </div>

            <div className="max-w-md">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search game categories..."
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[...Array(5)].map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : filteredCategories.length === 0 ? (
            <EmptyState
              title={searchQuery ? "No categories found" : "No categories available"}
              description={
                searchQuery
                  ? `No game categories match "${searchQuery}". Try a different search term.`
                  : "Game categories are currently being loaded. Please check back later."
              }
              actionLabel={searchQuery ? "Clear search" : undefined}
              actionHref={searchQuery ? "/game-categories" : undefined}
            />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {filteredCategories.map((category) => (
                <GameCategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}

          {!isLoading && filteredCategories.length > 0 && (
            <div className="mt-8 text-center text-sm text-muted-foreground">
              Showing {filteredCategories.length} {filteredCategories.length === 1 ? 'category' : 'categories'}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
