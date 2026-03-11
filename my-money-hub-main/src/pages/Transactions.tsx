import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { transactions as initialTx, categories, type Transaction } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";

const fmt = (n: number) => "$" + n.toLocaleString();

export default function Transactions() {
  const [txList, setTxList] = useState<Transaction[]>(initialTx);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ amount: "", category: "", date: "", description: "", type: "expense" as "income" | "expense" });
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");

  const filtered = filter === "all" ? txList : txList.filter(t => t.type === filter);

  const resetForm = () => {
    setForm({ amount: "", category: "", date: "", description: "", type: "expense" });
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      setTxList(txList.map(t => t.id === editId ? { ...t, ...form, amount: parseFloat(form.amount) } : t));
    } else {
      setTxList([...txList, { id: Date.now().toString(), ...form, amount: parseFloat(form.amount) }]);
    }
    resetForm();
  };

  const handleEdit = (tx: Transaction) => {
    setForm({ amount: tx.amount.toString(), category: tx.category, date: tx.date, description: tx.description, type: tx.type });
    setEditId(tx.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => setTxList(txList.filter(t => t.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">Manage your income & expenses</p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-2" /> Add Transaction
        </Button>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold font-display">{editId ? "Edit" : "New"} Transaction</h3>
              <button onClick={resetForm}><X className="h-5 w-5 text-muted-foreground" /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" placeholder="0.00" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {categories.map(c => <SelectItem key={c.id} value={c.name}>{c.icon} {c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={v => setForm({ ...form, type: v as "income" | "expense" })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button type="submit" className="w-full">{editId ? "Update" : "Add"} Transaction</Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter */}
      <div className="flex gap-2">
        {(["all", "income", "expense"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Description</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Category</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-left px-6 py-3 font-medium text-muted-foreground">Type</th>
                <th className="text-right px-6 py-3 font-medium text-muted-foreground">Amount</th>
                <th className="text-right px-6 py-3 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(tx => (
                <tr key={tx.id} className="border-t hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-3 font-medium">{tx.description}</td>
                  <td className="px-6 py-3 text-muted-foreground">{tx.category}</td>
                  <td className="px-6 py-3 text-muted-foreground">{tx.date}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${tx.type === "income" ? "bg-income/10 text-income" : "bg-expense/10 text-expense"}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className={`px-6 py-3 text-right font-semibold ${tx.type === "income" ? "text-income" : "text-expense"}`}>
                    {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button onClick={() => handleEdit(tx)} className="p-1 hover:bg-muted rounded mr-1"><Pencil className="h-4 w-4 text-muted-foreground" /></button>
                    <button onClick={() => handleDelete(tx.id)} className="p-1 hover:bg-muted rounded"><Trash2 className="h-4 w-4 text-expense" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
