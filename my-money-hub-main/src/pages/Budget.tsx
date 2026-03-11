import { useState } from "react";
import { Target, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { getTotalExpenses, getExpensesByCategory, sampleBudget } from "@/lib/mock-data";
import { motion } from "framer-motion";

const fmt = (n: number) => "$" + n.toLocaleString();

export default function Budget() {
  const [budget, setBudget] = useState(sampleBudget);
  const [inputVal, setInputVal] = useState(budget.toString());
  const expenses = getTotalExpenses();
  const remaining = budget - expenses;
  const pct = Math.min(Math.round((expenses / budget) * 100), 100);
  const overBudget = expenses > budget;
  const expByCat = getExpensesByCategory();

  const handleSet = (e: React.FormEvent) => {
    e.preventDefault();
    setBudget(parseFloat(inputVal) || 0);
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Budget</h1>
        <p className="page-subtitle">Set and track your monthly budget</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Set budget */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
          <h3 className="font-semibold font-display mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" /> Set Monthly Budget
          </h3>
          <form onSubmit={handleSet} className="space-y-4">
            <div className="space-y-2">
              <Label>Budget Amount ($)</Label>
              <Input type="number" value={inputVal} onChange={e => setInputVal(e.target.value)} />
            </div>
            <Button type="submit" className="w-full">Update Budget</Button>
          </form>
        </motion.div>

        {/* Progress */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 glass-card p-6">
          <h3 className="font-semibold font-display mb-4">March 2026 Overview</h3>

          {overBudget && (
            <div className="flex items-center gap-2 bg-expense/10 text-expense rounded-lg px-4 py-3 mb-4 text-sm font-medium">
              <AlertTriangle className="h-5 w-5" />
              Warning: You have exceeded your monthly budget!
            </div>
          )}

          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Spent</span>
              <span className="font-semibold">{fmt(expenses)} / {fmt(budget)}</span>
            </div>
            <Progress value={pct} className="h-3" />
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center">
                <p className="text-2xl font-bold font-display">{fmt(budget)}</p>
                <p className="text-xs text-muted-foreground">Budget</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-expense">{fmt(expenses)}</p>
                <p className="text-xs text-muted-foreground">Spent</p>
              </div>
              <div className="text-center">
                <p className={`text-2xl font-bold font-display ${overBudget ? "text-expense" : "text-income"}`}>{fmt(Math.abs(remaining))}</p>
                <p className="text-xs text-muted-foreground">{overBudget ? "Over" : "Remaining"}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Category breakdown */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
        <h3 className="font-semibold font-display mb-4">Spending by Category</h3>
        <div className="space-y-3">
          {expByCat.map(({ category, amount }) => {
            const catPct = Math.round((amount / budget) * 100);
            return (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{category}</span>
                  <span className="font-medium">{fmt(amount)} ({catPct}%)</span>
                </div>
                <Progress value={catPct} className="h-2" />
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
