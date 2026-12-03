// Story map engine for Rapid Streams site pages.
// A page calls RS.start(config). Chapters are <section class="step" data-view=... data-gauges=... data-chart=...>.
// Basemaps: USGS The National Map (public domain). Data: GeoJSON in ../../maps and small JSON files beside each page.

const RS = {};

RS.CFS = 35.3147; // cubic feet per cubic meter

RS.basemaps = function () {
  const usgs = (svc) => L.tileLayer(
    'https://basemap.nationalmap.gov/arcgis/rest/services/' + svc + '/MapServer/tile/{z}/{y}/{x}',
    { maxZoom: 16, attribution: 'Basemap: <a href="https://www.usgs.gov/programs/national-geospatial-program/national-map">USGS The National Map</a>' });
  return { 'Topographic': usgs('USGSTopo'), 'Imagery': usgs('USGSImageryOnly') };
};

RS.fetchJSON = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(url + ': ' + r.status); return r.json(); });

RS.start = async function (cfg) {
  const map = L.map('map', { zoomControl: true, scrollWheelZoom: false, zoomSnap: 0.25 });
  const bases = RS.basemaps();
  bases['Topographic'].addTo(map);
  map.setView([39, -95], 4); // a view must exist before vector layers are added

  const [basin, gauges, rivers, obs] = await Promise.all([
    RS.fetchJSON(cfg.basin), RS.fetchJSON(cfg.gauges),
    cfg.rivers ? RS.fetchJSON(cfg.rivers) : null, cfg.obs ? RS.fetchJSON(cfg.obs) : null]);

  // Upstream basin
  const basinLayer = L.geoJSON(basin, {
    style: () => ({ color: '#2b6cb0', weight: 1.2, fillColor: '#4a90d9', fillOpacity: 0.12 }),
    onEachFeature: (f, l) => l.bindTooltip(f.properties.name, { sticky: true }),
  }).addTo(map);

  // Rivers: blue if the water reaches the site, gray if it joins below
  const riverLayer = L.layerGroup().addTo(map);
  (rivers || []).forEach((r) => {
    L.polyline(r.c.map(([x, y]) => [y, x]), {
      color: r.u ? '#1d6fd6' : '#8a9aa3', weight: r.u ? (r.r === 1 ? 3 : 2) : 1.5,
      opacity: r.u ? 0.9 : 0.7, dashArray: r.u ? null : '4 4', interactive: false,
    }).addTo(riverLayer);
  });

  // Reach line or other extra layers
  const extras = [];
  for (const url of cfg.extras || []) {
    const d = await RS.fetchJSON(url);
    extras.push(L.geoJSON(d, {
      style: (f) => ({ color: f.properties.stroke || '#1f4e9c', weight: f.properties['stroke-width'] || 4 }),
    }).addTo(map));
  }

  // Places
  (cfg.places || []).forEach((p) => L.marker(p.at, {
    icon: L.divIcon({ className: '', html: '<span class="place">' + p.name + '</span>', iconSize: null }),
    interactive: false, keyboard: false,
  }).addTo(map));

  // Gauges
  const markers = {};
  gauges.features.forEach((f) => {
    const p = f.properties; const [x, y] = f.geometry.coordinates;
    const flow = /flow/.test(p.measures);
    const m = L.circleMarker([y, x], {
      radius: 5, color: '#ffffff', weight: 2, fillColor: flow ? '#d0342c' : '#15242c', fillOpacity: 1,
    }).addTo(map);
    const ids = [p.usgs_id && 'USGS ' + p.usgs_id, p.nws_id && 'NWS ' + p.nws_id, p.usace_cwms_id && 'Army Corps ' + p.usace_cwms_id].filter(Boolean).join('<br>');
    m.bindPopup('<b>' + p.name + '</b><br>' + p.description + (p.flood_peak ? '<br><b>Peak:</b> ' + p.flood_peak : '') + (ids ? '<br><small>' + ids + '</small>' : ''));
    markers[p.name] = { m, label: (cfg.labels || {})[p.name] || p.name };
  });

  // Rivers are simplified, so hide them when zoomed in close; the basemap shows the real channels
  // Same for the simplified basin outline when zoomed in very close
  const showAt = (layer, maxZoom) => { if (map.getZoom() >= maxZoom) map.removeLayer(layer); else if (!map.hasLayer(layer)) layer.addTo(map); };
  const riverZoom = () => { showAt(riverLayer, 9); showAt(basinLayer, 10); };
  map.on('zoomend', riverZoom);

  L.control.layers(bases, { 'Upstream basin': basinLayer, 'Rivers': riverLayer }, { collapsed: true }).addTo(map);
  L.control.scale({ imperial: true, metric: true }).addTo(map);

  const views = Object.assign({ basin: basinLayer.getBounds() }, cfg.views || {});
  const fly = (name) => {
    const v = views[name]; if (!v) return;
    const b = v instanceof L.LatLngBounds ? v : L.latLngBounds(v);
    map.flyToBounds(b, { padding: [24, 24], duration: 1.4 });
  };
  map.fitBounds(views.basin, { padding: [24, 24] });

  const highlight = (names) => {
    for (const [name, g] of Object.entries(markers)) {
      const on = names.includes(name);
      g.m.setRadius(on ? 9 : 5);
      g.m.unbindTooltip();
      if (on) { g.m.bindTooltip(g.label, { permanent: true, direction: 'right', offset: [10, 0], className: 'glabel' }).openTooltip(); g.m.bringToFront(); }
    }
  };

  // Charts
  document.querySelectorAll('[data-chart]').forEach((el) => {
    const spec = cfg.charts[el.dataset.chart];
    if (spec && obs) RS.chart(el, spec, obs);
  });

  // Chapters
  const steps = [...document.querySelectorAll('.step')];
  let current = null;
  const activate = (s) => {
    if (s === current) return; current = s;
    steps.forEach((x) => x.classList.toggle('active', x === s));
    fly(s.dataset.view);
    highlight((s.dataset.gauges || '').split('|').filter(Boolean));
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) activate(e.target); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
};

