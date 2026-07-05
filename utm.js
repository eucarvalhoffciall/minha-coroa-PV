<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <script>
    window.pixelId = "6802f69799d0a23c1947cfa0";
    var a = document.createElement("script");
    a.setAttribute("async", "");
    a.setAttribute("defer", "");
    a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
    document.head.appendChild(a);
  </script>
  <script src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck data-utmify-prevent-subids async defer></script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Minha Coroa — onde o charme da maturidade encontra o desejo da juventude.">
  <meta property="og:title" content="Minha Coroa — Conexões que valem a pena">
  <meta property="og:description" content="Cadastre-se gratuitamente e encontre seu match hoje.">
  <meta property="og:type" content="website">
  <link rel="icon" href="logoCoroa.png" type="image/png">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <title>Minha Coroa — Conexões que valem a pena</title>
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

    html, body { height: 100%; }

    body {
      font-family: 'Poppins', sans-serif;
      background: #0d0010;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 20px;
      overflow: hidden;
      position: relative;
      color: white;
    }

    /* partículas de fundo */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background:
        radial-gradient(ellipse 80% 60% at 50% 0%, rgba(185,65,255,0.18) 0%, transparent 70%),
        radial-gradient(ellipse 50% 40% at 80% 80%, rgba(255,100,197,0.12) 0%, transparent 60%),
        radial-gradient(ellipse 40% 30% at 10% 70%, rgba(131,25,193,0.15) 0%, transparent 60%);
      pointer-events: none;
      z-index: 0;
    }

    /* grade sutil */
    body::after {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(185,65,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(185,65,255,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
      z-index: 0;
    }

    .card {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 360px;
      width: 100%;
      animation: fadeUp 0.7s ease forwards;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .logo-wrap {
      position: relative;
      display: inline-block;
      margin-bottom: 20px;
    }

    .logo-wrap img { width: 90px; filter: drop-shadow(0 0 18px rgba(185,65,255,0.7)); }

    .logo-wrap::after {
      content: '';
      position: absolute;
      bottom: -8px; left: 50%;
      transform: translateX(-50%);
      width: 60px; height: 2px;
      background: linear-gradient(90deg, transparent, #b941ff, transparent);
      border-radius: 2px;
    }

    .badge {
      display: inline-block;
      background: rgba(185,65,255,0.15);
      border: 1px solid rgba(185,65,255,0.35);
      color: #d580ff;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 4px 14px;
      border-radius: 999px;
      margin-bottom: 14px;
    }

    h1 {
      font-size: 26px;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 12px;
      color: #fff;
    }

    h1 span {
      background: linear-gradient(90deg, #d580ff, #ff64c5);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    p.descricao {
      font-size: 14px;
      color: rgba(255,255,255,0.55);
      line-height: 1.7;
      margin-bottom: 28px;
      padding: 0 8px;
    }

    .btn-cadastrar {
      display: block;
      width: 100%;
      background: linear-gradient(135deg, #9320d4, #c940f0, #ff64c5);
      background-size: 200% 200%;
      animation: gradShift 3s ease infinite;
      color: white;
      padding: 15px 0;
      border: none;
      border-radius: 14px;
      font-weight: 700;
      font-size: 17px;
      cursor: pointer;
      font-family: 'Poppins', sans-serif;
      letter-spacing: 0.03em;
      box-shadow: 0 4px 24px rgba(185,65,255,0.35);
      transition: transform 0.15s, box-shadow 0.15s;
    }

    @keyframes gradShift {
      0%, 100% { background-position: 0% 50%; }
      50%       { background-position: 100% 50%; }
    }

    .btn-cadastrar:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(185,65,255,0.5);
    }

    .divisor {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 18px 0;
    }

    .divisor hr { flex: 1; border: none; border-top: 1px solid rgba(255,255,255,0.08); }
    .divisor span { font-size: 12px; color: rgba(255,255,255,0.3); }

    .login-link {
      font-size: 14px;
      color: rgba(255,255,255,0.4);
    }

    .login-link span {
      color: #d580ff;
      font-weight: 600;
      cursor: pointer;
      transition: color 0.2s;
    }

    .login-link span:hover { color: #ff64c5; }

    .social-proof {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-top: 28px;
      font-size: 12px;
      color: rgba(255,255,255,0.3);
    }

    .avatares { display: flex; }
    .avatares img {
      width: 26px; height: 26px; border-radius: 50%;
      border: 2px solid #0d0010;
      margin-left: -8px;
      object-fit: cover;
    }
    .avatares img:first-child { margin-left: 0; }

    .dot-online {
      display: inline-block;
      width: 7px; height: 7px;
      background: #11e256;
      border-radius: 50%;
      margin-right: 4px;
      box-shadow: 0 0 6px #11e256;
      animation: blink 2s infinite;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
  </style>
  <script src="utm.js"></script>
</head>
<body>
  <div class="card">
    <div class="logo-wrap">
      <img src="logoCoroa.png" alt="Logo Minha Coroa">
    </div>

    <div class="badge">✦ Acesso exclusivo</div>

    <h1>Encontre sua<br><span>Coroa hoje</span></h1>

    <p class="descricao">
      Mulheres maduras, sedutoras e livres esperando por você.
      Cadastre-se agora e descubra conexões que você nunca imaginou.
    </p>

    <button class="btn-cadastrar" onclick="redirectWithUTM('cadastro/index.html')">
      Quero conhecer agora 🔥
    </button>

    <div class="divisor">
      <hr><span>ou</span><hr>
    </div>

    <p class="login-link">Já tem uma conta? <span>Entrar</span></p>

    <div class="social-proof">
      <div class="avatares">
        <img src="https://randomuser.me/api/portraits/women/21.jpg" alt="">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="">
        <img src="https://randomuser.me/api/portraits/women/62.jpg" alt="">
        <img src="https://randomuser.me/api/portraits/women/33.jpg" alt="">
      </div>
      <span><span class="dot-online"></span>+2.400 coroas online agora</span>
    </div>
  </div>
</body>
</html>
