// Capa de datos del panel /admin. Sin conexión en aq-config.js (AQ_DB) funciona en modo demostración (localStorage). El bloque "live" es el conector anterior: adáptalo a la nueva base de datos.
(function () {
  const STATUSES = ['Nuevo', 'Pendiente de revisión', 'Contactado', 'En seguimiento', 'Cerrado'];
  const KINDS = { general: 'Consulta general', propiedad: 'Consulta de propiedad', asesoramiento: 'Asesoramiento', guia: 'Solicitud de guía', asistente: 'Desde asistente' };
  const cfg = window.AQ_DB || {}, live = !!(cfg.url && cfg.anonKey);
  let sb = null, me = null;
  const DKEY = 'aq_admin_demo_v1', SKEY = 'aq_admin_demo_session', FKEY = 'aq_admin_fail';
  // 5 intentos fallidos seguidos bloquean el acceso 15 minutos en este navegador
  const failHit = () => { try { const f = JSON.parse(localStorage.getItem(FKEY) || '{}'), n = (f.n || 0) + 1; localStorage.setItem(FKEY, JSON.stringify(n >= 5 ? { n: 0, until: Date.now() + 15 * 60000 } : { n })); } catch (_) {} };
  const failClear = () => { try { localStorage.removeItem(FKEY); } catch (_) {} };

  function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function seed() {
    const r = rnd(42), pick = a => a[Math.floor(r() * a.length)], now = Date.now();
    const profiles = [
      { id: 'u-admin', email: 'admin@demo.local', full_name: 'Laura Benítez', role: 'admin', active: true, created_at: new Date(now - 90 * 864e5).toISOString() },
      { id: 'u-as1', email: 'asesor@demo.local', full_name: 'Diego Ortiz', role: 'asesor', active: true, created_at: new Date(now - 80 * 864e5).toISOString() },
      { id: 'u-as2', email: 'asesor2@demo.local', full_name: 'Marta Giménez', role: 'asesor', active: true, created_at: new Date(now - 60 * 864e5).toISOString() }
    ];
    const names = ['Carlos Ruiz', 'Ana López', 'Javier Martín', 'Lucía Fernández', 'Pablo Sánchez', 'Elena Gómez', 'Sergio Díaz', 'Marta Romero', 'Andrés Navarro', 'Cristina Torres', 'Raúl Domínguez', 'Patricia Vázquez', 'Iván Ramos', 'Sonia Gil', 'Alberto Serrano', 'Nuria Molina', 'Óscar Blanco', 'Beatriz Castro', 'Rubén Ortega', 'Silvia Rubio', 'Hugo Marín', 'Irene Sanz', 'Diego Iglesias', 'Rocío Medina', 'Adrián Garrido', 'Clara Cortés', 'Mario Castillo', 'Eva Santos', 'Jorge Lozano', 'Alba Guerrero', 'Tomás Cano', 'Noelia Prieto', 'Víctor Méndez', 'Laura Calvo', 'Daniel Cruz', 'Sara Gallego', 'Álvaro Vidal', 'Julia León', 'Marcos Herrera', 'Paula Peña', 'Gonzalo Flores', 'Inés Cabrera'];
    const props = [['AQ-001', 'Departamento en Villa Morra'], ['AQ-002', 'Casa con jardín en Villa Morra'], ['AQ-003', 'Torre corporativa · 2 dormitorios'], ['AQ-004', 'Departamento de 3 dormitorios'], ['AQ-005', 'Terreno en el centro'], ['', '']];
    const leads = [], acts = []; let ai = 1;
    names.forEach((n, i) => {
      const age = Math.floor(r() * 58) + 0.2, created = now - age * 864e5 - Math.floor(r() * 9) * 36e5;
      const d = new Date(created); d.setUTCHours(11 + Math.floor(r() * 11)); // franjas de tarde en España
      const kind = pick(['general', 'propiedad', 'propiedad', 'asesoramiento', 'guia', 'asistente']);
      const pr = kind === 'propiedad' ? pick(props.slice(0, 5)) : ['', ''];
      const stIdx = age < 2 ? 0 : Math.min(4, Math.floor(r() * 5.2));
      const asg = stIdx === 0 && r() < .5 ? null : pick(['u-as1', 'u-as2', 'u-as1']);
      const id = 'd' + (1000 + i), t0 = d.getTime();
      const L = { id, ref: 'L-' + (7100 + i * 7).toString(36).toUpperCase(), created_at: new Date(t0).toISOString(), updated_at: new Date(t0).toISOString(), name: n,
        email: n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '.') + '@correo.es', phone: '+34 6' + String(10000000 + Math.floor(r() * 89999999)).slice(0, 8),
        country: pick(['España', 'España', 'España', 'Paraguay', 'Argentina']), kind, property_id: pr[0], property_title: pr[1], goal: pick(['Vivienda propia', 'Inversión para alquilar', 'Segunda residencia', '']), term: pick(['Menos de 3 meses', '3–6 meses', 'Más de 6 meses', '']),
        guide: kind === 'guia' ? 'Checklist de compra' : '', message: pick(['Me interesa conocer el proceso de compra desde Madrid.', '¿Sigue disponible? Me gustaría una videollamada.', 'Quisiera saber gastos totales aproximados.', 'Busco algo para alquilar por temporadas.', 'Necesito información sobre el poder y la apostilla.']),
        source: kind === 'propiedad' ? '#/propiedad/' + pr[0] : pick(['#/contacto', '#/espana-paraguay', '#/guias', '#/']), status: STATUSES[stIdx], assigned_to: asg, first_contact_at: null, closed_count: 0, consent_at: new Date(t0).toISOString(), consent_text: 'Política de privacidad v1' };
      acts.push({ id: ai++, lead_id: id, actor: null, type: 'creado', to_status: 'Nuevo', note: 'Origen: ' + L.source, created_at: L.created_at });
      let t = t0;
      if (asg) { t += (1 + r() * 10) * 36e5; acts.push({ id: ai++, lead_id: id, actor: 'u-admin', type: 'asignado', note: profiles.find(p => p.id === asg).full_name, created_at: new Date(t).toISOString() }); }
      for (let s = 1; s <= stIdx; s++) {
        t += (2 + r() * 40) * 36e5; if (t > now) t = now - 36e5;
        acts.push({ id: ai++, lead_id: id, actor: asg || 'u-admin', type: 'estado', from_status: STATUSES[s - 1], to_status: STATUSES[s], created_at: new Date(t).toISOString() });
        if (s === 2) { L.first_contact_at = new Date(t).toISOString(); acts.push({ id: ai++, lead_id: id, actor: asg || 'u-admin', type: pick(['llamada', 'email']), note: pick(['Primera llamada: interesado, pide fotos.', 'Enviado dosier y checklist.', 'Videollamada agendada.']), created_at: new Date(t + 6e5).toISOString() }); }
      }
      if (stIdx === 4) { L.closed_count = r() < .25 ? 2 : 1; }
      L.updated_at = new Date(t).toISOString(); leads.push(L);
    });
    const paths = ['#/', '#/', '#/propiedades', '#/propiedad/AQ-001', '#/propiedad/AQ-004', '#/mapa', '#/espana-paraguay', '#/herramientas', '#/blog', '#/contacto', '#/zonas'];
    const visits = []; for (let i = 0; i < 420; i++) { const t = now - Math.floor(r() * 30 * 864e5); visits.push({ id: i + 1, created_at: new Date(t).toISOString(), kind: 'web', ip_anon: pick(['83.45.12', '88.27.201', '213.97.4', '181.120.33', '190.104.7', '79.116.88', '95.124.60']) + '.0', path: pick(paths), referrer: pick(['', '', 'https://www.google.com/', 'https://instagram.com/', 'https://www.idealista.com/']), device: pick(['Móvil', 'Móvil', 'Escritorio', 'Tablet']), browser: pick(['Chrome', 'Safari', 'Chrome', 'Firefox', 'Edge']), country: pick(['ES', 'ES', 'ES', 'PY', 'AR']), lang: 'es-ES', tz: 'Europe/Madrid' }); }
    for (let i = 0; i < 14; i++) { const t = now - Math.floor(r() * 14 * 864e5); visits.push({ id: 1000 + i, created_at: new Date(t).toISOString(), kind: 'admin', user_email: pick(profiles).email, ip_anon: '83.45.12.0', path: '/admin', referrer: '', device: 'Escritorio', browser: 'Chrome', country: 'ES', lang: 'es-ES', tz: 'Europe/Madrid' }); }
    visits.sort((a, b) => b.created_at.localeCompare(a.created_at));
    return { profiles, leads, acts, visits };
  }
  function seedTasks(d) {
    const now = Date.now(), H = 36e5, L = d.leads, open = L.filter(l => l.assigned_to && l.status !== 'Cerrado');
    const t = (i, title, due, lead, as, pr, done) => ({ id: 't' + i, created_at: new Date(now - 3 * 864e5).toISOString(), title, notes: '', due_at: new Date(now + due * H).toISOString(), priority: pr || 'normal', lead_id: lead ? lead.id : null, assigned_to: as, created_by: 'u-admin', done: !!done, done_at: done ? new Date(now - 5 * H).toISOString() : null });
    const o = i => open[i % Math.max(1, open.length)];
    return [
      t(1, 'Llamar para confirmar videollamada', -20, o(0), o(0) && o(0).assigned_to, 'alta'),
      t(2, 'Enviar dosier y desglose de gastos', 4, o(1), o(1) && o(1).assigned_to),
      t(3, 'Pedir informe de condiciones de dominio al escribano', 30, o(2), o(2) && o(2).assigned_to),
      t(4, 'Seguimiento tras la visita', 70, o(3), o(3) && o(3).assigned_to, 'baja'),
      t(5, 'Revisar leads sin asignar de la semana', 2, null, 'u-admin', 'alta'),
      t(6, 'Actualizar precios del catálogo', 96, null, 'u-admin'),
      t(7, 'Enviar checklist de compra', -30, o(4), o(4) && o(4).assigned_to, 'normal', true)
    ];
  }
  const demo = () => { let d = null; try { d = JSON.parse(localStorage.getItem(DKEY)); } catch (_) {} if (!d || !d.leads) d = seed(); if (!d.tasks) d.tasks = seedTasks(d); localStorage.setItem(DKEY, JSON.stringify(d)); return d; };
  const save = d => localStorage.setItem(DKEY, JSON.stringify(d));
  const isAdmin = () => me && me.role === 'admin';
  async function need() { if (!me) await API.session(); if (!me) throw new Error('La sesión ha caducado. Vuelve a entrar.'); }

  async function ensure() {
    if (!live || sb) return;
    if (!window.supabase) await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js'; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
    sb = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true } });
  }
  async function profileFor(user) {
    const { data } = await sb.from('profiles').select('*').eq('id', user.id).single();
    if (!data || !data.active) throw new Error('Tu usuario no tiene acceso al panel. Pide a un administrador que lo active.');
    return { id: user.id, email: user.email, name: data.full_name || user.email, role: data.role };
  }
  async function logAccess() {
    try { const t = live ? (await sb.auth.getSession()).data.session?.access_token : null; if (live && t) fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: t, path: '/admin' }) }).catch(() => {}); } catch (_) {}
  }

  const API = {
    live, STATUSES, KINDS,
    // — límite de intentos de acceso (además del límite propio de Supabase) —
    lockLeft() { try { const f = JSON.parse(localStorage.getItem(FKEY) || '{}'); return f.until && f.until > Date.now() ? Math.ceil((f.until - Date.now()) / 60000) : 0; } catch (_) { return 0; } },
    // — verificación en dos pasos (TOTP con app de autenticación) —
    async mfaNeeded() { if (!live) return false; await ensure(); const { data } = await sb.auth.mfa.getAuthenticatorAssuranceLevel(); return !!(data && data.nextLevel === 'aal2' && data.currentLevel !== 'aal2'); },
    async verifyMfa(code) {
      const m = this.lockLeft(); if (m) throw new Error('Demasiados intentos. Vuelve a intentarlo en ' + m + ' min.');
      await ensure(); const { data: fs } = await sb.auth.mfa.listFactors(); const f = fs && fs.totp && fs.totp.find(x => x.status === 'verified');
      if (!f) throw new Error('No hay ningún factor configurado.');
      const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: f.id, code: String(code || '').replace(/\s/g, '') });
      if (error) { failHit(); throw new Error('Código incorrecto.'); }
      failClear(); const { data } = await sb.auth.getUser(); me = await profileFor(data.user); logAccess(); return me;
    },
    async mfaStatus() { if (!live) return { available: false, on: false }; await ensure(); const { data } = await sb.auth.mfa.listFactors(); return { available: true, on: !!(data && data.totp && data.totp.some(x => x.status === 'verified')) }; },
    async mfaEnroll() {
      if (!live) throw new Error('Disponible solo con Supabase conectado.');
      await ensure(); const { data: fs } = await sb.auth.mfa.listFactors(); for (const x of ((fs && fs.all) || [])) if (x.status !== 'verified') await sb.auth.mfa.unenroll({ factorId: x.id });
      const { data, error } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Gaman Oak ' + new Date().toISOString().slice(0, 10) });
      if (error) throw new Error('No se pudo iniciar la activación. Revisa que la verificación en dos pasos esté habilitada en Supabase.');
      return { id: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
    },
    async mfaConfirm(id, code) { await ensure(); const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: id, code: String(code || '').replace(/\s/g, '') }); if (error) throw new Error('Código incorrecto. Prueba con el siguiente que muestre la app.'); return true; },
    async session() {
      if (!live) { const id = sessionStorage.getItem(SKEY); const p = id && demo().profiles.find(x => x.id === id); me = p ? { id: p.id, email: p.email, name: p.full_name, role: p.role } : null; return me; }
      await ensure(); const { data } = await sb.auth.getSession(); if (data.session && await this.mfaNeeded()) return { mfa: true };
      me = data.session ? await profileFor(data.session.user).catch(() => null) : null; return me;
    },
    async signIn(email, pw) {
      email = String(email || '').trim().toLowerCase();
      const lk = this.lockLeft(); if (lk) throw new Error('Demasiados intentos fallidos. Vuelve a intentarlo en ' + lk + ' min.');
      if (!live) {
        const d = demo(), p = d.profiles.find(x => x.email === email && x.active);
        if (!p || pw !== 'demo1234') { failHit(); throw new Error('Correo o contraseña incorrectos.'); }
        failClear();
        sessionStorage.setItem(SKEY, p.id); me = { id: p.id, email: p.email, name: p.full_name, role: p.role };
        d.visits.unshift({ id: Date.now(), created_at: new Date().toISOString(), kind: 'admin', user_email: p.email, ip_anon: '—', path: '/admin', device: /Mobi/.test(navigator.userAgent) ? 'Móvil' : 'Escritorio', browser: 'Navegador', country: '', lang: navigator.language }); save(d);
        return me;
      }
      await ensure(); const { data, error } = await sb.auth.signInWithPassword({ email, password: pw });
      if (error) { failHit(); throw new Error('Correo o contraseña incorrectos.'); }
      failClear();
      if (await this.mfaNeeded()) return { mfa: true }; // falta el código de la app de autenticación
      me = await profileFor(data.user); logAccess(); return me;
    },
    async signOut() { if (!live) sessionStorage.removeItem(SKEY); else { await ensure(); await sb.auth.signOut(); } me = null; },
    async resetPassword(email) { if (!live) return; await ensure(); await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/admin' }); },
    async load() {
      await need();
      if (!live) {
        const d = demo(), mine = l => isAdmin() || l.assigned_to === me.id;
        const leads = d.leads.filter(mine), ids = new Set(leads.map(l => l.id));
        return { profiles: d.profiles, leads, stats: d.leads.map(({ id, created_at, status, kind, assigned_to, first_contact_at, closed_count, country }) => ({ id, created_at, status, kind, assigned_to, first_contact_at, closed_count, country })), acts: d.acts.filter(a => ids.has(a.lead_id)), visits: isAdmin() ? d.visits : [], tasks: d.tasks.filter(t => isAdmin() || t.assigned_to === me.id || t.created_by === me.id) };
      }
      await ensure();
      const [p, l, s, a, v, t] = await Promise.all([
        sb.from('profiles').select('*').order('full_name'),
        sb.from('leads').select('*').order('created_at', { ascending: false }).limit(2000),
        sb.rpc('lead_stats'),
        sb.from('lead_activities').select('*').order('created_at', { ascending: false }).limit(3000),
        isAdmin() ? sb.from('visits').select('*').order('created_at', { ascending: false }).limit(3000) : Promise.resolve({ data: [] }),
        sb.from('tasks').select('*').order('due_at', { ascending: true, nullsFirst: false }).limit(2000)
      ]);
      const err = [p, l, s, a, v].find(x => x.error); if (err) throw new Error(err.error.message);
      return { profiles: p.data, leads: l.data, stats: s.data, acts: a.data, visits: v.data, tasks: t.error ? [] : t.data, tasksMissing: !!t.error };
    },
    async updateLead(id, patch) {
      await need();
      if (!isAdmin()) { const keys = Object.keys(patch); if (keys.some(k => k !== 'status')) throw new Error('Un asesor solo puede cambiar el estado.'); }
      if (!live) {
        const d = demo(), L = d.leads.find(x => x.id === id); if (!L) return; const now = new Date().toISOString();
        if (!isAdmin() && L.assigned_to !== me.id) throw new Error('Sin permiso');
        if (patch.status && patch.status !== L.status) { d.acts.unshift({ id: Date.now(), lead_id: id, actor: me.id, type: 'estado', from_status: L.status, to_status: patch.status, created_at: now }); if (L.status === 'Nuevo' && !L.first_contact_at) L.first_contact_at = now; if (patch.status === 'Cerrado') L.closed_count = (L.closed_count || 0) + 1; }
        if ('assigned_to' in patch && patch.assigned_to !== L.assigned_to) { const p = d.profiles.find(x => x.id === patch.assigned_to); d.acts.unshift({ id: Date.now() + 1, lead_id: id, actor: me.id, type: 'asignado', note: p ? p.full_name : 'Sin asignar', created_at: now }); }
        const ed = ['name', 'email', 'phone', 'country', 'kind', 'message', 'property_title'].some(k => k in patch && patch[k] !== L[k]); if (ed) d.acts.unshift({ id: Date.now() + 2, lead_id: id, actor: me.id, type: 'editado', created_at: now });
        Object.assign(L, patch, { updated_at: now }); save(d); return L;
      }
      await ensure(); const { data, error } = await sb.from('leads').update(patch).eq('id', id).select().single(); if (error) throw new Error(error.message);
      if ('assigned_to' in patch && patch.assigned_to) { const t = (await sb.auth.getSession()).data.session?.access_token; fetch('/api/notify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: t, lead_id: id }) }).catch(() => {}); }
      return data;
    },
    async createLead(row) {
      await need();
      if (!isAdmin()) throw new Error('Solo un administrador puede crear leads.');
      if (!live) { const d = demo(), now = new Date().toISOString(), id = 'd' + Date.now(); const L = Object.assign({ id, ref: 'L-' + Date.now().toString(36).slice(-5).toUpperCase(), created_at: now, updated_at: now, status: 'Nuevo', closed_count: 0, source: 'Panel', consent_at: now }, row); d.leads.unshift(L); d.acts.unshift({ id: Date.now(), lead_id: id, actor: me.id, type: 'creado', to_status: L.status, note: 'Creado desde el panel', created_at: now }); save(d); return L; }
      await ensure(); const { data, error } = await sb.from('leads').insert(Object.assign({ source: 'Panel' }, row)).select().single(); if (error) throw new Error(error.message); return data;
    },
    async deleteLead(id) {
      await need();
      if (!isAdmin()) throw new Error('Solo un administrador puede eliminar.');
      if (!live) { const d = demo(); d.leads = d.leads.filter(x => x.id !== id); d.acts = d.acts.filter(a => a.lead_id !== id); save(d); return; }
      await ensure(); const { error } = await sb.from('leads').delete().eq('id', id); if (error) throw new Error(error.message);
    },
    async addActivity(lead_id, type, note) {
      await need();
      if (!live) { const d = demo(), L = d.leads.find(x => x.id === lead_id); if (!L || (!isAdmin() && L.assigned_to !== me.id)) throw new Error('Sin permiso'); d.acts.unshift({ id: Date.now(), lead_id, actor: me.id, type, note, created_at: new Date().toISOString() }); save(d); return; }
      await ensure(); const { error } = await sb.from('lead_activities').insert({ lead_id, actor: me.id, type, note }); if (error) throw new Error(error.message);
    },
    async updateProfile(id, patch) {
      await need();
      if (!isAdmin()) throw new Error('Solo un administrador puede gestionar el equipo.');
      if (!live) { const d = demo(), p = d.profiles.find(x => x.id === id); Object.assign(p, patch); save(d); return; }
      await ensure(); const { error } = await sb.from('profiles').update(patch).eq('id', id); if (error) throw new Error(error.message);
    },
    async createTask(row) {
      await need();
      row = Object.assign({ priority: 'normal' }, row); if (!isAdmin()) row.assigned_to = me.id;
      if (!row.title) throw new Error('Escribe el título de la tarea.');
      if (!live) { const d = demo(); if (!isAdmin() && row.lead_id && (d.leads.find(l => l.id === row.lead_id) || {}).assigned_to !== me.id) throw new Error('Sin permiso sobre ese lead'); d.tasks.push(Object.assign({ id: 't' + Date.now(), created_at: new Date().toISOString(), created_by: me.id, done: false, done_at: null }, row)); save(d); return; }
      await ensure(); const { error } = await sb.from('tasks').insert(Object.assign({ created_by: me.id }, row)); if (error) throw new Error(error.message);
    },
    async updateTask(id, patch) {
      await need();
      if (!live) { const d = demo(), t = d.tasks.find(x => x.id === id); if (!t || (!isAdmin() && t.assigned_to !== me.id)) throw new Error('Sin permiso'); if (!isAdmin() && ('assigned_to' in patch || 'lead_id' in patch)) throw new Error('Un asesor no puede reasignar tareas'); const was = t.done; Object.assign(t, patch); if (patch.done && !was) { t.done_at = new Date().toISOString(); if (t.lead_id) d.acts.unshift({ id: Date.now(), lead_id: t.lead_id, actor: me.id, type: 'nota', note: 'Tarea completada: ' + t.title, created_at: t.done_at }); } if (patch.done === false) t.done_at = null; save(d); return; }
      await ensure(); const { error } = await sb.from('tasks').update(patch).eq('id', id); if (error) throw new Error(error.message);
    },
    async deleteTask(id) {
      await need();
      if (!live) { const d = demo(), t = d.tasks.find(x => x.id === id); if (!t || (!isAdmin() && t.created_by !== me.id)) throw new Error('Sin permiso'); d.tasks = d.tasks.filter(x => x.id !== id); save(d); return; }
      await ensure(); const { error } = await sb.from('tasks').delete().eq('id', id); if (error) throw new Error(error.message);
    },
    resetDemo() { localStorage.removeItem(DKEY); }
  };
  window.AQAdmin = API;
})();
