# Self-Hosted n8n Workflows for Dynamic Translator

Ye 3 ready-to-import workflows aapke self-hosted n8n (Docker / `npx n8n`) ke liye hain:

1. **`1-daily-lead-finder.json`** — Roz subah 9 baje HackerNews aur Reddit par `"translation API"` / `"i18n"` se jude naye posts dhoondh kar aapke Telegram par bhejta hai, taaki aap real users se connect kar sakein.
2. **`2-auto-seo-blog-and-social.json`** — Har 3 din mein Gemini Free API se developer-focused SEO blog likhwa kar Dev.to par draft save karta hai (aap isme apni site ka `/blog` endpoint bhi jod sakte hain).
3. **`3-api-key-onboarding-alert.json`** — Jab koi user `KeyGenerator` se API key banaye, toh webhook ke through aapko Telegram alert aur user ko Welcome Email bhejta hai.

## Kaise Use Karein
1. Apna self-hosted n8n start karein (`npx n8n` ya Docker).
2. n8n UI mein **Workflows -> Import from File** par click karke teeno `.json` files import karein.
3. Apne credentials/keys daalein:
   - `YOUR_TELEGRAM_CHAT_ID` (aur Telegram Bot credential)
   - `YOUR_GEMINI_API_KEY` (Google AI Studio se free)
   - `YOUR_DEVTO_API_KEY` (Dev.to Settings -> Extensions se)
4. Workflows ko **Active** toggle kar dein.
