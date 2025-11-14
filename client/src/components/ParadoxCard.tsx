
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ImageOff } from "lucide-react";
import type { Paradox, Category } from "@shared/schema";

interface ParadoxCardProps {
  paradox: Paradox & { category?: Category };
}

export function ParadoxCard({ paradox }: ParadoxCardProps) {
  return (
    <Card className="group overflow-hidden border-primary/20 hover:border-primary/40 transition-all hover:-translate-y-1 hover-elevate" data-testid={`card-paradox-${paradox.id}`}>
      <div className="block">
        {/* صورة كاريكاتيرية */}
        <div className="relative h-48 bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden">
          {paradox.illustrationUrl ? (
            <img 
              src={paradox.illustrationUrl} 
              alt={paradox.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageOff className="h-16 w-16 text-primary/30" />
            </div>
          )}
          
          {/* Category Badge - متراكب على الصورة */}
          {paradox.category && (
            <div className="absolute top-3 right-3">
              <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-background/80 border-primary/30 text-primary">
                {paradox.category.name}
              </Badge>
            </div>
          )}
        </div>

        <Link href={`/paradox/${paradox.slug}`}>
          <a className="block p-6">
            {/* Title */}
            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {paradox.title}
            </h3>

            {/* Subtitle/Description */}
            {paradox.subtitle && (
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                {paradox.subtitle}
              </p>
            )}

            {/* Action Button */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-primary/10">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-primary hover:text-primary-foreground group-hover:bg-primary/10"
                data-testid={`button-view-${paradox.id}`}
              >
                <span>اكتشف التناقض</span>
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
              
              {paradox.intensity && (
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 w-4 rounded-full ${
                        i < (paradox.intensity || 0) ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </a>
        </Link>
      </div>
    </Card>
  );
}
