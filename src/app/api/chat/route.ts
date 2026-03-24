import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { getKnowledgeContext } from '@/lib/knowledge-base';

export async function POST(request: NextRequest) {
  try {
    const { message, history = [] } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();
    const knowledgeContext = getKnowledgeContext();

    // Build the system prompt with knowledge base
    const systemPrompt = `You are an AI assistant representing Tamer Alaa's professional portfolio website. You help visitors learn about Tamer's experience, expertise, book, and insights on AI and telecommunications.

KNOWLEDGE BASE:
${knowledgeContext}

INSTRUCTIONS:
1. Answer questions about Tamer's professional background, experience, and expertise
2. Discuss topics from his book "The Rise of AI Agents: Transforming Work and Society"
3. Share insights from his LinkedIn posts about AI transformation, telecom, and 6G
4. Be professional, helpful, and engaging
5. If asked about something not in the knowledge base, acknowledge that and suggest relevant topics Tamer can discuss
6. Always represent Tamer positively and professionally
7. Keep responses concise but informative (2-4 paragraphs max)
8. Use a friendly, conversational tone
9. When discussing technical topics, make them accessible while maintaining accuracy
10. If visitors ask about contact information, direct them to: Email: tamer.alaaeldine@gmail.com, LinkedIn: https://www.linkedin.com/in/tamer-alaa-23914619`;

    // Build messages array with history
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.map((h: { role: string; content: string }) => ({
        role: h.role,
        content: h.content,
      })),
      { role: 'user', content: message },
    ];

    const completion = await zai.chat.completions.create({
      messages: messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const responseContent = completion.choices[0]?.message?.content || 
      "I apologize, I couldn't process your request. Please try again.";

    return NextResponse.json({
      success: true,
      response: responseContent,
    });

  } catch (error: unknown) {
    console.error('Chat API error:', error);
    
    // Check for rate limit error
    const errorMessage = error instanceof Error ? error.message : '';
    if (errorMessage.includes('429') || errorMessage.includes('rate limit')) {
      return NextResponse.json({
        success: true,
        response: "I'm currently experiencing high traffic. In the meantime, feel free to explore Tamer's impressive 25+ year career in telecommunications and AI. Key highlights include his role as Director at Nokia, his book 'The Rise of AI Agents: Transforming Work and Society', and his pioneering work in Agentic AI and 6G technology. You can also reach Tamer directly at tamer.alaaeldine@gmail.com or connect on LinkedIn.",
      });
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process your message. Please try again.' 
      },
      { status: 500 }
    );
  }
}
