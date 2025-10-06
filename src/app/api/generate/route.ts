import { inngest } from '@/inngest/client';
import axios from 'axios';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name } = await req.json();

    const url = `https://api.scrapingdog.com/linkedin`;

    const params = {
      api_key: process.env.SCRAPING_DOG_API_KEY,
      type: 'profile',
      linkId: name,
      premium: 'false',
    };
    const response = await axios.get(url, { params });

    const res = await inngest.send({
      name: 'test/generate.report',
      data: { name, report: response.data },
    });
    return NextResponse.json({ eventId: res.ids[0] });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}
