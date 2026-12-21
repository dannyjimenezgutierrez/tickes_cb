
/* ==========================================================
   COMPASS BANK & TRUST
   IT SERVICE DESK
   Dashboard - Version con catálogos administrativos
   Datos de ejemplo en memoria
========================================================== */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const esc = s => String(s).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
}[c]));

const me = sessionStorage.getItem('cb_user') || 'Danny Jiménez';

/* ==========================================================
   ICONOS
========================================================== */

const I = {
    home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',

    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1M17 11a4 4 0 1 0 0-8M22 21v-1a6 6 0 0 0-4-5.6"/>',

    user: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',

    userCheck: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1M16 11l2 2 4-4"/>',

    userX: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1M17 9l5 5m0-5-5 5"/>',

    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',

    shieldCheck: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',

    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',

    key: '<circle cx="8" cy="15" r="4"/><path d="m10.85 12.15 7.65-7.65a2.12 2.12 0 0 1 3 3l-1.5 1.5-2-2-2 2 2 2-2.5 2.5"/>',

    check: '<path d="m5 12 4 4L19 6"/>',

    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',

    xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6m0-6 6 6"/>',

    ticket: '<path d="M3 8a2 2 0 0 0 0 8v3h18v-3a2 2 0 0 1 0-8V5H3z"/><path d="M9 5v14"/>',

    building: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01"/>',

    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',

    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',

    alert: '<path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',

    flag: '<path d="M4 22V4m0 0c6-4 10 4 16 0v12c-6 4-10-4-16 0"/>',

    sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/>',

    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',

    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',

    plus: '<path d="M12 5v14M5 12h14"/>',

    x: '<path d="M6 6l12 12M18 6L6 18"/>',

    out: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',

    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',

    chart: '<path d="M3 3v18h18M8 15l4-4 4 3 5-7"/>'
};

/* ==========================================================
   ICONOS
========================================================== */

const ic = n => `
    <svg class="ic"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
        ${I[n] || ''}
    </svg>
`;


function aplicarIconosKPI(contenedor) {

    const iconos = [
        [/usuarios registrados/i, 'users'],
        [/administradores/i, 'shieldCheck'],
        [/usuarios bloqueados/i, 'lock'],
        [/usuarios activos/i, 'userCheck'],

        [/roles registrados/i, 'shield'],
        [/permisos configurados/i, 'key'],
        [/asignaciones de permisos/i, 'checkCircle'],

        [/departamentos registrados/i, 'building'],
        [/empleados asignados/i, 'users'],
        [/cargos registrados/i, 'briefcase'],
        [/departamentos activos/i, 'building'],

        [/cargos activos/i, 'checkCircle'],
        [/cargos inactivos/i, 'xCircle'],
        [/departamentos con cargos/i, 'building'],

        [/solicitudes registradas/i, 'ticket'],
        [/solicitudes pendientes/i, 'clock'],
        [/solicitudes en proceso/i, 'alert'],
        [/solicitudes resueltas/i, 'checkCircle'],

        [/estados registrados/i, 'list'],
        [/estados activos/i, 'checkCircle'],
        [/estados inactivos/i, 'xCircle'],

        [/prioridades registradas/i, 'flag'],
        [/prioridades activas/i, 'checkCircle'],
        [/tiempo máximo de atención/i, 'clock'],

        [/parámetros de organización/i, 'sliders'],
        [/notificaciones configuradas/i, 'bell'],
        [/tipos de alertas/i, 'alert']
    ];

    contenedor.querySelectorAll('.c.kpi').forEach(card => {

        let head = card.querySelector('.kpi-head');

        if (!head) {
            const titulo = card.querySelector(':scope > span');

            if (titulo) {
                head = document.createElement('div');
                head.className = 'kpi-head';
                card.insertBefore(head, titulo);
                head.appendChild(titulo);
            }
        }

        if (!head) return;

        const titulo = head.querySelector('span:not(.kpi-icon)');
        if (!titulo) return;

        const texto = titulo.textContent.trim();

        const encontrado = iconos.find(([patron]) => patron.test(texto));
        const nombreIcono = encontrado ? encontrado[1] : 'chart';

        let espacio = head.querySelector('.kpi-icon');

        if (!espacio) {
            espacio = document.createElement('span');
            espacio.className = 'kpi-icon';
            head.appendChild(espacio);
        }

        espacio.innerHTML = ic(nombreIcono);
        espacio.setAttribute('aria-hidden', 'true');
    });
}

/* ==========================================================
   DATOS GENERALES
========================================================== */

const CAT = [
    'Hardware',
    'Software',
    'Redes',
    'Accesos',
    'Correo',
    'Seguridad',
    'Impresión',
    'Cuentas'
];

const PL = [
    'Gestionar usuarios',
    'Crear tickets',
    'Configurar sistema',
    'Cerrar tickets',
    'Ver reportes'
];

let nid = 1049;
let ov = .78;
let cur = 'principal';
let fl = 'Todos';
let q = '';
let un = 3;

/* ==========================================================
   SOLICITUDES
========================================================== */

const T = [
    {
        id: 'TK-1048',
        t: 'Falla en impresora de Caja 3',
        u: 'María Rojas',
        c: 'Hardware',
        p: 'Alta',
        e: 'Pendiente',
        a: 'Luis Pérez',
        f: '20 dic'
    },
    {
        id: 'TK-1047',
        t: 'Acceso al sistema core bancario',
        u: 'Carlos Vega',
        c: 'Accesos',
        p: 'Alta',
        e: 'En proceso',
        a: 'Ana Díaz',
        f: '20 dic'
    },
    {
        id: 'TK-1046',
        t: 'Correo corporativo no sincroniza',
        u: 'Elena Mora',
        c: 'Correo',
        p: 'Media',
        e: 'En proceso',
        a: 'Luis Pérez',
        f: '19 dic'
    },
    {
        id: 'TK-1045',
        t: 'Instalación de VPN',
        u: 'Jorge Salas',
        c: 'Redes',
        p: 'Media',
        e: 'Resuelto',
        a: 'Ana Díaz',
        f: '19 dic'
    },
    {
        id: 'TK-1044',
        t: 'Restablecer clave de Active Directory',
        u: 'Sofía Núñez',
        c: 'Cuentas',
        p: 'Baja',
        e: 'Resuelto',
        a: 'Danny Jiménez',
        f: '18 dic'
    },
    {
        id: 'TK-1043',
        t: 'Lentitud de red en agencia Centro',
        u: 'Pedro Lara',
        c: 'Redes',
        p: 'Alta',
        e: 'Pendiente',
        a: 'Sin asignar',
        f: '18 dic'
    },
    {
        id: 'TK-1042',
        t: 'Actualización de antivirus',
        u: 'Lucía Ibarra',
        c: 'Seguridad',
        p: 'Baja',
        e: 'Resuelto',
        a: 'Danny Jiménez',
        f: '17 dic'
    },
    {
        id: 'TK-1041',
        t: 'Solicitud de monitor adicional',
        u: 'Raúl Ortega',
        c: 'Hardware',
        p: 'Baja',
        e: 'Pendiente',
        a: 'Sin asignar',
        f: '17 dic'
    }
];

