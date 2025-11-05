// ===== PROTEÇÕES BÁSICAS =====
// Bloqueia botão direito
document.addEventListener('contextmenu', e => e.preventDefault());

// Bloqueia atalhos de teclado perigosos
document.addEventListener('keydown', e => {
  // Ctrl+S (salvar), Ctrl+U (ver código), F12, Ctrl+Shift+I/C/J (DevTools)
  if (
    (e.ctrlKey && (e.key === 's' || e.key === 'u')) ||
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && ['I', 'C', 'J', 'i', 'c', 'j'].includes(e.key))
  ) {
    e.preventDefault();
    mostrarAlerta('⚠️ Ação bloqueada por segurança!');
    return false;
  }
});

// ===== PROTEÇÃO CONTRA PRINT SCREEN AVANÇADA =====
let printAttempts = 0;
let overlayBloqueio = null;
let ctrlPressionado = false;
let printScreenPressionado = false;
let teclaWindowsPressionada = false;
let teclaAltPressionada = false;
let teclaShiftPressionada = false;

// Cria overlay de bloqueio permanente
function criarOverlayBloqueio() {
  overlayBloqueio = document.createElement('div');
  overlayBloqueio.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.95);
    z-index: 999999999;
    display: none;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 20px;
  `;
  overlayBloqueio.innerHTML = `
    <div style="font-size: 80px;">🔒</div>
    <div style="color: white; font-size: 28px; font-weight: bold; text-align: center; padding: 0 20px;">
      Conteúdo Protegido
    </div>
    <div style="color: #ccc; font-size: 16px; text-align: center; padding: 0 20px;">
      Volte para a página para visualizar
    </div>
  `;
  document.body.appendChild(overlayBloqueio);
}

// Mostra overlay de bloqueio
function mostrarOverlayBloqueio() {
  if (overlayBloqueio) {
    overlayBloqueio.style.display = 'flex';
  }
}

// Esconde overlay de bloqueio
function esconderOverlayBloqueio() {
  if (overlayBloqueio && !ctrlPressionado && !printScreenPressionado && 
      !teclaWindowsPressionada && !teclaAltPressionada && !teclaShiftPressionada) {
    overlayBloqueio.style.display = 'none';
  }
}

document.addEventListener('keydown', e => {
  // Detecta Ctrl pressionado
  if (e.key === 'Control' || e.ctrlKey) {
    ctrlPressionado = true;
    mostrarOverlayBloqueio();
    e.preventDefault();
  }
  
  // Detecta tecla Windows (Meta/Super) pressionada
  if (e.key === 'Meta' || e.metaKey || e.key === 'OS') {
    teclaWindowsPressionada = true;
    mostrarOverlayBloqueio();
    e.preventDefault();
    return false;
  }
  
  // Detecta Alt pressionado
  if (e.key === 'Alt' || e.altKey) {
    teclaAltPressionada = true;
    mostrarOverlayBloqueio();
    e.preventDefault();
  }
  
  // Detecta Shift pressionado (pode ser usado com outras teclas)
  if (e.key === 'Shift' || e.shiftKey) {
    teclaShiftPressionada = true;
    mostrarOverlayBloqueio();
    e.preventDefault();
  }
  
  // Detecta Print Screen pressionado
  if (e.key === 'PrintScreen' || e.keyCode === 44) {
    printScreenPressionado = true;
    printAttempts++;
    mostrarOverlayBloqueio();
    
    // Limpa área de transferência
    if (navigator.clipboard) {
      navigator.clipboard.writeText('').catch(() => {});
    }
    
    e.preventDefault();
    return false;
  }
  
  // Bloqueia combinações específicas perigosas
  // Windows + Shift + S (ferramenta de recorte)
  if (e.metaKey && e.shiftKey && e.key === 's') {
    mostrarOverlayBloqueio();
    e.preventDefault();
    return false;
  }
  
  // Windows + Print Screen
  if (e.metaKey && (e.key === 'PrintScreen' || e.keyCode === 44)) {
    mostrarOverlayBloqueio();
    e.preventDefault();
    return false;
  }
  
  // Alt + Print Screen (captura janela ativa)
  if (e.altKey && (e.key === 'PrintScreen' || e.keyCode === 44)) {
    mostrarOverlayBloqueio();
    e.preventDefault();
    return false;
  }
  
  // Bloqueia Ctrl+P / Cmd+P (imprimir)
  if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
    mostrarOverlayBloqueio();
    e.preventDefault();
    mostrarAlerta('⚠️ Impressão desabilitada por segurança!');
    return false;
  }
  
  // Bloqueia F12 e outras teclas F
  if (e.key === 'F12' || e.keyCode === 123) {
    mostrarOverlayBloqueio();
    e.preventDefault();
    return false;
  }
  
  // Bloqueia combinações perigosas com Ctrl
  if (e.ctrlKey && ['s', 'u', 'S', 'U'].includes(e.key)) {
    mostrarOverlayBloqueio();
    e.preventDefault();
    mostrarAlerta('⚠️ Ação bloqueada por segurança!');
    return false;
  }
  
  // Bloqueia Ctrl+Shift+I/C/J (DevTools)
  if (e.ctrlKey && e.shiftKey && ['I', 'C', 'J', 'i', 'c', 'j'].includes(e.key)) {
    mostrarOverlayBloqueio();
    e.preventDefault();
    return false;
  }
});

// Detecta quando solta as teclas
document.addEventListener('keyup', e => {
  // Detecta quando solta Ctrl
  if (e.key === 'Control') {
    ctrlPressionado = false;
    esconderOverlayBloqueio();
  }
  
  // Detecta quando solta tecla Windows
  if (e.key === 'Meta' || e.key === 'OS') {
    teclaWindowsPressionada = false;
    esconderOverlayBloqueio();
  }
  
  // Detecta quando solta Alt
  if (e.key === 'Alt') {
    teclaAltPressionada = false;
    esconderOverlayBloqueio();
  }
  
  // Detecta quando solta Shift
  if (e.key === 'Shift') {
    teclaShiftPressionada = false;
    esconderOverlayBloqueio();
  }
  
  // Detecta quando solta Print Screen
  if (e.key === 'PrintScreen' || e.keyCode === 44) {
    printScreenPressionado = false;
    
    // Limpa clipboard novamente
    if (navigator.clipboard) {
      navigator.clipboard.writeText('').catch(() => {});
    }
    
    esconderOverlayBloqueio();
  }
});

// Detecta quando perde foco da janela (possível Alt+Tab durante print)
window.addEventListener('blur', () => {
  if (ctrlPressionado || printScreenPressionado || teclaWindowsPressionada || 
      teclaAltPressionada || teclaShiftPressionada) {
    mostrarOverlayBloqueio();
  }
});

// ===== PROTEÇÃO ESPECÍFICA PARA MOBILE - BOTÕES DE VOLUME =====
let ultimoVolume = null;
let verificadorVolumeAtivo = false;

function iniciarProtecaoVolumeMobile() {
  // Só funciona em mobile
  if (!isMobile()) {
    return;
  }
  
  // Detecta mudanças de volume (possível screenshot)
  document.addEventListener('volumechange', () => {
    mostrarOverlayBloqueio();
    
    setTimeout(() => {
      esconderOverlayBloqueio();
    }, 2000);
  });
  
  // Detecta gestos de múltiplos toques (possível screenshot em alguns devices)
  let touchCount = 0;
  
  document.addEventListener('touchstart', (e) => {
    touchCount = e.touches.length;
    
    // Se detectar 3+ toques simultâneos (alguns androids usam isso pra screenshot)
    if (touchCount >= 3) {
      mostrarOverlayBloqueio();
      e.preventDefault();
      
      setTimeout(() => {
        esconderOverlayBloqueio();
      }, 2000);
    }
  });
  
  // Detecta quando usuário pressiona Power + Volume (screenshot comum em Android)
  let powerButtonPressed = false;
  
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Página ficou oculta, possível screenshot
      mostrarOverlayBloqueio();
      powerButtonPressed = true;
      
      setTimeout(() => {
        powerButtonPressed = false;
        if (document.visibilityState === 'visible') {
          esconderOverlayBloqueio();
        }
      }, 3000);
    }
  });
  
  // Monitora eventos de teclado em mobile (alguns emuladores)
  document.addEventListener('keydown', (e) => {
    // Códigos de teclas de volume em alguns dispositivos
    if (e.keyCode === 24 || e.keyCode === 25) { // Volume Up/Down
      mostrarOverlayBloqueio();
      e.preventDefault();
      
      setTimeout(() => {
        esconderOverlayBloqueio();
      }, 2000);
    }
  });
  
  // Detecta shake (alguns apps de screenshot usam)
  if (window.DeviceMotionEvent) {
    let lastX = 0, lastY = 0, lastZ = 0;
    
    window.addEventListener('devicemotion', (e) => {
      const acc = e.accelerationIncludingGravity;
      
      if (acc) {
        const deltaX = Math.abs(acc.x - lastX);
        const deltaY = Math.abs(acc.y - lastY);
        const deltaZ = Math.abs(acc.z - lastZ);
        
        // Detecta movimento brusco
        if (deltaX + deltaY + deltaZ > 30) {
          mostrarOverlayBloqueio();
          
          setTimeout(() => {
            esconderOverlayBloqueio();
          }, 1500);
        }
        
        lastX = acc.x;
        lastY = acc.y;
        lastZ = acc.z;
      }
    });
  }
  
  // Detecta screenshot via Share API (Android/iOS)
  if (navigator.share) {
    const observer = new MutationObserver(() => {
      mostrarOverlayBloqueio();
      setTimeout(() => esconderOverlayBloqueio(), 2000);
    });
  }
  
  console.log('🔒 Proteção mobile ativada - Volume e gestos bloqueados');
}

// ===== FUNÇÃO DE ALERTA CUSTOMIZADA =====
function mostrarAlerta(mensagem) {
  // Cria alerta discreto no topo
  const alerta = document.createElement('div');
  alerta.textContent = mensagem;
  alerta.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(255, 68, 68, 0.95);
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: bold;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    animation: slideIn 0.3s ease-out;
  `;
  
  document.body.appendChild(alerta);
  
  setTimeout(() => {
    alerta.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => alerta.remove(), 300);
  }, 3000);
}

