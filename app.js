const toast = document.querySelector('#toast');
let toastTimer;

const assistantAccess = [
  { name: 'Ana García', machine: 'OFI-12', status: 'Autorizado', lastSeen: 'Hace 2 min', risk: 'Seguro' },
  { name: 'Sergio López', machine: 'OFI-08', status: 'Verificado', lastSeen: 'Hace 5 min', risk: 'Normal' },
  { name: 'Marta Ruiz', machine: 'OFI-04', status: 'Restringido', lastSeen: 'Hace 1 min', risk: 'Revisión' },
  { name: 'Daniel Pérez', machine: 'OFI-17', status: 'Autorizado', lastSeen: 'Hace 3 min', risk: 'Seguro' }
];

const agentActivity = [
  { name: 'Ana García', office: 'OFI-12', department: 'Finanzas', ingresos: [{ time: '08:42', detail: 'Inicio de sesión en equipo FIN-WS-024', status: 'Verificado' }, { time: '09:16', detail: 'Acceso a VPN corporativa', status: 'MFA validado' }], descargas: [{ time: '09:03', detail: 'Finanzas_Q4_2026.xlsx', status: 'Autorizada' }, { time: '09:21', detail: 'Presupuesto_2027.pdf', status: 'Autorizada' }], recibidos: [{ time: '08:51', detail: 'Cierre trimestral · Laura Méndez', status: 'Revisado' }, { time: '09:12', detail: 'Confirmación bancaria · Tesorería', status: 'Adjunto seguro' }], enviados: [{ time: '09:08', detail: 'Informe de liquidez · Dirección', status: 'Entregado' }, { time: '09:27', detail: 'Solicitud de firma · Legal', status: 'Entregado' }] },
  { name: 'Sergio López', office: 'OFI-08', department: 'Operaciones', ingresos: [{ time: '08:37', detail: 'Inicio de sesión en equipo OPS-WS-008', status: 'Verificado' }, { time: '09:02', detail: 'Acceso al servidor de archivos', status: 'Autorizado' }], descargas: [{ time: '08:58', detail: 'Plan_Recuperación_Sistemas.docx', status: 'Revisada' }, { time: '09:14', detail: 'Inventario_activos.csv', status: 'Autorizada' }], recibidos: [{ time: '08:45', detail: 'Ventana de mantenimiento · Infraestructura', status: 'Revisado' }, { time: '09:19', detail: 'Alerta de respaldo · SOC', status: 'Prioritario' }], enviados: [{ time: '09:11', detail: 'Estado de parches · TI', status: 'Entregado' }, { time: '09:31', detail: 'Reporte de mantenimiento · Dirección', status: 'Entregado' }] },
  { name: 'Marta Ruiz', office: 'OFI-04', department: 'Legal', ingresos: [{ time: '08:49', detail: 'Inicio de sesión en equipo LEG-WS-004', status: 'Verificado' }, { time: '09:06', detail: 'Consulta de contratos', status: 'Autorizado' }], descargas: [{ time: '09:06', detail: 'Contratos_Alpha_Cliente.pdf', status: 'Autorizada' }, { time: '09:24', detail: 'Anexo_proveedor.docx', status: 'Restringida' }], recibidos: [{ time: '08:55', detail: 'Revisión contractual · Cliente Alpha', status: 'Revisado' }, { time: '09:17', detail: 'Aviso de cumplimiento · SOC', status: 'Prioritario' }], enviados: [{ time: '09:09', detail: 'Observaciones de contrato · Dirección', status: 'Entregado' }, { time: '09:29', detail: 'Solicitud de documentación · Finanzas', status: 'Entregado' }] },
  { name: 'Daniel Pérez', office: 'OFI-17', department: 'RRHH', ingresos: [{ time: '08:31', detail: 'Inicio de sesión en equipo HR-WS-017', status: 'Verificado' }, { time: '09:18', detail: 'Acceso a directorio de empleados', status: 'MFA validado' }], descargas: [{ time: '09:18', detail: 'RRHH_Empleados_Confidencial.csv', status: 'Autorizada' }, { time: '09:26', detail: 'Altas_octubre.xlsx', status: 'Autorizada' }], recibidos: [{ time: '08:59', detail: 'Nuevas incorporaciones · Dirección', status: 'Revisado' }, { time: '09:22', detail: 'Solicitud de acceso · Soporte', status: 'Revisado' }], enviados: [{ time: '09:20', detail: 'Listado de incorporaciones · Finanzas', status: 'Entregado' }, { time: '09:34', detail: 'Documentación de alta · Legal', status: 'Entregado' }] }
];

const patchBalance = [
  { name: 'Windows 11 24H2', completion: 96, status: 'Actualizado' },
  { name: 'Defender AV', completion: 88, status: 'Pendiente' },
  { name: 'Firewall', completion: 100, status: 'Actualizado' },
  { name: 'Office 365', completion: 74, status: 'Pendiente' }
];

const agentTelemetry = [
  { threat: 'Sin amenaza activa', explanation: 'Las sesiones y los archivos del agente están dentro de las políticas esperadas.', severity: 'Bajo', lastDetected: 'Sin alertas', segment: 'FINANZAS-VLAN', traffic: 184, network: 'Estable', contained: true },
  { threat: 'Escaneo lateral detectado', explanation: 'Se observó una consulta de puertos fuera del patrón habitual en el equipo de operaciones.', severity: 'Medio', lastDetected: 'Hace 6 min', segment: 'OPS-VLAN', traffic: 327, network: 'Vigilado', contained: true },
  { threat: 'Descarga restringida', explanation: 'Un archivo contractual fue solicitado sin permiso suficiente y la política lo bloqueó.', severity: 'Alto', lastDetected: 'Hace 2 min', segment: 'LEGAL-VLAN', traffic: 246, network: 'Restringido', contained: true },
  { threat: 'Sin amenaza activa', explanation: 'El acceso al directorio de empleados requiere MFA y se mantiene conforme.', severity: 'Bajo', lastDetected: 'Sin alertas', segment: 'RRHH-VLAN', traffic: 139, network: 'Estable', contained: true }
];

