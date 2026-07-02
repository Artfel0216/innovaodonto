import { NextResponse } from "next/server";
import { createLead, readLeads } from "@/lib/lead-storage";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, interest, message } = body;

    if (!name || !phone || !interest) {
      return NextResponse.json(
        { error: "Nome, telefone e interesse são obrigatórios." },
        { status: 400 }
      );
    }

    const lead = await createLead({ name, phone, interest, message });
    return NextResponse.json(lead, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao criar lead." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = await readLeads();
    return NextResponse.json(leads);
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao listar leads." },
      { status: 500 }
    );
  }
}
