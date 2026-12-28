"use client";

import { useState } from "react";
import {
  Activity, ArrowUp, Bell, Blocks, Bot, BrainCircuit, CalendarDays,
  ChevronDown, CircleHelp, Code2, Command, FolderKanban, Gauge,
  LayoutDashboard, Menu, MessageSquare, Plus, Search, Settings2,
  ShieldCheck, Sparkles, Workflow, X
} from "lucide-react";

const nav = [
  { title: "Principal", items: [{ label: "Inicio", icon: LayoutDashboard }, { label: "Chat", icon: MessageSquare }, { label: "Agentes", icon: Bot }] },
  { title: "Trabajo", items: [{ label: "Proyectos", icon: FolderKanban }, { label: "Programación", icon: Code2 }, { label: "Automatizaciones", icon: Workflow }, { label: "Calendario", icon: CalendarDays }] },
  { title: "Sistema", items: [{ label: "Integraciones", icon: Blocks }, { label: "Actividad", icon: Activity }, { label: "Configuración", icon: Settings2 }] }
];

const suggestions = ["Organizá mis proyectos", "Ayudame a crear una aplicación", "Diseñá una automatización", "Analizá un archivo"];

export default function Home() {
  const [active, setActive] = useState("Inicio");
  const [message, setMessage] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sent, setSent] = useState<string[]>([]);

  function send(value = message) {
    const clean = value.trim();
    if (!clean) return;
    setSent((old) => [...old, clean]);
    setMessage("");
    setActive("Chat");
  }

  return (
    <main className="shell">
      {mobileOpen && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><BrainCircuit size={22}/></div><span>ChatPro</span><button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)} aria-label="Cerrar"><X size={18}/></button></div>
        <button className="new-chat" onClick={() => { setActive("Chat"); setSent([]); }}><Plus size={17}/> Nueva conversación <span>⌘ K</span></button>
        <div className="nav-scroll">
          {nav.map(group => <section className="nav-group" key={group.title}><p className="nav-heading">{group.title}</p>{group.items.map(item => { const Icon = item.icon; return <button key={item.label} onClick={() => { setActive(item.label); setMobileOpen(false); }} className={`nav-item ${active === item.label ? "active" : ""}`}><Icon size={17}/>{item.label}</button>; })}</section>)}
        </div>
        <div className="sidebar-bottom"><div className="plan-card"><div className="plan-icon"><Sparkles size={16}/></div><div><strong>Tu espacio de trabajo</strong><small>Preparado para crecer</small></div></div><button className="profile"><div className="avatar">CP</div><div><strong>Mi espacio</strong><small>Plan de desarrollo</small></div><ChevronDown size={16}/></button></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="top-left"><button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Menu size={19}/></button><span className="breadcrumb">Workspace <span>/</span> {active}</span></div><div className="top-actions"><button className="search-pill"><Search size={15}/> Buscar <kbd>⌘ K</kbd></button><button className="icon-btn" aria-label="Notificaciones"><Bell size={18}/></button><div className="avatar small">CP</div></div></header>

        {active === "Chat" ? <div className="chat-view"><div className="chat-heading"><div className="eyebrow"><span className="status-dot"/> CHATPRO AI</div><h1>¿Qué vamos a crear hoy?</h1><p>Contame qué necesitás. Podemos pensar, planificar y construir juntos.</p></div><div className="conversation">{sent.map((s, i) => <div className="message-row" key={i}><div className="avatar small">CP</div><div className="message-bubble">{s}</div></div>)}</div><div className="composer"><textarea value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="Escribí tu mensaje..." rows={2}/><div className="composer-footer"><span>ChatPro · La conexión con IA se habilitará al configurar la API</span><button className="send-btn" onClick={() => send()} aria-label="Enviar"><ArrowUp size={18}/></button></div></div><div className="suggestions">{suggestions.map(s => <button key={s} onClick={() => send(s)}>{s}</button>)}</div></div> :
        <div className="dashboard"><div className="welcome-row"><div><div className="eyebrow"><span className="status-dot"/> TU ESPACIO DE TRABAJO</div><h1>Buen día. <span>¿Qué tenés en mente?</span></h1><p>Tu centro de operaciones para ideas, proyectos y automatizaciones.</p></div><button className="primary-btn" onClick={() => setActive("Chat")}><Plus size={17}/> Nueva tarea</button></div>
          <div className="hero-card"><div className="hero-glow"/><div className="hero-content"><div className="hero-tag"><Sparkles size={14}/> ASISTENTE INTELIGENTE</div><h2>De una idea a algo<br/>extraordinario.</h2><p>Planificá, creá y organizá tu próximo proyecto desde un solo lugar.</p><button onClick={() => setActive("Chat")}>Empezar una conversación <ArrowUp size={15}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="core"><BrainCircuit size={48}/></div><div className="float-chip chip-a"><Code2 size={17}/></div><div className="float-chip chip-b"><Workflow size={17}/></div><div className="float-chip chip-c"><Sparkles size={17}/></div></div></div>
          <div className="section-title"><div><h3>Vista general</h3><p>Un resumen de tu espacio</p></div><button className="subtle-btn">Últimos 7 días <ChevronDown size={14}/></button></div>
          <div className="stats-grid"><div className="stat-card"><div className="stat-top"><span>Proyectos</span><FolderKanban size={17}/></div><strong>0</strong><small>Listos para empezar</small></div><div className="stat-card"><div className="stat-top"><span>Tareas activas</span><Workflow size={17}/></div><strong>0</strong><small>Todo bajo control</small></div><div className="stat-card"><div className="stat-top"><span>Agentes</span><Bot size={17}/></div><strong>0</strong><small>Esperando configuración</small></div><div className="stat-card"><div className="stat-top"><span>Estado del sistema</span><Gauge size={17}/></div><strong className="system-state">Inicial</strong><small>Base de desarrollo</small></div></div>
          <div className="lower-grid"><section className="panel"><div className="panel-heading"><div><h3>Accesos rápidos</h3><p>Seguí trabajando sin perder tiempo</p></div><Command size={18}/></div><div className="quick-grid"><button onClick={() => setActive("Chat")}><MessageSquare/><span><b>Nuevo chat</b><small>Empezar una idea</small></span><ArrowUp size={15}/></button><button onClick={() => setActive("Proyectos")}><FolderKanban/><span><b>Proyectos</b><small>Organizar trabajo</small></span><ArrowUp size={15}/></button><button onClick={() => setActive("Programación")}><Code2/><span><b>Programación</b><small>Crear software</small></span><ArrowUp size={15}/></button><button onClick={() => setActive("Integraciones")}><Blocks/><span><b>Integraciones</b><small>Conectar servicios</small></span><ArrowUp size={15}/></button></div></section><section className="panel activity-panel"><div className="panel-heading"><div><h3>Actividad reciente</h3><p>Lo que pasa en tu espacio</p></div><Activity size={18}/></div><div className="empty-state"><div className="empty-icon"><ShieldCheck size={22}/></div><b>Todo tranquilo por acá</b><span>Cuando empieces a trabajar, vas a ver tus actividades.</span></div></section></div>
          <footer className="footer"><span>ChatPro · Versión 0.1.0</span><span><CircleHelp size={14}/> Centro de ayuda</span></footer>
        </div>}
      </section>
    </main>
  );
}
