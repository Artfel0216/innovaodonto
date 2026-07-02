"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Lead, LeadStatus } from "@/lib/lead-storage";

const statusLabels: Record<LeadStatus, string> = {
  new: "Novo",
  contacted: "Contactado",
  converted: "Convertido",
  archived: "Arquivado",
};

const statusColors: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-amber-100 text-amber-700",
  converted: "bg-teal-100 text-teal-700",
  archived: "bg-zinc-100 text-zinc-500",
};

export default function AdminPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<LeadStatus | "all">("all");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/leads");
        if (res.ok && !cancelled) {
          setLeads(await res.json());
        }
      } catch {
        /* ignore */
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function updateStatus(id: string, status: LeadStatus) {
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    refresh();
  }

  async function removeLead(id: string) {
    if (!confirm("Excluir este lead?")) return;
    await fetch(`/api/leads/${id}`, { method: "DELETE" });
    refresh();
  }

  function refresh() {
    fetch("/api/leads")
      .then((res) => res.ok && res.json())
      .then((data) => data && setLeads(data));
  }

  const filtered = filter === "all" ? leads : leads.filter((l) => l.status === filter);
  const counts = {
    all: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    converted: leads.filter((l) => l.status === "converted").length,
    archived: leads.filter((l) => l.status === "archived").length,
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-lg font-bold text-primary">
              Innova<span className="text-accent">Odonto</span>
            </Link>
            <span className="text-sm text-zinc-400">/ Admin</span>
          </div>
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-primary transition-colors"
          >
            ← Voltar ao site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-primary">
            Leads
            {!loading && (
              <span className="ml-2 text-sm font-normal text-zinc-400">
                ({leads.length} total)
              </span>
            )}
          </h1>

          <div className="flex gap-2 flex-wrap">
            {(["all", "new", "contacted", "converted", "archived"] as const).map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  filter === key
                    ? "bg-primary text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {key === "all" ? "Todos" : statusLabels[key]} ({counts[key]})
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="text-zinc-400 text-sm">Carregando...</p>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="mx-auto mb-4 text-zinc-300"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
            <p className="text-zinc-500 text-sm">Nenhum lead encontrado.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((lead) => (
              <div
                key={lead.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-primary">{lead.name}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${statusColors[lead.status]}`}
                      >
                        {statusLabels[lead.status]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500">
                      <span>{lead.phone}</span>
                      <span className="text-accent font-medium">{lead.interest}</span>
                      <span>{new Date(lead.createdAt).toLocaleString("pt-BR")}</span>
                    </div>
                    {lead.message && (
                      <p className="mt-2 text-sm text-zinc-400 bg-zinc-50 rounded-lg p-3">
                        {lead.message}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-1 shrink-0">
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value as LeadStatus)}
                      className="rounded-lg border border-zinc-200 px-2 py-1.5 text-xs outline-none"
                    >
                      {(
                        ["new", "contacted", "converted", "archived"] as LeadStatus[]
                      ).map((s) => (
                        <option key={s} value={s}>
                          {statusLabels[s]}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeLead(lead.id)}
                      className="rounded-lg border border-zinc-200 px-2 py-1.5 text-xs text-red-500 hover:bg-red-50 transition-colors"
                      title="Excluir"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
