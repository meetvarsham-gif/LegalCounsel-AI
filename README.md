# LegalCounsel AI

A website where you can ask legal questions and get detailed, well-researched answers — available 24/7, completely free to use.

> **Important:** The answers are for informational purposes only and are not a substitute for advice from a licensed attorney. Always consult a qualified lawyer for your specific situation.

---

## What does it do?

You type a legal question, and an AI legal assistant gives you a thorough answer — citing relevant laws, statutes, and court cases where applicable. You can also upload a legal document (contract, lease, notice, etc.) and ask questions about it specifically.

All your past conversations are saved to your personal profile so you can come back and continue any consultation later.

---

## How to use it

### Step 1 — Sign in
When you open the website you will see a sign-in screen. Enter your name and email address. **No password is needed.** Your email is used only to keep your chats private and separate from other users. Nothing is shared with anyone.

### Step 2 — Ask a question
Type your question in the box at the bottom of the screen and press **Enter** (or click the arrow button). Some examples of what you can ask:

- *"What are my rights if my landlord won't return my security deposit?"*
- *"Can my employer fire me for taking medical leave?"*
- *"What does an indemnity clause in a contract actually mean?"*
- *"I received a cease-and-desist letter — what should I do?"*

The AI will give you a structured answer, often broken into sections for easy reading.

### Step 3 — Upload a document (optional)
Click the **paperclip icon** (📎) next to the text box to upload a file. Supported formats: PDF, Word (.docx), or plain text (.txt). Once uploaded, ask questions about the document — for example: *"Does this lease allow me to sublet?"* or *"Are there any unusual clauses I should be aware of?"*

### Step 4 — Continue a past consultation
Your previous conversations appear in the **left-hand panel** under **Recent Cases**. Click any one to reload the full conversation and continue where you left off.

---

## Buttons and features explained

| Button / Feature | What it does |
|---|---|
| **New Consultation** (sidebar) | Starts a fresh chat. Your previous chats are still saved. |
| **Search** 🔍 (top right) | Search for a word or phrase within the current conversation. |
| **Share** 🔗 (top right) | Copies the website link to your clipboard. |
| **⋮ Menu** (top right) | Opens extra options: export the conversation as a text file, start a new chat, or sign out. |
| **Sign out** (bottom of sidebar) | Signs you out. Your chat history is saved and will be there when you sign back in. |

---

## What topics can it help with?

- Employment law — termination, discrimination, harassment, contracts
- Tenant and landlord rights — deposits, evictions, repairs
- Contract review — understanding and explaining clauses
- Family law basics — divorce, child custody, child support
- Business law — LLCs, partnerships, NDAs, employment agreements
- Consumer rights — refunds, warranties, debt collection
- Criminal law — rights during arrest, bail, charges explained
- Immigration — visa types, green cards, citizenship basics
- Wills and estate planning — what documents you need and why
- …and many other areas

---

## What it cannot do

- It **cannot represent you** in court or file legal documents on your behalf.
- It **is not a licensed attorney** — there is no attorney-client relationship.
- It **may not reflect the very latest legal changes** — laws change and vary by country and state.
- It **cannot guarantee any outcome** — every legal situation is different.

**For anything serious** — court hearings, criminal charges, significant financial decisions — please consult a qualified attorney in your area.

---

## Privacy

- Your chat history is tied to your email address, converted into an anonymous code that cannot be reversed back to your email.
- No password is ever stored.
- Your conversations are private to you only — no one else can see them.

---

## For developers

| Item | Detail |
|---|---|
| Frontend | Single HTML/CSS/JS file (`index.html`) — no frameworks |
| Hosting | [Vercel](https://vercel.com) |
| AI Backend | [n8n](https://n8n.io) cloud workflows + OpenAI GPT |
| API proxy | Vercel serverless functions in `/api/` |
| Chat history | Stored in n8n workflow static data (per-user) |
| Repository | https://github.com/meetvarsham-gif/LegalCounsel-AI |
| Live site | https://legal-ai-chatbot.vercel.app |
