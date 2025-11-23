import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ChevronRight } from "lucide-react";
import type { SportUnit } from "@shared/schema";
import { sportImages } from "@/lib/sportImages";

interface SportCardProps {
  sport: SportUnit;
}

export function SportCard({ sport }: SportCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all h-full flex flex-col">
      <div className="aspect-[4/3] bg-muted relative overflow-hidden">
        {(sport.imageUrl || sportImages[sport.slug]) ? (
          <img
            src={sport.imageUrl || sportImages[sport.slug]}
            alt={sport.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
            <span className="text-4xl font-bold text-primary/20">{sport.name[0]}</span>
          </div>
        )}
      </div>
      
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-xl leading-tight" data-testid={`text-sport-${sport.slug}`}>
            {sport.name}
          </h3>
          <Badge variant="secondary" className="shrink-0 text-xs">
            {sport.stage}
          </Badge>
        </div>
        {sport.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {sport.description}
          </p>
        )}
      </CardHeader>

      <CardFooter className="mt-auto flex flex-col gap-3 pt-4">
        <Link href={`/sport-units/${sport.slug}`} className="w-full">
          <Button className="w-full" data-testid={`button-view-${sport.slug}`}>
            View Units
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <a
          href={sport.activityCardsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          <Button
            variant="outline"
            className="w-full"
            data-testid={`button-download-${sport.slug}`}
          >
            <Download className="mr-2 h-4 w-4" />
            Activity Cards
          </Button>
        </a>
      </CardFooter>
    </Card>
  );
}
