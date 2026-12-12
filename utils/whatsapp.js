/**
 * Aviso por WhatsApp al dueño vía CallMeBot (HTTPS, gratis).
 * Se activa solo si CALLMEBOT_PHONE y CALLMEBOT_APIKEY están definidos.
 */
function whatsappConfigured() {
  return !!(process.env.CALLMEBOT_PHONE && process.env.CALLMEBOT_APIKEY);
}

async function sendWhatsApp(text) {
  const params = new URLSearchParams({
    phone:  process.env.CALLMEBOT_PHONE.trim(),
    text,
    apikey: process.env.CALLMEBOT_APIKEY.trim()
  });
  const res = await fetch(`https://api.callmebot.com/whatsapp.php?${params}`);
  const body = await res.text();
  if (!res.ok) throw new Error(`CallMeBot ${res.status}: ${body.slice(0, 200)}`);
  return body;
}

module.exports = { sendWhatsApp, whatsappConfigured };