function mostrarAlertaForte(mensagem) {
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    z-index: 9999999;
    display: flex;
    justify-content: center;
    align-items: center;
    animation: fadeIn 0.3s;
  `;
  
  const box = document.createElement('div');
  box.style.cssText = `
    background: white;
    padding: 40px;
    border-radius: 12px;
    text-align: center;
    max-width: 500px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  `;
  box.innerHTML = `
    <div style="font-size: 60px; margin-bottom: 20px;">🔒</div>
    <div style="font-size: 18px; color: #333; white-space: pre-line;">${mensagem}</div>
    <button onclick="this.parentElement.parentElement.remove()" 
            style="margin-top: 30px; padding: 12px 30px; background: #25d366; 
                   color: white; border: none; border-radius: 6px; font-size: 16px; 
                   cursor: pointer; font-weight: bold;">
      OK, ENTENDI
    </button>
  `;
  
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  
  setTimeout(() => overlay.remove(), 8000);
}

// ===== ADICIONA ESTILOS DE ANIMAÇÃO =====
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;
document.head.appendChild(style);

// ===== PROTEÇÃO COM MARCA D'ÁGUA DINÂMICA =====
function adicionarMarcaDagua() {
  const marcaDagua = document.createElement('div');
  marcaDagua.id = 'marca-dagua-invisivel';
  marcaDagua.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.015;
    font-size: 80px;
    transform: rotate(-45deg);
    display: flex;
    align-items: center;
    justify-content: center;
    color: red;
    font-weight: bold;
    white-space: nowrap;
  `;
  
  const agora = new Date();
  const data = agora.toLocaleDateString('pt-BR');
  const hora = agora.toLocaleTimeString('pt-BR');
  
  marcaDagua.textContent = `© PROTEGIDO - ${data} ${hora}`;
  document.body.appendChild(marcaDagua);
}

