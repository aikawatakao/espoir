import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { reviewContent, rating, authorName } = body;

        if (!reviewContent) {
            return NextResponse.json({ error: "Review content is required" }, { status: 400 });
        }

        // Mock AI generation
        // In a real app, this would call OpenAI or Gemini API
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate latency

        let reply = "";
        if (rating >= 4) {
            reply = `${authorName || 'お客様'}、\n\nこの度はご来店いただき、また高評価をいただきありがとうございます！\n「${reviewContent.substring(0, 20)}${reviewContent.length > 20 ? '...' : ''}」とのお言葉、スタッフ一同大変励みになります。\nまたのご来店を心よりお待ちしております。\n\n店長`;
        } else if (rating <= 2) {
            reply = `${authorName || 'お客様'}、\n\nこの度はご来店いただきありがとうございます。\nまた、不快な思いをさせてしまい申し訳ございません。\nいただいたご意見「${reviewContent.substring(0, 20)}${reviewContent.length > 20 ? '...' : ''}」を真摯に受け止め、改善に努めてまいります。\n貴重なご意見ありがとうございました。\n\n店長`;
        } else {
            reply = `${authorName || 'お客様'}、\n\nこの度はご来店いただきありがとうございます。\n「${reviewContent.substring(0, 20)}${reviewContent.length > 20 ? '...' : ''}」とのご感想、ありがとうございます。\n今後もより良いサービスを提供できるよう精進してまいります。\nまたのご来店をお待ちしております。\n\n店長`;
        }

        return NextResponse.json({ reply });
    } catch (error) {
        console.error("Failed to generate AI reply:", error);
        return NextResponse.json({ error: "Failed to generate reply" }, { status: 500 });
    }
}