/* ==========================================================
   USUARIOS
========================================================== */

const U = [
    {
        n: 'Danny Jiménez',
        m: 'djimenez@compass.local',
        r: 'Administrador',
        a: 1
    },
    {
        n: 'Ana Díaz',
        m: 'adiaz@compass.local',
        r: 'Técnico',
        a: 1
    },
    {
        n: 'Luis Pérez',
        m: 'lperez@compass.local',
        r: 'Técnico',
        a: 1
    },
    {
        n: 'María Rojas',
        m: 'mrojas@compass.local',
        r: 'Usuario',
        a: 1
    },
    {
        n: 'Carlos Vega',
        m: 'cvega@compass.local',
        r: 'Usuario',
        a: 0
    }
];

/* ==========================================================
   ROLES
========================================================== */

const R = [
    {
        n: 'Administrador',
        d: 'Control total del sistema',
        p: [1, 1, 1, 1, 1]
    },
    {
        n: 'Técnico',
        d: 'Atiende y cierra tickets',
        p: [0, 1, 0, 1, 1]
    },
    {
        n: 'Usuario',
        d: 'Crea y consulta solicitudes',
        p: [0, 1, 0, 0, 0]
    }
];

/* ==========================================================
   NUEVOS CATÁLOGOS ADMINISTRATIVOS
========================================================== */

/* DEPARTAMENTOS */

const D = [
    {
        n: 'Tecnología',
        d: 'Departamento de Tecnología',
        a: 1
    },
    {
        n: 'Operaciones',
        d: 'Departamento de Operaciones',
        a: 1
    },
    {
        n: 'Recursos Humanos',
        d: 'Gestión del talento humano',
        a: 1
    },
    {
        n: 'Administración',
        d: 'Administración general',
        a: 1
    }
];

/* CARGOS */

const C = [
    {
        n: 'Especialista de Desarrollo',
        d: 'Tecnología',
        a: 1
    },
    {
        n: 'Administrador de Sistemas',
        d: 'Tecnología',
        a: 1
    },
    {
        n: 'Analista de Soporte',
        d: 'Tecnología',
        a: 1
    },
    {
        n: 'Gerente de Operaciones',
        d: 'Operaciones',
        a: 1
    },
    {
        n: 'Analista Administrativo',
        d: 'Administración',
        a: 1
    }
];

/* ESTADOS */

const E = [
    {
        n: 'Pendiente',
        d: 'Solicitud recibida y pendiente de atención',
        a: 1
    },
    {
        n: 'En proceso',
        d: 'Solicitud actualmente en atención',
        a: 1
    },
    {
        n: 'Resuelto',
        d: 'Solicitud atendida y solucionada',
        a: 1
    },
    {
        n: 'Cancelado',
        d: 'Solicitud cancelada',
        a: 1
    }
];

/* PRIORIDADES */

const P = [
    {
        n: 'Alta',
        h: 4,
        d: 'Atención prioritaria',
        a: 1
    },
    {
        n: 'Media',
        h: 8,
        d: 'Atención estándar',
        a: 1
    },
    {
        n: 'Baja',
        h: 24,
        d: 'Atención programada',
        a: 1
    }
];

/* ==========================================================
   NOTIFICACIONES
========================================================== */

const AL = [
    {
        t: 'SLA por vencer · TK-1043',
        k: 'er'
    },
    {
        t: 'Nuevo ticket asignado · TK-1048',
        k: 'b'
    },
    {
        t: 'TK-1045 fue resuelto',
        k: 'ok'
    }
];

const KE = {
    Pendiente: 'er',
    'En proceso': 'b',
    Resuelto: 'ok',
    Cancelado: 'wa'
};

const KP = {
    Alta: 'er',
    Media: 'wa',
    Baja: 'ok'
};

/* ==========================================================
   UTILIDADES DE INTERFAZ
========================================================== */

const bd = (t, k) =>
    `<span class="bd" style="--k:var(--${k})">${esc(t)}</span>`;

const init = n =>
    n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

const fld = (l, h) =>
    `<label>${l}</label><div class="fl">${h}</div>`;

const sel = (id, a) =>
    `<select id="${id}">
        ${a.map(x => `<option>${esc(x)}</option>`).join('')}
    </select>`;

/* ==========================================================
   MENSAJES
========================================================== */

function toast(m, k = 'ok') {
    const e = document.createElement('div');

    e.className = 't';
    e.style.setProperty('--k', `var(--${k})`);
    e.textContent = m;

    $('#ts').append(e);

    setTimeout(() => {
        e.classList.add('out');
        setTimeout(() => e.remove(), 300);
    }, 3800);
}

/* ==========================================================
   MODALES
========================================================== */

function modal(title, body, ok, label = 'Guardar') {
    const o = document.createElement('div');

    o.className = 'ov';

    o.innerHTML = `
        <div class="md" role="dialog" aria-modal="true">
            <div class="mh">
                <h3>${title}</h3>
                <button class="ib x" aria-label="Cerrar">
                    ${ic('x')}
                </button>
            </div>

            <div class="mb">${body}</div>

            <div class="mf">
                <button class="btn gh cn">Cancelar</button>
                ${ok ? `<button class="btn go">${label}</button>` : ''}
            </div>
        </div>
    `;

    document.body.append(o);

    const c = () => {
        o.classList.add('out');
        setTimeout(() => o.remove(), 200);
    };

    o.onclick = e => {
        if (e.target === o) c();
    };

    o.querySelector('.x').onclick =
        o.querySelector('.cn').onclick = c;

    if (ok) {
        o.querySelector('.go').onclick = () => {
            if (ok() !== false) c();
        };
    }

    return o;
}

/* ==========================================================
   NOTIFICACIONES
========================================================== */

function bell() {
    $('#bd').textContent = un;
    $('#bd').hidden = !un;

    $('#dd').innerHTML =
        '<h5>Alertas</h5>' +
        AL.map(a => `
            <div class="al2" style="--k:var(--${a.k})">
                ${esc(a.t)}
            </div>
        `).join('') +
        '<button class="btn gh" data-act="read">Marcar todo como leído</button>';
}

function alerta(t, k) {
    AL.unshift({ t, k });
    un++;
    bell();
}

/* ==========================================================
   GRÁFICAS SVG
========================================================== */

