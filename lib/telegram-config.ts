/**
 * Telegram Configuration Validator
 * Validates and provides diagnostics for Telegram bot setup in production
 */

export interface TelegramConfig {
  botToken: string;
  chatIds: string[];
  isConfigured: boolean;
  errors: string[];
}

export function validateTelegramConfig(): TelegramConfig {
  const errors: string[] = [];
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim() || "";
  const chatIdStr = process.env.TELEGRAM_CHAT_ID?.trim() || "";

  if (!botToken) {
    errors.push("TELEGRAM_BOT_TOKEN is not set");
  } else if (botToken.length < 10) {
    errors.push("TELEGRAM_BOT_TOKEN appears to be invalid (too short)");
  } else if (!botToken.includes(":")) {
    errors.push(
      "TELEGRAM_BOT_TOKEN format appears invalid (should contain colon separator)",
    );
  }

  const chatIds = chatIdStr
    .split(",")
    .map((id) => id.trim())
    .filter((id) => id.length > 0);

  if (chatIds.length === 0) {
    errors.push("TELEGRAM_CHAT_ID is not set or empty");
  } else {
    chatIds.forEach((chatId, index) => {
      if (!/^-?\d+$/.test(chatId)) {
        errors.push(
          `TELEGRAM_CHAT_ID[${index}] appears invalid: "${chatId}" (should be numeric or start with -)`,
        );
      }
    });
  }

  const isConfigured = errors.length === 0;

  if (!isConfigured && process.env.NODE_ENV === "production") {
    console.error("⚠️  TELEGRAM BOT CONFIGURATION ERROR (Production):");
    errors.forEach((err) => console.error(`   - ${err}`));
  }

  return {
    botToken,
    chatIds,
    isConfigured,
    errors,
  };
}

export function getConfigStatus(): string {
  const config = validateTelegramConfig();
  if (!config.isConfigured) {
    return `Telegram not configured: ${config.errors.join(", ")}`;
  }
  return `Telegram configured for ${config.chatIds.length} chat(s)`;
}
