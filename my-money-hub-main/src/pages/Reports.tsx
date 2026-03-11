import { Download, FileText, Code, FolderTree } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Pie, Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from "chart.js";
import { transactions, monthlyData, getExpensesByCategory, getTotalIncome, getTotalExpenses, getBalance, mysqlSchema, phpApiRoutes, folderStructure } from "@/lib/mock-data";
import { useState } from "react";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const fmt = (n: number) => "$" + n.toLocaleString();

export default function Reports() {
  const expByCat = getExpensesByCategory();
  const [showSchema, setShowSchema] = useState(false);
  const [showRoutes, setShowRoutes] = useState(false);
  const [showFolder, setShowFolder] = useState(false);

  const catColors = ["hsl(38,92%,50%)", "hsl(280,65%,60%)", "hsl(217,91%,60%)", "hsl(340,75%,55%)", "hsl(30,80%,55%)", "hsl(200,60%,50%)"];

  const pieData = {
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

  const exportCSV = () => {
    const header = "ID,Description,Category,Date,Type,Amount\n";
    const rows = transactions.map(t => `${t.id},${t.description},${t.category},${t.date},${t.type},${t.amount}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 page-header">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Visualize your financial data</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportCSV}><Download className="h-4 w-4 mr-2" /> Export CSV</Button>
          <Button variant="outline" onClick={() => window.print()}><FileText className="h-4 w-4 mr-2" /> Print PDF</Button>
        </div>
      </div>

      {/* Monthly Summary */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6">
        <h3 className="font-semibold font-display mb-4">Monthly Summary — March 2026</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold font-display text-income">{fmt(getTotalIncome())}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Income</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold font-display text-expense">{fmt(getTotalExpenses())}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Expenses</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold font-display text-info">{fmt(getBalance())}</p>
            <p className="text-xs text-muted-foreground mt-1">Net Balance</p>
          </div>
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <h3 className="font-semibold font-display mb-4">Expense Distribution</h3>
          <div className="h-72 flex items-center justify-center">
            <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } } }} />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6">
          <h3 className="font-semibold font-display mb-4">Income vs Expenses (6 months)</h3>
          <div className="h-72">
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "top" } }, scales: { y: { beginAtZero: true } } }} />
          </div>
        </motion.div>
      </div>

      {/* All Transactions Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="font-semibold font-display">All Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Description</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Category</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Type</th>
                <th className="text-right px-6 py-3 font-medium text-muted-foreground">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} className="border-t hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-3 font-medium">{tx.description}</td>
                  <td className="px-6 py-3 text-muted-foreground">{tx.category}</td>
                  <td className="px-6 py-3 text-muted-foreground">{tx.date}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${tx.type === "income" ? "bg-income/10 text-income" : "bg-expense/10 text-expense"}`}>{tx.type}</span>
                  </td>
                  <td className={`px-6 py-3 text-right font-semibold ${tx.type === "income" ? "text-income" : "text-expense"}`}>
                    {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Backend Reference */}
      <div className="space-y-4">
        <h3 className="font-semibold font-display text-lg">Backend Reference (PHP / MySQL)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onClick={() => setShowSchema(!showSchema)} className="glass-card p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors text-left">
            <Code className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium text-sm">MySQL Schema</p>
              <p className="text-xs text-muted-foreground">Database table definitions</p>
            </div>
          </button>
          <button onClick={() => setShowRoutes(!showRoutes)} className="glass-card p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors text-left">
            <FileText className="h-5 w-5 text-info" />
            <div>
              <p className="font-medium text-sm">API Routes</p>
              <p className="text-xs text-muted-foreground">PHP endpoint structure</p>
            </div>
          </button>
          <button onClick={() => setShowFolder(!showFolder)} className="glass-card p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors text-left">
            <FolderTree className="h-5 w-5 text-warning" />
            <div>
              <p className="font-medium text-sm">Folder Structure</p>
              <p className="text-xs text-muted-foreground">Project organization</p>
            </div>
          </button>
        </div>

        <AnimatePresence>
          {showSchema && <CodeBlock title="MySQL Schema" code={mysqlSchema} />}
          {showRoutes && <CodeBlock title="PHP API Routes" code={phpApiRoutes} />}
          {showFolder && <CodeBlock title="Folder Structure" code={folderStructure} />}
        </AnimatePresence>
      </div>
    </div>
  );
}


function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="glass-card overflow-hidden">
      <div className="p-4 border-b bg-muted/30">
        <h4 className="font-medium text-sm">{title}</h4>
      </div>
      <pre className="p-4 text-xs overflow-x-auto font-mono text-muted-foreground whitespace-pre">{code.trim()}</pre>
    </motion.div>
  );
}
