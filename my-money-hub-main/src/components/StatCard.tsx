import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  variant: "income" | "expense" | "balance" | "budget";
  change?: string;
  changeType?: "up" | "down";
}

const variantClass: Record<string, string> = {
  income: "stat-card-income",
  expense: "stat-card-expense",
  balance: "stat-card-balance",
  budget: "stat-card-budget",
};

export function StatCard({ title, value, icon: Icon, variant, change, changeType }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={variantClass[variant]}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>
      <p className="text-2xl font-bold font-display">{value}</p>
      {change && (
        <p className={`text-xs mt-1 ${changeType === "up" ? "text-income" : "text-expense"}`}>
          {changeType === "up" ? "↑" : "↓"} {change} from last month
        </p>
      )}
    </motion.div>
  );
}
