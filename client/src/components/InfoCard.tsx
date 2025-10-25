import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  testId?: string;
}

export default function InfoCard({ icon: Icon, title, children, testId }: InfoCardProps) {
  return (
    <Card className="p-6 md:p-8 h-full" data-testid={testId}>
      <div className="flex items-start gap-3 mb-4">
        <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground">
          {title}
        </h3>
      </div>
      <div className="text-foreground leading-relaxed space-y-2">
        {children}
      </div>
    </Card>
  );
}
