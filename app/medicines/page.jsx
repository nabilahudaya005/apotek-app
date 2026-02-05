"use client";

import { useEffect, useState } from "react";

const emptyForm = {
  id: null,
  code: "",
  name: "",
  category: "",
  price: "",
  stock: "",
  expired_date: "",
};

export default function MedicinesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add");
  const [form, setForm] = useState(emptyForm);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/medicines?page=1&limit=50&q=", {
      cache: "no-store",
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(json.message || "Gagal load medicines");
      return setLoading(false);
    }

    setItems(json.data || []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function openAdd() {
    setMode("add");
    setForm(emptyForm);
    setOpen(true);
  }

  function openEdit(item) {
    setMode("edit");
    setForm({
      id: item.id, // ✅ INI KUNCI UTAMA
      code: item.code || "",
      name: item.name || "",
      category: item.category || "",
      price: String(item.price ?? ""),
      stock: String(item.stock ?? ""),
      expired_date: item.expired_date
        ? String(item.expired_date).slice(0, 10)
        : "",
    });
    setOpen(true);
  }

  async function save(e) {
    e.preventDefault();

    if (!form.code || !form.name) {
      return alert("Kode & Nama wajib diisi");
    }

    const payload = {
      code: form.code,
      name: form.name,
      category: form.category,
      price: Number(form.price || 0),
      stock: Number(form.stock || 0),
      expired_date: form.expired_date || null,
    };

    const res =
      mode === "add"
        ? await fetch("/api/medicines", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch(`/api/medicines/${form.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            cache: "no-store",
          });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) return alert(json.message || "Gagal simpan");

    setOpen(false);
    setForm(emptyForm);
    load();
  }

  async function handleDelete(id) {
    if (!confirm("Yakin hapus obat ini?")) return;

    const res = await fetch(`/api/medicines/${id}`, {
      method: "DELETE",
      cache: "no-store",
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) return alert(json.message || "Gagal hapus");

    load();
  }

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">Data Obat</h1>
          <button
            onClick={openAdd}
            className="rounded bg-emerald-600 px-4 py-2 text-white">
            + Tambah Obat
          </button>
        </div>

        <table className="w-full border bg-white text-slate-800">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              {[
                "Kode",
                "Nama",
                "Kategori",
                "Harga",
                "Stok",
                "Expired",
                "Aksi",
              ].map((h) => (
                <th key={h} className="border p-2">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((x) => (
              <tr key={x.id}>
                <td className="border p-2">{x.code}</td>
                <td className="border p-2">{x.name}</td>
                <td className="border p-2">{x.category}</td>
                <td className="border p-2">Rp {x.price}</td>
                <td className="border p-2">{x.stock}</td>
                <td className="border p-2">
                  {x.expired_date ? String(x.expired_date).slice(0, 10) : "-"}
                </td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => openEdit(x)}
                    className="rounded bg-sky-600 px-3 py-1 text-white">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(x.id)}
                    className="rounded bg-red-600 px-3 py-1 text-white">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {open && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <form
              onSubmit={save}
              className="w-[420px] rounded bg-white p-4 space-y-2">
              <h2 className="font-bold text-slate-800">
                {mode === "add" ? "Tambah" : "Edit"} Obat
              </h2>

              {[
                ["Kode", "code"],
                ["Nama", "name"],
                ["Kategori", "category"],
              ].map(([label, key]) => (
                <input
                  key={key}
                  placeholder={label}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full border p-2 text-slate-800 placeholder:text-slate-400 focus:text-slate-900 outline-none"
                />
              ))}

              <input
                type="number"
                placeholder="Harga"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full border p-2 text-slate-800"
              />

              <input
                type="number"
                placeholder="Stok"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full border p-2 text-slate-800"
              />

              <input
                type="date"
                value={form.expired_date}
                onChange={(e) =>
                  setForm({ ...form, expired_date: e.target.value })
                }
                className="w-full border p-2 text-slate-800"
              />

              <div className="flex gap-2 pt-2">
                <button className="rounded bg-emerald-600 px-3 py-1 text-white">
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded border px-3 py-1 text-slate-800">
                  Batal
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