// ===== PROTEÇÃO CONTRA DRAG & DROP DE IMAGENS =====
function protegerImagens() {
  const imagens = document.querySelectorAll('img');
  imagens.forEach(img => {
    img.setAttribute('draggable', 'false');
    img.style.userSelect = 'none';
    img.style.webkitUserSelect = 'none';
    
    // Previne arrastar imagem
    img.addEventListener('dragstart', e => e.preventDefault());
    img.addEventListener('drop', e => e.preventDefault());
  });
}

// ===== DETECÇÃO DE FERRAMENTAS DE DESENVOLVEDOR =====
// Apenas para desktop - mobile não tem DevTools
let devtoolsWarningShown = false;

function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
         window.innerWidth <= 768;
}

function detectarDevTools() {
  // Não detecta em mobile
  if (isMobile()) {
    return;
  }
  
  const threshold = 160;
  const widthThreshold = window.outerWidth - window.innerWidth > threshold;
  const heightThreshold = window.outerHeight - window.innerHeight > threshold;
  
  if (widthThreshold || heightThreshold) {
    if (!devtoolsWarningShown) {
      devtoolsWarningShown = true;
      mostrarAlertaForte('⚠️ FERRAMENTAS DE DESENVOLVEDOR DETECTADAS!\n\nEste conteúdo é protegido.\nPor favor, feche as ferramentas de desenvolvedor.');
    }
  }
}

