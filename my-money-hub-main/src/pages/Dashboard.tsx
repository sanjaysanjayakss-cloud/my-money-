import { TrendingUp, TrendingDown, Wallet, Target } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { getTotalIncome, getTotalExpenses, getBalance, sampleBudget, transactions, getExpensesByCategory, monthlyData } from "@/lib/mock-data";
import { Bar, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from "chart.js";
import { motion } from "framer-motion";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const fmt = (n: number) => "$" + n.toLocaleString();

export default function Dashboard() {
  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const balance = getBalance();
  const budgetUsed = Math.round((expenses / sampleBudget) * 100);
  const expByCat = getExpensesByCategory();

  const catColors = ["hsl(38,92%,50%)", "hsl(280,65%,60%)", "hsl(217,91%,60%)", "hsl(340,75%,55%)", "hsl(30,80%,55%)", "hsl(200,60%,50%)"];

  const doughnutData = {
    labels: expByCat.map(e => e.category),
    datasets: [{
      data: expByCat.map(e => e.amount),
      backgroundColor: catColors.slice(0, expByCat.length),
      borderWidth: 0,
    }],
  };

  const barData = {
    labels: monthlyData.map(m => m.month),
    datasets: [
      { label: "Income", data: monthlyData.map(m => m.income), backgroundColor: "hsl(160,84%,39%)", borderRadius: 6 },
      { label: "Expenses", data: monthlyData.map(m => m.expenses), backgroundColor: "hsl(0,72%,51%)", borderRadius: 6 },
    ],
  };

  const barOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" as const } },
    scales: { y: { beginAtZero: true, grid: { color: "hsl(220,13%,90%)" } }, x: { grid: { display: false } } },
  };

  const recentTx = [...transactions].reverse().slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Your financial overview for March 2026</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Income" value={fmt(income)} icon={TrendingUp} variant="income" change="12%" changeType="up" />
        <StatCard title="Total Expenses" value={fmt(expenses)} icon={TrendingDown} variant="expense" change="5%" changeType="down" />
        <StatCard title="Balance" value={fmt(balance)} icon={Wallet} variant="balance" />
        <StatCard title="Budget Used" value={`${budgetUsed}%`} icon={Target} variant="budget" change={`${fmt(sampleBudget - expenses)} remaining`} changeType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-card p-6">
          <h3 className="font-semibold font-display mb-4">Income vs Expenses</h3>
          <div className="h-72">
            <Bar data={barData} options={barOpts} />
          </div>
        </motion.div>

        {/* Doughnut */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card p-6">
          <h3 className="font-semibold font-display mb-4">Expenses by Category</h3>
          <div className="h-72 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } } }} />
          </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="font-semibold font-display">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Description</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Category</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-right px-6 py-3 font-medium text-muted-foreground">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTx.map(tx => (
                <tr key={tx.id} className="border-t hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-3 font-medium">{tx.description}</td>
                  <td className="px-6 py-3 text-muted-foreground">{tx.category}</td>
                  <td className="px-6 py-3 text-muted-foreground">{tx.date}</td>
                  <td className={`px-6 py-3 text-right font-semibold ${tx.type === "income" ? "text-income" : "text-expense"}`}>
                    {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
