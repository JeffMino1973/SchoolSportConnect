import { Link } from "wouter";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface GameCategoryCardProps {
  category: {
    id: string;
    slug: string;
    name: string;
    description: string;
    stage?: string;
    imageUrl?: string;
  };
}

export function GameCategoryCard({ category }: GameCategoryCardProps) {
  return (
    <Link href={`/game-categories/${category.slug}`}>
      <Card className="overflow-hidden hover-elevate transition-all h-full group cursor-pointer">
        <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 relative overflow-hidden">
          {category.imageUrl ? (
            <img
              src={category.imageUrl}
              alt={category.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl font-bold text-primary/15">{category.name[0]}</span>
            </div>
          )}
        </div>
        
        <CardHeader>
          {category.stage && (
            <Badge 
              variant="outline" 
              className="mb-2 w-fit text-xs"
              data-testid={`badge-stage-${category.slug}`}
            >
              {category.stage}
            </Badge>
          )}
          <h3
            className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors"
            data-testid={`text-category-${category.slug}`}
          >
            {category.name}
          </h3>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {category.description}
          </p>
          <div className="flex items-center text-sm font-medium text-primary">
            View Activities
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
