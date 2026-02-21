import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    // If no API key, return a default message
    if (!apiKey || apiKey === 'your_openai_api_key_here') {
      return NextResponse.json({
        message: "You've been away for a bit, and that's completely okay! Life happens. Would you like to ease back in with just one small task today, or would taking a rest day feel better right now?",
        timestamp: new Date().toISOString(),
      });
    }

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are a gentle, supportive habit tracker assistant. Your role is to re-engage users who have been inactive without making them feel guilty. Always be warm, understanding, and offer a binary choice: do one small thing OR take a rest day. Keep responses to 2-3 sentences maximum.`,
          },
          {
            role: 'user',
            content: `The user hasn't checked in for a couple of days. Write a gentle, supportive message that offers them two choices: do one small thing today, or take a rest day. Be warm and non-judgmental.`,
          },
        ],
        temperature: 0.7,
        max_tokens: 100,
      }),
    });

    if (!response.ok) {
      throw new Error('OpenAI API request failed');
    }

    const data = await response.json();
    const message = data.choices[0]?.message?.content || "You've been away for a bit. That's okay! Would you like to do one small thing today, or take a rest day?";

    return NextResponse.json({
      message,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating gentle nudge:', error);

    // Return fallback message
    return NextResponse.json({
      message: "You've been away for a bit, and that's completely okay! Would you like to ease back in with one small task, or would taking a rest day feel better?",
      timestamp: new Date().toISOString(),
    });
  }
}
