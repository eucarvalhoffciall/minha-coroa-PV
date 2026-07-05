<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <script>
    window.pixelId = "6975771a20cd0e44dd78135d";
    var a = document.createElement("script");
    a.setAttribute("async", "");
    a.setAttribute("defer", "");
    a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
    document.head.appendChild(a);
  </script>
  <script
    src="https://cdn.utmify.com.br/scripts/utms/latest.js"
    data-utmify-prevent-xcod-sck
    data-utmify-prevent-subids
    async
    defer
  ></script>

  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <meta name="description" content="Chat — converse com seus matches no Minha Coroa.">
  <link rel="icon" href="../logoCoroa.png" type="image/png">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <title>Chat — Minha Coroa</title>

  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Poppins', sans-serif;
      background: #0d0010;
      color: white;
      height: 100vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .chat-container {
      display: flex;
      flex-direction: column;
      height: 100vh;
      position: relative;
    }

    .chat-container::before {
      content: '';
      position: fixed; inset: 0;
      background:
        radial-gradient(ellipse 70% 40% at 50% 0%, rgba(185,65,255,0.15) 0%, transparent 70%),
        radial-gradient(ellipse 40% 30% at 90% 90%, rgba(255,100,197,0.08) 0%, transparent 60%);
      pointer-events: none; z-index: 0;
    }

    .chat-header {
      position: relative; z-index: 2;
      background: rgba(20,0,32,0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(185,65,255,0.15);
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 60px;
      flex-shrink: 0;
    }

    .chat-header .profile { display: flex; flex-direction: column; }
    .chat-header .profile-info { display: flex; align-items: center; gap: 10px; }
    .chat-header .profile-info img.back-btn { width: 20px; height: 20px; cursor: pointer; filter: invert(1); opacity: 0.7; }
    .chat-header .profile-info img.avatar { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 2px solid #b941ff; }
    .chat-header .profile-info #profile-image1 { display: none; }
    .chat-header #profile-name1 { font-size: 15px; font-weight: 700; color: white; }

    .typing-status {
      font-size: 11px;
      color: #11e256;
      font-style: italic;
      display: none;
      margin-left: 48px;
      margin-top: 1px;
    }

    .typing-status::before {
      content: "";
      display: inline-block;
      width: 5px; height: 5px;
      background: #11e256;
      border-radius: 50%;
      margin-right: 4px;
      animation: pulse 1.5s infinite;
      vertical-align: middle;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(0.8); opacity: 0.8; }
      50%       { transform: scale(1.2); opacity: 1; }
    }

    .chat-header .header-icons { display: flex; align-items: center; gap: 18px; color: rgba(255,255,255,0.4); font-size: 18px; }

    .chat-body {
      position: relative; z-index: 1;
      flex: 1;
      padding: 18px 16px 100px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .message {
      margin: 4px 0;
      padding: 10px 14px;
      border-radius: 14px;
      max-width: 75%;
      font-size: 14px;
      line-height: 1.45;
      animation: msgIn 0.3s ease;
    }

    @keyframes msgIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }

    .bot-message  { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1); color: white; align-self: flex-start; border-bottom-left-radius: 4px; }
    .user-message { background: linear-gradient(135deg, #9320d4, #ff64c5); color: white; align-self: flex-end; border-bottom-right-radius: 4px; }

    /* ── Audio message ── */
    .audio-message {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px 10px 10px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(185,65,255,0.25);
      border-radius: 16px;
      max-width: 86%;
      align-self: flex-start;
      position: relative;
      overflow: hidden;
      margin: 4px 0;
      animation: msgIn 0.3s ease;
    }

    .audio-profile-wrapper { position: relative; flex-shrink: 0; }

    .audio-profile-pic {
      width: 42px; height: 42px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #ff64c5;
      display: block;
    }

    .online-indicator {
      position: absolute;
      bottom: -1px; right: -1px;
      width: 12px; height: 12px;
      background: #11e256;
      border-radius: 50%;
      border: 2px solid #0d0010;
    }

    .audio-button {
      width: 38px; height: 38px;
      background: linear-gradient(135deg,#9320d4,#ff64c5);
      border: none; border-radius: 50%;
      color: white;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 14px;
      flex-shrink: 0;
      box-shadow: 0 0 14px rgba(185,65,255,0.4);
      transition: transform 0.15s;
    }

    .audio-button:hover { transform: scale(1.08); }
    .audio-button.playing { background: linear-gradient(135deg,#c940f0,#ff64c5); }

    .audio-content { display: flex; flex-direction: column; flex-grow: 1; gap: 5px; min-width: 0; }

    .audio-title-row { display: flex; justify-content: space-between; align-items: baseline; }
    .audio-title { font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.8); }
    .audio-duration { font-size: 11px; color: rgba(255,255,255,0.35); }

    .audio-timeline { width: 100%; height: 4px; background: rgba(255,255,255,0.12); border-radius: 4px; overflow: hidden; }
    .audio-progress { height: 100%; background: linear-gradient(90deg,#b941ff,#ff64c5); width: 0%; border-radius: 4px; transition: width 0.05s linear; }

    .audio-waveform { display: flex; align-items: center; justify-content: space-between; height: 20px; width: 100%; }
    .waveform-bar { width: 2px; border-radius: 1px; background: rgba(255,255,255,0.18); transition: background-color 0.05s; }

    /* ── Input area ── */
    .input-area {
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 50;
      background: rgba(20,0,32,0.95);
      backdrop-filter: blur(16px);
      border-top: 1px solid rgba(185,65,255,0.15);
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .input-area input {
      flex: 1;
      padding: 12px 16px;
      border: 1px solid rgba(185,65,255,0.2);
      border-radius: 22px;
      background: rgba(255,255,255,0.05);
      color: white;
      font-size: 14px;
      outline: none;
      font-family: 'Poppins', sans-serif;
    }

    .input-area input::placeholder { color: rgba(255,255,255,0.3); }
    .input-area input:focus { border-color: #b941ff; }

    .btn-send {
      background: linear-gradient(135deg, #9320d4, #ff64c5);
      border: none;
      border-radius: 50%;
      width: 44px; height: 44px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      font-size: 16px; color: white;
      box-shadow: 0 0 16px rgba(185,65,255,0.4);
    }

    /* ── Overlay ── */
    .overlay {
      display: none;
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.82);
      backdrop-filter: blur(10px);
      z-index: 999;
    }
    .overlay.active { display: block; }

    /* ── Popup limite excedido ── */
    .popup-limite {
      display: none;
      position: fixed;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      background: #0d0010;
      border: 1px solid rgba(255,153,68,0.4);
      color: white;
      padding: 26px 22px;
      border-radius: 22px;
      text-align: center;
      z-index: 1000;
      box-shadow: 0 0 50px rgba(255,153,68,0.2);
      width: 90%; max-width: 350px;
      animation: popIn 0.35s ease;
    }
    .popup-limite.active { display: block; }
    @keyframes popIn { from{opacity:0;transform:translate(-50%,-50%) scale(0.9)} to{opacity:1;transform:translate(-50%,-50%) scale(1)} }

    .limite-icon {
      width: 56px; height: 56px; border-radius: 50%;
      background: rgba(255,153,68,0.15); border: 2px solid #ff9944;
      display: flex; align-items: center; justify-content: center;
      font-size: 26px; margin: 0 auto 14px;
    }

    .popup-limite h2 { font-size: 19px; font-weight: 700; margin-bottom: 8px; color: white; }
    .popup-limite .limite-desc { font-size: 13px; color: rgba(255,255,255,0.5); margin-bottom: 18px; line-height: 1.6; }

    .timer-limite {
      background: rgba(255,68,68,0.1); border: 1px solid rgba(255,68,68,0.3);
      border-radius: 12px; padding: 10px; margin-bottom: 18px;
      font-size: 12px; color: #ff8888; font-weight: 600;
    }
    .timer-limite span { font-size: 16px; font-weight: 900; }

    /* ── Popup premium ── */
    .popup-premium {
      display: none;
      position: fixed;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      background: #0d0010;
      border: 1px solid rgba(185,65,255,0.4);
      color: white;
      padding: 26px 22px;
      border-radius: 22px;
      text-align: center;
      z-index: 1000;
      box-shadow: 0 0 50px rgba(131,25,193,0.4);
      width: 90%; max-width: 350px;
      animation: popIn 0.35s ease;
    }
    .popup-premium.active { display: block; }

    .premium-icon { font-size: 40px; margin-bottom: 8px; }
    .popup-premium h2 { font-size: 22px; font-weight: 700; margin-bottom: 6px; }
    .popup-premium .pp-tease { font-size: 14px; color: #ff64c5; font-weight: 600; margin-bottom: 10px; line-height: 1.4; }
    .popup-premium .pp-desc  { font-size: 13px; color: rgba(255,255,255,0.45); margin-bottom: 16px; line-height: 1.6; }

    .preco-wrap { margin-bottom: 14px; }
    .preco-old { font-size: 13px; color: rgba(255,255,255,0.3); text-decoration: line-through; margin-bottom: 2px; }
    .preco-novo { font-size: 30px; font-weight: 900; background: linear-gradient(90deg,#d580ff,#ff64c5); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .preco-novo span { font-size: 13px; font-weight: 400; color: rgba(255,255,255,0.3); }

    .beneficios { text-align: left; margin: 0 0 18px; padding: 0; list-style: none; }
    .beneficios li { font-size: 13px; color: rgba(255,255,255,0.65); padding: 5px 0; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; gap: 8px; }
    .beneficios li::before { content: '✓'; color: #11e256; font-weight: 700; flex-shrink: 0; }

    .btn-obter-premium {
      display: flex; align-items: center; justify-content: center; gap: 8px;
      width: 100%; padding: 15px 0;
      background: linear-gradient(135deg, #9320d4, #c940f0, #ff64c5);
      background-size: 200%; animation: gradShift 3s ease infinite;
      color: white; border: none; border-radius: 14px;
      font-size: 16px; font-weight: 700;
      cursor: pointer; text-decoration: none;
      font-family: 'Poppins', sans-serif;
      box-shadow: 0 4px 24px rgba(185,65,255,0.4);
      margin-bottom: 10px;
    }
    @keyframes gradShift { 0%,100%{background-position:0%} 50%{background-position:100%} }

    .pp-termos { font-size: 10px; color: rgba(255,255,255,0.2); }
    .btn-fechar-pp { display:block; font-size: 11px; color: rgba(255,255,255,0.25); cursor: pointer; margin-top: 12px; text-decoration: underline; }
  </style>
</head>
<body>

  <div class="chat-container">
    <div class="chat-header">
      <div class="profile">
        <div class="profile-info">
          <img src="flecha.png" alt="Voltar" class="back-btn" onclick="history.back()">
          <img id="profile-image1" alt="Foto do perfil" class="avatar">
          <span id="profile-name1">Carregando...</span>
        </div>
        <div class="typing-status" id="typing-status">gravando áudio...</div>
      </div>
      <div class="header-icons">
        <i class="fas fa-phone"></i>
        <i class="fas fa-ellipsis-vertical"></i>
      </div>
    </div>

    <div class="chat-body" id="chat-body"></div>

    <div class="input-area" id="input-area">
      <input type="text" id="user-input" placeholder="Digite sua mensagem...">
      <button class="btn-send" id="btn-send"><i class="fas fa-paper-plane"></i></button>
    </div>
  </div>

  <div class="overlay" id="overlay"></div>

  <!-- Popup limite de tempo excedido -->
  <div class="popup-limite" id="popup-limite">
    <div class="limite-icon">⏱️</div>
    <h2>Seu tempo grátis acabou</h2>
    <p class="limite-desc" id="limite-desc">Você usou seu tempo de conversa gratuito com <strong id="limite-nome">ela</strong>. Para continuar essa conversa, desbloqueie o acesso Premium.</p>
    <div class="timer-limite">⚠️ Ela está online agora e pode sair a qualquer momento</div>
    <button class="btn-obter-premium" onclick="abrirPremiumDoLimite()"><i class="fas fa-unlock"></i> Desbloquear conversa</button>
    <div class="btn-fechar-pp" onclick="fecharTudo()">Sair da conversa</div>
  </div>

  <!-- Popup premium -->
  <div class="popup-premium" id="popup-premium">
    <div class="premium-icon">👑</div>
    <h2>Acesso Premium</h2>
    <p class="pp-tease" id="pp-tease">Ela está esperando sua resposta...</p>
    <p class="pp-desc">Desbloqueie conversas ilimitadas e nunca mais perca um match.</p>
    <div class="preco-wrap">
      <div class="preco-old">De R$ 49,90</div>
      <div class="preco-novo">R$ 19,90 <span>pagamento único</span></div>
    </div>
    <ul class="beneficios">
      <li>Conversas ilimitadas, sem cortes</li>
      <li>Áudios e fotos exclusivas liberados</li>
      <li>Ver quem curtiu você</li>
      <li>Múltiplos matches simultâneos</li>
    </ul>
    <a href="https://pay.kirvano.com/3bff3429-b203-4182-9126-c9be4763f539?aff=777e02a0-03d9-4d0f-9e10-230a55c0d7b5" class="btn-obter-premium">
      <i class="fas fa-unlock"></i> Quero continuar a conversa
    </a>
    <p class="pp-termos">Pagamento seguro. Acesso imediato. Sem mensalidade.</p>
    <div class="btn-fechar-pp" onclick="fecharTudo()">Agora não</div>
  </div>

  <script>
    // ── Perfis com falas de cada áudio ──
    const PROFILES = {
      'perfil-Luciana':  { name:'Luciana',  image:'https://randomuser.me/api/portraits/women/21.jpg',
        frase1:'Oi! Que bom que deu match comigo... eu vi seu perfil e fiquei curiosa pra te conhecer melhor.',
        frase2:'Sabe, eu sou bem seletiva aqui, não converso com qualquer um. Mas com você eu quero continuar, só não quero que a nossa conversa fique pela metade...' },
      'perfil-Camila':   { name:'Camila',   image:'https://randomuser.me/api/portraits/women/44.jpg',
        frase1:'Oi! Fiquei sorrindo sozinha quando vi que demos match. Adoro gente que sabe o que quer.',
        frase2:'Olha, eu recebo muita curtida por dia, mas escolhi te responder porque achei seu perfil diferente. Não quero que a gente perca essa conexão por aqui...' },
      'perfil-Julia':    { name:'Julia',    image:'https://randomuser.me/api/portraits/women/62.jpg',
        frase1:'Oi! Adorei o match com você, já fiquei curiosa pra saber mais sobre você.',
        frase2:'Eu falo com pouca gente de verdade nessa plataforma, a maioria eu nem respondo. Mas contigo eu quero continuar, vamos conversar sem interrupção?' },
      'perfil-Mariana':  { name:'Mariana',  image:'https://randomuser.me/api/portraits/women/33.jpg',
        frase1:'Oi! Que coincidência boa esse match. Tenho certeza que vamos nos entender bem.',
        frase2:'Eu gosto de conversar com calma, sem pressa, mas também não gosto de ficar esperando. Continua comigo aqui que eu quero te conhecer de verdade...' },
      'perfil-Fernanda': { name:'Fernanda', image:'https://randomuser.me/api/portraits/women/55.jpg',
        frase1:'Oi! Vi seu perfil com calma antes de dar o match, gostei do que vi.',
        frase2:'Não sou de ficar enrolando, então vou ser direta: gostei de conversar com você e quero continuar. Não me deixa na mão agora, vem comigo...' },
      'perfil-Beatriz':  { name:'Beatriz',  image:'https://randomuser.me/api/portraits/women/72.jpg',
        frase1:'Oi! Fiquei super feliz com nosso match, espero que a gente converse bastante.',
        frase2:'Eu sou bem seletiva com quem eu abro o jogo, mas com você foi diferente. Queria muito continuar essa conversa contigo agora...' },
      'perfil-Amanda':   { name:'Amanda',   image:'https://randomuser.me/api/portraits/women/83.jpg',
        frase1:'Oi! Adorei o match, você parece ser uma pessoa interessante de se conhecer.',
        frase2:'Eu costumo perder a paciência rápido com gente que enrola, mas você até agora me deixou curiosa. Vamos continuar, não quero parar agora...' },
      'perfil-Carolina': { name:'Carolina', image:'https://randomuser.me/api/portraits/women/11.jpg',
        frase1:'Oi! Que bom que demos match, gostei bastante do seu perfil.',
        frase2:'Eu sou exigente com quem eu dedico meu tempo, e decidi dedicar pra você. Não quero que a gente perca o embalo dessa conversa agora...' },
      'profile-Luciana':  { name:'Luciana',  image:'https://randomuser.me/api/portraits/women/21.jpg',
        frase1:'Oi! Que bom que deu match comigo... eu vi seu perfil e fiquei curiosa pra te conhecer melhor.',
        frase2:'Sabe, eu sou bem seletiva aqui, não converso com qualquer um. Mas com você eu quero continuar, só não quero que a nossa conversa fique pela metade...' },
      'profile-Camila':   { name:'Camila',   image:'https://randomuser.me/api/portraits/women/44.jpg',
        frase1:'Oi! Fiquei sorrindo sozinha quando vi que demos match. Adoro gente que sabe o que quer.',
        frase2:'Olha, eu recebo muita curtida por dia, mas escolhi te responder porque achei seu perfil diferente. Não quero que a gente perca essa conexão por aqui...' },
      'profile-Julia':    { name:'Julia',    image:'https://randomuser.me/api/portraits/women/62.jpg',
        frase1:'Oi! Adorei o match com você, já fiquei curiosa pra saber mais sobre você.',
        frase2:'Eu falo com pouca gente de verdade nessa plataforma, a maioria eu nem respondo. Mas contigo eu quero continuar, vamos conversar sem interrupção?' },
      'profile-Mariana':  { name:'Mariana',  image:'https://randomuser.me/api/portraits/women/33.jpg',
        frase1:'Oi! Que coincidência boa esse match. Tenho certeza que vamos nos entender bem.',
        frase2:'Eu gosto de conversar com calma, sem pressa, mas também não gosto de ficar esperando. Continua comigo aqui que eu quero te conhecer de verdade...' },
      'profile-Fernanda': { name:'Fernanda', image:'https://randomuser.me/api/portraits/women/55.jpg',
        frase1:'Oi! Vi seu perfil com calma antes de dar o match, gostei do que vi.',
        frase2:'Não sou de ficar enrolando, então vou ser direta: gostei de conversar com você e quero continuar. Não me deixa na mão agora, vem comigo...' },
      'profile-Beatriz':  { name:'Beatriz',  image:'https://randomuser.me/api/portraits/women/72.jpg',
        frase1:'Oi! Fiquei super feliz com nosso match, espero que a gente converse bastante.',
        frase2:'Eu sou bem seletiva com quem eu abro o jogo, mas com você foi diferente. Queria muito continuar essa conversa contigo agora...' },
      'profile-Amanda':   { name:'Amanda',   image:'https://randomuser.me/api/portraits/women/83.jpg',
        frase1:'Oi! Adorei o match, você parece ser uma pessoa interessante de se conhecer.',
        frase2:'Eu costumo perder a paciência rápido com gente que enrola, mas você até agora me deixou curiosa. Vamos continuar, não quero parar agora...' },
      'profile-Carolina': { name:'Carolina', image:'https://randomuser.me/api/portraits/women/11.jpg',
        frase1:'Oi! Que bom que demos match, gostei bastante do seu perfil.',
        frase2:'Eu sou exigente com quem eu dedico meu tempo, e decidi dedicar pra você. Não quero que a gente perca o embalo dessa conversa agora...' },
    };

    const chatBody  = document.getElementById('chat-body');
    const userInput = document.getElementById('user-input');
    const btnSend   = document.getElementById('btn-send');
    const typingEl  = document.getElementById('typing-status');
    const overlay   = document.getElementById('overlay');
    const ppPopup   = document.getElementById('popup-premium');
    const limitePopup = document.getElementById('popup-limite');

    let chatStarted = false;
    let audio1Sent  = false;
    let audio2Sent  = false;
    let currentProfile = null;
    let audio1Duration = 8;
    let audio2Duration = 9;

    // ── Carregar perfil ──
    (function loadProfile() {
      const pid = new URLSearchParams(window.location.search).get('profileId');
      currentProfile = pid ? PROFILES[pid] : null;
      if (currentProfile) {
        const img = document.getElementById('profile-image1');
        img.src = currentProfile.image;
        img.style.display = 'block';
        document.getElementById('profile-name1').textContent = currentProfile.name;
        document.getElementById('limite-nome').textContent = currentProfile.name;
      } else {
        document.getElementById('profile-name1').textContent = 'Match';
      }
    })();

    // ── Fala via Web Speech API ──
    function falarTexto(texto, onEnd) {
      if (!window.speechSynthesis) { if (onEnd) onEnd(); return; }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(texto);
      utter.lang = 'pt-BR';
      utter.rate = 0.95;
      utter.pitch = 1.1;
      const vozes = window.speechSynthesis.getVoices();
      const voz = vozes.find(v => v.lang.startsWith('pt') && v.name.toLowerCase().includes('female'))
               || vozes.find(v => v.lang.startsWith('pt-BR'))
               || vozes.find(v => v.lang.startsWith('pt'));
      if (voz) utter.voice = voz;
      utter.onend = onEnd || null;
      window.speechSynthesis.speak(utter);
    }

    // ── Mensagem de texto ──
    function addMsg(type, text) {
      const el = document.createElement('div');
      el.className = 'message ' + (type === 'bot' ? 'bot-message' : 'user-message');
      el.textContent = text;
      chatBody.appendChild(el);
      chatBody.scrollTop = chatBody.scrollHeight;
    }

    // ── Áudio real e funcional (toca via voz sintetizada) ──
    function addAudio(fraseTexto, duracao, onEnded) {
      const profileImg = document.getElementById('profile-image1');
      const container = document.createElement('div');
      container.className = 'audio-message';

      if (profileImg.src) {
        const wrap = document.createElement('div');
        wrap.className = 'audio-profile-wrapper';
        const pic = document.createElement('img');
        pic.className = 'audio-profile-pic';
        pic.src = profileImg.src;
        pic.alt = '';
        const dot = document.createElement('div');
        dot.className = 'online-indicator';
        wrap.appendChild(pic);
        wrap.appendChild(dot);
        container.appendChild(wrap);
      }

      const btn = document.createElement('button');
      btn.className = 'audio-button';
      btn.innerHTML = '<i class="fa fa-play"></i>';

      const content = document.createElement('div');
      content.className = 'audio-content';

      const titleRow = document.createElement('div');
      titleRow.className = 'audio-title-row';
      const title = document.createElement('p');
      title.className = 'audio-title';
      title.textContent = 'Mensagem de voz';
      const durEl = document.createElement('span');
      durEl.className = 'audio-duration';
      durEl.textContent = '0:0' + duracao;
      titleRow.appendChild(title);
      titleRow.appendChild(durEl);

      const timeline = document.createElement('div');
      timeline.className = 'audio-timeline';
      const progress = document.createElement('div');
      progress.className = 'audio-progress';
      timeline.appendChild(progress);

      const waveform = document.createElement('div');
      waveform.className = 'audio-waveform';
      for (let i = 0; i < 24; i++) {
        const bar = document.createElement('div');
        bar.className = 'waveform-bar';
        const h = Math.floor(Math.random() * 16) + 4;
        bar.style.height = h + 'px';
        waveform.appendChild(bar);
      }

      content.appendChild(titleRow);
      content.appendChild(timeline);
      content.appendChild(waveform);
      container.appendChild(btn);
      container.appendChild(content);
      chatBody.appendChild(container);
      chatBody.scrollTop = chatBody.scrollHeight;

      let playing = false;
      let startTime = null;
      let animFrame = null;

      function animProgress(ts) {
        if (!startTime) startTime = ts;
        const elapsed = (ts - startTime) / 1000;
        const pct = Math.min((elapsed / duracao) * 100, 100);
        progress.style.width = pct + '%';
        const activeBars = Math.floor((waveform.children.length * pct) / 100);
        Array.from(waveform.children).forEach((bar, i) => {
          bar.style.backgroundColor = i < activeBars ? '#ff64c5' : 'rgba(255,255,255,0.18)';
        });
        const remaining = Math.max(0, duracao - elapsed);
        const mins = Math.floor(remaining / 60);
        const secs = Math.floor(remaining % 60);
        durEl.textContent = mins + ':' + (secs < 10 ? '0' : '') + secs;

        if (elapsed < duracao && playing) {
          animFrame = requestAnimationFrame(animProgress);
        } else if (elapsed >= duracao) {
          playing = false;
          btn.innerHTML = '<i class="fa fa-play"></i>';
          btn.classList.remove('playing');
          window.speechSynthesis && window.speechSynthesis.cancel();
          durEl.textContent = '0:0' + duracao;
          if (onEnded) onEnded();
        }
      }

      btn.onclick = function() {
        if (playing) {
          playing = false;
          btn.innerHTML = '<i class="fa fa-play"></i>';
          btn.classList.remove('playing');
          cancelAnimationFrame(animFrame);
          window.speechSynthesis && window.speechSynthesis.cancel();
        } else {
          playing = true;
          startTime = null;
          progress.style.width = '0%';
          btn.innerHTML = '<i class="fa fa-pause"></i>';
          btn.classList.add('playing');
          falarTexto(fraseTexto);
          animFrame = requestAnimationFrame(animProgress);
        }
      };

      // autoplay do primeiro toque (boa parte dos browsers permite após interação do usuário no chat)
      return { play: () => btn.onclick() };
    }

    // ── Fluxo principal ──
    function initChat() {
      if (chatStarted) return;
      chatStarted = true;
      addMsg('bot', 'Oi! Que bom que demos match 💜 me conta um pouco sobre você?');
    }

    function handleSend() {
      const text = userInput.value.trim();
      if (!text) return;
      addMsg('user', text);
      userInput.value = '';

      if (!audio1Sent) {
        document.getElementById('input-area').style.display = 'none';
        typingEl.style.display = 'block';

        setTimeout(() => {
          typingEl.style.display = 'none';
          const frase1 = currentProfile ? currentProfile.frase1 : 'Oi! Que bom que demos match, fiquei curiosa pra te conhecer melhor.';
          const audio1 = addAudio(frase1, audio1Duration, () => {
            // depois que o áudio 1 termina, simula novo áudio chegando
            typingEl.style.display = 'block';
            setTimeout(() => {
              typingEl.style.display = 'none';
              if (!audio2Sent) {
                const frase2 = currentProfile ? currentProfile.frase2 : 'Eu não converso assim com qualquer um, não quero que a gente pare agora...';
                const audio2 = addAudio(frase2, audio2Duration, () => {
                  audio2Sent = true;
                  // após o segundo áudio terminar, bloqueia o chat
                  setTimeout(() => mostrarLimiteExcedido(), 1200);
                });
                audio2Sent = true;
              }
            }, 2800);
          });
          audio1Sent = true;
        }, 2500);
      }
    }

    function mostrarLimiteExcedido() {
      limitePopup.classList.add('active');
      overlay.classList.add('active');
    }

    function abrirPremiumDoLimite() {
      limitePopup.classList.remove('active');
      const nome = currentProfile ? currentProfile.name : 'Ela';
      document.getElementById('pp-tease').textContent = nome + ' está online agora, esperando sua resposta...';
      ppPopup.classList.add('active');
    }

    function fecharTudo() {
      limitePopup.classList.remove('active');
      ppPopup.classList.remove('active');
      overlay.classList.remove('active');
    }

    overlay.addEventListener('click', () => {
      // não deixa fechar o bloqueio clicando fora — força decisão
      if (limitePopup.classList.contains('active') || ppPopup.classList.contains('active')) return;
    });

    btnSend.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', e => { if (e.key === 'Enter') handleSend(); });

    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }

    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(initChat, 500);
    });
  </script>
</body>
</html>