function spark(a) {
    const m = Math.max(...a);

    const p = a.map((v, i) =>
        `${i * 100 / (a.length - 1)},${30 - v / m * 26}`
    ).join(' ');

    return `
        <svg class="sp" viewBox="0 0 100 32" preserveAspectRatio="none">
            <polyline
                points="${p}"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
            />
        </svg>
    `;
}

function area() {
    const S = [34, 41, 38, 52, 47, 60, 55, 68, 62, 74, 70, 81];
    const Rs = [30, 38, 36, 47, 45, 55, 53, 62, 60, 69, 66, 76];

    const M = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

    const w = 600;
    const h = 230;
    const mx = 90;

    const X = i => 30 + i * (w - 50) / 11;
    const Y = v => h - 24 - v / mx * (h - 50);

    const sm = a => a.map((v, i) => {
        if (!i) return `M${X(0)},${Y(v)}`;

        const m = (X(i - 1) + X(i)) / 2;

        return `C${m},${Y(a[i - 1])} ${m},${Y(v)} ${X(i)},${Y(v)}`;
    }).join('');

    const ar = a =>
        sm(a) + `L${X(11)},${h - 24}L${X(0)},${h - 24}Z`;

    const gd = (id, c) => `
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="${c}" stop-opacity=".5"/>
            <stop offset="1" stop-color="${c}" stop-opacity="0"/>
        </linearGradient>
    `;

    return `
        <svg viewBox="0 0 ${w} ${h}" class="svg">
            <defs>
                ${gd('g1', '#0ba6ef')}
                ${gd('g2', '#2ecc9a')}
            </defs>

            ${[0, 30, 60, 90].map(v => `
                <line x1="30" x2="${w - 20}"
                    y1="${Y(v)}" y2="${Y(v)}" class="gl"/>
                <text x="4" y="${Y(v) + 4}" class="tt">${v}</text>
            `).join('')}

            <path d="${ar(S)}" fill="url(#g1)"/>
            <path d="${sm(S)}" class="ln" stroke="#0ba6ef" pathLength="1"/>

            <path d="${ar(Rs)}" fill="url(#g2)"/>
            <path d="${sm(Rs)}" class="ln" stroke="#2ecc9a" pathLength="1"/>

            ${M.map((m, i) => `
                <text x="${X(i)}" y="${h - 6}"
                    text-anchor="middle" class="tt">${m}</text>
            `).join('')}

            ${S.map((v, i) => `
                <circle cx="${X(i)}" cy="${Y(v)}" r="4" class="dt">
                    <title>${v} solicitados · ${Rs[i]} resueltos</title>
                </circle>
            `).join('')}
        </svg>

        <div class="lg">
            <i style="background:#0ba6ef"></i>Solicitados
            <i style="background:#2ecc9a"></i>Resueltos
        </div>
    `;
}

function donut() {
    const d = [
        ['Resueltos', 1248, '#2ecc9a'],
        ['En proceso', 142, '#0ba6ef'],
        ['Pendientes', 86, '#ff6b81']
    ];

    const t = 1476;
    const C = 2 * Math.PI * 52;

    let o = 0;

    const seg = d.map(([n, v, c]) => {
        const l = v / t * C;

        const s = `
            <circle cx="70" cy="70" r="52"
                class="seg"
                stroke="${c}"
                stroke-dasharray="${l - 3} ${C}"
                stroke-dashoffset="${-o}"
                transform="rotate(-90 70 70)">
                <title>${n}: ${v}</title>
            </circle>
        `;

        o += l;

        return s;
    }).join('');

    return `
        <div class="dn">
            <svg viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="52" class="bgc"/>
                ${seg}
                <text x="70" y="70" text-anchor="middle" class="big">85%</text>
                <text x="70" y="86" text-anchor="middle" class="tt">resolución</text>
            </svg>

            <ul>
                ${d.map(([n, v, c]) => `
                    <li>
                        <i style="background:${c}"></i>
                        ${n} <b>${v}</b>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
}

function radar() {
    const V = [70, 85, 55, 90, 40, 65, 50, 75];

    const cx = 150;
    const cy = 130;
    const r = 90;

    const P = (i, k) => {
        const a = i * Math.PI / 4 - Math.PI / 2;

        return [
            cx + Math.cos(a) * r * k,
            cy + Math.sin(a) * r * k
        ];
    };

    const pol = k =>
        CAT.map((_, i) => P(i, k).join(',')).join(' ');

    return `
        <svg viewBox="0 0 300 260" class="svg">

            ${[.25, .5, .75, 1].map(k => `
                <polygon points="${pol(k)}" class="gl2"/>
            `).join('')}

            ${CAT.map((l, i) => {
                const [x, y] = P(i, 1);
                const [tx, ty] = P(i, 1.22);

                return `
                    <line x1="${cx}" y1="${cy}"
                        x2="${x}" y2="${y}" class="gl"/>
                    <text x="${tx}" y="${ty + 3}"
                        text-anchor="middle" class="tt">${l}</text>
                `;
            }).join('')}

            <polygon
                points="${V.map((v, i) => P(i, v / 100).join(',')).join(' ')}"
                class="rd"/>

            <path d="M150 100l8 22 22 8-22 8-8 22-8-22-22-8 22-8z"
                class="star"/>
        </svg>
    `;
}

function heat() {
    const D = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

    return `
        <div class="hm">
            ${D.map((d, i) =>
                `<b>${d}</b>` +
                Array.from({ length: 12 }, (_, j) => {
                    const v =
                        Math.abs(Math.sin(i * 3 + j * 1.7)) *
                        (i > 4 ? .35 : 1) *
                        (j > 2 && j < 9 ? 1 : .5);

                    return `
                        <i style="--v:${v.toFixed(2)}"
                           title="${d} ${8 + j}:00 · ${Math.round(v * 20)} tickets">
                        </i>
                    `;
                }).join('')
            ).join('')}
        </div>

        <div class="hh">
            <span>8:00</span>
            <span>19:00</span>
        </div>
    `;
}

/* ==========================================================
   TABLAS DE SOLICITUDES
========================================================== */

const rows = l => l.map(t => `
    <tr class="rw" data-act="tk" data-id="${t.id}">
        <td><b>${esc(t.id)}</b></td>

        <td>
            ${esc(t.t)}
            <br>
            <small class="mu">${esc(t.u)} · ${esc(t.c)}</small>
        </td>

        <td>${bd(t.p, KP[t.p])}</td>
        <td>${bd(t.e, KE[t.e] || 'wa')}</td>
        <td>${esc(t.a)}</td>
        <td class="mu">${esc(t.f)}</td>
    </tr>
`).join('');

const tbl = l => `
    <div class="tw">
        <table class="tb">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Asunto</th>
                    <th>Prioridad</th>
                    <th>Estado</th>
                    <th>Técnico</th>
                    <th>Fecha</th>
                </tr>
            </thead>

            <tbody>
                ${rows(l) || `
                    <tr>
                        <td colspan="6" class="mu">Sin resultados</td>
                    </tr>
                `}
            </tbody>
        </table>
    </div>
`;