const networkUsage = [
  { name: 'Red de oficinas', traffic: '412 MB/s', risk: 'Estable' },
  { name: 'VPN ejecutiva', traffic: '188 MB/s', risk: 'Bajo' },
  { name: 'Servidor de archivos', traffic: '603 MB/s', risk: 'Elevado' },
  { name: 'Correo corporativo', traffic: '256 MB/s', risk: 'Estable' }
];

const threatStudyCatalog = [
  {
    type: 'Ransomware',
    source: 'Archivo adjunto de correo',
    pattern: 'Cifrado rápido y bloqueo de archivos clave.',
    interpretation: 'La amenaza presenta cifrado activo sobre documentos empresariales, una señal típica de ransomware que intenta detener procesos críticos y presionar por rescate.',
    countermeasure: 'Separar el equipo, aislar la red, revisar backups y restaurar desde copias verificadas; activar respuesta por incidente y bloquear la ruta de ejecución.'
  },
  {
    type: 'Gusano de red',
    source: 'Escaneo lateral interno',
    pattern: 'Propagación automática hacia equipos vecinos.',
    interpretation: 'Este comportamiento indica propagación automática entre terminales, probablemente mediante puertos o servicios compartidos, con riesgo alto de expansión lateral.',
    countermeasure: 'Desactivar la comunicación entre segmentos afectados, aplicar parches de red y reforzar el firewall con reglas de restricción para tráfico lateral.'
  },
  {
    type: 'Phishing con credenciales',
    source: 'Correo o VPN simulada',
    pattern: 'Solicitudes de autenticación urgentes y enlaces falsos.',
    interpretation: 'La actividad apunta a un intento de suplantación con captación de credenciales, muy frecuente en entornos de oficina y gestión de accesos.',
    countermeasure: 'Reforzar autenticación multifactor, invalidar sesiones sospechosas y enviar capacitación especializada a usuarios con un flujo de validación seguro.'
  }
];

const confidentialFiles = [
  { name: 'Finanzas_Q4_2026.xlsx', owner: 'Tesorería', status: 'Permitido' },
  { name: 'Contratos_Alpha_Cliente.pdf', owner: 'Legal', status: 'Permitido' },
  { name: 'Plan_Recuperación_Sistemas.docx', owner: 'Operaciones', status: 'Restringido' },
  { name: 'RRHH_Empleados_Confidencial.csv', owner: 'Recursos humanos', status: 'Permitido' }
];

const rolePermissions = [
  { role: 'Director', scope: 'Acceso total', status: 'Permitido' },
  { role: 'Gestión', scope: 'Finanzas y RRHH', status: 'Autorizado' },
  { role: 'Operaciones', scope: 'Infraestructura', status: 'Autorizado' },
  { role: 'Soporte', scope: 'Solo tareas asignadas', status: 'Revisado' }
];

const accessAudit = [
  { user: 'Ana García', action: 'Intento de acceso', file: 'Finanzas_Q4_2026.xlsx', result: 'Bloqueado', time: 'Hace 4 min' },
  { user: 'Sergio López', action: 'Solicitó lectura', file: 'Plan_Recuperación_Sistemas.docx', result: 'Revisado', time: 'Hace 12 min' },
  { user: 'Marta Ruiz', action: 'Descarga de archivo', file: 'Contratos_Alpha_Cliente.pdf', result: 'Autorizado', time: 'Hace 19 min' }
];

const liveSecurityEvents = [
  { label: 'Política de acceso reforzada', severity: 'ok' },
  { label: 'MFA validado en terminal ejecutiva', severity: 'ok' },
  { label: 'Intento sospechoso en directorio legal', severity: 'warn' }
];

const accessHistory = [
  { user: 'Ana García', department: 'Finanzas', file: 'Finanzas_Q4_2026.xlsx', time: '08:42', action: 'Lectura comprobada', status: 'Permitido' },
  { user: 'Sergio López', department: 'Operaciones', file: 'Plan_Recuperación_Sistemas.docx', time: '08:54', action: 'Intento de edición', status: 'Bloqueado' },
  { user: 'Marta Ruiz', department: 'Legal', file: 'Contratos_Alpha_Cliente.pdf', time: '09:06', action: 'Consulta autorizada', status: 'Permitido' },
  { user: 'Lucía Díaz', department: 'RRHH', file: 'RRHH_Empleados_Confidencial.csv', time: '09:18', action: 'Descarga verificada', status: 'Permitido' }
];

const socAlerts = [
  { label: 'Acceso anómalo a archivos financieros', severity: 'critical', time: 'Hace 2 min' },
  { label: 'Riesgo elevado en segmento de operaciones', severity: 'warning', time: 'Hace 6 min' },
  { label: 'Política MFA aplicada a 18 sesiones', severity: 'ok', time: 'Hace 9 min' }
];

const aegisAgents = [
  { name: 'Agente de Código', role: 'Desarrollo', status: 'Disponible', task: 'Implementación en rama', tone: 'blue' },
  { name: 'Agente Revisor', role: 'Revisión', status: 'Activo', task: 'Lógica, pruebas y seguridad', tone: 'teal' },
  { name: 'Agente AppSec', role: 'SAST / SCA', status: 'Activo', task: 'Escaneo de código y secretos', tone: 'red' },
  { name: 'Agente Infraestructura', role: 'CI/CD e IaC', status: 'Disponible', task: 'Contenedores y políticas', tone: 'violet' },
  { name: 'Agente de Incidentes', role: 'SOC', status: 'Monitorizando', task: 'Clasificación y contención', tone: 'amber' },
  { name: 'Agente de Documentación', role: 'Gobernanza', status: 'Disponible', task: 'Runbooks y modelo de amenazas', tone: 'green' }
];

