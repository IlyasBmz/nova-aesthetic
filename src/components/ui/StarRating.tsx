import { Star } from "lucide-react";

export function StarRating({ rating, label }: { rating: number; label?: string }) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={label ?? `${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className="h-4 w-4 text-rose-deep"
          strokeWidth={1.5}
          fill={index < rating ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}
