// Voix de Maya et Kenzo, partagées entre les applis (mêmes réglages que BlipNav).
(() => {
  let voices = [];
  const load = () => { try { voices = speechSynthesis.getVoices() || []; } catch {} };
  if ('speechSynthesis' in window) { load(); speechSynthesis.onvoiceschanged = load; }
  const settings = () => { try { return JSON.parse(localStorage.getItem('bn.settings')) || {}; } catch { return {}; } };
  const save = s => { try { localStorage.setItem('bn.settings', JSON.stringify(s)); } catch {} };
  const nm = v => v.name.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const FEM = /amelie|audrey|marie|aurelie|celine|virginie|chantal|julie|lea|samantha|karen|moira|tessa|ava|zoe|allison|susan|victoria|female|femme/i;
  const MALE = /thomas|daniel|alex|fred|nicolas|jacques|aaron|arthur|evan|tom|oliver|reed|male|homme/i;
  const quality = v => /premium/i.test(v.name) ? 3 : /enhanced|amelior|siri|neural|natural/i.test(nm(v)) ? 2 : 0;
  function pick(guide, lang) {
    const s = settings(), chosen = (s.voiceName || {})[guide + ':' + lang], c = voices.filter(v => v.lang.toLowerCase().startsWith(lang));
    if (chosen) { const v = c.find(v => v.name === chosen); if (v) return v; }
    const want = guide === 'kenzo' ? MALE : FEM, avoid = guide === 'kenzo' ? /female|femme/i : MALE;
    const sc = v => (want.test(nm(v)) && !avoid.test(nm(v)) ? 10 : 0) + quality(v) * 3;
    return c.slice().sort((a, b) => sc(b) - sc(a))[0] || null;
  }
  let primed = false, last = null;
  function say(text) {
    const s = settings(), lang = s.lang === 'en' ? 'en' : 'fr', guide = s.guide === 'kenzo' ? 'kenzo' : 'maya';
    if (s.lang === 'off' || !('speechSynthesis' in window) || !text) return;
    if (!voices.length) load();
    if (!primed) { try { speechSynthesis.cancel(); } catch {} primed = true; }
    const u = new SpeechSynthesisUtterance(text), v = pick(guide, lang);
    if (v) u.voice = v; u.lang = v?.lang || (lang === 'en' ? 'en-US' : 'fr-FR');
    u.volume = 1; u.pitch = guide === 'kenzo' ? .92 : 1.02; u.rate = guide === 'kenzo' ? .96 : .9;
    last = u; speechSynthesis.speak(u);
  }
  // line({ maya: [[fr...], [en...]], kenzo: [[fr...], [en...]] }, vars)
  function line(set, vars = {}) {
    const s = settings(), g = s.guide === 'kenzo' ? 'kenzo' : 'maya', opts = set[g][s.lang === 'en' ? 1 : 0];
    return opts[Math.floor(Math.random() * opts.length)].replace(/\{(\w)\}/g, (_, k) => vars[k] ?? '');
  }
  window.Voice = { say, line, settings, save, load };
})();
