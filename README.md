<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <script>
    window.pixelId = "6975771a20cd0e44dd78135d";
    var a = document.createElement("script");
    a.setAttribute("async",""); a.setAttribute("defer","");
    a.setAttribute("src","https://cdn.utmify.com.br/scripts/pixel/pixel.js");
    document.head.appendChild(a);
  </script>
  <script src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck data-utmify-prevent-subids async defer></script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <link rel="icon" href="../logoCoroa.png" type="image/png">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <title>Coroas perto de você — Minha Coroa</title>
  <style>
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Poppins',sans-serif; background:#0d0010; height:100vh; overflow:hidden; color:white; }

    /* ── TopBar ── */
    .topbar {
      position:fixed; top:0; left:0; right:0; z-index:200;
      background:rgba(13,0,16,0.92); backdrop-filter:blur(16px);
      border-bottom:1px solid rgba(185,65,255,0.15);
      display:flex; align-items:center; justify-content:space-between;
      padding:10px 16px; height:58px;
    }
    .topbar img { width:130px; filter:drop-shadow(0 0 8px rgba(185,65,255,0.3)); }
    .topbar .saldo {
      font-size:12px; color:rgba(255,255,255,0.5);
      display:flex; align-items:center; gap:6px;
    }
    .topbar .saldo span {
      border:1px solid rgba(185,65,255,0.4); padding:4px 12px;
      border-radius:20px; font-size:13px; font-weight:600; color:#d580ff;
    }
    .topbar .curtidas-btn {
      position:relative; cursor:pointer;
      background:rgba(185,65,255,0.1); border:1px solid rgba(185,65,255,0.3);
      border-radius:20px; padding:4px 12px; font-size:12px; color:#d580ff;
      font-weight:600; transition: background 0.2s;
    }
    .topbar .curtidas-btn:hover { background:rgba(185,65,255,0.2); }
    .topbar .curtidas-btn .badge {
      position:absolute; top:-6px; right:-6px;
      background:linear-gradient(135deg,#ff4fa0,#ff64c5);
      color:white; font-size:10px; font-weight:700;
      width:18px; height:18px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      box-shadow:0 0 8px rgba(255,100,197,0.5);
      animation:pulse 1.5s infinite;
    }
    @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }

    /* ── Scroll ── */
    main { height:100vh; overflow-y:auto; overflow-x:hidden; padding-top:58px; }
    .container { max-width:500px; margin:0 auto; padding:8px 10px 140px; }

    /* ── Card perfil ── */
    .coroa { display:none; animation: slideIn 0.4s ease; }
    .coroa.active { display:block; }
    @keyframes slideIn { from{opacity:0;transform:translateX(40px)} to{opacity:1;transform:translateX(0)} }
    @keyframes slideOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-60px)} }

    .profile-header { position:relative; border-radius:20px; overflow:hidden; margin-bottom:6px; }

    .carousel-container { position:relative; width:100%; }
    .carousel-images { display:flex; transition:transform 0.45s cubic-bezier(.4,0,.2,1); }
    .carousel-slide { min-width:100%; position:relative; }
    .carousel-slide img { width:100%; height:360px; object-fit:cover; object-position:top; display:block; }
    .carousel-slide img.blur-img { filter:blur(14px); }

    .lock-overlay {
      position:absolute; inset:0;
      background:linear-gradient(to bottom, rgba(13,0,16,0.3) 0%, rgba(13,0,16,0.85) 100%);
      display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px;
    }
    .lock-overlay .lock-icon-wrap {
      width:56px; height:56px; border-radius:50%;
      background:rgba(185,65,255,0.15); border:2px solid rgba(185,65,255,0.4);
      display:flex; align-items:center; justify-content:center; font-size:26px;
    }
    .lock-overlay p { font-size:14px; font-weight:600; color:rgba(255,255,255,0.8); text-align:center; }
    .lock-overlay .unlock-btn {
      background:linear-gradient(135deg,#9320d4,#ff64c5);
      color:white; border:none; border-radius:20px; padding:8px 20px;
      font-size:13px; font-weight:700; cursor:pointer; font-family:'Poppins',sans-serif;
    }

    .carousel-btn {
      position:absolute; top:50%; transform:translateY(-50%);
      background:rgba(0,0,0,0.4); color:white; border:none;
      font-size:20px; width:36px; height:36px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      cursor:pointer; z-index:5; backdrop-filter:blur(4px);
      transition:background 0.2s;
    }
    .carousel-btn:hover { background:rgba(185,65,255,0.4); }
    .carousel-btn.left { left:10px; } .carousel-btn.right { right:10px; }

    /* dots */
    .carousel-dots {
      position:absolute; bottom:64px; left:50%; transform:translateX(-50%);
      display:flex; gap:5px; z-index:5;
    }
    .cdot { width:6px; height:6px; border-radius:3px; background:rgba(255,255,255,0.35); transition:all 0.2s; }
    .cdot.active { width:18px; background:white; }

    /* gradient bottom do card */
    .profile-header::after {
      content:''; position:absolute; bottom:0; left:0; right:0; height:180px;
      background:linear-gradient(to top, rgba(13,0,16,0.95) 0%, transparent 100%);
      pointer-events:none;
    }

    .profile-info { position:absolute; bottom:14px; left:16px; z-index:5; }
    .profile-info h1 { font-size:26px; font-weight:700; line-height:1.1; }
    .profile-info h1 span { background:linear-gradient(90deg,#fff,rgba(255,255,255,0.7)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .profile-info .tags-row { display:flex; gap:6px; margin-top:6px; flex-wrap:wrap; }
    .profile-info .chip {
      background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.2);
      backdrop-filter:blur(4px); font-size:12px; font-weight:600;
      padding:3px 10px; border-radius:10px; color:rgba(255,255,255,0.85);
    }

    /* verificado */
    .verified-badge {
      position:absolute; top:14px; right:14px; z-index:5;
      background:rgba(17,226,86,0.15); border:1px solid #11e256;
      border-radius:20px; padding:4px 10px; font-size:11px; font-weight:600; color:#11e256;
      backdrop-filter:blur(4px);
    }

    /* like/dislike anim */
    .stamp {
      position:absolute; top:40px; z-index:10; padding:8px 16px;
      border-radius:10px; font-size:32px; font-weight:900;
      border:4px solid; transform:rotate(-15deg);
      opacity:0; pointer-events:none;
      transition:opacity 0.2s;
    }
    .stamp.like-stamp { right:20px; color:#11e256; border-color:#11e256; transform:rotate(-15deg); }
    .stamp.nope-stamp { left:20px; color:#ff4444; border-color:#ff4444; transform:rotate(15deg); }
    .stamp.show { opacity:1; }

    /* profile content */
    .profile-content {
      background:rgba(255,255,255,0.04); border:1px solid rgba(185,65,255,0.12);
      border-radius:20px; padding:18px; margin-bottom:8px;
      backdrop-filter:blur(8px);
    }
    .profile-content h3 { font-size:13px; color:rgba(255,255,255,0.4); font-weight:600; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px; }
    .profile-content p { font-size:14px; color:rgba(255,255,255,0.75); line-height:1.6; margin-bottom:14px; }
    .tags { display:flex; flex-wrap:wrap; gap:7px; }
    .tag { background:rgba(185,65,255,0.1); border:1px solid rgba(185,65,255,0.2); padding:5px 12px; border-radius:12px; font-size:13px; color:rgba(255,255,255,0.7); }

    /* botões like/dislike */
    .buttons {
      position:fixed; bottom:28px; left:50%; transform:translateX(-50%);
      display:flex; gap:16px; z-index:150; align-items:center;
    }
    .btn-action {
      width:62px; height:62px; border-radius:50%; border:none;
      display:flex; align-items:center; justify-content:center;
      font-size:26px; cursor:pointer;
      transition:transform 0.15s, box-shadow 0.15s;
    }
    .btn-like {
      background:linear-gradient(135deg,#9320d4,#ff64c5);
      box-shadow:0 4px 20px rgba(185,65,255,0.4);
    }
    .btn-dislike {
      background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.12);
    }
    .btn-like:hover { transform:scale(1.1); box-shadow:0 8px 28px rgba(185,65,255,0.55); }
    .btn-dislike:hover { transform:scale(1.05); }
    .btn-super {
      width:46px; height:46px; border-radius:50%; border:none;
      background:rgba(255,212,0,0.15); border:1px solid rgba(255,212,0,0.4);
      font-size:20px; cursor:pointer;
      box-shadow:0 0 12px rgba(255,212,0,0.2);
      transition:transform 0.15s;
    }
    .btn-super:hover { transform:scale(1.1); }

    /* heart flash */
    .heart-flash {
      position:fixed; top:40%; left:50%; transform:translate(-50%,-50%);
      font-size:90px; opacity:0; pointer-events:none; z-index:500;
      transition:opacity 0.2s, transform 0.3s;
    }
    .heart-flash.show { opacity:1; transform:translate(-50%,-50%) scale(1.2); }

    /* overlay */
    .overlay {
      display:none; position:fixed; inset:0;
      background:rgba(0,0,0,0.82); backdrop-filter:blur(10px);
      z-index:300;
    }
    .overlay.active { display:block; }

    /* ── popup match ── */
    .popup-match {
      display:none; position:fixed;
      top:50%; left:50%; transform:translate(-50%,-50%);
      z-index:400; text-align:center; width:90%; max-width:360px;
      animation:popIn 0.35s ease;
    }
    @keyframes popIn { from{opacity:0;transform:translate(-50%,-50%) scale(0.85)} to{opacity:1;transform:translate(-50%,-50%) scale(1)} }
    .popup-match.active { display:block; }

    .match-imgs { display:flex; justify-content:center; align-items:center; gap:12px; margin-bottom:14px; }
    .match-imgs img { width:130px; height:170px; object-fit:cover; object-position:top; border-radius:14px; }
    .match-imgs img:first-child { transform:rotate(-6deg); border:3px solid #b941ff; }
    .match-imgs img:last-child  { transform:rotate(6deg);  border:3px solid #ff64c5; }
    .match-heart { font-size:40px; position:relative; z-index:1; }

    .popup-match h1 {
      font-size:42px; font-weight:900; margin-bottom:6px;
      background:linear-gradient(90deg,#d580ff,#ff64c5);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    }
    .popup-match p { font-size:14px; color:rgba(255,255,255,0.6); margin-bottom:20px; }

    .btn-conversar {
      display:block; width:100%; padding:14px 0;
      background:linear-gradient(135deg,#9320d4,#ff64c5);
      color:white; border:none; border-radius:14px;
      font-size:17px; font-weight:700; cursor:pointer;
      font-family:'Poppins',sans-serif;
      box-shadow:0 4px 24px rgba(185,65,255,0.35);
      margin-bottom:10px;
    }
    .btn-skip { font-size:13px; color:rgba(255,255,255,0.35); cursor:pointer; text-decoration:underline; }

    /* ── popup curtidas ── */
    .popup-curtidas {
      display:none; position:fixed;
      top:50%; left:50%; transform:translate(-50%,-50%);
      z-index:400; width:90%; max-width:360px;
      background:#140020; border:1px solid rgba(185,65,255,0.3);
      border-radius:20px; padding:24px 20px; text-align:center;
      box-shadow:0 0 40px rgba(131,25,193,0.3);
      animation:popIn 0.35s ease;
    }
    .popup-curtidas.active { display:block; }
    .popup-curtidas h2 { font-size:20px; font-weight:700; margin-bottom:4px;
      background:linear-gradient(90deg,#d580ff,#ff64c5); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .popup-curtidas .sub { font-size:13px; color:rgba(255,255,255,0.45); margin-bottom:16px; }

    .curtidas-grid { display:flex; justify-content:center; gap:10px; margin-bottom:14px; }
    .curtida-item { position:relative; text-align:center; }
    .curtida-item img { width:72px; height:72px; border-radius:50%; object-fit:cover; filter:blur(6px); border:2px solid rgba(185,65,255,0.5); }
    .curtida-item .cpad {
      position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
      font-size:20px;
    }
    .curtida-item p { font-size:10px; color:rgba(255,255,255,0.4); margin-top:5px; }

    .info-curtidas {
      background:rgba(185,65,255,0.08); border:1px solid rgba(185,65,255,0.2);
      border-radius:12px; padding:12px; font-size:13px; color:rgba(255,255,255,0.6);
      line-height:1.5; margin-bottom:16px;
    }

    .btn-ver-curtidas {
      display:block; width:100%; padding:14px 0;
      background:linear-gradient(135deg,#420079,#ae00ff);
      color:white; border:none; border-radius:14px;
      font-size:16px; font-weight:700; cursor:pointer;
      font-family:'Poppins',sans-serif; margin-bottom:8px;
      box-shadow:0 4px 20px rgba(131,25,193,0.3);
    }
    .btn-fechar-curtidas { font-size:12px; color:rgba(255,255,255,0.25); cursor:pointer; text-decoration:underline; }

    /* ── popup premium ── */
    .popup-premium {
      display:none; position:fixed;
      top:50%; left:50%; transform:translate(-50%,-50%);
      z-index:500; width:90%; max-width:350px;
      background:#0d0010; border:1px solid rgba(185,65,255,0.4);
      border-radius:22px; padding:26px 22px; text-align:center;
      box-shadow:0 0 60px rgba(131,25,193,0.4), inset 0 0 0 1px rgba(185,65,255,0.1);
      animation:popIn 0.35s ease;
    }
    .popup-premium.active { display:block; }

    .premium-icon { font-size:40px; margin-bottom:10px; }
    .popup-premium h2 { font-size:22px; font-weight:700; color:white; margin-bottom:6px; }
    .popup-premium .tease { font-size:14px; color:#ff64c5; font-weight:600; margin-bottom:10px; line-height:1.4; }
    .popup-premium .pp-desc { font-size:13px; color:rgba(255,255,255,0.45); margin-bottom:16px; line-height:1.6; }

    .preco-wrap { margin-bottom:16px; }
    .preco-old { font-size:13px; color:rgba(255,255,255,0.3); text-decoration:line-through; margin-bottom:2px; }
    .preco-novo { font-size:32px; font-weight:900; background:linear-gradient(90deg,#d580ff,#ff64c5); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .preco-novo span { font-size:14px; font-weight:400; color:rgba(255,255,255,0.3); }

    .beneficios { text-align:left; margin:0 0 18px; padding:0; list-style:none; }
    .beneficios li { font-size:13px; color:rgba(255,255,255,0.65); padding:5px 0; border-bottom:1px solid rgba(255,255,255,0.05); display:flex; align-items:center; gap:8px; }
    .beneficios li::before { content:'✓'; color:#11e256; font-weight:700; flex-shrink:0; }

    .btn-premium {
      display:flex; align-items:center; justify-content:center; gap:8px;
      width:100%; padding:15px 0;
      background:linear-gradient(135deg,#9320d4,#c940f0,#ff64c5);
      background-size:200%; animation:gradShift 3s ease infinite;
      color:white; border:none; border-radius:14px;
      font-size:17px; font-weight:700; cursor:pointer;
      font-family:'Poppins',sans-serif;
      box-shadow:0 4px 24px rgba(185,65,255,0.4);
      text-decoration:none; margin-bottom:12px;
    }
    @keyframes gradShift { 0%,100%{background-position:0%} 50%{background-position:100%} }

    .timer-wrap { font-size:12px; color:#ff9944; font-weight:600; margin-bottom:8px; }
    .timer-wrap span { font-weight:900; font-size:14px; }

    .pp-termos { font-size:10px; color:rgba(255,255,255,0.2); }
    .btn-fechar-pp { display:block; font-size:11px; color:rgba(255,255,255,0.2); cursor:pointer; margin-top:10px; text-decoration:underline; }

    /* ── notificação mobile ── */
    .notif {
      position:fixed; top:-100px; left:50%; transform:translateX(-50%);
      width:92%; max-width:360px; z-index:600;
      background:rgba(20,0,32,0.96); border:1px solid rgba(185,65,255,0.3);
      border-radius:14px; padding:12px 14px;
      display:flex; align-items:center; gap:12px; cursor:pointer;
      backdrop-filter:blur(12px);
      box-shadow:0 4px 24px rgba(131,25,193,0.3);
    }
    @keyframes notifIn  { from{top:-100px} to{top:70px} }
    @keyframes notifOut { from{top:70px}  to{top:-100px} }
    .notif img { width:44px; height:44px; border-radius:50%; object-fit:cover; border:2px solid #b941ff; filter:blur(2px); }
    .notif-body { flex:1; }
    .notif-nome  { font-size:14px; font-weight:700; color:white; }
    .notif-msg   { font-size:12px; color:rgba(255,255,255,0.5); }
    .notif-tempo { font-size:11px; color:rgba(185,65,255,0.7); margin-top:2px; }
    .notif-heart { font-size:22px; }

    /* sem coroas */
    .sem-coroas { display:none; text-align:center; padding:60px 20px; }
    .sem-coroas img { width:80px; filter:drop-shadow(0 0 16px rgba(185,65,255,0.4)); margin-bottom:16px; }
    .sem-coroas h2 { font-size:20px; color:white; margin-bottom:8px; }
    .sem-coroas p  { font-size:14px; color:rgba(255,255,255,0.4); }
  </style>
  <script src="../utm.js"></script>
</head>
<body>

  <header class="topbar">
    <img src="logoNome.png" alt="Minha Coroa">
    <div class="curtidas-btn" id="btn-abrir-curtidas">
      ❤️ Curtidas
      <div class="badge" id="curtidas-badge">3</div>
    </div>
    <div class="saldo">Saldo <span>R$0,00</span></div>
  </header>

  <main>
    <div class="container" id="perfis-container">

      <!-- PERFIS -->
      <div id="perfil-Luciana" class="coroa active">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/21.jpg" alt="Luciana" class="main-img"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/21.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva<br>para assinantes</p><button class="unlock-btn" onclick="showPremium('Luciana quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Luciana')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Luciana')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Luciana">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Luciana">NOPE</div>
          <div class="profile-info">
            <h1><span>Luciana</span></h1>
            <div class="tags-row">
              <span class="chip">34 anos</span><span class="chip">📍 8km</span><span class="chip">🟢 Online</span>
            </div>
          </div>
        </div>
        <div class="profile-content">
          <h3>Bio</h3>
          <p>Sou pura energia e amo novas experiências! Se tem algo que me desafia, já quero tentar.</p>
          <h3>Interesses</h3>
          <div class="tags"><span class="tag">♐ Sagitariana</span><span class="tag">🎭 Cinema</span><span class="tag">💪 Academia</span><span class="tag">✈ Viajar</span><span class="tag">🍷 Vinhos</span></div>
        </div>
      </div>

      <div id="perfil-Camila" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Camila" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva<br>para assinantes</p><button class="unlock-btn" onclick="showPremium('Camila reservou uma foto só para você...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Camila')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Camila')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Camila">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Camila">NOPE</div>
          <div class="profile-info">
            <h1><span>Camila</span></h1>
            <div class="tags-row"><span class="chip">39 anos</span><span class="chip">📍 3km</span><span class="chip">🟢 Online</span></div>
          </div>
        </div>
        <div class="profile-content">
          <h3>Bio</h3><p>Tenho um pé na arte e outro na sofisticação. Amo coisas bonitas, bem-feitas e cheias de significado.</p>
          <h3>Interesses</h3>
          <div class="tags"><span class="tag">♎ Libriana</span><span class="tag">🖼 Arte</span><span class="tag">🍷 Vinhos</span><span class="tag">👠 Moda</span></div>
        </div>
      </div>

      <div id="perfil-Julia" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/62.jpg" alt="Julia" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/62.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva</p><button class="unlock-btn" onclick="showPremium('Julia quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Julia')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Julia')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Julia">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Julia">NOPE</div>
          <div class="profile-info"><h1><span>Julia</span></h1><div class="tags-row"><span class="chip">34 anos</span><span class="chip">📍 20km</span><span class="chip">🟢 Online</span></div></div>
        </div>
        <div class="profile-content"><h3>Bio</h3><p>Sou a animação em pessoa! Se tem festa, se tem gente, tô lá!</p><h3>Interesses</h3><div class="tags"><span class="tag">♌ Leonina</span><span class="tag">💃 Dançar</span><span class="tag">🎤 Karaokê</span><span class="tag">🍹 Drinks</span></div></div>
      </div>

      <div id="perfil-Mariana" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/33.jpg" alt="Mariana" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/33.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva</p><button class="unlock-btn" onclick="showPremium('Mariana quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Mariana')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Mariana')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Mariana">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Mariana">NOPE</div>
          <div class="profile-info"><h1><span>Mariana</span></h1><div class="tags-row"><span class="chip">48 anos</span><span class="chip">📍 16km</span><span class="chip">🟡 Recente</span></div></div>
        </div>
        <div class="profile-content"><h3>Bio</h3><p>Sou curiosa por natureza e adoro aprender coisas novas. Sempre pronta para uma boa conversa!</p><h3>Interesses</h3><div class="tags"><span class="tag">♒ Aquariana</span><span class="tag">📚 Leitura</span><span class="tag">🌲 Trilhas</span><span class="tag">🐾 Animais</span></div></div>
      </div>

      <div id="perfil-Fernanda" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/55.jpg" alt="Fernanda" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/55.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva</p><button class="unlock-btn" onclick="showPremium('Fernanda quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Fernanda')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Fernanda')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Fernanda">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Fernanda">NOPE</div>
          <div class="profile-info"><h1><span>Fernanda</span></h1><div class="tags-row"><span class="chip">53 anos</span><span class="chip">📍 7km</span><span class="chip">🟢 Online</span></div></div>
        </div>
        <div class="profile-content"><h3>Bio</h3><p>Detalhista, organizada e adoro momentos de tranquilidade, mas também curto uma boa aventura.</p><h3>Interesses</h3><div class="tags"><span class="tag">♍ Virginiana</span><span class="tag">🍳 Cozinhar</span><span class="tag">🎮 Games</span><span class="tag">🏊 Natação</span></div></div>
      </div>

      <div id="perfil-Beatriz" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/72.jpg" alt="Beatriz" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/72.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva</p><button class="unlock-btn" onclick="showPremium('Beatriz quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Beatriz')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Beatriz')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Beatriz">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Beatriz">NOPE</div>
          <div class="profile-info"><h1><span>Beatriz</span></h1><div class="tags-row"><span class="chip">27 anos</span><span class="chip">📍 11km</span><span class="chip">🟢 Online</span></div></div>
        </div>
        <div class="profile-content"><h3>Bio</h3><p>Sou romântica, sonhadora e apaixonada pela beleza dos pequenos detalhes.</p><h3>Interesses</h3><div class="tags"><span class="tag">♓ Pisciana</span><span class="tag">🔮 Mística</span><span class="tag">🌸 Flores</span><span class="tag">🍵 Chás</span></div></div>
      </div>

      <div id="perfil-Amanda" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/83.jpg" alt="Amanda" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/83.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva</p><button class="unlock-btn" onclick="showPremium('Amanda quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Amanda')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Amanda')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Amanda">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Amanda">NOPE</div>
          <div class="profile-info"><h1><span>Amanda</span></h1><div class="tags-row"><span class="chip">36 anos</span><span class="chip">📍 17km</span><span class="chip">🟢 Online</span></div></div>
        </div>
        <div class="profile-content"><h3>Bio</h3><p>Espontânea, aventureira e movida a adrenalina! Se tem emoção, eu tô dentro.</p><h3>Interesses</h3><div class="tags"><span class="tag">♈ Ariana</span><span class="tag">🏄 Esportes</span><span class="tag">🏕 Acampar</span><span class="tag">📷 Fotografia</span></div></div>
      </div>

      <div id="perfil-Carolina" class="coroa">
        <div class="profile-header">
          <div class="carousel-container" data-idx="0">
            <div class="carousel-images">
              <div class="carousel-slide"><img src="https://randomuser.me/api/portraits/women/11.jpg" alt="Carolina" class="main-img" style="height:360px;width:100%;object-fit:cover;object-position:top"></div>
              <div class="carousel-slide" style="position:relative">
                <img src="https://randomuser.me/api/portraits/women/11.jpg" alt="" class="blur-img" style="height:360px;width:100%;object-fit:cover">
                <div class="lock-overlay"><div class="lock-icon-wrap">🔒</div><p>Foto exclusiva</p><button class="unlock-btn" onclick="showPremium('Carolina quer te mostrar mais...')">Ver foto 🔥</button></div>
              </div>
            </div>
            <button class="carousel-btn left" onclick="moveSlide(-1,'perfil-Carolina')">❮</button>
            <button class="carousel-btn right" onclick="moveSlide(1,'perfil-Carolina')">❯</button>
            <div class="carousel-dots"><div class="cdot active"></div><div class="cdot"></div></div>
          </div>
          <div class="verified-badge">✓ Verificada</div>
          <div class="stamp like-stamp" id="stamp-like-perfil-Carolina">LIKE</div>
          <div class="stamp nope-stamp" id="stamp-nope-perfil-Carolina">NOPE</div>
          <div class="profile-info"><h1><span>Carolina</span></h1><div class="tags-row"><span class="chip">28 anos</span><span class="chip">📍 4km</span><span class="chip">🟢 Online</span></div></div>
        </div>
        <div class="profile-content"><h3>Bio</h3><p>Movida a desafios. Sempre buscando algo novo para aprender!</p><h3>Interesses</h3><div class="tags"><span class="tag">♑ Capricorniana</span><span class="tag">📈 Negócios</span><span class="tag">🏋 Treino</span></div></div>
      </div>

      <div id="sem-coroas" class="sem-coroas">
        <img src="../logoCoroa.png" alt="Logo">
        <h2>Não há mais coroas por aqui</h2>
        <p>Aumente a distância ou assine o Premium para ver mais perfis</p>
      </div>
    </div>
  </main>

  <!-- Botões -->
  <div class="buttons">
    <button class="btn-action btn-dislike" id="btn-dislike" onclick="swipe('dislike')">✕</button>
    <button class="btn-super" id="btn-super" onclick="swipe('super')">⭐</button>
    <button class="btn-action btn-like" id="btn-like" onclick="swipe('like')">❤️</button>
  </div>

  <!-- Heart flash -->
  <div class="heart-flash" id="heart-flash"></div>

  <!-- Overlay -->
  <div class="overlay" id="overlay" onclick="fecharTudo()"></div>

  <!-- Popup match -->
  <div class="popup-match" id="popup-match">
    <div class="match-imgs">
      <img id="match-img-user" src="https://randomuser.me/api/portraits/men/1.jpg" alt="Você">
      <div class="match-heart">💜</div>
      <img id="match-img-coroa" src="" alt="Match">
    </div>
    <h1>É um Match!</h1>
    <p id="match-frase">Você e ela se curtiram! Não perca a chance.</p>
    <button class="btn-conversar" id="btn-conversar">💬 Iniciar conversa agora</button>
    <div class="btn-skip" onclick="fecharTudo()">Continuar procurando</div>
  </div>

  <!-- Popup curtidas -->
  <div class="popup-curtidas" id="popup-curtidas">
    <h2>❤️ Você tem curtidas!</h2>
    <p class="sub">3 coroas curtiram seu perfil agora mesmo</p>
    <div class="curtidas-grid">
      <div class="curtida-item"><img src="https://randomuser.me/api/portraits/women/21.jpg" alt=""><div class="cpad">🔒</div><p>Luciana, 34 • 4km</p></div>
      <div class="curtida-item"><img src="https://randomuser.me/api/portraits/women/44.jpg" alt=""><div class="cpad">🔒</div><p>Camila, 39 • 2km</p></div>
      <div class="curtida-item"><img src="https://randomuser.me/api/portraits/women/72.jpg" alt=""><div class="cpad">🔒</div><p>Beatriz, 27 • 11km</p></div>
    </div>
    <div class="info-curtidas">Elas estão esperando sua resposta agora. Membros premium respondem <strong>3x mais</strong> e fecham o match!</div>
    <button class="btn-ver-curtidas" onclick="abrirPopupCurtidas()">🔓 Ver quem curtiu você</button>
    <div class="btn-fechar-curtidas" onclick="fecharTudo()">Agora não</div>
  </div>

  <!-- Popup premium -->
  <div class="popup-premium" id="popup-premium">
    <div class="premium-icon">👑</div>
    <h2>Acesso Premium</h2>
    <p class="tease" id="pp-tease">Ela gravou algo especial só para você 🔒</p>
    <p class="pp-desc">Desbloqueie tudo e tenha a experiência completa sem limites.</p>
    <div class="preco-wrap">
      <div class="preco-old">De R$ 49,90</div>
      <div class="preco-novo">R$ 19,90 <span>pagamento único</span></div>
    </div>
    <div class="timer-wrap">⏳ Oferta expira em <span id="timer">09:59</span></div>
    <ul class="beneficios">
      <li>Curtidas ilimitadas</li>
      <li>Acesso ao chat completo</li>
      <li>Ver fotos exclusivas desbloqueadas</li>
      <li>Ver quem curtiu você</li>
      <li>Áudios e mensagens de voz</li>
      <li>Múltiplos matches simultâneos</li>
    </ul>
    <a href="https://pay.kirvano.com/3bff3429-b203-4182-9126-c9be4763f539?aff=777e02a0-03d9-4d0f-9e10-230a55c0d7b5" class="btn-premium">🔓 Quero acesso completo agora</a>
    <p class="pp-termos">Pagamento seguro. Acesso imediato. Sem mensalidade.</p>
    <div class="btn-fechar-pp" onclick="fecharTudo()">Agora não (perder a oferta)</div>
  </div>

  <!-- Notificações -->
  <div class="notif" id="notif1" onclick="document.getElementById('popup-curtidas').classList.add('active');document.getElementById('overlay').classList.add('active');">
    <img src="https://randomuser.me/api/portraits/women/21.jpg" alt="Luciana">
    <div class="notif-body">
      <div class="notif-nome">Luciana, 34</div>
      <div class="notif-msg">curtiu seu perfil 💜</div>
      <div class="notif-tempo">Agora mesmo • 4km de você</div>
    </div>
    <div class="notif-heart">❤️</div>
  </div>

  <div class="notif" id="notif2" onclick="document.getElementById('popup-curtidas').classList.add('active');document.getElementById('overlay').classList.add('active');">
    <img src="https://randomuser.me/api/portraits/women/72.jpg" alt="Beatriz">
    <div class="notif-body">
      <div class="notif-nome">Beatriz, 27</div>
      <div class="notif-msg">também curtiu você 💜</div>
      <div class="notif-tempo">Agora mesmo • 11km de você</div>
    </div>
    <div class="notif-heart">❤️</div>
  </div>

  <script>
    const PERFIS = [
      { id:'perfil-Luciana',  nome:'Luciana',  img:'https://randomuser.me/api/portraits/women/21.jpg' },
      { id:'perfil-Camila',   nome:'Camila',   img:'https://randomuser.me/api/portraits/women/44.jpg' },
      { id:'perfil-Julia',    nome:'Julia',    img:'https://randomuser.me/api/portraits/women/62.jpg' },
      { id:'perfil-Mariana',  nome:'Mariana',  img:'https://randomuser.me/api/portraits/women/33.jpg' },
      { id:'perfil-Fernanda', nome:'Fernanda', img:'https://randomuser.me/api/portraits/women/55.jpg' },
      { id:'perfil-Beatriz',  nome:'Beatriz',  img:'https://randomuser.me/api/portraits/women/72.jpg' },
      { id:'perfil-Amanda',   nome:'Amanda',   img:'https://randomuser.me/api/portraits/women/83.jpg' },
      { id:'perfil-Carolina', nome:'Carolina', img:'https://randomuser.me/api/portraits/women/11.jpg' },
    ];

    let currentIdx = 0;
    let likeCount  = 0;
    let matchProfileId = null;

    // ── carrossel ──
    function moveSlide(dir, id) {
      const cont  = document.querySelector('#'+id+' .carousel-container');
      const imgs  = cont.querySelector('.carousel-images');
      const dots  = cont.querySelectorAll('.cdot');
      const total = cont.querySelectorAll('.carousel-slide').length;
      let idx = parseInt(cont.getAttribute('data-idx')) || 0;
      idx = (idx + dir + total) % total;
      cont.setAttribute('data-idx', idx);
      imgs.style.transform = 'translateX('+ (-idx*100) +'%)';
      dots.forEach((d,i) => d.classList.toggle('active', i === idx));
    }

    // ── swipe ──
    function swipe(action) {
      const perfil = PERFIS[currentIdx];
      if (!perfil) return;

      // stamp
      const stampId = action === 'like' || action === 'super'
        ? 'stamp-like-'+perfil.id : 'stamp-nope-'+perfil.id;
      const stamp = document.getElementById(stampId);
      if (stamp) { stamp.classList.add('show'); setTimeout(() => stamp.classList.remove('show'), 500); }

      // heart flash
      const hf = document.getElementById('heart-flash');
      hf.textContent = action === 'like' ? '❤️' : action === 'super' ? '⭐' : '💔';
      hf.classList.add('show');
      setTimeout(() => hf.classList.remove('show'), 500);

      if (action === 'like' || action === 'super') {
        likeCount++;
        if (likeCount === 2) {
          matchProfileId = perfil.id;
          document.getElementById('match-img-coroa').src = perfil.img;
          document.getElementById('match-frase').textContent = 'Você e '+perfil.nome+' se curtiram! Não perca essa chance.';
          const foto = localStorage.getItem('profilePhoto');
          if (foto) document.getElementById('match-img-user').src = foto;
          setTimeout(() => {
            document.getElementById('popup-match').classList.add('active');
            document.getElementById('overlay').classList.add('active');
          }, 400);
          return;
        }
      }

      // animar saída
      const el = document.getElementById(perfil.id);
      el.style.animation = 'slideOut 0.35s ease forwards';
      setTimeout(() => {
        el.classList.remove('active');
        el.style.animation = '';
        currentIdx++;
        if (currentIdx < PERFIS.length) {
          document.getElementById(PERFIS[currentIdx].id).classList.add('active');
        } else {
          document.getElementById('sem-coroas').style.display = 'block';
          document.querySelector('.buttons').style.display = 'none';
        }
      }, 350);
    }

    // ── conversar ──
    document.getElementById('btn-conversar').addEventListener('click', () => {
      fecharTudo();
      if (matchProfileId) redirectWithUTM('../contatos/chat.html?profileId='+encodeURIComponent(matchProfileId));
    });

    // ── premium ──
    function showPremium(tease) {
      document.getElementById('pp-tease').textContent = tease || 'Conteúdo exclusivo para assinantes 🔒';
      document.getElementById('popup-premium').classList.add('active');
      document.getElementById('overlay').classList.add('active');
    }

    function abrirPopupCurtidas() {
      document.getElementById('popup-curtidas').classList.remove('active');
      showPremium('3 coroas curtiram você e estão esperando agora...');
    }

    // botão curtidas no topo
    document.getElementById('btn-abrir-curtidas').addEventListener('click', () => {
      document.getElementById('popup-curtidas').classList.add('active');
      document.getElementById('overlay').classList.add('active');
    });

    function fecharTudo() {
      ['popup-match','popup-curtidas','popup-premium','overlay'].forEach(id => {
        document.getElementById(id).classList.remove('active');
      });
    }

    // ── timer no popup ──
    let timerSecs = 599;
    setInterval(() => {
      if (timerSecs <= 0) { timerSecs = 599; return; }
      timerSecs--;
      const m = Math.floor(timerSecs/60);
      const s = timerSecs % 60;
      const el = document.getElementById('timer');
      if (el) el.textContent = m+':'+(s<10?'0':'')+s;
    }, 1000);

    // ── notificações ──
    function showNotif(id, delay, duration) {
      setTimeout(() => {
        const el = document.getElementById(id);
        el.style.display = 'flex';
        el.style.animation = 'notifIn 0.5s forwards';
        setTimeout(() => {
          el.style.animation = 'notifOut 0.5s forwards';
          setTimeout(() => el.style.display='none', 500);
        }, duration);
      }, delay);
    }

    window.addEventListener('load', () => {
      showNotif('notif1', 1500, 5000);
      showNotif('notif2', 8000, 5000);
      // após 20s sem ação, abrir curtidas
      setTimeout(() => {
        if (!document.getElementById('popup-match').classList.contains('active')) {
          document.getElementById('popup-curtidas').classList.add('active');
          document.getElementById('overlay').classList.add('active');
        }
      }, 20000);
    });

    // foto do usuário
    document.addEventListener('DOMContentLoaded', () => {
      const foto = localStorage.getItem('profilePhoto');
      if (foto) document.getElementById('match-img-user').src = foto;
    });
  </script>
</body>
</html>
