import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CategoryCardProps {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  imageUrl?: string;
  testId: string;
}

export function CategoryCard({ title, subtitle, description, href, imageUrl, testId }: CategoryCardProps) {
  return (
    <Link href={href}>
      <Card className="overflow-hidden hover-elevate transition-all h-full group cursor-pointer">
        <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
          {imageUrl ? (
            <>
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-6xl font-bold text-primary/10">{title[0]}</div>
            </div>
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="space-y-2 backdrop-blur-sm bg-background/60 rounded-lg p-4 w-full">
              <div className="text-xs font-medium text-primary uppercase tracking-wider">
                {subtitle}
              </div>
              <h3 className="text-2xl font-bold text-foreground">{title}</h3>
            </div>
          </div>
        </div>
        <div className="p-6">
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {description}
          </p>
          <Button variant="ghost" className="w-full group-hover:bg-secondary" data-testid={testId}>
            Explore Units
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </Card>
    </Link>
  );
}
