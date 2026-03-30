import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  const { prompt } = await req.json();
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ output: 'API key not configured.' });
  try {
    const res = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], max_tokens: 1200, temperature: 0.7 })
    });
    const data = await res.json();
    return NextResponse.json({ output: data.choices?.[0]?.message?.content || 'No output.' });
  } catch { return NextResponse.json({ output: 'Error calling API.' }); }
}
