(() => {
  'use strict';
  const cfg = window.VELTRIX_CONFIG || {};
  const apiBase = String(cfg.API_BASE_URL || '').replace(/\/$/, '');
  const $ = (id) => document.getElementById(id);
  const toast = (message) => {
    const el = $('toast'); el.textContent = message; el.classList.add('show');
    window.setTimeout(() => el.classList.remove('show'), 3200);
  };
  $('year').textContent = new Date().getFullYear();
  const menu = $('mainNav');
  $('menuToggle').addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    $('menuToggle').setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  const invite = String(cfg.DISCORD_INVITE_URL || '');
  if (/^https:\/\/discord\.gg\/[A-Za-z0-9]+$/.test(invite) || /^https:\/\/discord\.com\/invite\/[A-Za-z0-9]+$/.test(invite)) {
    $('discordInvite').href = invite; $('discordInvite').target = '_blank'; $('discordInvite').rel = 'noopener noreferrer';
  } else {
    $('discordInvite').addEventListener('click', e => { e.preventDefault(); toast('Link oficial do Discord ainda não configurado.'); });
  }

  const login = () => {
    if (!apiBase || !/^https:\/\//.test(apiBase)) {
      toast('Backend HTTPS ainda não configurado. O portal público continua disponível.');
      return;
    }
    window.location.assign(apiBase + '/auth/login');
  };
  $('loginButton').addEventListener('click', e => { e.preventDefault(); login(); });
  $('accountLogin').addEventListener('click', e => { e.preventDefault(); login(); });

  async function refreshPublicStatus() {
    if (!apiBase) return;
    try {
      const response = await fetch(apiBase + '/api/public/status', { method: 'GET', headers: { 'Accept': 'application/json' }, cache: 'no-store', credentials: 'omit' });
      if (!response.ok) throw new Error('status ' + response.status);
      const data = await response.json();
      const online = data.server_online === true;
      $('serverState').textContent = online ? 'ONLINE' : (data.server_online === false ? 'OFFLINE' : 'INDISPONÍVEL');
      $('heroStatus').innerHTML = 'STATUS DO SERVIDOR: <b>' + (online ? 'ONLINE' : (data.server_online === false ? 'OFFLINE' : 'INDISPONÍVEL')) + '</b>';
      $('playersOnline').textContent = Number.isInteger(data.players_online) ? String(data.players_online) : '—';
      $('serverAddress').textContent = typeof data.connect_address === 'string' && data.connect_address ? data.connect_address : 'NÃO DISPONÍVEL';
      $('lastUpdate').textContent = new Date().toLocaleTimeString('pt-BR', {hour:'2-digit',minute:'2-digit'});
      $('statusNote').textContent = 'Informações recebidas do backend Veltrix. Campos não fornecidos pela API permanecem indisponíveis.';
    } catch (_) {
      $('serverState').textContent = 'INDISPONÍVEL';
      $('heroStatus').innerHTML = 'STATUS DO SERVIDOR: <b>INDISPONÍVEL</b>';
      $('statusNote').textContent = 'Não foi possível consultar o backend. Nenhum status ou quantidade de jogadores foi presumido.';
    }
  }
  refreshPublicStatus();
  if (apiBase) window.setInterval(refreshPublicStatus, 60000);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();
