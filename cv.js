// Loeb CV andmed failist data.json ja lisab need lehele.
document.addEventListener('DOMContentLoaded', async () => {
  let d;
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    d = await res.json();
  } catch (err) {
    console.error('Andmete laadimine ebaõnnestus:', err);
    document.querySelector('.hero__lead').textContent =
      'Andmeid ei õnnestunud laadida. Ava leht GitHub Pagesi kaudu (mitte failina).';
    return;
  }

  // Abifunktsioon: loo element koos klassi ja tekstiga
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const $ = (sel) => document.querySelector(sel);

  const taisnimi = `${d.nimi} ${d.perekonnanimi}`;

  // Pealkiri, logo, jalus
  document.title = `${taisnimi} – CV`;
  $('.logo__mark').textContent = d.nimi[0] + d.perekonnanimi[0];
  $('.logo__name').textContent = taisnimi;
  $('.footer p').textContent = `© ${new Date().getFullYear()} ${taisnimi}`;

  // Hero
  $('.tag').textContent = `${d.amet} · ${d.asukoht.split(',')[0]}`;
  $('.hero h1').textContent = `Tere, mina olen ${taisnimi}`;
  $('.hero__lead').textContent = d.tutvustus;

  // Töökogemus
  const kogemus = $('#kogemus .list');
  kogemus.replaceChildren();
  d.kogemus.forEach((k) => {
    const a = el('article', 'card');
    a.append(
      el('p', 'card__date', k.periood),
      el('h3', '', k.ametikoht),
      el('p', 'card__place', k.ettevote),
      el('p', 'card__text', k.kirjeldus)
    );
    kogemus.append(a);
  });

  // Haridus
  const haridus = $('#haridus .grid-2');
  haridus.replaceChildren();
  d.haridus.forEach((h) => {
    const a = el('article', 'card card--beige');
    a.append(
      el('p', 'card__date', h.periood),
      el('h3', '', h.eriala),
      el('p', 'card__place', h.kool)
    );
    haridus.append(a);
  });

  // Oskused
  const oskused = $('.chips');
  oskused.replaceChildren();
  d.oskused.forEach((o) => oskused.append(el('li', '', o)));

  // Keeled
  const keeled = $('.langs');
  keeled.replaceChildren();
  d.keeled.forEach((k) => {
    const li = el('li');
    li.append(el('span', '', k.keel), el('span', 'level', k.tase));
    keeled.append(li);
  });

  // Kontakt
  const kontakt = $('.contact__details');
  kontakt.replaceChildren();
  const rida = (silt, sisu) => {
    const div = el('div');
    div.append(el('dt', '', silt));
    const dd = el('dd');
    if (typeof sisu === 'string') dd.textContent = sisu;
    else dd.append(sisu);
    div.append(dd);
    kontakt.append(div);
  };
  const link = (tekst, href, blank) => {
    const a = el('a', '', tekst);
    a.href = href;
    if (blank) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  };
  rida('E-post', link(d.email, 'mailto:' + d.email));
  rida('Telefon', link(d.telefon, 'tel:' + d.telefon.replace(/\s/g, '')));
  rida('Vanus', `${d.vanus} aastat`);
  rida('Asukoht', d.asukoht);
  rida('LinkedIn', link(d.linkedin.tekst, d.linkedin.url, true));
});
