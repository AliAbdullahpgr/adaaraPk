import { cn } from "~/lib/utils";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  description?: string;
  className?: string;
  color?: "emerald" | "gold" | "purple" | "red" | "gray";
}

const colorStyles = {
  emerald: {
    bg: "bg-emerald/10",
    text: "text-emerald",
    gradient: "from-emerald/5",
  },
  gold: {
    bg: "bg-gold/10",
    text: "text-gold",
    gradient: "from-gold/5",
  },
  purple: {
    bg: "bg-purple-500/10",
    text: "text-purple-500",
    gradient: "from-purple-500/5",
  },
  red: {
    bg: "bg-red-500/10",
    text: "text-red-500",
    gradient: "from-red-500/5",
  },
  gray: {
    bg: "bg-charcoal/10",
    text: "text-charcoal-500",
    gradient: "from-charcoal/5",
  },
};

export function StatsCard({
  title,
  value,
  icon,
  description,
  className,
  color = "emerald",
}: StatsCardProps) {
  const styles = colorStyles[color];

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-charcoal/5 p-6 shadow-sm hover:shadow-md transition-shadow duration-300",
        `bg-gradient-to-br ${styles.gradient} to-transparent`,
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-charcoal-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-charcoal">{value}</p>
          {description && (
            <p className="mt-1 text-sm text-charcoal-400">{description}</p>
          )}
        </div>
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl",
          styles.bg,
          styles.text
        )}>
          {icon}
        </div>
      </div>
    </div>
  );
}
