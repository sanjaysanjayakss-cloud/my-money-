import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categories as initialCats, type Category } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";

export default function Categories() {
  const [cats, setCats] = useState<Category[]>(initialCats);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", icon: "", color: "" });

  const resetForm = () => { setForm({ name: "", icon: "", color: "" }); setEditId(null); setShowForm(false); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      setCats(cats.map(c => c.id === editId ? { ...c, ...form } : c));
    } else {
      setCats([...cats, { id: Date.now().toString(), ...form }]);
    }
    resetForm();
  };

  const handleEdit = (c: Category) => {
    setForm({ name: c.name, icon: c.icon, color: c.color });
    setEditId(c.id);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 page-header">
        <div>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Organize your transactions</p>
        </div>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus className="h-4 w-4 mr-2" /> Add Category
        </Button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold font-display">{editId ? "Edit" : "New"} Category</h3>
              <button onClick={resetForm}><X className="h-5 w-5 text-muted-foreground" /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input placeholder="e.g. Food" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Icon (emoji)</Label>
                <Input placeholder="🍔" value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} />
              </div>
              <div className="flex items-end">
                <Button type="submit" className="w-full">{editId ? "Update" : "Add"}</Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {cats.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-5 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{c.icon}</span>
              <span className="font-medium">{c.name}</span>
            </div>
            <div className="flex gap-1">
              <button onClick={() => handleEdit(c)} className="p-1.5 hover:bg-muted rounded"><Pencil className="h-4 w-4 text-muted-foreground" /></button>
              <button onClick={() => setCats(cats.filter(x => x.id !== c.id))} className="p-1.5 hover:bg-muted rounded"><Trash2 className="h-4 w-4 text-expense" /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