// Verifica DevTools a cada 1 segundo (apenas desktop)
setInterval(() => {
  if (!isMobile()) {
    detectarDevTools();
  }
}, 1000);

// ===== PROTEÇÃO CONTRA SELEÇÃO DE TEXTO =====
document.addEventListener('selectstart', e => {
  // Permite seleção apenas no botão
  if (!e.target.closest('.botao-link')) {
    e.preventDefault();
  }
});

// ===== OFUSCAR CONTEÚDO QUANDO JANELA PERDE FOCO =====
let blurOverlay;

function criarOverlayBlur() {
  blurOverlay = document.createElement('div');
  blurOverlay.id = 'blur-overlay';
  blurOverlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.95);
    z-index: 99999;
    display: none;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 20px;
  `;
  blurOverlay.innerHTML = `
    <div style="font-size: 80px;">🔒</div>
    <div style="color: white; font-size: 28px; font-weight: bold; text-align: center; padding: 0 20px;">
      Conteúdo Protegido
    </div>
    <div style="color: #ccc; font-size: 16px; text-align: center; padding: 0 20px;">
      Volte para a página para visualizar
    </div>
  `;
  document.body.appendChild(blurOverlay);
}

window.addEventListener('blur', () => {
  if (blurOverlay) {
    blurOverlay.style.display = 'flex';
  }
});

window.addEventListener('focus', () => {
  if (blurOverlay) {
    blurOverlay.style.display = 'none';
  }
});

// ===== WATERMARK VISÍVEL SOBRE IMAGENS =====
// Watermark removido para melhor visualização
// Proteção mantida através de outras camadas de segurança

function adicionarWatermarkNasImagens() {
  // Função desabilitada - watermark removido
}

function aplicarWatermark(img) {
  // Watermark removido - proteção mantida através de outras camadas
  // As imagens continuam protegidas contra cópia, print screen, etc.
}

// ===== DESABILITA CONSOLE PARA DIFICULTAR DEBUGGING =====
function desabilitarConsole() {
  // Salva funções originais (para uso interno se necessário)
  const noop = () => {};
  
  ['log', 'debug', 'info', 'warn', 'error'].forEach(method => {
    console[method] = noop;
  });
}

// ===== PROTEÇÃO CONTRA CÓPIA DE TEXTO =====
document.addEventListener('copy', e => {
  e.preventDefault();
  mostrarAlerta('⚠️ Cópia de conteúdo bloqueada!');
  
  if (navigator.clipboard) {
    navigator.clipboard.writeText('Conteúdo protegido - © Sacolas Personalizadas').catch(() => {});
  }
  
  return false;
});

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
  console.log('🔒 Sistema de proteção ativado');
  
  adicionarMarcaDagua();
  criarOverlayBlur();
  criarOverlayBloqueio(); // Cria overlay de proteção contra print
  protegerImagens();
  desabilitarConsole();
  iniciarProtecaoVolumeMobile(); // Ativa proteção para mobile
  
  // Pequeno delay para garantir que imagens estejam carregadas
  setTimeout(adicionarWatermarkNasImagens, 500);
  
  console.log = () => {}; // Última desativação do console
});

// Proteção adicional quando página carrega completamente
window.addEventListener('load', () => {
  protegerImagens();
  adicionarWatermarkNasImagens();
});

// ===== PROTEÇÃO CONTRA FERRAMENTAS DE CAPTURA =====
// Detecta se página está sendo carregada em iframe (possível captura)
if (window.self !== window.top) {
  document.body.innerHTML = '<h1 style="text-align: center; margin-top: 50px;">⚠️ Conteúdo protegido - Visualização não autorizada</h1>';
}