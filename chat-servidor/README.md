# Servidor del chat

Recibe la pregunta desde la web, añade las fichas publicadas y la envía a NodeClub. La clave vive aquí como secreto.

[![Desplegar en Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/OcBSmith/salidas-doctorado/tree/main/chat-servidor)

- Variables: `WEB_URL`, `ORIGENES` y `MODELO` (`qwen4-35b-a3b` o `qwen3.8-27b`).
- Secretos: `NODECLUB_KEY` y `NODECLUB_URL`.
- Límites: 6 preguntas por minuto y persona, 25 por minuto en total.
- No guarda conversaciones.

Después de desplegar, escribe la dirección del servidor en `CHAT_URL`, en `chat.js`. Mientras esté vacía, el chat no aparece.
