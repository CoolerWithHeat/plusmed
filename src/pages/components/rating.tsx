import { Star } from "lucide-react";
import React from "react";

export function Rating() {
    const [indexRating, setIndexRating] = React.useState<number>(0);
    const max = 5;
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: max }).map((_, i) => (
                <Star
                    key={i}
                    size={30}
                    onClick={() => setIndexRating(i)}
                    className={`cursor-pointer ${indexRating >= i || indexRating === max ? "fill-primary text-primary" : "fill-veil text-accent"}`}
                />
            ))}
        </div>
    );
}
