import { NextResponse } from 'next/server';

export async function GET() {
    // Mock redirect to Google OAuth
    // In a real app, this would redirect to Google's OAuth 2.0 endpoint
    // For MVP, we just simulate a successful login redirecting back to dashboard
    return NextResponse.redirect(new URL('/dashboard', 'http://localhost:3000'));
}
