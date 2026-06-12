import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const db = prisma as any;

  const task = await db.task.update({
    where: { id: Number(id) },
    data: body,
    include: { assignee: true },
  });

  return NextResponse.json(task);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = prisma as any;

  await db.task.delete({
    where: { id: Number(id) },
  });

  return new Response(null, { status: 204 });
}