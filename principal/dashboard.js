/* ===== Compass Bank · Dashboard (datos de ejemplo en memoria) ===== */
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const me = sessionStorage.getItem('cb_user') || 'Danny Jiménez';

/* Iconos */
const I = {
  home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M17 4a4 4 0 0 1 0 8M22 21v-1a6 6 0 0 0-4-5.6"/>',
  shield:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',
  ticket:'<path d="M3 8a2 2 0 0 0 0 8v3h18v-3a2 2 0 0 1 0-8V5H3z"/><path d="M9 5v14" stroke-dasharray="2 3"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  out:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* Datos */
const CAT = ['Hardware','Software','Redes','Accesos','Correo','Seguridad','Impresión','Cuentas'];
const PL = ['Gestionar usuarios','Crear tickets','Configurar sistema','Cerrar tickets','Ver reportes'];
let nid = 1049, ov = .78, cur = 'principal', fl = 'Todos', q = '', un = 3;
const T = [
  {id:'TK-1048',t:'Falla en impresora de Caja 3',u:'María Rojas',c:'Hardware',p:'Alta',e:'Pendiente',a:'Luis Pérez',f:'20 dic'},
  {id:'TK-1047',t:'Acceso al sistema core bancario',u:'Carlos Vega',c:'Accesos',p:'Alta',e:'En proceso',a:'Ana Díaz',f:'20 dic'},
  {id:'TK-1046',t:'Correo corporativo no sincroniza',u:'Elena Mora',c:'Correo',p:'Media',e:'En proceso',a:'Luis Pérez',f:'19 dic'},
  {id:'TK-1045',t:'Instalación de VPN',u:'Jorge Salas',c:'Redes',p:'Media',e:'Resuelto',a:'Ana Díaz',f:'19 dic'},
  {id:'TK-1044',t:'Restablecer clave de Active Directory',u:'Sofía Núñez',c:'Cuentas',p:'Baja',e:'Resuelto',a:'Danny Jiménez',f:'18 dic'},
  {id:'TK-1043',t:'Lentitud de red en agencia Centro',u:'Pedro Lara',c:'Redes',p:'Alta',e:'Pendiente',a:'Sin asignar',f:'18 dic'},
  {id:'TK-1042',t:'Actualización de antivirus',u:'Lucía Ibarra',c:'Seguridad',p:'Baja',e:'Resuelto',a:'Danny Jiménez',f:'17 dic'},
  {id:'TK-1041',t:'Solicitud de monitor adicional',u:'Raúl Ortega',c:'Hardware',p:'Baja',e:'Pendiente',a:'Sin asignar',f:'17 dic'}
];
const U = [
  {n:'Danny Jiménez',m:'djimenez@compass.local',r:'Administrador',a:1},
  {n:'Ana Díaz',m:'adiaz@compass.local',r:'Técnico',a:1},
  {n:'Luis Pérez',m:'lperez@compass.local',r:'Técnico',a:1},
  {n:'María Rojas',m:'mrojas@compass.local',r:'Usuario',a:1},
  {n:'Carlos Vega',m:'cvega@compass.local',r:'Usuario',a:0}
];
const R = [
  {n:'Administrador',d:'Control total del sistema',p:[1,1,1,1,1]},
  {n:'Técnico',d:'Atiende y cierra tickets',p:[0,1,0,1,1]},
  {n:'Usuario',d:'Crea y consulta solicitudes',p:[0,1,0,0,0]}
];
const AL = [
  {t:'SLA por vencer · TK-1043',k:'er'},
  {t:'Nuevo ticket asignado · TK-1048',k:'b'},
  {t:'TK-1045 fue resuelto',k:'ok'}
];
const KE = {Pendiente:'er','En proceso':'b',Resuelto:'ok'}, KP = {Alta:'er',Media:'wa',Baja:'ok'};

/* Utilidades de interfaz */
const bd = (t,k) => `<span class="bd" style="--k:var(--${k})">${t}</span>`;
const init = n => n.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
const fld = (l,h) => `<label>${l}</label><div class="fl">${h}</div>`;
const sel = (id,a) => `<select id="${id}">${a.map(x => `<option>${x}</option>`).join('')}</select>`;

function toast(m, k='ok'){
  const e = document.createElement('div');
  e.className = 't'; e.style.setProperty('--k', `var(--${k})`); e.textContent = m;
  $('#ts').append(e);
  setTimeout(() => { e.classList.add('out'); setTimeout(() => e.remove(), 300); }, 3800);
}

function modal(title, body, ok, label='Guardar'){
  const o = document.createElement('div');
  o.className = 'ov';
  o.innerHTML = `<div class="md" role="dialog" aria-modal="true"><div class="mh"><h3>${title}</h3><button class="ib x" aria-label="Cerrar">${ic('x')}</button></div><div class="mb">${body}</div><div class="mf"><button class="btn gh cn">Cancelar</button>${ok ? `<button class="btn go">${label}</button>` : ''}</div></div>`;
  document.body.append(o);
  const c = () => { o.classList.add('out'); setTimeout(() => o.remove(), 200); };
  o.onclick = e => { if (e.target === o) c(); };
  o.querySelector('.x').onclick = o.querySelector('.cn').onclick = c;
  if (ok) o.querySelector('.go').onclick = () => { if (ok() !== false) c(); };
  return o;
}

function bell(){
  $('#bd').textContent = un; $('#bd').hidden = !un;
  $('#dd').innerHTML = '<h5>Alertas</h5>' + AL.map(a => `<div class="al2" style="--k:var(--${a.k})">${a.t}</div>`).join('') + '<button class="btn gh" data-act="read">Marcar todo como leído</button>';
}
function alerta(t,k){ AL.unshift({t,k}); un++; bell(); }

/* Gráficas SVG propias */
function spark(a){
  const m = Math.max(...a), p = a.map((v,i) => `${i*100/(a.length-1)},${30 - v/m*26}`).join(' ');
  return `<svg class="sp" viewBox="0 0 100 32" preserveAspectRatio="none"><polyline points="${p}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}

function area(){
  const S = [34,41,38,52,47,60,55,68,62,74,70,81], Rs = [30,38,36,47,45,55,53,62,60,69,66,76],
        M = ['E','F','M','A','M','J','J','A','S','O','N','D'], w = 600, h = 230, mx = 90,
        X = i => 30 + i*(w-50)/11, Y = v => h - 24 - v/mx*(h-50);
  const sm = a => a.map((v,i) => {
    if (!i) return `M${X(0)},${Y(v)}`;
    const m = (X(i-1) + X(i))/2;
    return `C${m},${Y(a[i-1])} ${m},${Y(v)} ${X(i)},${Y(v)}`;
  }).join('');
  const ar = a => sm(a) + `L${X(11)},${h-24}L${X(0)},${h-24}Z`;
  const gd = (id,c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="svg"><defs>${gd('g1','#0ba6ef')}${gd('g2','#2ecc9a')}</defs>
    ${[0,30,60,90].map(v => `<line x1="30" x2="${w-20}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="4" y="${Y(v)+4}" class="tt">${v}</text>`).join('')}
    <path d="${ar(S)}" fill="url(#g1)"/><path d="${sm(S)}" class="ln" stroke="#0ba6ef" pathLength="1"/>
    <path d="${ar(Rs)}" fill="url(#g2)"/><path d="${sm(Rs)}" class="ln" stroke="#2ecc9a" pathLength="1"/>
    ${M.map((m,i) => `<text x="${X(i)}" y="${h-6}" text-anchor="middle" class="tt">${m}</text>`).join('')}
    ${S.map((v,i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4" class="dt"><title>${v} solicitados · ${Rs[i]} resueltos</title></circle>`).join('')}</svg>
    <div class="lg"><i style="background:#0ba6ef"></i>Solicitados<i style="background:#2ecc9a"></i>Resueltos</div>`;
}

function donut(){
  const d = [['Resueltos',1248,'#2ecc9a'],['En proceso',142,'#0ba6ef'],['Pendientes',86,'#ff6b81']], t = 1476, C = 2*Math.PI*52;
  let o = 0;
  const seg = d.map(([n,v,c]) => {
    const l = v/t*C;
    const s = `<circle cx="70" cy="70" r="52" class="seg" stroke="${c}" stroke-dasharray="${l-3} ${C}" stroke-dashoffset="${-o}" transform="rotate(-90 70 70)"><title>${n}: ${v}</title></circle>`;
    o += l; return s;
  }).join('');
  return `<div class="dn"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="52" class="bgc"/>${seg}<text x="70" y="70" text-anchor="middle" class="big">85%</text><text x="70" y="86" text-anchor="middle" class="tt">resolución</text></svg>
    <ul>${d.map(([n,v,c]) => `<li><i style="background:${c}"></i>${n} <b>${v}</b></li>`).join('')}</ul></div>`;
}

function radar(){
  const V = [70,85,55,90,40,65,50,75], cx = 150, cy = 130, r = 90,
        P = (i,k) => { const a = i*Math.PI/4 - Math.PI/2; return [cx + Math.cos(a)*r*k, cy + Math.sin(a)*r*k]; },
        pol = k => CAT.map((_,i) => P(i,k).join(',')).join(' ');
  return `<svg viewBox="0 0 300 260" class="svg">
    ${[.25,.5,.75,1].map(k => `<polygon points="${pol(k)}" class="gl2"/>`).join('')}
    ${CAT.map((l,i) => { const [x,y] = P(i,1), [tx,ty] = P(i,1.22);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="gl"/><text x="${tx}" y="${ty+3}" text-anchor="middle" class="tt">${l}</text>`; }).join('')}
    <polygon points="${V.map((v,i) => P(i,v/100).join(',')).join(' ')}" class="rd"/>
    <path d="M150 100l8 22 22 8-22 8-8 22-8-22-22-8 22-8z" class="star"/></svg>`;
}

function heat(){
  const D = ['L','M','X','J','V','S','D'];
  return `<div class="hm">${D.map((d,i) => `<b>${d}</b>` + Array.from({length:12}, (_,j) => {
    const v = Math.abs(Math.sin(i*3 + j*1.7)) * (i > 4 ? .35 : 1) * (j > 2 && j < 9 ? 1 : .5);
    return `<i style="--v:${v.toFixed(2)}" title="${d} ${8+j}:00 · ${Math.round(v*20)} tickets"></i>`;
  }).join('')).join('')}</div><div class="hh"><span>8:00</span><span>19:00</span></div>`;
}

/* Tablas */
const rows = l => l.map(t => `<tr class="rw" data-act="tk" data-id="${t.id}"><td><b>${t.id}</b></td><td>${esc(t.t)}<br><small class="mu">${esc(t.u)} · ${t.c}</small></td><td>${bd(t.p,KP[t.p])}</td><td>${bd(t.e,KE[t.e])}</td><td>${esc(t.a)}</td><td class="mu">${t.f}</td></tr>`).join('');
const tbl = l => `<div class="tw"><table class="tb"><thead><tr><th>ID</th><th>Asunto</th><th>Prioridad</th><th>Estado</th><th>Técnico</th><th>Fecha</th></tr></thead><tbody>${rows(l) || '<tr><td colspan="6" class="mu">Sin resultados</td></tr>'}</tbody></table></div>`;

/* Vistas */
const V = {
  principal: () => `
    <div class="al" id="al">${ic('bell')}<span><b>Atención:</b> 3 tickets de prioridad alta están próximos a vencer su SLA.</span><button class="ib" data-act="closeAl" aria-label="Cerrar aviso">${ic('x')}</button></div>
    <div class="kpis">${[['Solicitados',1476,'b',[40,52,48,66,60,78,74,90]],['Resueltos',1248,'ok',[35,46,44,58,55,70,68,82]],['En proceso',142,'wa',[20,18,25,22,30,26,28,24]],['Pendientes',86,'er',[30,26,28,22,24,18,20,14]]]
      .map(([l,v,k,s]) => `<div class="c kpi" style="--k:var(--${k})"><span>${l}</span><b class="n" data-n="${v}">0</b>${spark(s)}</div>`).join('')}</div>
    <div class="g2"><div class="c"><h4>Solicitados vs. resueltos</h4><p class="mu">Últimos 12 meses</p>${area()}</div><div class="c"><h4>Estado general</h4><p class="mu">Distribución de casos</p>${donut()}</div></div>
    <div class="g2 r"><div class="c"><h4>Brújula de categorías</h4><p class="mu">Carga por tipo de incidencia</p>${radar()}</div><div class="c"><h4>Mapa de calor semanal</h4><p class="mu">Horas con más solicitudes</p>${heat()}</div></div>
    <div class="c"><div class="bar"><h4>Últimas solicitudes</h4><button class="btn gh" data-act="goS">Ver todas</button></div>${tbl(T.slice(0,4))}</div>`,

  usuarios: () => `<div class="c"><div class="bar"><h4>Equipo (${U.length})</h4><button class="btn" data-act="newU">${ic('plus')}Nuevo usuario</button></div><div class="tw"><table class="tb"><thead><tr><th>Usuario</th><th>Rol</th><th>Activo</th><th></th></tr></thead><tbody>${U.map((u,i) => `<tr><td><div class="who"><span class="av">${init(u.n)}</span><div><b>${esc(u.n)}</b><br><small class="mu">${esc(u.m)}</small></div></div></td><td>${bd(u.r,'b')}</td><td><label class="sw"><input type="checkbox" ${u.a ? 'checked' : ''} data-act="tgU" data-i="${i}"><i></i></label></td><td><button class="ib" data-act="delU" data-i="${i}" title="Eliminar">${ic('x')}</button></td></tr>`).join('')}</tbody></table></div></div>`,

  roles: () => `<div class="g3">${R.map((r,i) => `<div class="c"><h4>${ic('shield')}${r.n}</h4><p class="mu">${r.d}</p>${PL.map((p,j) => `<div class="pr"><span>${p}</span><label class="sw"><input type="checkbox" ${r.p[j] ? 'checked' : ''} data-act="tgR" data-i="${i}" data-j="${j}"><i></i></label></div>`).join('')}<p class="mu" style="margin:12px 0 0">${U.filter(u => u.r === r.n).length} usuarios con este rol</p></div>`).join('')}</div>`,

  solicitudes: () => {
    const l = T.filter(t => (fl === 'Todos' || t.e === fl) && (t.t + t.u + t.id).toLowerCase().includes(q));
    return `<div class="c"><div class="bar"><div class="bar" style="margin:0">${['Todos','Pendiente','En proceso','Resuelto'].map(s => `<button class="chip ${s === fl ? 'on' : ''}" data-act="f" data-v="${s}">${s}<em>${s === 'Todos' ? T.length : T.filter(t => t.e === s).length}</em></button>`).join('')}</div></div>${tbl(l)}</div>`;
  },

  config: () => `<div class="g2e"><div class="c"><h4>Organización</h4>${fld('Nombre del departamento','<input value="Departamento de Tecnología">')}${fld('Tiempo máximo de atención (SLA, horas)','<input type="number" value="8">')}<label>Intensidad del fondo</label><input type="range" id="rg" min="40" max="95" value="${Math.round(ov*100)}"><button class="btn" data-act="save">Guardar cambios</button></div>
    <div class="c"><h4>Notificaciones</h4>${[['Alertas de SLA',1],['Nuevos tickets asignados',1],['Resumen diario por correo',0]].map(([n,c]) => `<div class="pr"><span>${n}</span><label class="sw"><input type="checkbox" ${c ? 'checked' : ''}><i></i></label></div>`).join('')}<h4 style="margin-top:22px">Probar alertas</h4><div class="bar" style="justify-content:flex-start">${[['ok','Éxito'],['b','Info'],['wa','Aviso'],['er','Error']].map(([k,n]) => `<button class="btn gh" data-act="test" data-k="${k}">${n}</button>`).join('')}</div></div></div>`
};
const TT = {principal:'Panel principal',usuarios:'Usuarios',roles:'Roles y permisos',solicitudes:'Solicitudes',config:'Configuraciones'};

function go(v){
  cur = v;
  $$('nav a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  $('#ttl').textContent = TT[v];
  const m = $('#view'); m.className = ''; m.innerHTML = V[v](); void m.offsetWidth; m.className = 'view';
  $('#side').classList.remove('open');
  if (v === 'principal') $$('.n').forEach(el => {
    const t = +el.dataset.n; let s;
    const st = ts => { s ??= ts; const p = Math.min((ts - s)/1200, 1);
      el.textContent = Math.round(t*(1 - Math.pow(1-p,3))).toLocaleString('es'); if (p < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st);
  });
}

/* Acciones */
const A = {
  newT(){
    modal('Nueva solicitud', fld('Asunto','<input id="m1" placeholder="Describe el problema">') + fld('Categoría',sel('m2',CAT)) + fld('Prioridad',sel('m3',['Alta','Media','Baja'])) + fld('Detalle','<textarea id="m4" rows="3"></textarea>'), () => {
      const t = $('#m1').value.trim();
      if (!t){ toast('Escribe un asunto','wa'); return false; }
      const id = 'TK-' + nid++;
      T.unshift({id, t, u:me, c:$('#m2').value, p:$('#m3').value, e:'Pendiente', a:'Sin asignar', f:'20 dic'});
      alerta(`Nuevo ticket ${id} creado`,'b'); toast(`Solicitud ${id} creada`); go(cur);
    }, 'Crear solicitud');
  },
  newU(){
    modal('Nuevo usuario', fld('Nombre completo','<input id="m1">') + fld('Correo','<input id="m2" type="email">') + fld('Rol',sel('m3',R.map(r => r.n))), () => {
      const n = $('#m1').value.trim(), m = $('#m2').value.trim();
      if (!n || !m){ toast('Completa nombre y correo','wa'); return false; }
      U.push({n, m, r:$('#m3').value, a:1}); toast('Usuario creado'); go(cur);
    }, 'Crear usuario');
  },
  tk(b){
    const t = T.find(x => x.id === b.dataset.id);
    modal(`${t.id} · ${esc(t.t)}`, `<p class="mu" style="margin-top:12px">Solicitado por <b>${esc(t.u)}</b> · ${t.c} · ${t.f}</p>` + fld('Estado',sel('m1',['Pendiente','En proceso','Resuelto'])) + fld('Técnico asignado',sel('m2',['Sin asignar', ...U.filter(u => u.r !== 'Usuario').map(u => u.n)])), () => {
      t.e = $('#m1').value; t.a = $('#m2').value; toast('Ticket actualizado'); go(cur);
    }, 'Actualizar');
    $('#m1').value = t.e; $('#m2').value = t.a;
  },
  delU(b){
    const i = +b.dataset.i;
    modal('Eliminar usuario', `<p>¿Seguro que deseas eliminar a <b>${esc(U[i].n)}</b>? Esta acción no se puede deshacer.</p>`, () => { U.splice(i,1); toast('Usuario eliminado','er'); go(cur); }, 'Eliminar');
  },
  out(){ modal('Cerrar sesión','<p>¿Deseas salir del sistema?</p>', () => { sessionStorage.clear(); location.href = 'index.html'; }, 'Salir'); },
  tgU(b){ U[b.dataset.i].a = +b.checked; toast(b.checked ? 'Usuario activado' : 'Usuario desactivado', b.checked ? 'ok' : 'wa'); },
  tgR(b){ R[b.dataset.i].p[b.dataset.j] = +b.checked; toast('Permiso actualizado','b'); },
  f(b){ fl = b.dataset.v; go('solicitudes'); },
  goS(){ go('solicitudes'); },
  save(){ toast('Configuración guardada'); },
  test(b){ const k = b.dataset.k; toast({ok:'Operación realizada con éxito',b:'Información: todo en orden',wa:'Aviso: revisa los tickets pendientes',er:'Error: no se pudo completar la acción'}[k], k); },
  closeAl(){ $('#al').remove(); },
  bell(){ $('#dd').hidden = !$('#dd').hidden; },
  read(){ un = 0; bell(); },
  mn(){ $('#side').classList.toggle('open'); }
};

/* Eventos globales */
document.addEventListener('click', e => {
  if (!e.target.closest('.bw')) $('#dd').hidden = true;
  const b = e.target.closest('[data-act]');
  if (b && A[b.dataset.act]) A[b.dataset.act](b);
});
document.addEventListener('input', e => {
  if (e.target.id === 'rg'){ ov = e.target.value/100; document.documentElement.style.setProperty('--ov', ov); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') [...$$('.ov')].pop()?.querySelector('.x').click();
});
$('#q').addEventListener('keydown', e => {
  if (e.key === 'Enter'){ q = e.target.value.trim().toLowerCase(); fl = 'Todos'; go('solicitudes'); }
});
$$('nav a').forEach(a => a.onclick = () => go(a.dataset.v));

/* Inicio */
$$('[data-i]').forEach(e => e.insertAdjacentHTML('afterbegin', ic(e.dataset.i)));
$('#un').textContent = me; $('#av').textContent = init(me);
bell(); go('principal'); toast(`Bienvenido, ${me}`,'b');