/* ==========================================================
   VISTAS DEL SISTEMA
========================================================== */

const V = {

    /* PANEL PRINCIPAL */

    principal: () => `
        <div class="al" id="al">
            ${ic('bell')}

            <span>
                <b>Atención:</b>
                3 tickets de prioridad alta están próximos a vencer su SLA.
            </span>

            <button class="ib" data-act="closeAl" aria-label="Cerrar aviso">
                ${ic('x')}
            </button>
        </div>

       
<div class="kpis">

    <div class="c kpi" style="--k:var(--b)">
        <div class="kpi-head">
            <span>Usuarios registrados</span>
            <span class="kpi-icon">${ic('users')}</span>
        </div>
        <b class="n" data-n="5">0</b>
        <small class="mu">Total de cuentas creadas</small>
        ${spark([2,3,3,4,4,5,5,5])}
    </div>

    <div class="c kpi" style="--k:var(--ok)">
        <div class="kpi-head">
            <span>Administradores</span>
            <span class="kpi-icon">${ic('shield')}</span>
        </div>
        <b class="n" data-n="1">0</b>
        <small class="mu">Cuentas con rol administrador</small>
        ${spark([0,0,1,1,1,1,1,1])}
    </div>

    <div class="c kpi" style="--k:var(--er)">
        <div class="kpi-head">
            <span>Usuarios bloqueados</span>
            <span class="kpi-icon">${ic('lock')}</span>
        </div>
        <b class="n" data-n="0">0</b>
        <small class="mu">Cuentas con acceso bloqueado</small>
        ${spark([0,0,0,0,0,0,0,0])}
    </div>

    <div class="c kpi" style="--k:var(--wa)">
        <div class="kpi-head">
            <span>Usuarios activos</span>
            <span class="kpi-icon">${ic('users')}</span>
        </div>
        <b class="n" data-n="4">0</b>
        <small class="mu">Cuentas habilitadas</small>
        ${spark([1,2,2,3,3,4,4,4])}
    </div>

</div>
 

        <div class="g2">
            <div class="c">
                <h4>Solicitados vs. resueltos</h4>
                <p class="mu">Últimos 12 meses</p>
                ${area()}
            </div>

            <div class="c">
                <h4>Estado general</h4>
                <p class="mu">Distribución de casos</p>
                ${donut()}
            </div>
        </div>

        <div class="g2 r">
            <div class="c">
                <h4>Brújula de categorías</h4>
                <p class="mu">Carga por tipo de incidencia</p>
                ${radar()}
            </div>

            <div class="c">
                <h4>Mapa de calor semanal</h4>
                <p class="mu">Horas con más solicitudes</p>
                ${heat()}
            </div>
        </div>

        <div class="c">
            <div class="bar">
                <h4>Últimas solicitudes</h4>
                <button class="btn gh" data-act="goS">Ver todas</button>
            </div>

            ${tbl(T.slice(0, 4))}
        </div>
    `,

    /////////////////////////* USUARIOS *//////////////////////////////////////////////////////////////////////

    
usuarios: () => {
    const total = U.length;
    const administradores = U.filter(
        u => u.r === 'Administrador'
    ).length;
    const bloqueados = U.filter(
        u => u.bloqueado === true
    ).length;
    const activos = U.filter(
        u => u.a === 1 && u.bloqueado !== true
    ).length;

    return `
        <div class="c">
            <div class="bar">
                <h4>Equipo (${total})</h4>
                <button class="btn" data-act="newU">
                    ${ic('plus')} Nuevo usuario
                </button>
            </div>

            <div class="tw">
                <table class="tb">
                    <thead>
                        <tr>
                            <th>Usuario</th>
                            <th>Rol</th>
                            <th>Activo</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${U.map((u, i) => `
                            <tr>
                                <td>
                                    <div class="who">
                                        <span class="av">${init(u.n)}</span>
                                        <div>
                                            <b>${esc(u.n)}</b>
                                            <br>
                                            <small class="mu">
                                                ${esc(u.m)}
                                            </small>
                                        </div>
                                    </div>
                                </td>
                                <td>${bd(u.r, 'b')}</td>
                                <td>
                                    <label class="sw">
                                        <input type="checkbox"
                                            ${u.a ? 'checked' : ''}
                                            data-act="tgU"
                                            data-i="${i}">
                                        <i></i>
                                    </label>
                                </td>
                                <td>
                                    <button class="ib"
                                        data-act="delU"
                                        data-i="${i}"
                                        title="Eliminar">
                                        ${ic('x')}
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="kpis">
            <div class="c kpi" style="--k:var(--b)">
                <span>Usuarios registrados</span>
                <b class="n" data-n="${total}">0</b>
                ${spark([2,3,3,4,4,5,5, total])}
            </div>

            <div class="c kpi" style="--k:var(--ok)">
                <span>Administradores</span>
                <b class="n" data-n="${administradores}">0</b>
                ${spark([0,0,1,1,1,1,1, administradores])}
            </div>

            <div class="c kpi" style="--k:var(--er)">
                <span>Usuarios bloqueados</span>
                <b class="n" data-n="${bloqueados}">0</b>
                ${spark([0,0,0,0,0,0,0, bloqueados])}
            </div>

            <div class="c kpi" style="--k:var(--wa)">
                <span>Usuarios activos</span>
                <b class="n" data-n="${activos}">0</b>
                ${spark([1,2,2,3,3,4,4, activos])}
            </div>
        </div>
    `;
},


    /////////////////////////* USUARIOS *//////////////////////////////////////////////////////////////////////



   ////////////////////////////// /* ROLES *///////////////////////////////////

    /* ROLES */

roles: () => `
    <div class="g3">
        ${R.map((r, i) => `
            <div class="c">
                <h4>${ic('shield')}${esc(r.n)}</h4>
                <p class="mu">${esc(r.d)}</p>

                ${PL.map((p, j) => `
                    <div class="pr">
                        <span>${esc(p)}</span>

                        <label class="sw">
                            <input type="checkbox"
                                ${r.p[j] ? 'checked' : ''}
                                data-act="tgR"
                                data-i="${i}"
                                data-j="${j}">
                            <i></i>
                        </label>
                    </div>
                `).join('')}

                <p class="mu" style="margin:12px 0 0">
                    ${U.filter(u => u.r === r.n).length}
                    usuarios con este rol
                </p>
            </div>
        `).join('')}
    </div>

    <!-- TARJETAS DE INDICADORES DE ROLES -->

    <div class="kpis">

        <div class="c kpi" style="--k:var(--b)">
            <div class="kpi-head">
                <span>Roles registrados</span>
                <span class="kpi-icon">${ic('shield')}</span>
            </div>
            <b class="n" data-n="${R.length}">0</b>
            <small class="mu">Perfiles creados en el sistema</small>
            ${spark([1,1,2,2,3,3,3,3])}
        </div>

        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Permisos configurados</span>
                <span class="kpi-icon">${ic('key')}</span>
            </div>
            <b class="n" data-n="${PL.length}">0</b>
            <small class="mu">Permisos disponibles</small>
            ${spark([1,2,2,3,4,4,5,PL.length])}
        </div>

        <div class="c kpi" style="--k:var(--wa)">
            <div class="kpi-head">
                <span>Asignaciones de permisos</span>
                <span class="kpi-icon">${ic('check')}</span>
            </div>
            <b class="n" data-n="${R.reduce((total, rol) => total + rol.p.filter(Boolean).length, 0)}">0</b>
            <small class="mu">Permisos distribuidos entre roles</small>
            ${spark([2,3,4,5,6,6,7,R.reduce((total, rol) => total + rol.p.filter(Boolean).length, 0)])}
        </div>

    </div>
`,





   //////////////////////////////////////////// /* DEPARTAMENTOS */

    /* DEPARTAMENTOS */

departamentos: () => `
    <div class="c">
        <div class="bar">
            <h4>Departamentos (${D.length})</h4>

            <button class="btn" data-act="newD">
                ${ic('plus')} Nuevo departamento
            </button>
        </div>

        <div class="tw">
            <table class="tb">
                <thead>
                    <tr>
                        <th>Departamento</th>
                        <th>Descripción</th>
                        <th>Estado</th>
                    </tr>
                </thead>

                <tbody>
                    ${D.map(d => `
                        <tr>
                            <td><b>${esc(d.n)}</b></td>
                            <td>${esc(d.d)}</td>
                            <td>
                                ${bd(d.a ? 'Activo' : 'Inactivo', d.a ? 'ok' : 'er')}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <!-- INDICADORES DE DEPARTAMENTOS -->

    <div class="kpis kpis-4">

        <!-- Departamentos registrados -->
        <div class="c kpi" style="--k:var(--b)">
            <div class="kpi-head">
                <span>Departamentos registrados</span>
                <span class="kpi-icon">${ic('building')}</span>
            </div>

            <b class="n" data-n="${D.length}">0</b>

            <small class="mu">Total de departamentos creados</small>

            ${spark([1,1,2,2,3,3, D.length, D.length])}
        </div>

        <!-- Empleados asignados -->
        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Empleados asignados</span>
                <span class="kpi-icon">${ic('users')}</span>
            </div>

            <b class="n" data-n="${typeof E !== 'undefined' ? E.length : 0}">0</b>

            <small class="mu">Empleados registrados en el sistema</small>

            ${spark([1,2,2,3,3,4,4, typeof E !== 'undefined' ? E.length : 0])}
        </div>

        <!-- Cargos registrados -->
        <div class="c kpi" style="--k:var(--wa)">
            <div class="kpi-head">
                <span>Cargos registrados</span>
                <span class="kpi-icon">${ic('briefcase')}</span>
            </div>

            <b class="n" data-n="${typeof C !== 'undefined' ? C.length : 0}">0</b>

            <small class="mu">Total de cargos definidos</small>

            ${spark([1,1,2,2,3,3, typeof C !== 'undefined' ? C.length : 0])}
        </div>

        <!-- Departamentos activos -->
        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Departamentos activos</span>
                <span class="kpi-icon">${ic('check-circle')}</span>
            </div>

            <b class="n" data-n="${D.filter(d => d.a).length}">0</b>

            <small class="mu">Departamentos habilitados</small>

            ${spark([1,1,2,2, D.filter(d => d.a).length, D.filter(d => d.a).length])}
        </div>

    </div>
`,

    ////////////////////////////////* CARGOS *////////////////////////


    /* CARGOS */

cargos: () => `
    <div class="c">
        <div class="bar">
            <h4>Cargos (${C.length})</h4>

            <button class="btn" data-act="newC">
                ${ic('plus')} Nuevo cargo
            </button>
        </div>

        <div class="tw">
            <table class="tb">
                <thead>
                    <tr>
                        <th>Cargo</th>
                        <th>Departamento</th>
                        <th>Estado</th>
                    </tr>
                </thead>

                <tbody>
                    ${C.map(c => `
                        <tr>
                            <td><b>${esc(c.n)}</b></td>
                            <td>${esc(c.d)}</td>
                            <td>
                                ${bd(c.a ? 'Activo' : 'Inactivo', c.a ? 'ok' : 'er')}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="kpis kpis-4">
        <div class="c kpi" style="--k:var(--b)">
            <div class="kpi-head">
                <span>Cargos registrados</span>
            </div>
            <b class="n" data-n="${C.length}">0</b>
            <small class="mu">Total de cargos creados</small>
            ${spark([1,2,2,3,3,4,C.length,C.length])}
        </div>

        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Cargos activos</span>
            </div>
            <b class="n" data-n="${C.filter(c => c.a).length}">0</b>
            <small class="mu">Cargos habilitados</small>
            ${spark([1,1,2,2,3,3,C.filter(c => c.a).length,C.filter(c => c.a).length])}
        </div>

        <div class="c kpi" style="--k:var(--er)">
            <div class="kpi-head">
                <span>Cargos inactivos</span>
            </div>
            <b class="n" data-n="${C.filter(c => !c.a).length}">0</b>
            <small class="mu">Cargos deshabilitados</small>
            ${spark([0,0,0,1,1,C.filter(c => !c.a).length,C.filter(c => !c.a).length])}
        </div>

        <div class="c kpi" style="--k:var(--wa)">
            <div class="kpi-head">
                <span>Departamentos con cargos</span>
            </div>
            <b class="n" data-n="${new Set(C.map(c => c.d)).size}">0</b>
            <small class="mu">Departamentos representados</small>
            ${spark([1,1,2,2,2,new Set(C.map(c => c.d)).size,new Set(C.map(c => c.d)).size])}
        </div>
    </div>
`,

    ////////////////////////////////* CARGOS *////////////////////////



    ///////////////////////////////* SOLICITUDES */////////////////////////////

    /* SOLICITUDES */

solicitudes: () => {
    const l = T.filter(t =>
        (fl === 'Todos' || t.e === fl) &&
        (t.t + t.u + t.id).toLowerCase().includes(q)
    );

    return `
        <div class="c">
            <div class="bar">
                <div class="bar" style="margin:0">
                    ${['Todos', 'Pendiente', 'En proceso', 'Resuelto'].map(s => `
                        <button class="chip ${s === fl ? 'on' : ''}"
                            data-act="f"
                            data-v="${s}">
                            ${s}
                            <em>
                                ${s === 'Todos'
                                    ? T.length
                                    : T.filter(t => t.e === s).length}
                            </em>
                        </button>
                    `).join('')}
                </div>
            </div>

            ${tbl(l)}
        </div>

        <div class="kpis kpis-4">
            <div class="c kpi" style="--k:var(--b)">
                <div class="kpi-head">
                    <span>Solicitudes registradas</span>
                </div>
                <b class="n" data-n="${T.length}">0</b>
                <small class="mu">Total de solicitudes creadas</small>
                ${spark([2,3,3,4,5,6,T.length,T.length])}
            </div>

            <div class="c kpi" style="--k:var(--er)">
                <div class="kpi-head">
                    <span>Solicitudes pendientes</span>
                </div>
                <b class="n" data-n="${T.filter(t => t.e === 'Pendiente').length}">0</b>
                <small class="mu">Esperando atención</small>
                ${spark([1,2,2,3,2,3,3,T.filter(t => t.e === 'Pendiente').length])}
            </div>

            <div class="c kpi" style="--k:var(--wa)">
                <div class="kpi-head">
                    <span>Solicitudes en proceso</span>
                </div>
                <b class="n" data-n="${T.filter(t => t.e === 'En proceso').length}">0</b>
                <small class="mu">Actualmente en atención</small>
                ${spark([1,1,2,2,3,3,3,T.filter(t => t.e === 'En proceso').length])}
            </div>

            <div class="c kpi" style="--k:var(--ok)">
                <div class="kpi-head">
                    <span>Solicitudes resueltas</span>
                </div>
                <b class="n" data-n="${T.filter(t => t.e === 'Resuelto').length}">0</b>
                <small class="mu">Solicitudes solucionadas</small>
                ${spark([1,1,1,2,2,3,3,T.filter(t => t.e === 'Resuelto').length])}
            </div>
        </div>
    `;
},
    ///////////////////////////////* SOLICITUDES */////////////////////////////



   ////////////////////////////////// /* ESTADOS *///////////////////////////////

   /* ESTADOS */

estados: () => `
    <div class="c">
        <div class="bar">
            <h4>Estados (${E.length})</h4>

            <button class="btn" data-act="newE">
                ${ic('plus')} Nuevo estado
            </button>
        </div>

        <div class="tw">
            <table class="tb">
                <thead>
                    <tr>
                        <th>Estado</th>
                        <th>Descripción</th>
                        <th>Estado del catálogo</th>
                    </tr>
                </thead>

                <tbody>
                    ${E.map(e => `
                        <tr>
                            <td><b>${esc(e.n)}</b></td>
                            <td>${esc(e.d)}</td>
                            <td>
                                ${bd(e.a ? 'Activo' : 'Inactivo', e.a ? 'ok' : 'er')}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="kpis kpis-3">
        <div class="c kpi" style="--k:var(--b)">
            <div class="kpi-head">
                <span>Estados registrados</span>
            </div>
            <b class="n" data-n="${E.length}">0</b>
            <small class="mu">Total de estados configurados</small>
            ${spark([1,2,2,3,3,E.length,E.length])}
        </div>

        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Estados activos</span>
            </div>
            <b class="n" data-n="${E.filter(e => e.a).length}">0</b>
            <small class="mu">Estados disponibles</small>
            ${spark([1,1,2,2,3,E.filter(e => e.a).length])}
        </div>

        <div class="c kpi" style="--k:var(--er)">
            <div class="kpi-head">
                <span>Estados inactivos</span>
            </div>
            <b class="n" data-n="${E.filter(e => !e.a).length}">0</b>
            <small class="mu">Estados deshabilitados</small>
            ${spark([0,0,0,1,1,E.filter(e => !e.a).length])}
        </div>
    </div>
`,

   ////////////////////////////////// /* ESTADOS *///////////////////////////////


    ///////////////////////////////* PRIORIDADES *///////////////////////////////////

    /* PRIORIDADES */

prioridad: () => `
    <div class="c">
        <div class="bar">
            <h4>Niveles de prioridad (${P.length})</h4>

            <button class="btn" data-act="newP">
                ${ic('plus')} Nueva prioridad
            </button>
        </div>

        <div class="tw">
            <table class="tb">
                <thead>
                    <tr>
                        <th>Prioridad</th>
                        <th>Tiempo máximo de atención</th>
                        <th>Descripción</th>
                        <th>Estado</th>
                    </tr>
                </thead>

                <tbody>
                    ${P.map(p => `
                        <tr>
                            <td><b>${esc(p.n)}</b></td>
                            <td>${p.h} horas</td>
                            <td>${esc(p.d)}</td>
                            <td>
                                ${bd(p.a ? 'Activo' : 'Inactivo', p.a ? 'ok' : 'er')}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="kpis kpis-3">
        <div class="c kpi" style="--k:var(--b)">
            <div class="kpi-head">
                <span>Prioridades registradas</span>
            </div>
            <b class="n" data-n="${P.length}">0</b>
            <small class="mu">Niveles de prioridad definidos</small>
            ${spark([1,1,2,2,3,P.length,P.length])}
        </div>

        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Prioridades activas</span>
            </div>
            <b class="n" data-n="${P.filter(p => p.a).length}">0</b>
            <small class="mu">Niveles disponibles</small>
            ${spark([1,1,2,2,3,P.filter(p => p.a).length])}
        </div>

        <div class="c kpi" style="--k:var(--wa)">
            <div class="kpi-head">
                <span>Tiempo máximo de atención</span>
            </div>
            <b class="n" data-n="${P.reduce((max, p) => Math.max(max, Number(p.h) || 0), 0)}">0</b>
            <small class="mu">Horas máximas configuradas</small>
            ${spark([2,3,4,4,6,6,8])}
        </div>
    </div>
`,
  ///////////////////////////////* PRIORIDADES *///////////////////////////////////


//////////////////////////* CONFIGURACIONES *////////////////////////////////////

   /* CONFIGURACIONES */

config: () => `
    <div class="g2e">
        <div class="c">
            <h4>Organización</h4>

            ${fld(
                'Nombre del departamento',
                '<input value="Departamento de Tecnología">'
            )}

            ${fld(
                'Tiempo máximo de atención (SLA, horas)',
                '<input type="number" value="8">'
            )}

            <label>Intensidad del fondo</label>

            <input type="range"
                id="rg"
                min="40"
                max="95"
                value="${Math.round(ov * 100)}">

            <button class="btn" data-act="save">
                Guardar cambios
            </button>
        </div>

        <div class="c">
            <h4>Notificaciones</h4>

            ${[
                ['Alertas de SLA', 1],
                ['Nuevos tickets asignados', 1],
                ['Resumen diario por correo', 0]
            ].map(([n, c]) => `
                <div class="pr">
                    <span>${n}</span>

                    <label class="sw">
                        <input type="checkbox" ${c ? 'checked' : ''}>
                        <i></i>
                    </label>
                </div>
            `).join('')}

            <h4 style="margin-top:22px">Probar alertas</h4>

            <div class="bar" style="justify-content:flex-start">
                ${[
                    ['ok', 'Éxito'],
                    ['b', 'Info'],
                    ['wa', 'Aviso'],
                    ['er', 'Error']
                ].map(([k, n]) => `
                    <button class="btn gh"
                        data-act="test"
                        data-k="${k}">
                        ${n}
                    </button>
                `).join('')}
            </div>
        </div>
    </div>

    <div class="kpis kpis-3">
        <div class="c kpi" style="--k:var(--b)">
            <div class="kpi-head">
                <span>Parámetros de organización</span>
            </div>
            <b class="n" data-n="2">0</b>
            <small class="mu">Opciones principales de organización</small>
            ${spark([1,1,1,2,2,2,2])}
        </div>

        <div class="c kpi" style="--k:var(--ok)">
            <div class="kpi-head">
                <span>Notificaciones configuradas</span>
            </div>
            <b class="n" data-n="3">0</b>
            <small class="mu">Opciones de notificación disponibles</small>
            ${spark([1,1,2,2,3,3,3])}
        </div>

        <div class="c kpi" style="--k:var(--wa)">
            <div class="kpi-head">
                <span>Tipos de alertas</span>
            </div>
            <b class="n" data-n="4">0</b>
            <small class="mu">Pruebas de notificación disponibles</small>
            ${spark([1,2,2,3,3,4,4])}
        </div>
    </div>
`

       
};
//////////////////////////* CONFIGURACIONES *////////////////////////////////////




/* ==========================================================
   TÍTULOS DE LAS VISTAS
========================================================== */

const TT = {
    principal: 'Panel principal',
    usuarios: 'Usuarios',
    roles: 'Roles y permisos',
    departamentos: 'Departamentos',
    cargos: 'Cargos',
    solicitudes: 'Solicitudes',
    estados: 'Estados',
    prioridad: 'Prioridades',
    config: 'Configuraciones'
};

/* ==========================================================
   NAVEGACIÓN
========================================================== */

function go(v) {
    if (!V[v]) {
        console.warn('Vista no encontrada:', v);
        return;
    }

    cur = v;

    $$('nav a').forEach(a => {
        a.classList.toggle('on', a.dataset.v === v);
    });

    $('#ttl').textContent = TT[v] || 'Panel principal';

    const m = $('#view');

    m.className = '';
    m.innerHTML = V[v]();

    void m.offsetWidth;

    m.className = 'view';

    $('#side').classList.remove('open');

    if (v === 'principal') {
        $$('.n').forEach(el => {
            const t = +el.dataset.n;
            let s;

            const st = ts => {
                s ??= ts;

                const p = Math.min((ts - s) / 1200, 1);

                el.textContent = Math.round(
                    t * (1 - Math.pow(1 - p, 3))
                ).toLocaleString('es');

                if (p < 1) requestAnimationFrame(st);
            };

            requestAnimationFrame(st);
        });
    }
}

/* ==========================================================
   ACCIONES
========================================================== */

const A = {

    /* NUEVA SOLICITUD */

    newT() {
        modal(
            'Nueva solicitud',

            fld(
                'Asunto',
                '<input id="m1" placeholder="Describe el problema">'
            ) +

            fld('Categoría', sel('m2', CAT)) +

            fld('Prioridad', sel('m3', ['Alta', 'Media', 'Baja'])) +

            fld(
                'Detalle',
                '<textarea id="m4" rows="3"></textarea>'
            ),

            () => {
                const t = $('#m1').value.trim();

                if (!t) {
                    toast('Escribe un asunto', 'wa');
                    return false;
                }

                const id = 'TK-' + nid++;

                T.unshift({
                    id,
                    t,
                    u: me,
                    c: $('#m2').value,
                    p: $('#m3').value,
                    e: 'Pendiente',
                    a: 'Sin asignar',
                    f: '20 dic'
                });

                alerta(`Nuevo ticket ${id} creado`, 'b');

                toast(`Solicitud ${id} creada`);

                go(cur);
            },

            'Crear solicitud'
        );
    },

    /* NUEVO USUARIO */

    newU() {
        modal(
            'Nuevo usuario',

            fld(
                'Nombre completo',
                '<input id="m1">'
            ) +

            fld(
                'Correo',
                '<input id="m2" type="email">'
            ) +

            fld(
                'Rol',
                sel('m3', R.map(r => r.n))
            ),

            () => {
                const n = $('#m1').value.trim();
                const m = $('#m2').value.trim();

                if (!n || !m) {
                    toast('Completa nombre y correo', 'wa');
                    return false;
                }

                U.push({
                    n,
                    m,
                    r: $('#m3').value,
                    a: 1
                });

                toast('Usuario creado');

                go(cur);
            },

            'Crear usuario'
        );
    },

    /* NUEVO DEPARTAMENTO */

    newD() {
        modal(
            'Nuevo departamento',

            fld(
                'Nombre del departamento',
                '<input id="m1" placeholder="Ej. Tecnología">'
            ) +

            fld(
                'Descripción',
                '<input id="m2" placeholder="Descripción del departamento">'
            ),

            () => {
                const n = $('#m1').value.trim();
                const d = $('#m2').value.trim();

                if (!n || !d) {
                    toast('Completa todos los campos', 'wa');
                    return false;
                }

                if (D.some(x => x.n.toLowerCase() === n.toLowerCase())) {
                    toast('El departamento ya existe', 'wa');
                    return false;
                }

                D.push({ n, d, a: 1 });

                toast('Departamento creado');

                go('departamentos');
            },

            'Crear departamento'
        );
    },

    /* NUEVO CARGO */

    newC() {
        const departamentos = D
            .filter(d => d.a)
            .map(d => d.n);

        if (!departamentos.length) {
            toast('Primero debes crear un departamento activo', 'wa');
            return;
        }

        modal(
            'Nuevo cargo',

            fld(
                'Nombre del cargo',
                '<input id="m1" placeholder="Ej. Analista de Sistemas">'
            ) +

            fld(
                'Departamento',
                sel('m2', departamentos)
            ),

            () => {
                const n = $('#m1').value.trim();

                if (!n) {
                    toast('Escribe el nombre del cargo', 'wa');
                    return false;
                }

                if (C.some(x => x.n.toLowerCase() === n.toLowerCase())) {
                    toast('El cargo ya existe', 'wa');
                    return false;
                }

                C.push({
                    n,
                    d: $('#m2').value,
                    a: 1
                });

                toast('Cargo creado');

                go('cargos');
            },

            'Crear cargo'
        );
    },

    /* NUEVO ESTADO */

    newE() {
        modal(
            'Nuevo estado',

            fld(
                'Nombre del estado',
                '<input id="m1" placeholder="Ej. En espera">'
            ) +

            fld(
                'Descripción',
                '<input id="m2" placeholder="Descripción del estado">'
            ),

            () => {
                const n = $('#m1').value.trim();
                const d = $('#m2').value.trim();

                if (!n || !d) {
                    toast('Completa todos los campos', 'wa');
                    return false;
                }

                if (E.some(x => x.n.toLowerCase() === n.toLowerCase())) {
                    toast('El estado ya existe', 'wa');
                    return false;
                }

                E.push({
                    n,
                    d,
                    a: 1
                });

                toast('Estado creado');

                go('estados');
            },

            'Crear estado'
        );
    },

    /* NUEVA PRIORIDAD */

    newP() {
        modal(
            'Nueva prioridad',

            fld(
                'Nombre',
                '<input id="m1" placeholder="Ej. Crítica">'
            ) +

            fld(
                'Tiempo máximo (horas)',
                '<input id="m2" type="number" min="1" value="2">'
            ) +

            fld(
                'Descripción',
                '<input id="m3" placeholder="Descripción de la prioridad">'
            ),

            () => {
                const n = $('#m1').value.trim();
                const h = Number($('#m2').value);
                const d = $('#m3').value.trim();

                if (!n || !Number.isInteger(h) || h < 1 || !d) {
                    toast('Verifica los datos ingresados', 'wa');
                    return false;
                }

                if (P.some(x => x.n.toLowerCase() === n.toLowerCase())) {
                    toast('La prioridad ya existe', 'wa');
                    return false;
                }

                P.push({
                    n,
                    h,
                    d,
                    a: 1
                });

                toast('Prioridad creada');

                go('prioridad');
            },

            'Crear prioridad'
        );
    },

    /* DETALLE Y ACTUALIZACIÓN DE TICKET */

    tk(b) {
        const t = T.find(x => x.id === b.dataset.id);

        if (!t) return;

        modal(
            `${t.id} · ${esc(t.t)}`,

            `<p class="mu" style="margin-top:12px">
                Solicitado por <b>${esc(t.u)}</b>
                · ${esc(t.c)}
                · ${esc(t.f)}
            </p>` +

            fld(
                'Estado',
                sel('m1', ['Pendiente', 'En proceso', 'Resuelto'])
            ) +

            fld(
                'Técnico asignado',
                sel(
                    'm2',
                    [
                        'Sin asignar',
                        ...U.filter(u => u.r !== 'Usuario').map(u => u.n)
                    ]
                )
            ),

            () => {
                t.e = $('#m1').value;
                t.a = $('#m2').value;

                toast('Ticket actualizado');

                go(cur);
            },

            'Actualizar'
        );

        $('#m1').value = t.e;
        $('#m2').value = t.a;
    },

    /* ELIMINAR USUARIO */

    delU(b) {
        const i = +b.dataset.i;

        if (!U[i]) return;

        modal(
            'Eliminar usuario',

            `<p>
                ¿Seguro que deseas eliminar a
                <b>${esc(U[i].n)}</b>?
                Esta acción no se puede deshacer.
            </p>`,

            () => {
                U.splice(i, 1);

                toast('Usuario eliminado', 'er');

                go(cur);
            },

            'Eliminar'
        );
    },

    /* CERRAR SESIÓN */

    out() {
        modal(
            'Cerrar sesión',
            '<p>¿Deseas salir del sistema?</p>',

            () => {
                sessionStorage.clear();
                location.href = '../login/index.html';
            },

            'Salir'
        );
    },

    /* ACTIVAR / DESACTIVAR USUARIO */

    tgU(b) {
        U[b.dataset.i].a = +b.checked;

        toast(
            b.checked ? 'Usuario activado' : 'Usuario desactivado',
            b.checked ? 'ok' : 'wa'
        );
    },

    /* CAMBIAR PERMISOS */

    tgR(b) {
        R[b.dataset.i].p[b.dataset.j] = +b.checked;

        toast('Permiso actualizado', 'b');
    },

    /* FILTRAR SOLICITUDES */

    f(b) {
        fl = b.dataset.v;
        go('solicitudes');
    },

    /* VER TODAS LAS SOLICITUDES */

    goS() {
        go('solicitudes');
    },

    /* GUARDAR CONFIGURACIÓN */

    save() {
        toast('Configuración guardada');
    },

    /* PROBAR NOTIFICACIONES */

    test(b) {
        const k = b.dataset.k;

        toast({
            ok: 'Operación realizada con éxito',
            b: 'Información: todo en orden',
            wa: 'Aviso: revisa los tickets pendientes',
            er: 'Error: no se pudo completar la acción'
        }[k], k);
    },

    /* CERRAR AVISO */

    closeAl() {
        $('#al')?.remove();
    },

    /* ABRIR / CERRAR NOTIFICACIONES */

    bell() {
        $('#dd').hidden = !$('#dd').hidden;
    },

    /* MARCAR NOTIFICACIONES LEÍDAS */

    read() {
        un = 0;
        bell();
    },

    /* MENÚ RESPONSIVE */

    mn() {
        $('#side').classList.toggle('open');
    }
};

/* ==========================================================
   EVENTOS GLOBALES
========================================================== */

document.addEventListener('click', e => {

    if (!e.target.closest('.bw')) {
        $('#dd').hidden = true;
    }

    const b = e.target.closest('[data-act]');

    if (b && A[b.dataset.act]) {
        A[b.dataset.act](b);
    }
});

/* CAMBIO DE INTENSIDAD DEL FONDO */

document.addEventListener('input', e => {
    if (e.target.id === 'rg') {
        ov = e.target.value / 100;

        document.documentElement.style.setProperty('--ov', ov);
    }
});

/* CERRAR MODALES CON ESCAPE */

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        [...$$('.ov')].pop()?.querySelector('.x').click();
    }
});

/* BUSCADOR DE SOLICITUDES */

$('#q').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        q = e.target.value.trim().toLowerCase();

        fl = 'Todos';

        go('solicitudes');
    }
});

/* NAVEGACIÓN DEL MENÚ */

$$('nav a').forEach(a => {
    a.onclick = () => go(a.dataset.v);
});

/* ==========================================================
   INICIO DEL DASHBOARD
========================================================== */

/*
   Los SVG que ya existen en el HTML se conservan.
   Solamente se agrega un icono cuando no existe uno.
*/

$$('[data-i]').forEach(e => {

    const tieneIcono = e.querySelector(':scope > svg.ic');

    if (!tieneIcono) {
        e.insertAdjacentHTML('afterbegin', ic(e.dataset.i));
    }

});

/* INFORMACIÓN DEL USUARIO */

$('#un').textContent = me;
$('#av').textContent = init(me);

/* INICIALIZACIÓN */

bell();

go('principal');

toast(`Bienvenido, ${me}`, 'b');
