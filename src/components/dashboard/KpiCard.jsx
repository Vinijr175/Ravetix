"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function KpiCard({
  title,
  value,
  icon,
  trend,
  trendColor = "default",
}) {
  return (
    <Card className="border-outline-variant bg-surface-container transition-all hover:shadow-lg hover:border-primary">
      <CardContent className="p-6">

        <div className="flex items-center justify-between">

          <div className="rounded-xl bg-surface-container-high p-3">
            <span className="material-symbols-outlined text-primary">
              {icon}
            </span>
          </div>

          <Badge
            variant={trendColor === "green" ? "secondary" : "outline"}
          >
            {trend}
          </Badge>

        </div>

        <p className="mt-5 text-sm text-on-surface-variant">
          {title}
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          {value}
        </h2>

      </CardContent>
    </Card>
  );
}