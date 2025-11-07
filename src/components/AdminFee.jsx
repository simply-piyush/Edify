"use client";
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "@/supabase-client";
import { Edit, Save, Check, X } from "lucide-react";
import { Header } from "./Header";
import Border from "./border";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const SEM_FIELDS = [
  "sem1",
  "sem2",
  "sem3",
  "sem4",
  "sem5",
  "sem6",
  "sem7",
  "sem8",
];

export function AdminFee() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [editingRoll, setEditingRoll] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchRows = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("fee")
      .select(
        "roll, name, email, sem1, sem2, sem3, sem4, sem5, sem6, sem7, sem8"
      )
      .order("roll", { ascending: true });

    if (error) {
      console.error("Fetch error:", error);
      setMessage({
        type: "error",
        text: error.message || "Failed to fetch data.",
      });
      setRows([]);
    } else {
      setRows(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        (r.name || "").toLowerCase().includes(q) ||
        (r.email || "").toLowerCase().includes(q) ||
        String(r.roll || "").includes(q)
    );
  }, [rows, query]);

  const handleEditClick = (row) => {
    if (editingRoll === row.roll) {
      setEditingRoll(null);
      setEditValues((s) => {
        const copy = { ...s };
        delete copy[row.roll];
        return copy;
      });
      return;
    }

    setEditingRoll(row.roll);
    setEditValues((s) => ({
      ...s,
      [row.roll]: SEM_FIELDS.reduce((acc, f) => {
        acc[f] = row[f] ?? false;
        return acc;
      }, {}),
    }));
    setMessage(null);
  };

  const handleChange = (roll, field, value) => {
    setEditValues((s) => ({
      ...s,
      [roll]: { ...(s[roll] || {}), [field]: value },
    }));
  };

  const handleSave = async (row) => {
    const roll = row.roll;
    const drafts = editValues[roll];
    if (!drafts) return;

    const payload = {};
    SEM_FIELDS.forEach((f) => {
      const newVal = drafts[f];
      const origVal = row[f];
      if (newVal !== origVal) payload[f] = newVal;
    });

    if (Object.keys(payload).length === 0) {
      setMessage({ type: "info", text: "No changes to save." });
      setEditingRoll(null);
      setTimeout(() => setMessage(null), 1600);
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from("fee")
      .update(payload)
      .eq("roll", roll);

    setSaving(false);

    if (error) {
      console.error("Update error:", error);
      setMessage({ type: "error", text: `Save failed: ${error.message}` });
    } else {
      await fetchRows();
      setEditingRoll(null);
      setEditValues((s) => {
        const copy = { ...s };
        delete copy[roll];
        return copy;
      });
      setMessage({ type: "success", text: "Saved successfully." });
    }
    setTimeout(() => setMessage(null), 2000);
  };

  const showValue = (v) => (v === true ? <Check size={18}/> : v === false ? <X size={18}/> : "—");

  return (
    <Border>
      <Header />
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-semibold text-slate-900">Fee Status</h1>

          <div className="flex items-center gap-3">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, roll or email..."
              className="w-72 text-sm"
            />
            <Button
              onClick={fetchRows}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              Refresh
            </Button>
          </div>
        </div>

        <div className="bg-white  shadow overflow-auto">
          <Table>
            <TableHeader >
              <TableRow>
                <TableHead className="text-left">Name</TableHead>
                <TableHead className="text-left">Roll</TableHead>
                <TableHead className="hidden md:table-cell text-left">
                  Email
                </TableHead>
                {SEM_FIELDS.map((s) => (
                  <TableHead key={s} className="text-center">
                    {s.toUpperCase()}
                  </TableHead>
                ))}
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={12} className="text-center py-6">
                    Loading…
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={12} className="text-center py-6">
                    No students found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((r) => {
                  const isEditing = editingRoll === r.roll;
                  const draft = editValues[r.roll] || {};
                  return (
                    <TableRow
                      key={r.roll}
                      className="border-t hover:bg-yellow-50"
                    >
                      <TableCell className="max-w-xs">{r.name}</TableCell>
                      <TableCell>{r.roll}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-slate-500">
                        {r.email}
                      </TableCell>

                      {SEM_FIELDS.map((f) => (
                        <TableCell key={f} className="text-center">
                          {isEditing ? (
                            <Checkbox
                              checked={draft[f] === true}
                              onCheckedChange={() =>
                                handleChange(r.roll, f, !draft[f])
                              }
                              className="accent-purple-600"
                            />
                          ) : (
                            <span className="flex justify-center items-center text-sm text-slate-700">
                              {showValue(r[f])}
                            </span>
                          )}
                        </TableCell>
                      ))}

                      <TableCell className="text-center">
                        {isEditing ? (
                          <Button
                            onClick={() => handleSave(r)}
                            disabled={saving}
                            className="bg-yellow-300 hover:bg-yellow-400 text-black flex items-center gap-2"
                          >
                            <Save size={14} />
                            {saving ? "Saving..." : "Save"}
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            onClick={() => handleEditClick(r)}
                            className="flex items-center gap-2 text-slate-700"
                          >
                            <Edit size={14} /> Edit
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {message && (
          <div className="fixed bottom-5 right-5 bg-white/90 border border-[#d6ccff] text-[#5a3ee8] px-4 py-3 rounded-xl shadow-lg animate-fade-in">
            {message.text}
          </div>
        )}
      </div>
    </Border>
  );
}
