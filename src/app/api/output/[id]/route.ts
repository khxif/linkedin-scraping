import { getRunOutput } from '@/lib/utils';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const run = await getRunOutput(id);
  console.log(run.output);

  return NextResponse.json({ output: run.output, status: run.status });
}