const aegisTasks = [
  { id: 'AEG-101', title: 'Verificar controles de secretos y dependencias', agent: 'Agente AppSec', priority: 'Alta', state: 'Pendiente', gate: 'Ninguna' },
  { id: 'AEG-102', title: 'Preparar corrección defensiva en rama aislada', agent: 'Agente de Código', priority: 'Media', state: 'Pendiente', gate: 'Ninguna' },
  { id: 'AEG-103', title: 'Validar revisión, pruebas y plan de rollback', agent: 'Agente Revisor', priority: 'Alta', state: 'Pendiente', gate: 'Revisión humana' },
  { id: 'AEG-104', title: 'Actualizar runbook y registro de auditoría', agent: 'Agente de Documentación', priority: 'Baja', state: 'Pendiente', gate: 'Ninguna' }
];

const aegisAudit = [
  { time: '19:07', agent: 'AEGIS', action: 'Ciclo defensivo preparado', result: 'Sin cambios reales', tone: 'ok' },
  { time: '19:06', agent: 'Agente AppSec', action: 'Datos de demostración cargados', result: 'Sin secretos detectados', tone: 'ok' }
];

let activeDepartmentFilter = 'Todos';
let activeAgentView = 'ingresos';

function renderAgentActivity() {
  const select = document.querySelector('#agentSelect');
  const summary = document.querySelector('#agentSummary');
  const detail = document.querySelector('#agentDetail');
  if (!select || !summary || !detail) return;
  if (!select.options.length) select.innerHTML = agentActivity.map((agent, index) => `<option value="${index}">${agent.name} · ${agent.office}</option>`).join('');
  const agent = agentActivity[Number(select.value) || 0];
  const activity = agent[activeAgentView];
  const labels = { ingresos: 'Ingresos registrados', descargas: 'Descargas realizadas', recibidos: 'Mensajes recibidos', enviados: 'Mensajes enviados' };
  summary.innerHTML = `<div><span>Agente</span><strong>${agent.name}</strong><small>${agent.department} · ${agent.office}</small></div><div><span>Eventos hoy</span><strong>${activity.length}</strong><small>${labels[activeAgentView]}</small></div><div><span>Última actividad</span><strong>${activity[activity.length - 1].time}</strong><small>Hora local</small></div>`;
  detail.innerHTML = `<div class="agent-detail-heading"><h3>${labels[activeAgentView]}</h3><span>Hoy · ${agent.office}</span></div>${activity.map((item) => `<div class="agent-event"><time>${item.time}</time><div><strong>${item.detail}</strong><small>${agent.name} · ${agent.department}</small></div><em>${item.status}</em></div>`).join('')}`;
}

function renderAgentThreats() {
  const grid = document.querySelector('#agentThreatGrid');
  if (!grid) return;

  grid.innerHTML = agentActivity.map((agent, index) => {
    const telemetry = agentTelemetry[index];
    return `<article class="agent-threat-card ${telemetry.severity === 'Alto' ? 'threat-high' : telemetry.severity === 'Medio' ? 'threat-medium' : ''}">
      <div class="agent-threat-head"><div><strong>${agent.name}</strong><span>${agent.department} · ${agent.office}</span></div><em>${telemetry.severity}</em></div>
      <h3>${telemetry.threat}</h3>
      <p>${telemetry.explanation}</p>
      <div class="agent-threat-meta"><span><b>Última detección</b>${telemetry.lastDetected}</span><span><b>Red</b>${telemetry.segment}</span><span><b>Tráfico</b>${telemetry.traffic} MB/s</span></div>
      <div class="containment-status"><i></i>${telemetry.contained ? 'Contención activa' : 'Requiere atención'} · ${telemetry.network}</div>
    </article>`;
  }).join('');
}

