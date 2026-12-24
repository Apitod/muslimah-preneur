const MAINTENANCE = true;

const maintenanceHtml = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex,nofollow">
<title>Pendaftaran Ditutup — Muslimah Preneur</title>
<style>
  :root{--cream:#EFEDE3;--maroon:#4A1521;--olive:#56582C;--wood:#EBD6B7}
  *{box-sizing:border-box}
  body{
    margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;
    font-family:Georgia,'Times New Roman',serif;color:var(--maroon);
    background:radial-gradient(ellipse at 50% 0%,rgba(235,214,183,.8),transparent 65%),var(--cream);
  }
  .card{
    width:100%;max-width:560px;text-align:center;
    background:#FAF9F4;border:1px solid #DAD6C6;border-radius:8px;
    padding:clamp(32px,7vw,56px) clamp(24px,6vw,44px);
    box-shadow:0 24px 70px rgba(74,21,33,.12);
  }
  .logo{width:190px;max-width:70%;height:auto;margin:0 auto 26px;display:block}
  .kicker{
    font-family:Arial,sans-serif;font-size:11px;letter-spacing:.22em;
    text-transform:uppercase;color:var(--olive);margin:0 0 10px;
  }
  h1{font-size:clamp(28px,6vw,42px);font-weight:400;line-height:1.15;margin:0 0 14px}
  p{font-family:Arial,sans-serif;font-size:15px;line-height:1.7;color:#5f5a4c;margin:0 auto;max-width:42ch}
  .line{width:54px;height:1px;background:var(--wood);margin:22px auto}
  .small{font-size:12px;color:#777}
  .ticket-box{margin-top:24px}
  .ticket-title{font-size:14px;margin-bottom:12px;color:#5f5a4c}
  .ticket-form{display:flex;gap:8px;max-width:430px;margin:0 auto}
  .ticket-form input{
    flex:1;min-width:0;padding:11px 15px;border:1px solid #D6D0BF;border-radius:999px;
    background:#fff;color:var(--maroon);font-family:Arial,sans-serif;font-size:13px;outline:none;
  }
  .ticket-form input:focus{border-color:var(--maroon);box-shadow:0 0 0 2px rgba(74,21,33,.12)}
  .ticket-form input::placeholder{color:#9a9486}
  .ticket-form button{
    flex:none;padding:11px 20px;border:0;border-radius:999px;background:var(--maroon);
    color:#FAF9F4;font-family:Arial,sans-serif;font-size:13px;font-weight:700;cursor:pointer;
    transition:background .2s ease;
  }
  .ticket-form button:hover{background:#35101a}
  .ticket-hint{font-size:11.5px;color:#8a8478;margin-top:8px}
  .contact{margin-top:22px;padding-top:22px;border-top:1px solid #E4DFD0}
  .contact p{font-size:14px}
  .contact-label{margin-bottom:6px;color:#5f5a4c}
  .contact-number strong{color:var(--maroon);font-weight:700}
  .wa-btn{
    display:inline-flex;align-items:center;justify-content:center;gap:9px;
    margin-top:14px;padding:12px 24px;border-radius:999px;
    background:var(--maroon);color:#FAF9F4;text-decoration:none;
    font-family:Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:.02em;
    transition:background .2s ease,transform .2s ease;
  }
  .wa-btn:hover{background:#35101a;transform:translateY(-1px)}
  .wa-btn svg{width:18px;height:18px;flex:none}
  @media (max-width:420px){
    .ticket-form{flex-direction:column}
    .ticket-form button{width:100%}
  }
</style>
</head>
<body>
  <main class="card">
    <img class="logo" src="/assets/logo.webp" alt="MQ Aaminah">
    <p class="kicker">Muslimah Preneur</p>
    <h1>Pendaftaran Ditutup</h1>
    <div class="line"></div>
    <p>Pendaftaran peserta Muslimah Preneur sudah ditutup. Terima kasih atas antusiasme dan partisipasi Anda.</p>
    <p class="small">Terima kasih atas pengertiannya.</p>
    <div class="ticket-box">
      <p class="ticket-title">Sudah terdaftar? Unduh tiket Anda:</p>
      <form class="ticket-form" id="ticketForm">
        <input type="text" id="ticketLink" placeholder="Tempel link tiket dari WhatsApp" aria-label="Tempel link tiket dari WhatsApp" autocomplete="off">
        <button type="submit">Download Tiket</button>
      </form>
      <p class="ticket-hint">Salin tautan tiket yang dikirim panitia melalui WhatsApp, lalu tempel di sini.</p>
    </div>
    <div class="contact">
      <p class="contact-label">Butuh bantuan atau informasi lebih lanjut? Hubungi panitia:</p>
      <p class="contact-number"><strong>+62 895-8010-73774</strong></p>
      <a class="wa-btn" href="https://wa.me/62895801073774" target="_blank" rel="noopener noreferrer" aria-label="Hubungi panitia via WhatsApp di +62 895-8010-73774">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.56 2 2.1 6.46 2.1 11.94c0 1.75.46 3.46 1.33 4.97L2 22l5.2-1.37a9.9 9.9 0 0 0 4.84 1.24h.01c5.48 0 9.94-4.46 9.94-9.94A9.9 9.9 0 0 0 12.04 2Zm0 18.1h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.09.81.83-3.01-.2-.31a8.1 8.1 0 0 1-1.25-4.32c0-4.5 3.67-8.17 8.18-8.17 2.18 0 4.23.85 5.77 2.39a8.12 8.12 0 0 1 2.4 5.78c0 4.5-3.67 8.16-8.15 8.16Zm4.48-6.11c-.25-.12-1.45-.71-1.67-.79-.23-.08-.39-.12-.55.12-.16.25-.63.79-.77.95-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.36-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28Z"/></svg>
        Chat via WhatsApp
      </a>
    </div>
  </main>
  <script>
  (function () {
    var form = document.getElementById('ticketForm');
    var input = document.getElementById('ticketLink');
    if (!form || !input) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var raw = input.value.trim();
      if (!raw) { input.focus(); return; }
      var token = '';
      var match = raw.match(/[?&]token=([^&\\s]+)/i);
      if (match) {
        try { token = decodeURIComponent(match[1]); } catch (err) { token = match[1]; }
      } else if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw)) {
        token = raw;
      }
      if (!token) {
        input.setCustomValidity('Tempel link tiket yang lengkap dari WhatsApp.');
        input.reportValidity();
        return;
      }
      window.location.href = '/tiket?token=' + encodeURIComponent(token);
    });
    input.addEventListener('input', function () { input.setCustomValidity(''); });
  })();
  </script>
</body>
</html>`;

export default function middleware(request) {
  if (!MAINTENANCE) return;

  const { pathname } = new URL(request.url);
  const allowed =
    pathname === '/admin' ||
    pathname === '/admin/' ||
    pathname === '/admin.html' ||
    pathname === '/supabase-config.js' ||
    pathname === '/tiket' ||
    pathname === '/tiket/' ||
    pathname === '/tiket.html' ||
    pathname === '/api/ticket' ||
    pathname === '/api/ticket/' ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/css/') ||
    pathname.startsWith('/js/');

  if (allowed) return;

  if (pathname.startsWith('/api/')) {
    return new Response(JSON.stringify({ ok: false, error: 'Website sementara ditutup.' }), {
      status: 503,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'retry-after': '3600',
        'x-robots-tag': 'noindex, nofollow'
      }
    });
  }

  return new Response(maintenanceHtml, {
    status: 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'retry-after': '3600',
      'x-robots-tag': 'noindex, nofollow'
    }
  });
}