// Small SVG line chart. spec: {title, sub, kind:'flow'|'stage', log, series:[{key,name,color}], refs:[{v,label}]}
RS.chart = function (el, spec, obs) {
  const days = obs.days.map((d) => new Date(d + 'T12:00:00Z'));
  const series = spec.series.map((s) => ({
    ...s, v: (spec.kind === 'stage' ? obs.stage : obs.flow[s.key]).map((x) => (x == null ? null : spec.kind === 'stage' ? x : x * RS.CFS)),
  }));
  const W = 600, H = 250, m = { l: 58, r: 14, t: 12, b: 28 };
  const all = series.flatMap((s) => s.v).filter((x) => x != null).concat((spec.refs || []).map((r) => r.v));
  let lo = Math.min(...all), hi = Math.max(...all);
  const log = !!spec.log;
  if (log) { lo = Math.pow(10, Math.floor(Math.log10(lo))); hi = Math.pow(10, Math.ceil(Math.log10(hi))); }
  else { const pad = (hi - lo) * 0.08; lo = spec.kind === 'stage' ? Math.floor(lo - pad) : 0; hi = hi + pad; }
  const X = (i) => m.l + (i / (days.length - 1)) * (W - m.l - m.r);
  const Y = (v) => log
    ? H - m.b - ((Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * (H - m.t - m.b)
    : H - m.b - ((v - lo) / (hi - lo)) * (H - m.t - m.b);
  const fmt = (v) => spec.kind === 'stage' ? v.toFixed(2) + ' ft' : Math.round(v / 100) * 100 >= 1000 ? Math.round(v).toLocaleString('en-US') + ' cfs' : Math.round(v) + ' cfs';
  const tickLabel = (v) => spec.kind === 'stage' ? v + ' ft' : v >= 1000 ? (v / 1000).toLocaleString('en-US') + 'k' : String(v);

  let ticks = [];
  if (log) { for (let v = lo; v <= hi; v *= 10) ticks.push(v); }
  else { const step = RS.niceStep((hi - lo) / 5); for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v); }

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + spec.title + '">';
  ticks.forEach((v) => { s += '<line class="grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text class="ax" x="' + (m.l - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + tickLabel(v) + '</text>'; });
  days.forEach((d, i) => {
    if (d.getUTCDate() === 1 || d.getUTCDate() === 15) {
      s += '<text class="ax" x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }) + '</text>';
    }
  });
  (spec.refs || []).forEach((r) => { s += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(r.v) + '" y2="' + Y(r.v) + '"/><text class="reflab" x="' + (W - m.r - 4) + '" y="' + (Y(r.v) - 4) + '" text-anchor="end">' + r.label + '</text>'; });
  series.forEach((ser) => {
    let d = '', pen = false;
    ser.v.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); pen = true; });
    s += '<path d="' + d + '" fill="none" stroke="' + ser.color + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (ser.peak) {
      let k = 0; ser.v.forEach((v, i) => { if (v != null && v > ser.v[k]) k = i; });
      s += '<circle cx="' + X(k) + '" cy="' + Y(ser.v[k]) + '" r="4" fill="' + ser.color + '"/><text class="ann" x="' + (X(k) + (ser.peakDx ?? 7)) + '" y="' + (Y(ser.v[k]) + (ser.peakDy ?? -7)) + '">' + ser.peak + '</text>';
    }
  });
  s += '<line class="cursor" id="cur" x1="0" x2="0" y1="' + m.t + '" y2="' + (H - m.b) + '" visibility="hidden"/>';
  s += '<rect x="' + m.l + '" y="' + m.t + '" width="' + (W - m.l - m.r) + '" height="' + (H - m.t - m.b) + '" fill="transparent"/></svg>';

  el.innerHTML = '<p class="title">' + spec.title + '</p><p class="sub">' + spec.sub + '</p>' + s +
    '<div class="legend">' + series.map((x) => '<span style="--c:' + x.color + '">' + x.name + '</span>').join('') + '</div>' +
    '<div class="readout">Hover or tap the chart to read values.</div>';

  const svg = el.querySelector('svg'), cur = svg.querySelector('#cur'), out = el.querySelector('.readout');
  const read = (evt) => {
    const pt = svg.getBoundingClientRect();
    const cx = ((evt.touches ? evt.touches[0].clientX : evt.clientX) - pt.left) * (W / pt.width);
    const i = Math.max(0, Math.min(days.length - 1, Math.round(((cx - m.l) / (W - m.l - m.r)) * (days.length - 1))));
    cur.setAttribute('x1', X(i)); cur.setAttribute('x2', X(i)); cur.setAttribute('visibility', 'visible');
    out.textContent = days[i].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) + ': ' +
      series.map((x) => x.name + ' ' + (x.v[i] == null ? 'n/a' : fmt(x.v[i]))).join(' · ');
  };
  svg.addEventListener('mousemove', read); svg.addEventListener('touchstart', read, { passive: true });
  svg.addEventListener('mouseleave', () => cur.setAttribute('visibility', 'hidden'));
};

RS.niceStep = function (raw) {
  const p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
};
