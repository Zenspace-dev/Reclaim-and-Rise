# Reclaim-and-Rise-Coaching

Paragraph about the business

- **Live Site:** [Reclaim-and-Rise](Link)
- **Repo:** [Repo link]https://zenspace-dev.github.io/Reclaim-and-Rise/

## About

Paragraph Theme

- A chatbot helper that answers questions about the service

## How the chatbot works
1. The user asks a question and clicks **Ask** 
2.`script.js` sends the question and system prompt to the **proxy-key** server on Render. 
3. The *proxy-key* adds my Gemini key and asks Gemini.
4. The answer comes back and shows in the message area.

> My API key is not in my repo. It lives only on Render

## System Prompt
- Answers **only** questions about Reclaim and Rise Coaching. 
- It uses only the facts I gave it so it never makes up responses.
- It politely says No to anything else.

## My Challenges

| Challenge | What it does | Where the code is |
| --- | --- | --- |
| G | Dark mode button to toggle between modes | `Header and script.js` |
| H | Keeps the AI conversation in the chat-box | Event Listeners at the bottom on `script.js`|

## Built with

- HTML
- Tailwind css
- Javascript (`fetch`, `async/await`)
- My proxy-key server on Render + Gemini

## What I learned

How to keep an API key out of my code using proxy server.
How to give my chatbot rules, using a system prompt.

=======
# Reclaim-and-Rise


