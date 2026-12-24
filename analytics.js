/* Aggregate view counter v1. No cookies, session identifiers, IP storage, or full page URLs. */
(() => {
  'use strict';
  if (window.__aggregateViewCounterLoaded) return;
  window.__aggregateViewCounterLoaded = true;
  const endpoint = 'https://website-view-collector.simong5.chatgpt.site/view';
  const preference = 'aggregate-page-counts-disabled';
  const validLangs = new Set(['en','fr','es','nl','de','it','pt','ar']);
  const repo = location.hostname === 'gsimon-ops.github.io' ? location.pathname.split('/')[1] : '';
  const locale = () => {
    const v = (document.documentElement.lang || '').toLowerCase().split('-')[0];
    return validLangs.has(v) ? v : 'other';
  };
  const labels = {
    en: ['Anonymous audience measurement: this counter records only daily totals by website, hosting platform and language, without cookies or stored IP addresses.', 'Disable future page counts', 'Enable page counts', 'Page counts disabled by your browser privacy settings.', 'Preference could not be saved in this browser.'],
    fr: ["Mesure d’audience anonyme : ce compteur enregistre uniquement des totaux quotidiens par site, hébergeur et langue, sans cookies ni adresses IP enregistrées.", "Désactiver les futurs comptages", "Activer les comptages", "Comptage désactivé par les paramètres de confidentialité du navigateur.", "La préférence n’a pas pu être enregistrée dans ce navigateur."],
    es: ['Medición de audiencia anónima: este contador registra únicamente totales diarios por sitio, alojamiento e idioma, sin cookies ni direcciones IP almacenadas.', 'Desactivar futuros recuentos', 'Activar recuentos', 'Recuento desactivado por la configuración de privacidad del navegador.', 'No se pudo guardar la preferencia en este navegador.'],
    nl: ['Anonieme publieksmeting: deze teller registreert uitsluitend dagtotalen per website, hostingplatform en taal, zonder cookies of opgeslagen IP-adressen.', 'Toekomstige tellingen uitschakelen', 'Tellingen inschakelen', 'Tellingen zijn uitgeschakeld door de privacyinstellingen van uw browser.', 'De voorkeur kon niet worden opgeslagen.'],
    de: ['Anonyme Reichweitenmessung: Dieser Zähler erfasst nur Tagessummen nach Website, Hosting-Plattform und Sprache, ohne Cookies oder gespeicherte IP-Adressen.', 'Künftige Zählungen deaktivieren', 'Zählungen aktivieren', 'Zählungen sind durch die Datenschutzeinstellungen Ihres Browsers deaktiviert.', 'Die Einstellung konnte nicht gespeichert werden.'],
    pt: ['Medição anónima de audiência: este contador regista apenas totais diários por sítio, plataforma e idioma, sem cookies nem endereços IP armazenados.', 'Desativar contagens futuras', 'Ativar contagens', 'Contagens desativadas pelas definições de privacidade do navegador.', 'Não foi possível guardar a preferência.'],
    ar: ['قياس الجمهور بشكل مجهول: يسجل هذا العدّاد المجاميع اليومية فقط حسب الموقع ومنصة الاستضافة واللغة، دون ملفات تعريف ارتباط أو تخزين عناوين IP.', 'إيقاف العدّ مستقبلاً', 'تفعيل العدّ', 'العدّ معطّل حسب إعدادات الخصوصية في المتصفح.', 'تعذر حفظ التفضيل في هذا المتصفح.'],
    it: ['Misurazione anonima del pubblico: il contatore registra solo totali giornalieri per sito, piattaforma e lingua, senza cookie o indirizzi IP memorizzati.', 'Disattiva i conteggi futuri', 'Attiva i conteggi', 'Conteggi disattivati dalle impostazioni di privacy del browser.', 'Impossibile salvare la preferenza.']
  };
  const blockedByBrowser = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
  let disabled = false, sent = false;
  try { disabled = localStorage.getItem(preference) === '1'; } catch (_) {}
  function send() {
    if (sent || disabled || blockedByBrowser() || document.visibilityState !== 'visible') return;
    sent = true;
    fetch(endpoint, {method:'POST', mode:'cors', keepalive:true, credentials:'omit', referrerPolicy:'no-referrer', headers:{'Content-Type':'text/plain;charset=UTF-8'}, body:JSON.stringify({repo,language:locale()})}).catch(() => {});
  }
  function start() {
    if (!document.body) return;
    const t = labels[locale()] || labels.en;
    const notice = document.createElement('aside');
    notice.setAttribute('aria-label', t[0]);
    notice.style.cssText = 'box-sizing:border-box;max-width:76rem;margin:20px auto 10px;padding:12px 20px;text-align:center;font:inherit;font-size:13px;line-height:1.55;border-top:1px solid currentColor;opacity:.82';
    const msg = document.createElement('span');
    msg.textContent = t[0] + ' ';
    notice.appendChild(msg);
    if (blockedByBrowser()) {
      const status = document.createElement('span'); status.textContent = t[3]; notice.appendChild(status);
    } else {
      const button = document.createElement('button');
      button.type = 'button';
      button.style.cssText = 'border:0;background:transparent;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;padding:5px 3px';
      const status = document.createElement('span'); status.setAttribute('aria-live','polite');
      function update(){button.textContent=disabled?t[2]:t[1];}
      update();
      button.addEventListener('click', () => {
        disabled = !disabled;
        try { if(disabled) localStorage.setItem(preference,'1'); else localStorage.removeItem(preference); status.textContent=''; }
        catch (_) { status.textContent=' '+t[4]; }
        update();
        if (!disabled) send();
      });
      notice.appendChild(button); notice.appendChild(status);
    }
    document.body.appendChild(notice);
    document.addEventListener('visibilitychange',send);
    send();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();