function downloadReport(area) {
  const reports = {
    diario: 'Informe diario de seguridad\n\nPostura: 87/100\nDispositivos protegidos: 142/148\nAlertas abiertas: 07\nTiempo medio de respuesta: 18 min',
    amenazas: 'Informe de amenazas e incidentes\n\nEventos de las últimas 24 horas: 24\nCríticos: 2\nAltos: 5\nMedios: 11\nBajos: 6\n\nRespuesta: ransomware bloqueado y gusano neutralizado.',
    activos: `Informe de activos y actualizaciones\n\nDispositivos protegidos: 142/148\n${patchBalance.map((entry) => `${entry.name}: ${entry.completion}% - ${entry.status}`).join('\n')}`,
    agentes: `Auditoría diaria de agentes\n\n${agentActivity.map((agent) => `${agent.name} (${agent.department} · ${agent.office})\nIngresos:\n${agent.ingresos.map((item) => `  ${item.time} - ${item.detail} - ${item.status}`).join('\n')}\nDescargas:\n${agent.descargas.map((item) => `  ${item.time} - ${item.detail} - ${item.status}`).join('\n')}`).join('\n\n')}`,
    red: `Informe de accesos y red\n\nEquipos activos: ${document.querySelector('#liveAccessTotal').textContent}\nTráfico medio: ${document.querySelector('#liveNetworkTotal').textContent} Gb/s\n\n${assistantAccess.map((entry) => `${entry.name} (${entry.machine}): ${entry.status} - ${entry.risk}`).join('\n')}\n\n${networkUsage.map((entry) => `${entry.name}: ${entry.traffic} - ${entry.risk}`).join('\n')}`,
    operaciones: `Informe operativo\n\nAccesos actuales: ${document.querySelector('#liveAccessTotal').textContent}\nParches pendientes: ${document.querySelector('#livePatchTotal').textContent}\nTráfico de red: ${document.querySelector('#liveNetworkTotal').textContent} Gb/s`
  };

  const blob = new Blob([reports[area] || reports.diario], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `sentinel-${area}-${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  showToast(`Informe diario de ${area} descargado`);
}

function renderAssistantAccess() {
  const list = document.querySelector('#assistantAccessList');
  if (!list) return;
  list.innerHTML = assistantAccess.map((entry) => `
    <li>
      <div><strong>${entry.name}</strong><span>${entry.machine} · ${entry.status}</span></div>
      <div class="list-meta"><b>${entry.lastSeen}</b><em class="tag ${entry.risk === 'Revisión' ? 'warning-tag' : 'good-tag'}">${entry.risk}</em></div>
    </li>
  `).join('');
}

function renderPatchBalance() {
  const list = document.querySelector('#patchBalanceList');
  if (!list) return;
  list.innerHTML = patchBalance.map((entry) => `
    <li>
      <div><strong>${entry.name}</strong><span>${entry.completion}% completado</span></div>
      <div class="list-meta"><b>${entry.status}</b><em class="tag ${entry.status === 'Pendiente' ? 'warning-tag' : 'good-tag'}">${entry.status === 'Pendiente' ? 'Revisión' : 'OK'}</em></div>
    </li>
  `).join('');
}

function renderNetworkUsage() {
  const list = document.querySelector('#networkUsageList');
  if (!list) return;
  list.innerHTML = networkUsage.map((entry) => `
    <li>
      <div><strong>${entry.name}</strong><span>${entry.traffic}</span></div>
      <div class="list-meta"><b>${entry.risk}</b><em class="tag ${entry.risk === 'Elevado' ? 'warning-tag' : 'good-tag'}">${entry.risk === 'Elevado' ? 'Atención' : 'Normal'}</em></div>
    </li>
  `).join('');
}

function renderThreatStudy() {
  const list = document.querySelector('#threatStudyList');
  const detail = document.querySelector('#threatStudyDetail');
  if (!list || !detail) return;

  list.innerHTML = threatStudyCatalog.map((item, index) => `
    <button class="study-option ${index === 0 ? 'active' : ''}" data-index="${index}">
      <span>${item.type}</span>
      <small>${item.source}</small>
    </button>
  `).join('');

  const updateStudy = (index) => {
    const item = threatStudyCatalog[index];
    detail.innerHTML = `
      <div class="study-badge">${item.type}</div>
      <h3>${item.source}</h3>
      <p><strong>Patrón:</strong> ${item.pattern}</p>
      <p><strong>Interpretación:</strong> ${item.interpretation}</p>
      <div class="countermeasure-box">
        <span>Contramedida recomendada</span>
        <strong>${item.countermeasure}</strong>
      </div>
    `;

    list.querySelectorAll('.study-option').forEach((button, buttonIndex) => {
      button.classList.toggle('active', buttonIndex === index);
    });
  };

  list.addEventListener('click', (event) => {
    const button = event.target.closest('.study-option');
    if (!button) return;
    updateStudy(Number(button.dataset.index));
  });

  updateStudy(0);
}

function renderConfidentialFiles() {
  const list = document.querySelector('#confidentialFilesList');
  if (!list) return;

  list.innerHTML = confidentialFiles.map((file) => `
    <div class="file-row">
      <span class="file-name">${file.name}</span>
      <span class="file-owner">${file.owner}</span>
      <span class="file-status ${file.status === 'Restringido' ? 'restricted' : 'allowed'}">${file.status}</span>
      <button class="deny-access" data-file="${file.name}" aria-label="Denegar acceso a ${file.name}">${file.status === 'Restringido' ? 'Reactivar' : 'Denegar'}</button>
    </div>
  `).join('');
}

function renderRolePermissions() {
  const list = document.querySelector('#rolePermissionsList');
  if (!list) return;

  list.innerHTML = rolePermissions.map((entry) => `
    <div class="role-row">
      <div>
        <strong>${entry.role}</strong>
        <span>${entry.scope}</span>
      </div>
      <div class="role-meta">
        <span class="mini-state ${entry.status === 'Permitido' ? 'allow' : entry.status === 'Autorizado' ? 'ok' : 'review'}">${entry.status}</span>
        <button class="permission-toggle" data-role="${entry.role}">${entry.status === 'Permitido' ? 'Bloquear' : 'Permitir'}</button>
      </div>
    </div>
  `).join('');
}

function renderAccessAudit() {
  const list = document.querySelector('#accessAuditList');
  if (!list) return;

  list.innerHTML = accessAudit.map((entry) => `
    <div class="audit-row">
      <div>
        <strong>${entry.user}</strong>
        <span>${entry.action} · ${entry.file}</span>
      </div>
      <div class="audit-meta">
        <b>${entry.time}</b>
        <em class="audit-result ${entry.result === 'Bloqueado' ? 'blocked' : entry.result === 'Revisado' ? 'review' : 'allowed'}">${entry.result}</em>
      </div>
    </div>
  `).join('');
}

function renderSecurityEvents() {
  const list = document.querySelector('#securityEventList');
  if (!list) return;

  list.innerHTML = liveSecurityEvents.map((event) => `
    <div class="event-row">
      <span class="event-dot ${event.severity}"></span>
      <span>${event.label}</span>
    </div>
  `).join('');
}

function renderAccessHistory() {
  const list = document.querySelector('#accessHistoryList');
  if (!list) return;

  const filtered = activeDepartmentFilter === 'Todos'
    ? accessHistory
    : accessHistory.filter((entry) => entry.department === activeDepartmentFilter);

  list.innerHTML = filtered.map((entry) => `
    <div class="history-row">
      <div>
        <strong>${entry.user}</strong>
        <span>${entry.department} · ${entry.file}</span>
      </div>
      <div class="history-meta">
        <b>${entry.time}</b>
        <em class="history-status ${entry.status === 'Bloqueado' ? 'blocked' : 'allowed'}">${entry.status}</em>
      </div>
    </div>
  `).join('');
}

function renderSocAlerts() {
  const list = document.querySelector('#socAlertList');
  if (!list) return;

  list.innerHTML = socAlerts.map((alert) => `
    <li class="soc-alert-item ${alert.severity}">
      <span class="soc-alert-dot"></span>
      <div>
        <strong>${alert.label}</strong>
        <small>${alert.time}</small>
      </div>
    </li>
  `).join('');
}

function renderAegisAgents() {
  const grid = document.querySelector('#aegisAgentGrid');
  if (!grid) return;

  grid.innerHTML = aegisAgents.map((agent) => `
    <article class="aegis-agent-card ${agent.tone}">
      <div class="aegis-agent-top">
        <span class="aegis-agent-icon">${agent.name.slice(-9, -8) || 'A'}</span>
        <span class="aegis-agent-state"><i></i>${agent.status}</span>
      </div>
      <strong>${agent.name}</strong>
      <small>${agent.role}</small>
      <p>${agent.task}</p>
    </article>
  `).join('');
}

function renderAegisTasks() {
  const list = document.querySelector('#aegisTaskList');
  if (!list) return;

  list.innerHTML = aegisTasks.map((task) => `
    <div class="aegis-task-row">
      <div>
        <span class="aegis-task-id">${task.id}</span>
        <strong>${task.title}</strong>
        <small>${task.agent} · Prioridad ${task.priority}</small>
      </div>
      <div class="aegis-task-meta">
        <span class="aegis-task-state ${task.state === 'Aprobado' || task.state === 'Completado' ? 'done' : task.state === 'Aprobación humana' ? 'approval' : ''}">${task.state}</span>
        ${task.gate !== 'Ninguna' && task.state !== 'Aprobado'
          ? `<button class="aegis-approval-button" data-task-id="${task.id}">Solicitar aprobación</button>`
          : ''}
      </div>
    </div>
  `).join('');
}

function renderAegisAudit() {
  const list = document.querySelector('#aegisAuditList');
  if (!list) return;

  list.innerHTML = aegisAudit.slice(0, 8).map((entry) => `
    <div class="aegis-audit-row">
      <time>${entry.time}</time>
      <div>
        <strong>${entry.agent}</strong>
        <span>${entry.action}</span>
        <small class="${entry.tone}">${entry.result}</small>
      </div>
    </div>
  `).join('');
}

function addAegisAudit(agent, action, result, tone = 'ok') {
  const now = new Date();
  aegisAudit.unshift({
    time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    agent,
    action,
    result,
    tone
  });
  renderAegisAudit();
}

function updateLiveMetrics() {
  const accessTotal = document.querySelector('#liveAccessTotal');
  const patchTotal = document.querySelector('#livePatchTotal');
  const networkTotal = document.querySelector('#liveNetworkTotal');

  if (!accessTotal || !patchTotal || !networkTotal) return;

  const nextAccess = Math.max(14, Math.min(24, Number(accessTotal.textContent) + (Math.random() > 0.5 ? 1 : -1)));
  const nextPatch = Math.max(5, Math.min(18, Number(patchTotal.textContent) + (Math.random() > 0.5 ? 1 : 0)));
  const nextNetwork = Number((Math.random() * 1.8 + 0.8).toFixed(1));

  accessTotal.textContent = nextAccess;
  patchTotal.textContent = nextPatch;
  networkTotal.textContent = nextNetwork.toFixed(1);

  const randomAssistant = assistantAccess[Math.floor(Math.random() * assistantAccess.length)];
  randomAssistant.lastSeen = `Hace ${Math.max(1, Math.floor(Math.random() * 5))} min`;
  randomAssistant.status = ['Autorizado', 'Verificado', 'Restringido'][Math.floor(Math.random() * 3)];
  randomAssistant.risk = randomAssistant.status === 'Restringido' ? 'Revisión' : (Math.random() > 0.7 ? 'Normal' : 'Seguro');
  renderAssistantAccess();

  const randomPatch = patchBalance[Math.floor(Math.random() * patchBalance.length)];
  randomPatch.completion = Math.max(60, Math.min(100, randomPatch.completion + (Math.random() > 0.5 ? 2 : -2)));
  randomPatch.status = randomPatch.completion >= 95 ? 'Actualizado' : 'Pendiente';
  renderPatchBalance();

  const randomNetwork = networkUsage[Math.floor(Math.random() * networkUsage.length)];
  randomNetwork.traffic = `${(Math.random() * 700 + 120).toFixed(0)} MB/s`;
  const networkTraffic = Number(randomNetwork.traffic.split(' ')[0]);
  randomNetwork.risk = networkTraffic >= 600 ? 'Elevado' : (networkTraffic <= 300 ? 'Bajo' : 'Estable');
  renderNetworkUsage();

  const randomTelemetry = agentTelemetry[Math.floor(Math.random() * agentTelemetry.length)];
  randomTelemetry.traffic = Math.max(80, Math.min(680, randomTelemetry.traffic + (Math.random() > 0.5 ? 12 : -12)));
  randomTelemetry.lastDetected = randomTelemetry.severity === 'Bajo' ? 'Sin alertas' : `Hace ${Math.floor(Math.random() * 9) + 1} min`;
  renderAgentThreats();

  const eventTemplates = [
    { label: 'Intento de acceso bloqueado por política', severity: 'warn' },
    { label: 'Sesión de gestión verificada correctamente', severity: 'ok' },
    { label: 'Archivo sensible revisado por auditoría', severity: 'warn' },
    { label: 'Autenticación reforzada en terminal crítica', severity: 'ok' }
  ];
  const nextEvent = eventTemplates[Math.floor(Math.random() * eventTemplates.length)];
  liveSecurityEvents.unshift(nextEvent);
  liveSecurityEvents.splice(5);
  renderSecurityEvents();

  const auditEntry = accessAudit[Math.floor(Math.random() * accessAudit.length)];
  auditEntry.result = ['Bloqueado', 'Autorizado', 'Revisado'][Math.floor(Math.random() * 3)];
  auditEntry.time = `Hace ${Math.max(1, Math.floor(Math.random() * 8))} min`;
  renderAccessAudit();

  const randomRole = rolePermissions[Math.floor(Math.random() * rolePermissions.length)];
  const roleStatus = ['Permitido', 'Autorizado', 'Revisado'];
  randomRole.status = roleStatus[Math.floor(Math.random() * roleStatus.length)];
  renderRolePermissions();

  const randomHistory = accessHistory[Math.floor(Math.random() * accessHistory.length)];
  randomHistory.time = `${String(Math.floor(Math.random() * 9) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 59)).padStart(2, '0')}`;
  randomHistory.status = ['Permitido', 'Bloqueado'][Math.floor(Math.random() * 2)];
  renderAccessHistory();

  const randomAlert = socAlerts[Math.floor(Math.random() * socAlerts.length)];
  randomAlert.time = `Hace ${Math.floor(Math.random() * 12) + 1} min`;
  randomAlert.label = ['Acceso anómalo a archivos financieros', 'Riesgo elevado en segmento de operaciones', 'Política MFA aplicada a 18 sesiones', 'Escaneo lateral detectado'][Math.floor(Math.random() * 4)];
  randomAlert.severity = ['critical', 'warning', 'ok'][Math.floor(Math.random() * 3)];
  renderSocAlerts();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

const voiceListenButton = document.querySelector('#voiceListenButton');
const voiceSpeakToggle = document.querySelector('#voiceSpeakToggle');
const voiceStopButton = document.querySelector('#voiceStopButton');
const voiceStatus = document.querySelector('#voiceStatus');
const voiceTranscript = document.querySelector('#voiceTranscript');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const speechOutputSupported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
let voiceRecognition;
let voiceOutputEnabled = true;

function speakAssistant(message) {
  if (!voiceOutputEnabled || !speechOutputSupported) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = 'es-ES';
  utterance.onstart = () => {
    voiceStatus.textContent = 'Hablando';
    voiceStopButton.disabled = false;
  };
  utterance.onend = () => {
    voiceStatus.textContent = 'Listo';
    voiceStopButton.disabled = true;
  };
  utterance.onerror = () => {
    voiceStatus.textContent = 'No se pudo reproducir la voz';
    voiceStopButton.disabled = true;
    voiceTranscript.textContent = 'El navegador no permitió reproducir el audio. Puedes intentarlo de nuevo con «Escuchar resumen».';
  };
  window.speechSynthesis.speak(utterance);
}

function renderWelcomeBriefing() {
  const greeting = document.querySelector('#welcomeBriefingGreeting');
  const detailsList = document.querySelector('#welcomeBriefingDetails');
  if (!greeting || !detailsList) return null;

  const hour = new Date().getHours();
  const salutation = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
  greeting.textContent = `${salutation}, Edmundo. Aquí tienes lo registrado antes de abrir esta sesión y el estado actual del panel.`;

  const metrics = Array.from(document.querySelectorAll('.metric-card')).map((card) => ({
    label: card.querySelector('.metric-label')?.textContent.trim(),
    value: card.querySelector('.metric-value')?.textContent.trim().replace(/\s+/g, ' ')
  })).filter((metric) => metric.label && metric.value);
  const statusSummary = metrics.map((metric) => `${metric.label}: ${metric.value}`).join('; ');
  const openAlerts = metrics.find((metric) => metric.label === 'Alertas abiertas')?.value || 'sin dato';
  const socCounts = {
    critical: socAlerts.filter((alert) => alert.severity === 'critical').length,
    warning: socAlerts.filter((alert) => alert.severity === 'warning').length,
    informational: socAlerts.filter((alert) => alert.severity === 'ok').length
  };
  const notableThreats = agentTelemetry
    .map((telemetry, index) => ({ ...telemetry, agent: agentActivity[index]?.name || 'Agente' }))
    .filter((telemetry) => telemetry.severity !== 'Bajo');
  const blockedAccess = accessHistory.filter((entry) => entry.status === 'Bloqueado');
  const allowedAccess = accessHistory.filter((entry) => entry.status === 'Permitido');
  const pendingPatches = patchBalance.filter((patch) => patch.status === 'Pendiente');
  const elevatedNetworks = networkUsage.filter((network) => network.risk === 'Elevado');

  const recentEvents = socAlerts.map((alert) => `${alert.label} (${alert.time})`).join('; ');
  const threatSummary = notableThreats.length
    ? notableThreats.map((item) => `${item.agent}: ${item.threat}, severidad ${item.severity}, ${item.lastDetected}`).join('; ')
    : 'No hay amenazas relevantes registradas por agente.';
  const accessSummary = `${allowedAccess.length} accesos permitidos y ${blockedAccess.length} bloqueados en el historial disponible${blockedAccess.length ? `; el más reciente corresponde a ${blockedAccess[0].user}: ${blockedAccess[0].action}` : ''}.`;
  const patchSummary = pendingPatches.length
    ? `${pendingPatches.length} componentes pendientes: ${pendingPatches.map((patch) => `${patch.name} (${patch.completion}%)`).join(', ')}.`
    : 'No hay componentes pendientes de actualización.';
  const networkSummary = elevatedNetworks.length
    ? `Riesgo elevado en ${elevatedNetworks.map((network) => `${network.name}, ${network.traffic}`).join('; ')}.`
    : 'No se muestran segmentos de red con riesgo elevado.';

  const details = [
    { label: 'Estado general', value: statusSummary },
    { label: 'Alertas previas', value: `${openAlerts} alertas abiertas en el resumen; el feed SOC muestra ${socAlerts.length} registros recientes (${socCounts.critical} críticas, ${socCounts.warning} advertencias y ${socCounts.informational} informativas): ${recentEvents}.` },
    { label: 'Telemetría de agentes', value: threatSummary },
    { label: 'Accesos', value: accessSummary },
    { label: 'Actualizaciones', value: patchSummary },
    { label: 'Red', value: networkSummary }
  ];

  detailsList.replaceChildren(...details.map(({ label, value }) => {
    const item = document.createElement('li');
    const heading = document.createElement('strong');
    heading.textContent = `${label}:`;
    item.append(heading, ` ${value}`);
    return item;
  }));

  const spokenDetails = details.map(({ label, value }) => `${label}. ${value}`).join(' ');
  return {
    speech: `Bienvenido, Edmundo. ${salutation}. Te resumo lo ocurrido antes de tu ingreso y el estado actual. ${spokenDetails} Estos son datos de demostración, no telemetría en vivo.`
  };
}

function handleVoiceCommand(command) {
  const normalized = command
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (/\b(detener audio|detener voz|silencio|callate)\b/.test(normalized)) {
    window.speechSynthesis?.cancel();
    voiceStatus.textContent = 'Audio detenido';
    voiceStopButton.disabled = true;
    return;
  }

  if (/\b(ayuda|comandos)\b/.test(normalized)) {
    speakAssistant('Puedes decir: resumen, ver alertas, ver activos, ver incidentes o abrir AEGIS.');
    return;
  }

  if (/\b(resumen|estado general)\b/.test(normalized)) {
    document.querySelector('#overview').scrollIntoView({ behavior: 'smooth' });
    speakAssistant('Resumen de demostración: postura de seguridad 87 sobre 100, 142 de 148 dispositivos protegidos, 7 alertas abiertas y tiempo medio de respuesta de 18 minutos.');
    return;
  }

  if (/\b(alertas|amenazas)\b/.test(normalized)) {
    document.querySelector('#alerts').scrollIntoView({ behavior: 'smooth' });
    speakAssistant('Hay 7 alertas abiertas en los datos de demostración. La sección de amenazas muestra 2 eventos críticos y 5 altos.');
    return;
  }

  if (/\b(activos|dispositivos)\b/.test(normalized)) {
    document.querySelector('#assets').scrollIntoView({ behavior: 'smooth' });
    speakAssistant('Abriendo activos y cumplimiento. Los valores visibles son datos de demostración.');
    return;
  }

  if (/\b(incidentes|incidente)\b/.test(normalized)) {
    document.querySelector('#threats').scrollIntoView({ behavior: 'smooth' });
    speakAssistant('Abriendo los incidentes recientes de la demostración.');
    return;
  }

  if (/\b(aegis|orquestacion|agentes)\b/.test(normalized)) {
    document.querySelector('#aegisOrchestration').scrollIntoView({ behavior: 'smooth' });
    speakAssistant('Abriendo la orquestación AEGIS. Las acciones de esta vista son demostrativas y no ejecutan cambios externos.');
    return;
  }

  speakAssistant('No reconocí ese comando. Di ayuda para escuchar los comandos disponibles.');
}

if (voiceListenButton && voiceStatus && voiceTranscript && voiceSpeakToggle && voiceStopButton) {
  if (!speechOutputSupported) {
    voiceOutputEnabled = false;
    voiceSpeakToggle.disabled = true;
    voiceSpeakToggle.setAttribute('aria-pressed', 'false');
    voiceSpeakToggle.textContent = 'Voz no compatible';
  }

  if (!SpeechRecognition) {
    voiceListenButton.disabled = true;
    voiceStatus.textContent = 'Voz no compatible';
    voiceTranscript.textContent = 'El reconocimiento de voz no está disponible en este navegador. Prueba con un navegador compatible.';
  } else {
    voiceRecognition = new SpeechRecognition();
    voiceRecognition.lang = 'es-ES';
    voiceRecognition.continuous = false;
    voiceRecognition.interimResults = false;
    voiceRecognition.maxAlternatives = 1;

    voiceRecognition.onstart = () => {
      voiceListenButton.disabled = true;
      voiceStatus.textContent = 'Escuchando…';
      voiceTranscript.textContent = 'Di un comando cuando quieras.';
    };
    voiceRecognition.onresult = (event) => {
      const command = event.results[0][0].transcript.trim();
      voiceTranscript.textContent = `Comando recibido: «${command}»`;
      handleVoiceCommand(command);
    };
    voiceRecognition.onerror = (event) => {
      const messages = {
        'not-allowed': 'Permite el acceso al micrófono en el navegador para usar voz.',
        'service-not-allowed': 'El navegador no permite el servicio de reconocimiento de voz.',
        'no-speech': 'No se detectó voz. Inténtalo de nuevo.',
        network: 'No se pudo conectar al servicio de reconocimiento de voz.'
      };
      const message = messages[event.error] || `Error de reconocimiento: ${event.error}.`;
      voiceStatus.textContent = 'Error de voz';
      voiceTranscript.textContent = message;
      showToast(message);
    };
    voiceRecognition.onend = () => {
      voiceListenButton.disabled = false;
      if (voiceStatus.textContent === 'Escuchando…') voiceStatus.textContent = 'Listo';
    };

    voiceListenButton.addEventListener('click', () => {
      try {
        voiceRecognition.start();
      } catch (error) {
        voiceStatus.textContent = 'No se pudo iniciar';
        voiceTranscript.textContent = 'El reconocimiento ya está activo o el navegador no pudo iniciarlo. Inténtalo de nuevo.';
      }
    });
  }

  voiceSpeakToggle.addEventListener('click', () => {
    voiceOutputEnabled = !voiceOutputEnabled;
    voiceSpeakToggle.setAttribute('aria-pressed', String(voiceOutputEnabled));
    voiceSpeakToggle.textContent = voiceOutputEnabled ? 'Voz activada' : 'Voz desactivada';
    if (!voiceOutputEnabled) window.speechSynthesis?.cancel();
    voiceStatus.textContent = voiceOutputEnabled ? 'Listo' : 'Voz desactivada';
  });

  voiceStopButton.addEventListener('click', () => {
    window.speechSynthesis?.cancel();
    voiceStatus.textContent = 'Audio detenido';
    voiceStopButton.disabled = true;
  });
}

const welcomeBriefing = renderWelcomeBriefing();
const playWelcomeBriefing = document.querySelector('#playWelcomeBriefing');
if (playWelcomeBriefing && !speechOutputSupported) {
  playWelcomeBriefing.disabled = true;
  playWelcomeBriefing.textContent = 'Audio no compatible';
}
playWelcomeBriefing?.addEventListener('click', () => {
  if (!welcomeBriefing) return;
  if (!voiceOutputEnabled) {
    voiceTranscript.textContent = 'Activa la voz en el control de AEGIS para escuchar el resumen.';
    return;
  }
  speakAssistant(welcomeBriefing.speech);
});
document.querySelector('#dismissWelcomeBriefing')?.addEventListener('click', () => {
  document.querySelector('#welcomeBriefing').hidden = true;
});

document.querySelector('#exportButton').addEventListener('click', () => {
  downloadReport('diario');
});

document.querySelector('#reviewControls').addEventListener('click', () => {
  showToast('Revisión iniciada. Hay 3 recomendaciones pendientes.');
});

document.querySelector('#viewAlerts').addEventListener('click', () => {
  document.querySelector('#alerts').scrollIntoView({ behavior: 'smooth' });
  showToast('Mostrando las alertas prioritarias');
});

document.querySelector('#viewDefensePlan').addEventListener('click', () => {
  document.querySelector('#threatControl').scrollIntoView({ behavior: 'smooth' });
  showToast('Plan de defensa reforzado en revisión');
});

document.querySelectorAll('.view-audit-log').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.security-policy-panel').scrollIntoView({ behavior: 'smooth' });
    showToast('Auditoría de seguridad abierta');
  });
});

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeDepartmentFilter = chip.dataset.department;
    document.querySelectorAll('.filter-chip').forEach((button) => button.classList.toggle('active', button === chip));
    renderAccessHistory();
    showToast(`Filtro activo: ${activeDepartmentFilter}`);
  });
});

document.querySelector('#filterButton').addEventListener('click', (event) => {
  const statuses = ['all', 'critical', 'high', 'medium'];
  const current = statuses.indexOf(event.currentTarget.dataset.filter || 'all');
  const next = statuses[(current + 1) % statuses.length];
  event.currentTarget.dataset.filter = next;
  event.currentTarget.firstChild.textContent = ({ all: 'Todos', critical: 'Críticos', high: 'Altos', medium: 'Medios' })[next] + ' ';
  document.querySelectorAll('#incidentTable tr').forEach((row) => {
    row.hidden = next !== 'all' && row.dataset.status !== next;
  });
});

document.querySelectorAll('.row-action').forEach((button) => {
  button.addEventListener('click', () => {
    const incident = button.closest('tr').querySelector('.incident-id').textContent;
    showToast(`${incident}: detalle del incidente abierto`);
  });
});

document.querySelectorAll('[data-report]').forEach((button) => {
  button.addEventListener('click', () => downloadReport(button.dataset.report));
});
document.querySelector('#agentSelect')?.addEventListener('change', renderAgentActivity);
document.querySelectorAll('.agent-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeAgentView = tab.dataset.agentView;
    document.querySelectorAll('.agent-tab').forEach((button) => button.classList.toggle('active', button === tab));
    renderAgentActivity();
  });
});

document.querySelector('#runAegisCycle')?.addEventListener('click', () => {
  aegisTasks[0].state = 'Completado';
  aegisTasks[1].state = 'Completado';
  aegisTasks[2].state = 'Aprobación humana';
  aegisTasks[3].state = 'Completado';
  renderAegisTasks();
  addAegisAudit('AEGIS', 'Ciclo defensivo ejecutado', 'Sin cambios críticos ni despliegues');
  showToast('Ciclo seguro completado; queda una decisión humana');
});

document.querySelector('#aegisTaskList')?.addEventListener('click', (event) => {
  const button = event.target.closest('.aegis-approval-button');
  if (!button) return;

  const task = aegisTasks.find((entry) => entry.id === button.dataset.taskId);
  if (!task) return;
  const approved = window.confirm(`Aprobación humana explícita\n\n¿Autorizar "${task.title}"?\nEsta acción solo registra la aprobación en la demo; no fusiona ni despliega cambios.`);
  if (!approved) {
    addAegisAudit('Humano', `Aprobación cancelada: ${task.id}`, 'Estado conservado sin cambios', 'warning');
    showToast('Aprobación cancelada');
    return;
  }

  task.state = 'Aprobado';
  renderAegisTasks();
  addAegisAudit('Humano', `Aprobación registrada: ${task.id}`, 'Acción crítica pendiente de autorización técnica');
  showToast('Aprobación humana registrada en auditoría');
});

document.addEventListener('click', (event) => {
  const denyButton = event.target.closest('.deny-access');
  if (denyButton) {
    const fileName = denyButton.dataset.file;
    const target = confidentialFiles.find((file) => file.name === fileName);
    if (!target) return;

    target.status = target.status === 'Restringido' ? 'Permitido' : 'Restringido';
    renderConfidentialFiles();
    showToast(`${fileName}: ${target.status === 'Restringido' ? 'acceso denegado' : 'acceso restaurado'}`);
    return;
  }

  const permissionButton = event.target.closest('.permission-toggle');
  if (permissionButton) {
    const role = rolePermissions.find((entry) => entry.role === permissionButton.dataset.role);
    if (!role) return;

    role.status = role.status === 'Permitido' ? 'Revisado' : 'Permitido';
    renderRolePermissions();
    showToast(`${role.role}: permiso actualizado`);
  }
});

renderAssistantAccess();
renderPatchBalance();
renderNetworkUsage();
renderAgentActivity();
renderAgentThreats();
renderThreatStudy();
renderConfidentialFiles();
renderRolePermissions();
renderAccessAudit();
renderSecurityEvents();
renderAccessHistory();
renderSocAlerts();
renderAegisAgents();
renderAegisTasks();
renderAegisAudit();
if (welcomeBriefing && speechOutputSupported && voiceOutputEnabled) {
  setTimeout(() => speakAssistant(welcomeBriefing.speech), 700);
}
setInterval(updateLiveMetrics, 3500);