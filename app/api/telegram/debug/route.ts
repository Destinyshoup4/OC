import { NextRequest, NextResponse } from "next/server";
import { validateTelegramConfig } from "@/lib/telegram-config";
import { telegramService } from "@/lib/telegram";

/**
 * DEBUG ENDPOINT - Test telegram bot configuration
 * This endpoint can be used to verify telegram bot setup is working
 * Only available in development or with correct secret
 * 
 * Usage: POST /api/telegram/debug
 * Body: { "testMessage": true }
 * 
 * Response: { success: boolean, config: TelegramConfig, message?: string }
 */

export async function POST(request: NextRequest) {
  try {
    // Verify this is a safe endpoint (basic auth via header or env check)
    const debugSecret = request.headers.get("x-debug-secret");
    const envSecret = process.env.TELEGRAM_DEBUG_SECRET;

    // Allow in development or with correct secret
    if (
      process.env.NODE_ENV === "production" &&
      (!envSecret || debugSecret !== envSecret)
    ) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    const { testMessage } = await request.json();
    const config = validateTelegramConfig();

    if (!config.isConfigured) {
      return NextResponse.json({
        success: false,
        config: {
          botToken: config.botToken ? "***" : "NOT SET",
          chatIds: config.chatIds,
          isConfigured: false,
          errors: config.errors,
        },
        message: "Telegram bot not properly configured",
      });
    }

    if (testMessage) {
      // Send a test message
      await (telegramService as any).sendMessage(
        `🧪 <b>Telegram Bot Test Message</b>\n\nThis is a test message from the debug endpoint.\n\n<code>Timestamp: ${new Date().toISOString()}</code>`
      );
    }

    return NextResponse.json({
      success: true,
      config: {
        botToken: config.botToken ? "***" : "NOT SET",
        chatIds: config.chatIds,
        isConfigured: true,
        errors: [],
      },
      message: testMessage
        ? "Test message sent successfully"
        : "Configuration is valid",
    });
  } catch (error) {
    console.error("Debug endpoint error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
