// Temps réel (positions des joueurs, parties en crew, overlay de stream).
// Serveur MQTT public et gratuit : rien n'est stocké, les messages ne passent que pendant
// que l'appli est ouverte. Pour un vrai lancement, remplacer par un service dédié.
(() => {
  const BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
  const ROOT = 'blipnav/v1/';
  let client = null, bi = 0, subs = new Set(), handlers = [], statusFns = [];
  const setStatus = s => statusFns.forEach(f => f(s));

  function connect() {
    if (client || typeof mqtt === 'undefined') return client;
    client = mqtt.connect(BROKERS[bi % BROKERS.length], { clientId: 'bn_' + Math.random().toString(16).slice(2, 12), clean: true, reconnectPeriod: 5000, connectTimeout: 8000, keepalive: 30 });
    let fails = 0;
    client.on('connect', () => { fails = 0; setStatus('on'); subs.forEach(t => client.subscribe(ROOT + t)); });
    client.on('close', () => setStatus('off'));
    client.on('error', () => {
      setStatus('off');
      if (++fails >= 2) { try { client.end(true); } catch {} client = null; bi++; setTimeout(connect, 1500); }   // essaie l'autre serveur
    });
    client.on('message', (topic, msg) => {
      if (!msg || !msg.length) { handlers.forEach(h => h(topic.slice(ROOT.length), { __deleted: 1 })); return; }   // message retenu effacé
      let data; try { data = JSON.parse(msg.toString()); } catch { return; }
      if (!data || typeof data !== 'object') return;
      handlers.forEach(h => h(topic.slice(ROOT.length), data));
    });
    return client;
  }

  window.Live = {
    sub(t) { connect(); if (!subs.has(t)) { subs.add(t); if (client?.connected) client.subscribe(ROOT + t); } },
    unsub(t) { if (subs.delete(t) && client?.connected) client.unsubscribe(ROOT + t); },
    setSubs(list) { for (const t of [...subs]) if (!list.includes(t)) this.unsub(t); list.forEach(t => this.sub(t)); },
    pub(t, obj, retain = false) { connect(); if (client?.connected) client.publish(ROOT + t, JSON.stringify(obj), { retain, qos: retain ? 1 : 0 }); },
    clear(t) { connect(); if (client?.connected) client.publish(ROOT + t, '', { retain: true, qos: 1 }); },
    on(h) { handlers.push(h); },
    onStatus(f) { statusFns.push(f); },
    get connected() { return !!client?.connected; },
    id: (() => { try { let id = localStorage.getItem('live.id'); if (!id) { id = Math.random().toString(36).slice(2, 12); localStorage.setItem('live.id', id); } return id; } catch { return Math.random().toString(36).slice(2, 12); } })()
  };
  // Texte venant des autres joueurs : toujours nettoyé avant affichage
  window.Live.clean = (s, n = 20) => String(s ?? '').replace(/[<>&"'`]/g, '').slice(0, n);
})();
