import { promises as fs } from "node:fs";
import path from "node:path";

export type LeadStatus = "new" | "contacted" | "converted" | "archived";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  interest: string;
  message: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

export async function readLeads(): Promise<Lead[]> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

export async function writeLeads(leads: Lead[]): Promise<void> {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export async function createLead(input: {
  name: string;
  phone: string;
  interest: string;
  message?: string;
  source?: string;
}): Promise<Lead> {
  const leads = await readLeads();
  const now = new Date().toISOString();
  const lead: Lead = {
    id: generateId(),
    name: input.name,
    phone: input.phone,
    interest: input.interest,
    message: input.message || "",
    source: input.source || "landing-page",
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
  leads.push(lead);
  await writeLeads(leads);
  return lead;
}

export async function updateLead(
  id: string,
  updates: Partial<Pick<Lead, "status">>
): Promise<Lead | null> {
  const leads = await readLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) return null;
  leads[index] = {
    ...leads[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await writeLeads(leads);
  return leads[index];
}

export async function deleteLead(id: string): Promise<boolean> {
  const leads = await readLeads();
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  await writeLeads(filtered);
  return true;
}
