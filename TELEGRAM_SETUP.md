# Telegram Bot Production Setup Guide

## Prerequisites

1. **Telegram Bot Token**: Create a bot via [@BotFather](https://t.me/BotFather) and get your token
2. **Chat ID(s)**: Get your Telegram Chat ID(s) where notifications should be sent

## Environment Variables

Set these environment variables in your production deployment:

```
TELEGRAM_BOT_TOKEN=your_bot_token_here:your_secret_hash
TELEGRAM_CHAT_ID=your_chat_id_or_chat_ids
```

### TELEGRAM_BOT_TOKEN
- Format: `<bot_id>:<secret_hash>` (provided by BotFather)
- Example: `123456789:ABCdefGHIjklmnoPQRstuvWXYZ_1a2b3c4d5e`
- This is **sensitive** - keep it secret and never commit to version control

### TELEGRAM_CHAT_ID
- Can be a single chat ID: `-123456789` or `987654321`
- Can be multiple chat IDs (comma-separated): `-123456789, 987654321, -111222333`
- Negative numbers indicate group chats, positive numbers indicate user chats
- Get your chat ID by:
  1. Message your bot with any text
  2. Visit `https://api.telegram.org/bot{TOKEN}/getUpdates`
  3. Look for `"chat":{"id":<your_id>}` in the response

## Finding Your Chat ID

### Option 1: Using BotFather
1. Send `/getid` to the bot (if it has this command)
2. The bot will respond with your Chat ID

### Option 2: Using Telegram API
1. Message your bot with any text
2. Visit: `https://api.telegram.org/bot{YOUR_BOT_TOKEN}/getUpdates`
3. Look for the `chat` object with an `id` field

### Option 3: Using a Test Bot
1. Forward a message to [@userinfobot](https://t.me/userinfobot)
2. It will return your Chat ID

## Production Deployment

### Vercel
1. Go to Project Settings → Environment Variables
2. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`
3. Deploy

### Docker / Self-Hosted
1. Set environment variables before running:
   ```bash
   export TELEGRAM_BOT_TOKEN="your_token"
   export TELEGRAM_CHAT_ID="your_chat_id"
   docker run ... (your deployment command)
   ```

## Testing & Debugging

### Debug Endpoint
A debug endpoint is available at `POST /api/telegram/debug`

```bash
# Development (no auth)
curl -X POST http://localhost:3000/api/telegram/debug \
  -H "Content-Type: application/json" \
  -d '{"testMessage": true}'

# Production (requires secret)
curl -X POST https://yourapp.com/api/telegram/debug \
  -H "Content-Type: application/json" \
  -H "x-debug-secret: your-debug-secret" \
  -d '{"testMessage": true}'
```

To enable debug endpoint in production, set:
```
TELEGRAM_DEBUG_SECRET=your_secret_key
```

### Response Format
```json
{
  "success": true,
  "config": {
    "botToken": "***",
    "chatIds": ["-123456789"],
    "isConfigured": true,
    "errors": []
  },
  "message": "Test message sent successfully"
}
```

## Common Issues & Solutions

### ❌ "Telegram not configured"
**Problem**: Environment variables are not set correctly
**Solution**:
1. Verify `TELEGRAM_BOT_TOKEN` is set: `echo $TELEGRAM_BOT_TOKEN`
2. Verify `TELEGRAM_CHAT_ID` is set: `echo $TELEGRAM_CHAT_ID`
3. Check format matches: `<id>:<hash>` for token, numeric for chat ID

### ❌ "Telegram API error 404"
**Problem**: Bot token is invalid or bot doesn't exist
**Solution**:
1. Verify the token with BotFather
2. Regenerate the token if needed
3. Check for typos or extra whitespace

### ❌ "Telegram API error 403"
**Problem**: Bot is blocked by the chat or doesn't have permission
**Solution**:
1. Make sure the bot is added to the chat
2. Ensure the chat ID is correct
3. Check bot permissions in group settings

### ❌ "Telegram error: chat_not_found"
**Problem**: Chat ID doesn't exist or is formatted incorrectly
**Solution**:
1. Verify the chat ID (should be numeric, may start with -)
2. Ensure the bot is part of the chat
3. Re-confirm the chat ID using the test methods above

### ❌ Notifications not being sent
**Problem**: Messages are being sent but not arriving
**Solution**:
1. Use the debug endpoint to check configuration
2. Check server logs for error messages
3. Verify bot has proper permissions
4. Make sure messages aren't being rate-limited (Telegram has limits)

## Monitoring & Logging

The application logs telegram status at startup:
- ✅ `Telegram bot configured: X chat(s)` - All good
- ❌ `Telegram bot NOT configured` - Check environment variables and errors listed

All errors are logged to console/server logs with format:
```
Telegram: Failed to send to X/Y chat(s)
  Chat <id>: <error message>
```

## Security Best Practices

1. **Never** commit bot tokens to version control
2. **Never** log bot tokens (they're masked in logs)
3. Use environment variables in all environments
4. Rotate tokens if they're ever exposed
5. Use separate bots for development and production
6. Restrict debug endpoint with secret tokens in production

## Multiple Chat Destinations

You can send notifications to multiple chats by providing comma-separated chat IDs:

```
TELEGRAM_CHAT_ID="-123456789, 987654321, -111222333"
```

The bot will attempt to send messages to all chats and log any failures.

## Additional Resources

- [Telegram Bot API Documentation](https://core.telegram.org/bots/api)
- [BotFather Documentation](https://core.telegram.org/bots#botfather)
- [Chat ID Information](https://stackoverflow.com/questions/31078710/how-to-get-telegram-chat-id-for-a-specific-user)
