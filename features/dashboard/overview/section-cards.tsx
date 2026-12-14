"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const sectionCards = [
  {
    title: "Visitors On-Site",
    value: "42",
  },
  {
    title: "Expected Arrivals",
    value: "19",
  },
  {
    title: "Avg. Visit Duration",
    value: "48m",
  },
  {
    title: "Watchlist & Overstays",
    value: "2",
  },
];

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-4 @5xl/main:grid-cols-4">
      {sectionCards.map((item) => (
        <Card
          className="bg-muted/80 dark:bg-card border ring-0"
          key={item.title}
        >
          <CardHeader>
            <CardDescription>{item.title}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {item.value}
            </CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
