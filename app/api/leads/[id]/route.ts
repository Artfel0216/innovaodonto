import { NextResponse } from "next/server";
import { updateLead, deleteLead } from "@/lib/lead-storage";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const lead = await updateLead(id, body);
    if (!lead) {
      return NextResponse.json(
        { error: "Lead não encontrado." },
        { status: 404 }
      );
    }
    return NextResponse.json(lead);
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao atualizar lead." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = await deleteLead(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Lead não encontrado." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erro interno ao deletar lead." },
      { status: 500 }
    );
  }
}
