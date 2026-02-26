import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN SYSTEM — Deep Navy + Warm Amber, Sora + Libre Baskerville
// ============================================================
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0d1b2a;
    --navy-800: #1a2e42;
    --navy-700: #243d55;
    --navy-600: #2e5068;
    --navy-400: #4a7a9b;
    --navy-200: #a8c8e0;
    --navy-100: #daeaf5;
    --amber: #f59e0b;
    --amber-600: #d97706;
    --amber-300: #fcd34d;
    --amber-100: #fef3c7;
    --coral: #ef4444;
    --coral-100: #fee2e2;
    --emerald: #10b981;
    --emerald-100: #d1fae5;
    --violet: #8b5cf6;
    --violet-100: #ede9fe;
    --white: #ffffff;
    --gray-50: #f8fafc;
    --gray-100: #f1f5f9;
    --gray-200: #e2e8f0;
    --gray-300: #cbd5e1;
    --gray-500: #64748b;
    --gray-700: #334155;
    --gray-900: #0f172a;
    --font-display: 'Sora', sans-serif;
    --font-body: 'Libre Baskerville', serif;
    --font-mono: 'JetBrains Mono', monospace;
    --radius: 10px;
    --radius-lg: 16px;
    --shadow: 0 4px 16px rgba(13,27,42,0.12);
    --shadow-lg: 0 8px 32px rgba(13,27,42,0.18);
    --shadow-amber: 0 4px 20px rgba(245,158,11,0.25);
  }

  body { font-family: var(--font-display); background: var(--gray-50); color: var(--gray-900); }

  /* Layout */
  .app-shell { display: flex; height: 100vh; overflow: hidden; background: var(--navy); }
  .sidebar { width: 240px; background: var(--navy); display: flex; flex-direction: column; border-right: 1px solid var(--navy-700); flex-shrink: 0; }
  .main-content { flex: 1; background: var(--gray-50); overflow-y: auto; display: flex; flex-direction: column; }

  /* Sidebar */
  .sidebar-brand { padding: 24px 20px; border-bottom: 1px solid var(--navy-700); }
  .brand-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
  .brand-icon { width: 34px; height: 34px; background: var(--amber); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .brand-name { color: var(--white); font-size: 17px; font-weight: 700; letter-spacing: -0.3px; }
  .brand-sub { color: var(--navy-400); font-size: 10px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; margin-top: 1px; }
  .sidebar-nav { flex: 1; padding: 12px 0; overflow-y: auto; }
  .nav-section-label { color: var(--navy-400); font-size: 9px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 16px 20px 6px; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 20px; color: var(--navy-200); font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.15s; border-left: 3px solid transparent; }
  .nav-item:hover { color: var(--white); background: var(--navy-800); }
  .nav-item.active { color: var(--amber); background: rgba(245,158,11,0.08); border-left-color: var(--amber); }
  .nav-item .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .nav-badge { margin-left: auto; background: var(--amber); color: var(--navy); font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 10px; }
  .sidebar-footer { padding: 16px 20px; border-top: 1px solid var(--navy-700); }
  .user-chip { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .user-avatar { width: 32px; height: 32px; background: var(--navy-600); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--amber); font-size: 13px; font-weight: 700; }
  .user-info .user-name { color: var(--white); font-size: 12px; font-weight: 600; }
  .user-info .user-role { color: var(--navy-400); font-size: 10px; }

  /* Top bar */
  .topbar { background: var(--white); border-bottom: 1px solid var(--gray-200); padding: 0 28px; height: 60px; display: flex; align-items: center; gap: 16px; flex-shrink: 0; }
  .topbar-title { font-size: 18px; font-weight: 700; color: var(--navy); letter-spacing: -0.3px; flex: 1; }
  .topbar-actions { display: flex; align-items: center; gap: 10px; }

  /* Page content */
  .page { padding: 28px; flex: 1; }
  .page-header { margin-bottom: 24px; }
  .page-title { font-size: 22px; font-weight: 700; color: var(--navy); letter-spacing: -0.4px; }
  .page-subtitle { color: var(--gray-500); font-size: 13px; margin-top: 4px; font-family: var(--font-body); }

  /* Cards */
  .card { background: var(--white); border-radius: var(--radius-lg); border: 1px solid var(--gray-200); overflow: hidden; }
  .card-header { padding: 18px 20px; border-bottom: 1px solid var(--gray-100); display: flex; align-items: center; justify-content: space-between; }
  .card-title { font-size: 14px; font-weight: 700; color: var(--navy); }
  .card-body { padding: 20px; }

  /* Stats */
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
  .stat-card { background: var(--white); border-radius: var(--radius-lg); padding: 20px; border: 1px solid var(--gray-200); position: relative; overflow: hidden; }
  .stat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; }
  .stat-card.blue::before { background: linear-gradient(90deg, var(--navy-400), var(--navy-600)); }
  .stat-card.amber::before { background: linear-gradient(90deg, var(--amber), var(--amber-600)); }
  .stat-card.emerald::before { background: linear-gradient(90deg, var(--emerald), #059669); }
  .stat-card.violet::before { background: linear-gradient(90deg, var(--violet), #7c3aed); }
  .stat-icon { font-size: 24px; margin-bottom: 10px; }
  .stat-value { font-size: 28px; font-weight: 800; color: var(--navy); letter-spacing: -1px; line-height: 1; }
  .stat-label { font-size: 12px; color: var(--gray-500); margin-top: 4px; font-weight: 500; }
  .stat-change { font-size: 11px; font-weight: 600; margin-top: 8px; }
  .stat-change.up { color: var(--emerald); }
  .stat-change.down { color: var(--coral); }

  /* Buttons */
  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: var(--radius); font-family: var(--font-display); font-size: 13px; font-weight: 600; cursor: pointer; border: none; transition: all 0.15s; text-decoration: none; }
  .btn-primary { background: var(--amber); color: var(--navy); box-shadow: var(--shadow-amber); }
  .btn-primary:hover { background: var(--amber-600); transform: translateY(-1px); }
  .btn-secondary { background: var(--gray-100); color: var(--gray-700); }
  .btn-secondary:hover { background: var(--gray-200); }
  .btn-danger { background: var(--coral-100); color: var(--coral); }
  .btn-danger:hover { background: var(--coral); color: white; }
  .btn-ghost { background: transparent; color: var(--navy-400); }
  .btn-ghost:hover { color: var(--navy); background: var(--gray-100); }
  .btn-navy { background: var(--navy); color: var(--white); }
  .btn-navy:hover { background: var(--navy-800); }
  .btn-sm { padding: 5px 10px; font-size: 11px; }
  .btn-lg { padding: 12px 24px; font-size: 15px; }

  /* Tables */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; }
  thead th { background: var(--gray-50); padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 700; color: var(--gray-500); text-transform: uppercase; letter-spacing: 0.8px; border-bottom: 1px solid var(--gray-200); }
  tbody td { padding: 12px 14px; font-size: 13px; color: var(--gray-700); border-bottom: 1px solid var(--gray-100); vertical-align: middle; }
  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: var(--gray-50); }

  /* Status badges */
  .badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
  .badge-confirmed { background: var(--emerald-100); color: #065f46; }
  .badge-pending { background: var(--amber-100); color: #92400e; }
  .badge-cancelled { background: var(--coral-100); color: #991b1b; }
  .badge-draft { background: var(--gray-100); color: var(--gray-500); }
  .badge-checked-in { background: var(--violet-100); color: #5b21b6; }
  .badge-active { background: var(--emerald-100); color: #065f46; }
  .badge-trial { background: var(--violet-100); color: #5b21b6; }
  .badge-past-due { background: var(--coral-100); color: #991b1b; }

  /* Forms */
  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-size: 12px; font-weight: 600; color: var(--gray-700); margin-bottom: 6px; letter-spacing: 0.2px; }
  .form-input { width: 100%; padding: 9px 12px; border: 1.5px solid var(--gray-200); border-radius: var(--radius); font-family: var(--font-display); font-size: 13px; color: var(--gray-900); background: var(--white); outline: none; transition: border-color 0.15s; }
  .form-input:focus { border-color: var(--amber); box-shadow: 0 0 0 3px rgba(245,158,11,0.12); }
  .form-select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; padding-right: 30px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .form-textarea { resize: vertical; min-height: 80px; }

  /* Tabs */
  .tabs { display: flex; border-bottom: 2px solid var(--gray-200); margin-bottom: 24px; gap: 0; }
  .tab { padding: 10px 18px; font-size: 13px; font-weight: 600; color: var(--gray-500); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -2px; transition: all 0.15s; }
  .tab:hover { color: var(--navy); }
  .tab.active { color: var(--amber-600); border-bottom-color: var(--amber); }

  /* Portal switcher */
  .portal-switcher { display: flex; gap: 6px; padding: 16px 20px; border-top: 1px solid var(--navy-700); flex-wrap: wrap; }
  .portal-btn { padding: 5px 8px; font-size: 9px; font-weight: 700; letter-spacing: 0.5px; border-radius: 6px; cursor: pointer; border: 1px solid var(--navy-600); color: var(--navy-200); background: transparent; font-family: var(--font-display); transition: all 0.15s; text-transform: uppercase; }
  .portal-btn:hover { background: var(--navy-700); color: var(--white); }
  .portal-btn.active { background: var(--amber); color: var(--navy); border-color: var(--amber); }

  /* Calendar */
  .calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 1px; background: var(--gray-200); border: 1px solid var(--gray-200); border-radius: var(--radius); overflow: hidden; }
  .cal-header { background: var(--navy); color: var(--white); padding: 8px 4px; text-align: center; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; }
  .cal-day { background: var(--white); padding: 6px; min-height: 64px; cursor: pointer; transition: background 0.1s; }
  .cal-day:hover { background: var(--amber-100); }
  .cal-day.other-month { background: var(--gray-50); }
  .cal-day.today { background: rgba(245,158,11,0.08); }
  .cal-day-num { font-size: 12px; font-weight: 600; color: var(--gray-700); }
  .cal-day.today .cal-day-num { color: var(--amber-600); font-weight: 800; }
  .cal-event { font-size: 9px; background: var(--navy-100); color: var(--navy); padding: 1px 4px; border-radius: 3px; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
  .cal-event.confirmed { background: var(--emerald-100); color: #065f46; }
  .cal-event.pending { background: var(--amber-100); color: #92400e; }

  /* Availability bars */
  .avail-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
  .avail-label { font-size: 12px; color: var(--gray-700); width: 130px; flex-shrink: 0; font-weight: 500; }
  .avail-track { flex: 1; height: 8px; background: var(--gray-200); border-radius: 4px; overflow: hidden; }
  .avail-fill { height: 100%; border-radius: 4px; transition: width 0.5s; }
  .avail-fill.high { background: var(--emerald); }
  .avail-fill.mid { background: var(--amber); }
  .avail-fill.low { background: var(--coral); }
  .avail-count { font-size: 11px; color: var(--gray-500); width: 60px; text-align: right; font-family: var(--font-mono); }

  /* Guest portal */
  .guest-shell { min-height: 100vh; background: var(--white); }
  .guest-nav { background: var(--navy); padding: 0 40px; height: 64px; display: flex; align-items: center; justify-content: space-between; }
  .guest-hero { background: linear-gradient(135deg, var(--navy) 0%, var(--navy-600) 100%); padding: 80px 40px; text-align: center; position: relative; overflow: hidden; }
  .guest-hero::before { content: ''; position: absolute; inset: 0; background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
  .guest-products { padding: 48px 40px; max-width: 1100px; margin: 0 auto; }
  .products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .product-card { background: var(--white); border: 1.5px solid var(--gray-200); border-radius: var(--radius-lg); overflow: hidden; cursor: pointer; transition: all 0.2s; }
  .product-card:hover { border-color: var(--amber); box-shadow: var(--shadow-amber); transform: translateY(-3px); }
  .product-img { height: 160px; display: flex; align-items: center; justify-content: center; font-size: 56px; }
  .product-info { padding: 16px; }
  .product-name { font-size: 15px; font-weight: 700; color: var(--navy); margin-bottom: 4px; }
  .product-desc { font-size: 12px; color: var(--gray-500); font-family: var(--font-body); line-height: 1.6; margin-bottom: 10px; }
  .product-meta { display: flex; align-items: center; justify-content: space-between; }
  .product-price { font-size: 18px; font-weight: 800; color: var(--amber-600); }
  .product-type { font-size: 10px; font-weight: 600; color: var(--gray-500); background: var(--gray-100); padding: 3px 7px; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px; }

  /* Booking flow */
  .booking-flow { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
  .flow-steps { display: flex; align-items: center; margin-bottom: 32px; }
  .flow-step { display: flex; align-items: center; gap: 8px; }
  .step-num { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; }
  .step-num.done { background: var(--emerald); color: white; }
  .step-num.active { background: var(--amber); color: var(--navy); }
  .step-num.future { background: var(--gray-200); color: var(--gray-500); }
  .step-label { font-size: 12px; font-weight: 600; color: var(--gray-500); }
  .step-label.active { color: var(--navy); }
  .step-connector { flex: 1; height: 2px; background: var(--gray-200); margin: 0 8px; }
  .step-connector.done { background: var(--emerald); }

  /* Time slots */
  .slots-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
  .slot { padding: 10px; border: 1.5px solid var(--gray-200); border-radius: var(--radius); text-align: center; cursor: pointer; transition: all 0.15s; }
  .slot:hover { border-color: var(--amber); background: var(--amber-100); }
  .slot.selected { border-color: var(--amber); background: var(--amber); }
  .slot.full { opacity: 0.4; cursor: not-allowed; background: var(--gray-100); }
  .slot-time { font-size: 13px; font-weight: 700; color: var(--navy); }
  .slot.selected .slot-time { color: var(--navy); }
  .slot-avail { font-size: 10px; color: var(--gray-500); margin-top: 2px; }
  .slot.selected .slot-avail { color: var(--navy-600); }

  /* Checkout summary */
  .checkout-summary { background: var(--navy); color: var(--white); border-radius: var(--radius-lg); padding: 20px; }
  .summary-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; border-bottom: 1px solid var(--navy-700); }
  .summary-row:last-child { border-bottom: none; font-weight: 700; font-size: 15px; color: var(--amber); }

  /* Staff portal */
  .manifest-table tbody td { font-size: 12px; padding: 10px 12px; }
  .checkin-btn { padding: 4px 10px; font-size: 11px; }
  .scanner-frame { background: var(--navy); border-radius: var(--radius-lg); padding: 40px; text-align: center; }
  .scanner-box { width: 200px; height: 200px; border: 3px solid var(--amber); border-radius: var(--radius); margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 64px; position: relative; animation: scanPulse 2s ease-in-out infinite; }
  @keyframes scanPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(245,158,11,0.4); } 50% { box-shadow: 0 0 0 20px rgba(245,158,11,0); } }
  .scanner-line { position: absolute; width: 100%; height: 2px; background: var(--amber); animation: scan 2s ease-in-out infinite; top: 50%; }
  @keyframes scan { 0% { top: 10%; } 100% { top: 90%; } }

  /* Superadmin */
  .tenant-row { cursor: pointer; }
  .tenant-row:hover td { background: var(--amber-100) !important; }
  .health-indicator { display: flex; align-items: center; gap: 6px; }
  .health-dot { width: 8px; height: 8px; border-radius: 50%; animation: pulse 2s infinite; }
  .health-dot.ok { background: var(--emerald); }
  .health-dot.warn { background: var(--amber); }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }

  /* Widget embed */
  .widget-shell { background: var(--white); border: 2px solid var(--amber); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-amber); max-width: 340px; }
  .widget-header { background: var(--navy); padding: 14px 16px; }
  .widget-body { padding: 16px; }
  .mini-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .mini-slot { padding: 8px 4px; border: 1.5px solid var(--gray-200); border-radius: 7px; text-align: center; cursor: pointer; font-size: 11px; font-weight: 700; transition: all 0.15s; }
  .mini-slot:hover { border-color: var(--amber); background: var(--amber-100); }
  .mini-slot.sel { background: var(--amber); border-color: var(--amber); color: var(--navy); }

  /* Notification bell animation */
  .bell-badge { position: relative; }
  .bell-badge::after { content: '3'; position: absolute; top: -6px; right: -6px; background: var(--coral); color: white; font-size: 9px; font-weight: 700; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); }

  /* Toast */
  .toast { position: fixed; bottom: 24px; right: 24px; background: var(--navy); color: white; padding: 12px 18px; border-radius: var(--radius); font-size: 13px; font-weight: 500; box-shadow: var(--shadow-lg); z-index: 9999; display: flex; align-items: center; gap: 8px; animation: slideUp 0.3s ease; }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .toast-icon { font-size: 16px; }

  /* Chart bars */
  .bar-chart { display: flex; align-items: flex-end; gap: 8px; height: 100px; padding: 0 4px; }
  .bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .bar { width: 100%; background: var(--navy-100); border-radius: 4px 4px 0 0; transition: all 0.4s; cursor: pointer; }
  .bar:hover { background: var(--amber-300); }
  .bar.highlight { background: var(--amber); }
  .bar-label { font-size: 9px; color: var(--gray-500); font-weight: 600; }

  /* Revenue chart */
  .revenue-line { width: 100%; height: 80px; }

  /* Misc */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .flex { display: flex; }
  .flex-between { display: flex; align-items: center; justify-content: space-between; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }
  .mt-2 { margin-top: 8px; }
  .mt-3 { margin-top: 12px; }
  .mt-4 { margin-top: 16px; }
  .mb-4 { margin-bottom: 16px; }
  .text-sm { font-size: 12px; }
  .text-xs { font-size: 11px; }
  .text-muted { color: var(--gray-500); }
  .text-navy { color: var(--navy); }
  .font-bold { font-weight: 700; }
  .text-amber { color: var(--amber-600); }
  .text-emerald { color: var(--emerald); }
  .rounded { border-radius: var(--radius); }
  .p-4 { padding: 16px; }
  .bg-gray { background: var(--gray-50); }
  .border { border: 1px solid var(--gray-200); }
  .divider { height: 1px; background: var(--gray-200); margin: 16px 0; }
  .tag { display: inline-flex; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
  .tag-blue { background: var(--navy-100); color: var(--navy); }
  .tag-amber { background: var(--amber-100); color: var(--amber-600); }
  .tag-green { background: var(--emerald-100); color: #065f46; }
  .scroll-area { overflow-y: auto; max-height: 300px; }
  input[type=range] { width: 100%; accent-color: var(--amber); }
  .switch { position: relative; display: inline-block; width: 36px; height: 20px; }
  .switch input { opacity: 0; width: 0; height: 0; }
  .slider { position: absolute; cursor: pointer; inset: 0; background: var(--gray-300); border-radius: 20px; transition: .2s; }
  .slider:before { position: absolute; content: ''; height: 14px; width: 14px; left: 3px; bottom: 3px; background: white; border-radius: 50%; transition: .2s; }
  input:checked + .slider { background: var(--amber); }
  input:checked + .slider:before { transform: translateX(16px); }
`;

// ============================================================
// DATA
// ============================================================
const BOOKINGS_DATA = [
  { id: "BK-001", guest: "Sarah Mitchell", product: "Sunset Kayak Tour", date: "2025-03-15", time: "07:00", guests: 2, total: 198, status: "confirmed", source: "online", channel: "direct" },
  { id: "BK-002", guest: "James Okoye", product: "Mountain Hike Experience", date: "2025-03-15", time: "09:00", guests: 4, total: 396, status: "pending", source: "ota", channel: "GetYourGuide" },
  { id: "BK-003", guest: "Chen Wei", product: "Sunset Kayak Tour", date: "2025-03-16", time: "17:00", guests: 1, total: 99, status: "confirmed", source: "online", channel: "direct" },
  { id: "BK-004", guest: "Maria Santos", product: "City Food Tour", date: "2025-03-16", time: "11:00", guests: 3, total: 225, status: "checked-in", source: "staff", channel: "walk-in" },
  { id: "BK-005", guest: "Alex Turner", product: "Mountain Hike Experience", date: "2025-03-17", time: "08:00", guests: 2, total: 198, status: "cancelled", source: "online", channel: "direct" },
  { id: "BK-006", guest: "Priya Patel", product: "Wine Tasting Evening", date: "2025-03-18", time: "19:00", guests: 6, total: 480, status: "confirmed", source: "online", channel: "direct" },
  { id: "BK-007", guest: "Tom Bergmann", product: "City Food Tour", date: "2025-03-19", time: "11:00", guests: 2, total: 150, status: "confirmed", source: "api", channel: "partner" },
];

const PRODUCTS_DATA = [
  { id: "P1", name: "Sunset Kayak Tour", type: "timeslot", price: 99, capacity: 12, booked: 8, emoji: "🚣", color: "#dbeafe", category: "Water Sports", desc: "Paddle through golden waters as the sun dips below the horizon. Equipment provided.", duration: "3 hours" },
  { id: "P2", name: "Mountain Hike Experience", type: "daily", price: 99, capacity: 16, booked: 11, emoji: "⛰️", color: "#dcfce7", category: "Adventure", desc: "Guided trek through stunning alpine trails with an expert naturalist guide.", duration: "Full day" },
  { id: "P3", name: "City Food Tour", type: "timeslot", price: 75, capacity: 10, booked: 5, emoji: "🍜", color: "#fef9c3", category: "Culinary", desc: "Sample the best street food and hidden gems across 8 neighbourhood stops.", duration: "4 hours" },
  { id: "P4", name: "Wine Tasting Evening", type: "timeslot", price: 80, capacity: 20, booked: 16, emoji: "🍷", color: "#f3e8ff", category: "Food & Drink", desc: "Curated selection of local and international wines with sommelier-led tasting notes.", duration: "2.5 hours" },
  { id: "P5", name: "Surf Lesson Package", type: "multi_day", price: 149, capacity: 8, booked: 3, emoji: "🏄", color: "#e0f2fe", category: "Water Sports", desc: "3-day beginner surf programme with daily sessions and equipment rental included.", duration: "3 days" },
  { id: "P6", name: "Photography Walk", type: "timeslot", price: 65, capacity: 8, booked: 4, emoji: "📷", color: "#fce7f3", category: "Arts", desc: "Learn street photography techniques while exploring the most photogenic city corners.", duration: "3 hours" },
];

const TENANTS_DATA = [
  { id: "T1", name: "Adventure Co.", subdomain: "adventureco", plan: "Pro", bookings: 1842, mrr: 299, status: "active", users: 12, created: "2024-01-15" },
  { id: "T2", name: "Culinary Tours Ltd.", subdomain: "culinarytours", plan: "Growth", bookings: 567, mrr: 99, status: "active", users: 4, created: "2024-03-22" },
  { id: "T3", name: "Island Escapes", subdomain: "islandescapes", plan: "Pro", bookings: 2103, mrr: 299, status: "active", users: 18, created: "2023-11-08" },
  { id: "T4", name: "Peak Experiences", subdomain: "peakexp", plan: "Starter", bookings: 89, mrr: 29, status: "trial", users: 2, created: "2025-02-01" },
  { id: "T5", name: "Urban Wanders", subdomain: "urbanwanders", plan: "Growth", bookings: 334, mrr: 99, status: "past-due", users: 5, created: "2024-06-17" },
];

const STAFF_DATA = [
  { id: "U1", name: "Emma Rodriguez", role: "tenant_admin", email: "emma@adventureco.com", lastLogin: "Today, 9:14am", status: "active" },
  { id: "U2", name: "Marcus Li", role: "manager", email: "marcus@adventureco.com", lastLogin: "Today, 8:02am", status: "active" },
  { id: "U3", name: "Zoe Hoffman", role: "staff", email: "zoe@adventureco.com", lastLogin: "Yesterday", status: "active" },
  { id: "U4", name: "Raj Singh", role: "staff", email: "raj@adventureco.com", lastLogin: "Mar 10", status: "active" },
  { id: "U5", name: "TourDesk Partner", role: "reseller", email: "partner@tourdesk.com", lastLogin: "Mar 8", status: "active" },
];

// ============================================================
// UTILITIES
// ============================================================
function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return <div className="toast"><span className="toast-icon">✓</span>{msg}</div>;
}

function Stat({ label, value, icon, type, change, changeDir }) {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {change && <div className={`stat-change ${changeDir}`}>{changeDir === 'up' ? '↑' : '↓'} {change}</div>}
    </div>
  );
}

function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.v));
  return (
    <div className="bar-chart">
      {data.map((d, i) => (
        <div className="bar-wrap" key={i}>
          <div className={`bar ${d.highlight ? 'highlight' : ''}`} style={{ height: `${(d.v / max) * 80}px` }} title={`${d.v} bookings`} />
          <span className="bar-label">{d.l}</span>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = { confirmed: 'badge-confirmed', pending: 'badge-pending', cancelled: 'badge-cancelled', draft: 'badge-draft', 'checked-in': 'badge-checked-in', active: 'badge-active', trial: 'badge-trial', 'past-due': 'badge-past-due' };
  return <span className={`badge ${map[status] || 'badge-draft'}`}>{status}</span>;
}

// ============================================================
// ADMIN DASHBOARD PORTAL
// ============================================================
function AdminPortal({ onToast }) {
  const [tab, setTab] = useState("dashboard");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showNewBooking, setShowNewBooking] = useState(false);

  const barData = [
    { l: "Mon", v: 12 }, { l: "Tue", v: 19 }, { l: "Wed", v: 8 }, { l: "Thu", v: 24, highlight: true },
    { l: "Fri", v: 31 }, { l: "Sat", v: 45, highlight: true }, { l: "Sun", v: 38 }
  ];

  return (
    <>
      <div className="topbar">
        <div className="topbar-title">Admin Dashboard</div>
        <div className="topbar-actions">
          <button className="btn btn-ghost btn-sm bell-badge" style={{ position: 'relative' }}>🔔</button>
          <button className="btn btn-primary btn-sm" onClick={() => { setShowNewBooking(true); setTab("bookings"); }}>+ New Booking</button>
        </div>
      </div>
      <div className="page">
        <div className="tabs">
          {["dashboard","bookings","products","inventory","staff","reports","settings"].map(t => (
            <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </div>
          ))}
        </div>

        {tab === "dashboard" && (
          <>
            <div className="stats-grid">
              <Stat label="Bookings Today" value="18" icon="📅" type="blue" change="23% vs yesterday" changeDir="up" />
              <Stat label="Revenue Today" value="$2,847" icon="💰" type="amber" change="$430 vs yesterday" changeDir="up" />
              <Stat label="Occupancy Rate" value="74%" icon="📊" type="emerald" change="2% vs last week" changeDir="up" />
              <Stat label="Pending Actions" value="5" icon="⚡" type="violet" />
            </div>
            <div className="two-col">
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Bookings This Week</span>
                  <span className="text-sm text-muted">177 total</span>
                </div>
                <div className="card-body">
                  <BarChart data={barData} />
                </div>
              </div>
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Availability Overview</span>
                  <span className="text-sm text-muted">Today</span>
                </div>
                <div className="card-body">
                  {PRODUCTS_DATA.map(p => {
                    const pct = Math.round((p.booked / p.capacity) * 100);
                    return (
                      <div className="avail-bar" key={p.id}>
                        <span className="avail-label">{p.emoji} {p.name.substring(0, 15)}...</span>
                        <div className="avail-track">
                          <div className={`avail-fill ${pct > 80 ? 'low' : pct > 50 ? 'mid' : 'high'}`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="avail-count">{p.booked}/{p.capacity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Recent Bookings</span>
                  <button className="btn btn-ghost btn-sm" onClick={() => setTab("bookings")}>View all →</button>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Booking</th><th>Guest</th><th>Product</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
                    <tbody>
                      {BOOKINGS_DATA.slice(0, 5).map(b => (
                        <tr key={b.id} style={{ cursor: 'pointer' }} onClick={() => { setSelectedBooking(b); setTab("bookings"); }}>
                          <td><span className="tag tag-blue">{b.id}</span></td>
                          <td className="font-bold">{b.guest}</td>
                          <td>{b.product}</td>
                          <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{b.date}</span></td>
                          <td className="font-bold text-amber">${b.total}</td>
                          <td><StatusBadge status={b.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "bookings" && (
          <BookingsTab bookings={BOOKINGS_DATA} selected={selectedBooking} setSelected={setSelectedBooking} showNew={showNewBooking} setShowNew={setShowNewBooking} onToast={onToast} />
        )}

        {tab === "products" && <ProductsTab onToast={onToast} />}
        {tab === "inventory" && <InventoryTab />}
        {tab === "staff" && <StaffTab onToast={onToast} />}
        {tab === "reports" && <ReportsTab />}
        {tab === "settings" && <SettingsTab onToast={onToast} />}
      </div>
    </>
  );
}

function BookingsTab({ bookings, selected, setSelected, showNew, setShowNew, onToast }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = bookings.filter(b =>
    (filter === "all" || b.status === filter) &&
    (b.guest.toLowerCase().includes(search.toLowerCase()) || b.product.toLowerCase().includes(search.toLowerCase()) || b.id.toLowerCase().includes(search.toLowerCase()))
  );

  if (selected) return <BookingDetail booking={selected} onBack={() => setSelected(null)} onToast={onToast} />;

  return (
    <>
      <div className="flex-between mb-4">
        <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
          {["all","confirmed","pending","checked-in","cancelled"].map(s => (
            <button key={s} className={`btn btn-sm ${filter === s ? 'btn-navy' : 'btn-secondary'}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <input className="form-input" style={{ width: 200 }} placeholder="Search bookings..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="btn btn-primary" onClick={() => setShowNew(true)}>+ New Booking</button>
        </div>
      </div>
      {showNew && <NewBookingForm onClose={() => setShowNew(false)} onToast={onToast} />}
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Guest</th><th>Product</th><th>Date & Time</th><th>Guests</th><th>Total</th><th>Source</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(b)}>
                  <td><span className="tag tag-blue">{b.id}</span></td>
                  <td className="font-bold">{b.guest}</td>
                  <td>{b.product}</td>
                  <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{b.date} {b.time}</span></td>
                  <td style={{ textAlign: 'center' }}>{b.guests}</td>
                  <td className="font-bold text-amber">${b.total}</td>
                  <td><span className="tag tag-amber">{b.source}</span></td>
                  <td><StatusBadge status={b.status} /></td>
                  <td onClick={e => e.stopPropagation()}>
                    <button className="btn btn-ghost btn-sm" onClick={() => setSelected(b)}>View →</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--gray-500)', padding: 32 }}>No bookings match your filter</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function BookingDetail({ booking, onBack, onToast }) {
  const [status, setStatus] = useState(booking.status);
  const transitions = { confirmed: ["checked-in","cancelled"], pending: ["confirmed","cancelled"], "checked-in": ["completed"], draft: ["confirmed","cancelled"] };
  const available = transitions[status] || [];

  return (
    <div>
      <div className="flex-between mb-4">
        <button className="btn btn-secondary" onClick={onBack}>← Back to Bookings</button>
        <div className="flex gap-2">
          {available.map(t => (
            <button key={t} className={`btn btn-sm ${t === 'cancelled' ? 'btn-danger' : 'btn-primary'}`} onClick={() => { setStatus(t); onToast(`Booking ${t}`); }}>
              {t === 'checked-in' ? '✓ Check In' : t === 'confirmed' ? 'Confirm' : t === 'cancelled' ? 'Cancel' : 'Complete'}
            </button>
          ))}
        </div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-header"><span className="card-title">Booking {booking.id}</span><StatusBadge status={status} /></div>
          <div className="card-body">
            <div className="form-group">
              <div className="form-label">Guest Name</div>
              <div className="font-bold" style={{ fontSize: 15 }}>{booking.guest}</div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <div className="form-label">Product</div>
                <div>{booking.product}</div>
              </div>
              <div className="form-group">
                <div className="form-label">Guests</div>
                <div>{booking.guests} people</div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <div className="form-label">Date</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{booking.date}</div>
              </div>
              <div className="form-group">
                <div className="form-label">Time</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{booking.time}</div>
              </div>
            </div>
            <div className="divider" />
            <div className="form-row">
              <div className="form-group">
                <div className="form-label">Source</div>
                <span className="tag tag-amber">{booking.source}</span>
              </div>
              <div className="form-group">
                <div className="form-label">Channel</div>
                <span className="tag tag-blue">{booking.channel}</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="card mb-4">
            <div className="card-header"><span className="card-title">Payment Summary</span></div>
            <div className="card-body">
              <div className="summary-row"><span>Base price × {booking.guests}</span><span>${booking.total * 0.8}</span></div>
              <div className="summary-row"><span>Booking fee</span><span>${(booking.total * 0.05).toFixed(2)}</span></div>
              <div className="summary-row"><span>Tax (15%)</span><span>${(booking.total * 0.15).toFixed(2)}</span></div>
              <div className="divider" />
              <div className="summary-row" style={{ fontWeight: 700 }}><span>Total Paid</span><span className="text-emerald">${booking.total}</span></div>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Activity Log</span></div>
            <div className="card-body">
              {[
                { time: "Today 09:12", event: "Booking confirmed", actor: "System" },
                { time: "Today 09:10", event: "Payment captured ($" + booking.total + ")", actor: "PayPal" },
                { time: "Today 09:08", event: "Booking created", actor: booking.source === "staff" ? "Staff" : "Guest" },
              ].map((log, i) => (
                <div key={i} className="flex gap-2 mb-4" style={{ alignItems: 'flex-start' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--amber)', marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{log.event}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>{log.time} · {log.actor}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewBookingForm({ onClose, onToast }) {
  const [step, setStep] = useState(1);
  return (
    <div style={{ background: 'var(--amber-100)', border: '2px solid var(--amber)', borderRadius: 'var(--radius-lg)', padding: 20, marginBottom: 20 }}>
      <div className="flex-between mb-4">
        <span className="font-bold" style={{ fontSize: 15 }}>Create New Booking (Staff)</span>
        <button className="btn btn-ghost btn-sm" onClick={onClose}>✕</button>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Guest Name</label>
          <input className="form-input" placeholder="Full name" />
        </div>
        <div className="form-group">
          <label className="form-label">Guest Email</label>
          <input className="form-input" type="email" placeholder="guest@email.com" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Product</label>
          <select className="form-input form-select">
            {PRODUCTS_DATA.map(p => <option key={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Date</label>
          <input className="form-input" type="date" defaultValue="2025-03-20" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Number of Guests</label>
          <input className="form-input" type="number" defaultValue={2} min={1} />
        </div>
        <div className="form-group">
          <label className="form-label">Time Slot</label>
          <select className="form-input form-select">
            <option>09:00</option><option>11:00</option><option>14:00</option><option>17:00</option>
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="btn btn-primary" onClick={() => { onClose(); onToast("Booking created successfully!"); }}>Create Booking</button>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

function ProductsTab({ onToast }) {
  const [editing, setEditing] = useState(null);
  return (
    <>
      <div className="flex-between mb-4">
        <div />
        <button className="btn btn-primary" onClick={() => onToast("Product created!")}>+ New Product</button>
      </div>
      <div className="three-col">
        {PRODUCTS_DATA.map(p => {
          const pct = Math.round((p.booked / p.capacity) * 100);
          return (
            <div className="card" key={p.id} style={{ cursor: 'pointer' }} onClick={() => setEditing(p.id === editing ? null : p.id)}>
              <div style={{ background: p.color, padding: '24px', textAlign: 'center', fontSize: 40 }}>{p.emoji}</div>
              <div className="card-body">
                <div className="flex-between mb-4">
                  <div className="card-title">{p.name}</div>
                  <span className="tag tag-amber">{p.type.replace('_', ' ')}</span>
                </div>
                <div className="text-sm text-muted mb-4" style={{ fontFamily: 'var(--font-body)' }}>{p.desc}</div>
                <div className="flex-between mb-4">
                  <span className="text-amber font-bold" style={{ fontSize: 18 }}>${p.price}</span>
                  <span className="text-sm text-muted">{p.duration}</span>
                </div>
                <div className="avail-track" style={{ marginBottom: 4 }}>
                  <div className={`avail-fill ${pct > 80 ? 'low' : pct > 50 ? 'mid' : 'high'}`} style={{ width: `${pct}%` }} />
                </div>
                <div className="text-xs text-muted">{p.booked}/{p.capacity} spots booked</div>
                {editing === p.id && (
                  <div onClick={e => e.stopPropagation()} style={{ marginTop: 12, padding: 12, background: 'var(--gray-50)', borderRadius: 8, border: '1px solid var(--gray-200)' }}>
                    <div className="form-group">
                      <label className="form-label">Price</label>
                      <input className="form-input" type="number" defaultValue={p.price} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Capacity</label>
                      <input className="form-input" type="number" defaultValue={p.capacity} />
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => { setEditing(null); onToast("Product updated!"); }}>Save</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function InventoryTab() {
  const days = ["Mon 17", "Tue 18", "Wed 19", "Thu 20", "Fri 21", "Sat 22", "Sun 23"];
  const times = ["09:00","11:00","14:00","17:00","19:00"];
  const sampleData = {};
  days.forEach(d => times.forEach(t => {
    const r = Math.random();
    sampleData[`${d}-${t}`] = r < 0.15 ? 'full' : r < 0.4 ? 'high' : r < 0.7 ? 'mid' : 'open';
  }));

  return (
    <div className="card">
      <div className="card-header"><span className="card-title">Inventory Calendar — Sunset Kayak Tour</span><span className="text-sm text-muted">Week of Mar 17</span></div>
      <div className="card-body">
        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          {[['open','Available','var(--emerald)'],['mid','Filling Up','var(--amber)'],['high','Almost Full','var(--coral)'],['full','Sold Out','var(--gray-300)']].map(([k,l,c]) => (
            <div key={k} className="flex gap-2" style={{ alignItems: 'center', fontSize: 12, fontWeight: 500 }}>
              <div style={{ width: 12, height: 12, background: c, borderRadius: 3 }} />{l}
            </div>
          ))}
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ minWidth: 600 }}>
            <thead>
              <tr>
                <th>Time</th>
                {days.map(d => <th key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {times.map(t => (
                <tr key={t}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600 }}>{t}</td>
                  {days.map(d => {
                    const s = sampleData[`${d}-${t}`];
                    const colors = { open: 'var(--emerald-100)', mid: 'var(--amber-100)', high: 'var(--coral-100)', full: 'var(--gray-200)' };
                    const texts = { open: '#065f46', mid: '#92400e', high: '#991b1b', full: 'var(--gray-500)' };
                    const labels = { open: '✓ Open', mid: '~50%', high: '!85%', full: 'Full' };
                    return (
                      <td key={d} style={{ background: colors[s], color: texts[s], fontSize: 11, fontWeight: 700, textAlign: 'center', borderRadius: 4, cursor: 'pointer' }}>
                        {labels[s]}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StaffTab({ onToast }) {
  return (
    <>
      <div className="flex-between mb-4">
        <div />
        <button className="btn btn-primary" onClick={() => onToast("Invitation sent!")}>+ Invite Staff</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {STAFF_DATA.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="flex gap-2" style={{ alignItems: 'center' }}>
                      <div className="user-avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{u.name[0]}</div>
                      <span className="font-bold">{u.name}</span>
                    </div>
                  </td>
                  <td><span className="tag tag-blue">{u.role}</span></td>
                  <td className="text-muted">{u.email}</td>
                  <td className="text-sm text-muted">{u.lastLogin}</td>
                  <td><StatusBadge status={u.status} /></td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-ghost btn-sm" onClick={() => onToast(`Editing ${u.name}`)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => onToast(`${u.name} deactivated`)}>Deactivate</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function ReportsTab() {
  const revenueData = [
    { l: "Oct", v: 12400 }, { l: "Nov", v: 15800 }, { l: "Dec", v: 21200 }, { l: "Jan", v: 18900 },
    { l: "Feb", v: 22400 }, { l: "Mar", v: 19800, highlight: true }
  ];
  return (
    <>
      <div className="stats-grid">
        <Stat label="Monthly Revenue" value="$19,847" icon="📈" type="amber" change="11% vs last month" changeDir="up" />
        <Stat label="Bookings This Month" value="312" icon="📅" type="blue" change="8% vs last month" changeDir="up" />
        <Stat label="Avg Booking Value" value="$63.6" icon="💎" type="emerald" change="3% vs last month" changeDir="up" />
        <Stat label="Cancellation Rate" value="4.2%" icon="↩️" type="violet" change="0.5% vs last month" changeDir="down" />
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-header"><span className="card-title">Revenue by Month</span></div>
          <div className="card-body">
            <BarChart data={revenueData.map(d => ({ ...d, v: Math.round(d.v / 300) }))} />
            <div className="flex-between mt-2">
              {revenueData.map(d => <span key={d.l} style={{ fontSize: 10, color: 'var(--gray-500)', fontFamily: 'var(--font-mono)' }}>${(d.v/1000).toFixed(1)}k</span>)}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Sales by Product</span></div>
          <div className="card-body">
            {PRODUCTS_DATA.map(p => (
              <div key={p.id} className="avail-bar">
                <span className="avail-label">{p.emoji} {p.name.substring(0, 14)}...</span>
                <div className="avail-track">
                  <div className="avail-fill high" style={{ width: `${Math.random() * 60 + 30}%` }} />
                </div>
                <span className="avail-count" style={{ color: 'var(--navy)', fontWeight: 600 }}>${Math.round(Math.random() * 3000 + 1000)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card mt-4">
        <div className="card-header">
          <span className="card-title">End-of-Day Report — March 15, 2025</span>
          <button className="btn btn-secondary btn-sm">📥 Export CSV</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Booking</th><th>Guest</th><th>Product</th><th>Gross</th><th>Fee</th><th>Net</th><th>Status</th></tr></thead>
            <tbody>
              {BOOKINGS_DATA.slice(0,4).map(b => (
                <tr key={b.id}>
                  <td><span className="tag tag-blue">{b.id}</span></td>
                  <td>{b.guest}</td>
                  <td>{b.product}</td>
                  <td className="font-bold">${b.total}</td>
                  <td className="text-muted">${(b.total * 0.029 + 0.30).toFixed(2)}</td>
                  <td className="text-emerald font-bold">${(b.total * 0.971 - 0.30).toFixed(2)}</td>
                  <td><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function SettingsTab({ onToast }) {
  const [logo, setLogo] = useState("🏄");
  const [color, setColor] = useState("#f59e0b");
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [tab, setTab] = useState("branding");

  return (
    <>
      <div className="flex gap-2 mb-4">
        {["branding","notifications","billing","integrations","api"].map(t => (
          <button key={t} className={`btn btn-sm ${tab === t ? 'btn-navy' : 'btn-secondary'}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "branding" && (
        <div className="two-col">
          <div className="card">
            <div className="card-header"><span className="card-title">Brand Settings</span></div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input className="form-input" defaultValue="Adventure Co." />
              </div>
              <div className="form-group">
                <label className="form-label">Subdomain</label>
                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                  <input className="form-input" defaultValue="adventureco" style={{ flex: 1 }} />
                  <span className="text-muted text-sm">.platform.com</span>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Custom Domain</label>
                <input className="form-input" defaultValue="book.adventureco.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Primary Color</label>
                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                  <input type="color" value={color} onChange={e => setColor(e.target.value)} style={{ width: 40, height: 36, border: 'none', cursor: 'pointer', borderRadius: 6 }} />
                  <input className="form-input" value={color} onChange={e => setColor(e.target.value)} style={{ flex: 1, fontFamily: 'var(--font-mono)' }} />
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => onToast("Branding saved!")}>Save Changes</button>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Preview</span></div>
            <div className="card-body">
              <div style={{ background: 'var(--navy)', padding: 16, borderRadius: 8, marginBottom: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{logo}</div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: 16 }}>Adventure Co.</div>
                <div style={{ color: 'var(--navy-200)', fontSize: 12 }}>adventureco.platform.com</div>
              </div>
              <button className="btn btn-lg" style={{ background: color, color: 'var(--navy)', width: '100%', justifyContent: 'center' }}>Book Now</button>
            </div>
          </div>
        </div>
      )}

      {tab === "notifications" && (
        <div className="card" style={{ maxWidth: 600 }}>
          <div className="card-header"><span className="card-title">Notification Settings</span></div>
          <div className="card-body">
            {[
              ["Email Notifications", emailEnabled, setEmailEnabled],
              ["SMS Notifications", smsEnabled, setSmsEnabled],
            ].map(([label, val, setter]) => (
              <div key={label} className="flex-between" style={{ marginBottom: 16 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{label}</div>
                  <div className="text-sm text-muted">Send to guests via this channel</div>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={val} onChange={e => setter(e.target.checked)} />
                  <span className="slider" />
                </label>
              </div>
            ))}
            <div className="divider" />
            <div className="form-group">
              <label className="form-label">Reminder Email (days before)</label>
              <input className="form-input" type="number" defaultValue={2} min={1} max={30} />
            </div>
            <div className="form-group">
              <label className="form-label">Reply-To Email</label>
              <input className="form-input" type="email" defaultValue="hello@adventureco.com" />
            </div>
            <button className="btn btn-primary" onClick={() => onToast("Notification settings saved!")}>Save</button>
          </div>
        </div>
      )}

      {tab === "billing" && (
        <div className="card" style={{ maxWidth: 600 }}>
          <div className="card-header"><span className="card-title">Subscription</span><span className="badge badge-active">Pro Plan</span></div>
          <div className="card-body">
            <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--navy)', marginBottom: 4 }}>$299<span style={{ fontSize: 16, fontWeight: 400, color: 'var(--gray-500)' }}>/mo</span></div>
            <div className="text-muted mb-4" style={{ fontFamily: 'var(--font-body)' }}>Next billing date: April 1, 2025</div>
            <div className="divider" />
            {[["Bookings","Unlimited","✓"],["Products","Unlimited","✓"],["Staff Accounts","Unlimited","✓"],["OTA Channels","All","✓"],["API Access","Full","✓"],["White-label","Included","✓"]].map(([f, v, i]) => (
              <div key={f} className="flex-between" style={{ padding: '6px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <span style={{ fontSize: 13 }}>{f}</span>
                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{v}</span>
                  <span style={{ color: 'var(--emerald)' }}>{i}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "integrations" && (
        <div className="three-col">
          {[
            { name: "PayPal", desc: "Payment processing", icon: "💳", connected: true },
            { name: "SendGrid", desc: "Email notifications", icon: "📧", connected: true },
            { name: "Twilio", desc: "SMS & WhatsApp", icon: "💬", connected: true },
            { name: "GetYourGuide", desc: "OTA channel", icon: "🌍", connected: false },
            { name: "MyAllocator", desc: "Multi-channel sync", icon: "🔄", connected: false },
            { name: "Zapier", desc: "Workflow automation", icon: "⚡", connected: false },
          ].map(i => (
            <div className="card" key={i.name}>
              <div className="card-body" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{i.icon}</div>
                <div className="font-bold mb-4">{i.name}</div>
                <div className="text-sm text-muted mb-4">{i.desc}</div>
                <button className={`btn btn-sm ${i.connected ? 'btn-secondary' : 'btn-primary'}`} onClick={() => onToast(i.connected ? `${i.name} disconnected` : `${i.name} connected!`)}>
                  {i.connected ? '✓ Connected' : 'Connect'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "api" && (
        <div className="card" style={{ maxWidth: 700 }}>
          <div className="card-header"><span className="card-title">API Keys</span><button className="btn btn-primary btn-sm" onClick={() => onToast("API key generated!")}>+ Generate Key</button></div>
          <div className="card-body">
            {[
              { name: "Production Key", key: "pk_live_7f3a...9c4d", created: "Jan 15, 2025", last: "Today" },
              { name: "Test Key", key: "pk_test_2b8e...1a7f", created: "Jan 15, 2025", last: "Mar 10" },
            ].map(k => (
              <div key={k.name} style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <div className="flex-between mb-4">
                  <span className="font-bold">{k.name}</span>
                  <button className="btn btn-danger btn-sm" onClick={() => onToast("API key revoked")}>Revoke</button>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, background: 'var(--gray-100)', padding: '8px 12px', borderRadius: 6, color: 'var(--gray-700)' }}>{k.key}</div>
                <div className="text-xs text-muted mt-2">Created {k.created} · Last used {k.last}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// ============================================================
// STAFF PORTAL
// ============================================================
function StaffPortal({ onToast }) {
  const [tab, setTab] = useState("manifest");
  const [scanned, setScanned] = useState(null);
  const [scanning, setScanning] = useState(false);

  const todayBookings = BOOKINGS_DATA.filter(b => b.date === "2025-03-15");

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const b = BOOKINGS_DATA[Math.floor(Math.random() * BOOKINGS_DATA.length)];
      setScanned(b);
      setScanning(false);
      onToast(`✓ Checked in: ${b.guest}`);
    }, 2000);
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-title">Staff Portal</div>
        <div className="topbar-actions">
          <span className="text-sm text-muted">March 15, 2025</span>
          <button className="btn btn-primary btn-sm" onClick={() => setTab("newbooking")}>+ Quick Book</button>
        </div>
      </div>
      <div className="page">
        <div className="tabs">
          {[["manifest","📋 Today's Manifest"],["checkin","📱 Check-In Scanner"],["newbooking","➕ New Booking"]].map(([t, l]) => (
            <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{l}</div>
          ))}
        </div>

        {tab === "manifest" && (
          <>
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <Stat label="Bookings Today" value={todayBookings.length} icon="📅" type="blue" />
              <Stat label="Checked In" value={todayBookings.filter(b => b.status === 'checked-in').length} icon="✓" type="emerald" />
              <Stat label="Total Guests" value={todayBookings.reduce((s, b) => s + b.guests, 0)} icon="👥" type="amber" />
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Daily Manifest — March 15, 2025</span><button className="btn btn-secondary btn-sm">🖨️ Print</button></div>
              <div className="table-wrap">
                <table className="manifest-table">
                  <thead><tr><th>Time</th><th>Guest</th><th>Product</th><th>Guests</th><th>Notes</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {todayBookings.map(b => (
                      <tr key={b.id}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--navy)' }}>{b.time}</td>
                        <td className="font-bold">{b.guest}</td>
                        <td>{b.product}</td>
                        <td style={{ textAlign: 'center' }}>{b.guests}</td>
                        <td className="text-muted text-sm">—</td>
                        <td><StatusBadge status={b.status} /></td>
                        <td>
                          {b.status !== 'checked-in' && b.status !== 'cancelled' ? (
                            <button className="btn btn-primary checkin-btn" onClick={() => onToast(`${b.guest} checked in!`)}>✓ Check In</button>
                          ) : b.status === 'checked-in' ? (
                            <span style={{ color: 'var(--emerald)', fontWeight: 700, fontSize: 12 }}>✓ Done</span>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === "checkin" && (
          <div className="two-col">
            <div className="scanner-frame">
              <div style={{ color: 'var(--amber)', fontWeight: 700, fontSize: 16, marginBottom: 20 }}>QR Ticket Scanner</div>
              <div className="scanner-box">
                {scanning ? "⏳" : scanned ? "✅" : "📷"}
                {scanning && <div className="scanner-line" />}
              </div>
              {!scanning && !scanned && <div style={{ color: 'var(--navy-200)', fontSize: 13, marginBottom: 20 }}>Position QR code within frame</div>}
              {scanned && (
                <div style={{ background: 'var(--emerald)', borderRadius: 10, padding: 16, marginBottom: 16, textAlign: 'left' }}>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: 14, marginBottom: 4 }}>✓ Valid Ticket</div>
                  <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: 12 }}>{scanned.guest}</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 11 }}>{scanned.product} · {scanned.guests} guests</div>
                </div>
              )}
              <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={simulateScan} disabled={scanning}>
                {scanning ? "Scanning..." : "📷 Simulate Scan"}
              </button>
              {scanned && <button className="btn btn-ghost" style={{ color: 'var(--navy-200)', width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={() => setScanned(null)}>Scan Another</button>}
            </div>
            <div>
              <div className="card">
                <div className="card-header"><span className="card-title">Recently Scanned</span></div>
                <div className="card-body">
                  {[...BOOKINGS_DATA].slice(0, 4).map(b => (
                    <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--gray-100)' }}>
                      <div style={{ width: 32, height: 32, background: b.status === 'checked-in' ? 'var(--emerald-100)' : 'var(--gray-100)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                        {b.status === 'checked-in' ? '✓' : '○'}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{b.guest}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>{b.product}</div>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "newbooking" && (
          <div style={{ maxWidth: 600 }}>
            <div className="card">
              <div className="card-header"><span className="card-title">Quick Booking — Staff</span></div>
              <div className="card-body">
                <div className="form-group">
                  <label className="form-label">Guest Name *</label>
                  <input className="form-input" placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Guest Email</label>
                  <input className="form-input" type="email" placeholder="Optional" />
                </div>
                <div className="form-group">
                  <label className="form-label">Guest Phone</label>
                  <input className="form-input" type="tel" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="form-group">
                  <label className="form-label">Product *</label>
                  <select className="form-input form-select">
                    {PRODUCTS_DATA.map(p => <option key={p.id}>{p.emoji} {p.name}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Date *</label>
                    <input className="form-input" type="date" defaultValue="2025-03-15" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Number of Guests *</label>
                    <input className="form-input" type="number" defaultValue={1} min={1} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Method</label>
                  <select className="form-input form-select">
                    <option>Cash (collect on site)</option>
                    <option>Card (PayPal link to guest)</option>
                    <option>Complimentary</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Staff Notes</label>
                  <textarea className="form-input form-textarea" placeholder="Special requirements, notes..." />
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-primary btn-lg" onClick={() => onToast("Booking created!")}>Create Booking</button>
                  <button className="btn btn-secondary btn-lg">Clear Form</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ============================================================
// GUEST BOOKING PORTAL
// ============================================================
function GuestPortal({ onToast }) {
  const [view, setView] = useState("catalog");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDate, setSelectedDate] = useState("2025-03-15");
  const [guests, setGuests] = useState(2);

  const slots = [
    { time: "09:00", avail: 8, total: 12 },
    { time: "11:00", avail: 4, total: 12 },
    { time: "14:00", avail: 12, total: 12 },
    { time: "17:00", avail: 2, total: 12 },
    { time: "19:00", avail: 0, total: 12 },
  ];

  const selectProduct = (p) => { setSelectedProduct(p); setView("booking"); setStep(1); };

  if (view === "catalog") return (
    <div className="guest-shell">
      <nav className="guest-nav">
        <div className="brand-logo">
          <div className="brand-icon">🏄</div>
          <div><div className="brand-name" style={{ color: 'white' }}>Adventure Co.</div><div className="brand-sub">Book Experiences</div></div>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost" style={{ color: 'var(--navy-200)' }}>My Bookings</button>
          <button className="btn btn-primary">Sign In</button>
        </div>
      </nav>
      <div className="guest-hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: 'var(--amber)', fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 16 }}>Adventure Co. · Book Online</div>
          <h1 style={{ color: 'white', fontSize: 42, fontWeight: 800, letterSpacing: -1, marginBottom: 16, fontFamily: 'var(--font-display)' }}>Extraordinary<br />Experiences Await</h1>
          <p style={{ color: 'var(--navy-200)', fontSize: 16, fontFamily: 'var(--font-body)', fontStyle: 'italic', maxWidth: 500, margin: '0 auto 28px' }}>Book your adventure instantly — no phone calls, no waiting. Secure online booking 24/7.</p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            <input className="form-input" style={{ width: 200 }} placeholder="🔍 Search experiences" />
            <input className="form-input" type="date" style={{ width: 160 }} defaultValue="2025-03-15" />
            <button className="btn btn-primary btn-lg">Search</button>
          </div>
        </div>
      </div>
      <div className="guest-products">
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', marginBottom: 20, letterSpacing: -0.5 }}>Available Experiences</h2>
        <div className="products-grid">
          {PRODUCTS_DATA.map(p => (
            <div className="product-card" key={p.id} onClick={() => selectProduct(p)}>
              <div className="product-img" style={{ background: p.color }}>{p.emoji}</div>
              <div className="product-info">
                <div className="product-name">{p.name}</div>
                <div className="product-desc">{p.desc}</div>
                <div className="product-meta">
                  <span className="product-price">${p.price}</span>
                  <span className="product-type">{p.type.replace('_', ' ')}</span>
                </div>
                <div style={{ marginTop: 8, fontSize: 11, color: 'var(--gray-500)' }}>⏱ {p.duration} · 👥 Up to {p.capacity} guests</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (view === "booking") return (
    <div className="guest-shell">
      <nav className="guest-nav">
        <button className="btn btn-ghost" style={{ color: 'white' }} onClick={() => setView("catalog")}>← Back to Catalog</button>
        <div className="brand-logo"><div className="brand-icon">🏄</div><div className="brand-name" style={{ color: 'white' }}>Adventure Co.</div></div>
      </nav>
      <div className="booking-flow">
        <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{selectedProduct.emoji} {selectedProduct.name}</h2>
        <p style={{ color: 'var(--gray-500)', fontSize: 13, marginBottom: 24, fontFamily: 'var(--font-body)' }}>{selectedProduct.desc}</p>

        <div className="flow-steps" style={{ marginBottom: 28 }}>
          {[["1","Date & Time"], ["2","Your Details"], ["3","Payment"]].map(([n, l], i) => (
            <div key={n} className="flex" style={{ alignItems: 'center', flex: 1 }}>
              <div className="flow-step">
                <div className={`step-num ${step > i + 1 ? 'done' : step === i + 1 ? 'active' : 'future'}`}>{step > i + 1 ? '✓' : n}</div>
                <span className={`step-label ${step === i + 1 ? 'active' : ''}`}>{l}</span>
              </div>
              {i < 2 && <div className={`step-connector ${step > i + 1 ? 'done' : ''}`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="card">
            <div className="card-header"><span className="card-title">Select Date & Time</span></div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Number of Guests</label>
                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => setGuests(Math.max(1, guests - 1))}>−</button>
                  <span style={{ fontWeight: 700, fontSize: 18, minWidth: 32, textAlign: 'center' }}>{guests}</span>
                  <button className="btn btn-secondary btn-sm" onClick={() => setGuests(Math.min(selectedProduct.capacity, guests + 1))}>+</button>
                  <span className="text-sm text-muted">guests (max {selectedProduct.capacity})</span>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Available Time Slots</label>
                <div className="slots-grid">
                  {slots.map(s => (
                    <div key={s.time} className={`slot ${s.avail === 0 ? 'full' : selectedSlot === s.time ? 'selected' : ''}`} onClick={() => s.avail > 0 && setSelectedSlot(s.time)}>
                      <div className="slot-time">{s.time}</div>
                      <div className="slot-avail">{s.avail === 0 ? 'Full' : `${s.avail} left`}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} disabled={!selectedSlot} onClick={() => setStep(2)}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card">
            <div className="card-header"><span className="card-title">Your Details</span></div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group"><label className="form-label">First Name *</label><input className="form-input" placeholder="Jane" /></div>
                <div className="form-group"><label className="form-label">Last Name *</label><input className="form-input" placeholder="Smith" /></div>
              </div>
              <div className="form-group"><label className="form-label">Email *</label><input className="form-input" type="email" placeholder="jane@email.com" /></div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" type="tel" placeholder="+1 (555) 000-0000" /></div>
              <div className="form-group">
                <label className="form-label">Special Requirements</label>
                <textarea className="form-input form-textarea" placeholder="Dietary needs, accessibility requirements, etc." />
              </div>
              <div style={{ background: 'var(--amber-100)', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 12, color: 'var(--amber-600)', fontWeight: 500 }}>
                🔒 Your information is secure and will only be used for your booking
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary btn-lg" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={() => setStep(3)} style={{ flex: 1, justifyContent: 'center' }}>Continue to Payment →</button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <>
            <div className="checkout-summary mb-4">
              <div style={{ fontWeight: 700, marginBottom: 12, color: 'var(--amber)' }}>Booking Summary</div>
              <div className="summary-row"><span>{selectedProduct.name}</span><span></span></div>
              <div className="summary-row"><span>Date & Time</span><span>{selectedDate} · {selectedSlot}</span></div>
              <div className="summary-row"><span>Guests</span><span>{guests} people</span></div>
              <div className="summary-row"><span>Price per person</span><span>${selectedProduct.price}</span></div>
              <div className="summary-row"><span>Subtotal</span><span>${selectedProduct.price * guests}</span></div>
              <div className="summary-row"><span>Booking fee</span><span>${(selectedProduct.price * guests * 0.05).toFixed(2)}</span></div>
              <div className="summary-row"><span>Total</span><span>${(selectedProduct.price * guests * 1.05).toFixed(2)}</span></div>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Payment</span><span className="tag tag-blue">Secured by PayPal</span></div>
              <div className="card-body">
                <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                  {["💳 Credit Card","🏦 PayPal","📱 Apple Pay","🤖 Google Pay"].map(m => (
                    <button key={m} className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center', fontSize: 10 }}>{m}</button>
                  ))}
                </div>
                <div className="form-group"><label className="form-label">Card Number</label><input className="form-input" placeholder="4242 4242 4242 4242" style={{ fontFamily: 'var(--font-mono)' }} /></div>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Expiry</label><input className="form-input" placeholder="MM/YY" style={{ fontFamily: 'var(--font-mono)' }} /></div>
                  <div className="form-group"><label className="form-label">CVC</label><input className="form-input" placeholder="123" style={{ fontFamily: 'var(--font-mono)' }} /></div>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-secondary btn-lg" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn btn-primary btn-lg" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { onToast("🎉 Booking confirmed! Check your email."); setView("confirmation"); }}>
                    💳 Pay ${(selectedProduct.price * guests * 1.05).toFixed(2)}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  if (view === "confirmation") return (
    <div className="guest-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--gray-50)' }}>
      <div style={{ textAlign: 'center', maxWidth: 420, padding: 40 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>Booking Confirmed!</h2>
        <p style={{ color: 'var(--gray-500)', fontFamily: 'var(--font-body)', marginBottom: 24 }}>Your adventure is booked. A confirmation email with your QR ticket has been sent.</p>
        <div className="card" style={{ textAlign: 'left', marginBottom: 24 }}>
          <div className="card-body">
            <div style={{ textAlign: 'center', padding: '20px 0', background: 'var(--navy)', borderRadius: 8, marginBottom: 16 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>QR</div>
              <div style={{ color: 'var(--amber)', fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700 }}>BK-{Math.floor(Math.random() * 900 + 100)}</div>
              <div style={{ color: 'var(--navy-200)', fontSize: 11 }}>Show this at check-in</div>
            </div>
            <div className="summary-row" style={{ border: 'none', borderBottom: '1px solid var(--gray-100)', color: 'var(--gray-700)', fontSize: 13 }}><span>Product</span><span className="font-bold">{selectedProduct?.name}</span></div>
            <div className="summary-row" style={{ border: 'none', borderBottom: '1px solid var(--gray-100)', color: 'var(--gray-700)', fontSize: 13 }}><span>Date</span><span>{selectedDate}</span></div>
            <div className="summary-row" style={{ border: 'none', color: 'var(--gray-700)', fontSize: 13 }}><span>Guests</span><span>{guests}</span></div>
          </div>
        </div>
        <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setView("catalog")}>← Back to Catalog</button>
      </div>
    </div>
  );
}

// ============================================================
// SUPERADMIN PORTAL
// ============================================================
function SuperadminPortal({ onToast }) {
  const [tab, setTab] = useState("tenants");
  const [selectedTenant, setSelectedTenant] = useState(null);

  const totalMRR = TENANTS_DATA.reduce((s, t) => s + t.mrr, 0);

  return (
    <>
      <div className="topbar">
        <div className="topbar-title">⚡ Superadmin — Platform Control</div>
        <div className="topbar-actions">
          <div className="health-indicator">
            <div className="health-dot ok" />
            <span className="text-sm text-muted">All systems operational</span>
          </div>
        </div>
      </div>
      <div className="page">
        <div className="tabs">
          {["tenants","billing","system","flags"].map(t => (
            <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </div>
          ))}
        </div>

        {tab === "tenants" && !selectedTenant && (
          <>
            <div className="stats-grid">
              <Stat label="Active Tenants" value={TENANTS_DATA.filter(t => t.status === 'active').length} icon="🏢" type="blue" />
              <Stat label="Monthly MRR" value={`$${totalMRR}`} icon="💰" type="amber" change="12% vs last month" changeDir="up" />
              <Stat label="Total Bookings" value={TENANTS_DATA.reduce((s, t) => s + t.bookings, 0).toLocaleString()} icon="📅" type="emerald" />
              <Stat label="At-Risk Accounts" value={TENANTS_DATA.filter(t => t.status === 'past-due' || t.status === 'trial').length} icon="⚠️" type="violet" />
            </div>
            <div className="card">
              <div className="card-header">
                <span className="card-title">All Tenants</span>
                <button className="btn btn-primary btn-sm" onClick={() => onToast("Tenant provisioned!")}>+ Provision Tenant</button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Tenant</th><th>Subdomain</th><th>Plan</th><th>Bookings</th><th>MRR</th><th>Users</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {TENANTS_DATA.map(t => (
                      <tr key={t.id} className="tenant-row" onClick={() => setSelectedTenant(t)}>
                        <td className="font-bold">{t.name}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{t.subdomain}.platform.com</td>
                        <td><span className={`tag ${t.plan === 'Pro' ? 'tag-amber' : t.plan === 'Growth' ? 'tag-blue' : 'tag-green'}`}>{t.plan}</span></td>
                        <td>{t.bookings.toLocaleString()}</td>
                        <td className="font-bold text-amber">${t.mrr}/mo</td>
                        <td>{t.users}</td>
                        <td><StatusBadge status={t.status} /></td>
                        <td onClick={e => e.stopPropagation()}>
                          <div className="flex gap-2">
                            <button className="btn btn-ghost btn-sm" onClick={() => setSelectedTenant(t)}>View →</button>
                            <button className="btn btn-danger btn-sm" onClick={() => onToast(`${t.name} suspended`)}>Suspend</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === "tenants" && selectedTenant && (
          <div>
            <button className="btn btn-secondary mb-4" onClick={() => setSelectedTenant(null)}>← All Tenants</button>
            <div className="two-col">
              <div className="card">
                <div className="card-header"><span className="card-title">{selectedTenant.name}</span><StatusBadge status={selectedTenant.status} /></div>
                <div className="card-body">
                  {[
                    ["Tenant ID", selectedTenant.id],
                    ["Subdomain", `${selectedTenant.subdomain}.platform.com`],
                    ["Plan", selectedTenant.plan],
                    ["MRR", `$${selectedTenant.mrr}/mo`],
                    ["Total Bookings", selectedTenant.bookings],
                    ["Staff Users", selectedTenant.users],
                    ["Member Since", selectedTenant.created],
                  ].map(([k, v]) => (
                    <div key={k} className="flex-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--gray-100)' }}>
                      <span className="text-sm text-muted">{k}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, fontFamily: k === 'Subdomain' ? 'var(--font-mono)' : 'inherit', fontSize: k === 'Subdomain' ? 11 : 13 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="card mb-4">
                  <div className="card-header"><span className="card-title">Admin Actions</span></div>
                  <div className="card-body">
                    <div className="flex" style={{ flexDirection: 'column', gap: 8 }}>
                      <button className="btn btn-secondary" onClick={() => onToast("Impersonating tenant...")}>👤 Impersonate Admin</button>
                      <button className="btn btn-secondary" onClick={() => onToast("Plan upgraded!")}>⬆️ Upgrade Plan</button>
                      <button className="btn btn-secondary" onClick={() => onToast("Trial extended by 7 days")}>⏱ Extend Trial</button>
                      <button className="btn btn-secondary" onClick={() => onToast("Password reset sent")}>🔑 Reset Admin Password</button>
                      <button className="btn btn-danger" onClick={() => { setSelectedTenant(null); onToast("Tenant suspended"); }}>🚫 Suspend Tenant</button>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-header"><span className="card-title">Feature Flag Overrides</span></div>
                  <div className="card-body">
                    {[["API Access","api_access",true],["Custom Domain","custom_domain",true],["OTA Channels","ota_channels",true],["BNPL Payments","bnpl",false],["WhatsApp Notifications","whatsapp",false]].map(([l, k, def]) => {
                      const [on, setOn] = useState(def);
                      return (
                        <div key={k} className="flex-between" style={{ marginBottom: 12 }}>
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>{l}</div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gray-500)' }}>{k}</div>
                          </div>
                          <label className="switch">
                            <input type="checkbox" checked={on} onChange={e => { setOn(e.target.checked); onToast(`${l} ${e.target.checked ? 'enabled' : 'disabled'}`); }} />
                            <span className="slider" />
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "billing" && (
          <>
            <div className="stats-grid">
              <Stat label="Total MRR" value={`$${totalMRR}`} icon="💰" type="amber" change="12% MoM" changeDir="up" />
              <Stat label="Annual Run Rate" value={`$${totalMRR * 12}`} icon="📈" type="blue" />
              <Stat label="Paying Tenants" value={TENANTS_DATA.filter(t => t.status === 'active').length} icon="✓" type="emerald" />
              <Stat label="Churn Risk" value="1" icon="⚠️" type="violet" />
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Billing Overview</span></div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Tenant</th><th>Plan</th><th>MRR</th><th>Next Billing</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {TENANTS_DATA.map(t => (
                      <tr key={t.id}>
                        <td className="font-bold">{t.name}</td>
                        <td><span className="tag tag-amber">{t.plan}</span></td>
                        <td className="font-bold text-amber">${t.mrr}/mo</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{t.status === 'trial' ? 'Trial — ends Mar 30' : 'Apr 1, 2025'}</td>
                        <td><StatusBadge status={t.status} /></td>
                        <td>
                          {t.status === 'past-due' && <button className="btn btn-danger btn-sm" onClick={() => onToast("Retry payment sent")}>Retry Payment</button>}
                          {t.status === 'trial' && <button className="btn btn-primary btn-sm" onClick={() => onToast("Upgrade email sent")}>Send Upgrade</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === "system" && (
          <>
            <div className="three-col">
              {[
                { name: "API Service", status: "ok", uptime: "99.97%", latency: "48ms", requests: "12.4k/hr" },
                { name: "Worker Service", status: "ok", uptime: "99.95%", queued: "3 jobs", processed: "1,847 today" },
                { name: "PostgreSQL", status: "ok", uptime: "99.99%", connections: "18/100", size: "2.4 GB" },
                { name: "Redis", status: "ok", uptime: "99.98%", memory: "124 MB", hit_rate: "94%" },
                { name: "SendGrid", status: "ok", uptime: "N/A", sent: "234 today", bounced: "2" },
                { name: "PayPal API", status: "warn", uptime: "N/A", note: "Minor latency spike detected", resolved: "Monitoring" },
              ].map(s => (
                <div className="card" key={s.name}>
                  <div className="card-body">
                    <div className="flex-between mb-4">
                      <span className="font-bold" style={{ fontSize: 14 }}>{s.name}</span>
                      <div className="health-indicator">
                        <div className={`health-dot ${s.status}`} />
                        <span style={{ fontSize: 11, fontWeight: 600, color: s.status === 'ok' ? 'var(--emerald)' : 'var(--amber)' }}>{s.status.toUpperCase()}</span>
                      </div>
                    </div>
                    {Object.entries(s).filter(([k]) => !['name','status'].includes(k)).map(([k, v]) => (
                      <div key={k} className="flex-between" style={{ padding: '3px 0', fontSize: 11 }}>
                        <span className="text-muted" style={{ textTransform: 'capitalize' }}>{k.replace('_', ' ')}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "flags" && (
          <div className="card" style={{ maxWidth: 700 }}>
            <div className="card-header"><span className="card-title">Global Platform Feature Flags</span></div>
            <div className="card-body">
              {[
                ["Maintenance Mode", "Redirect all traffic to maintenance page", false],
                ["New Booking Flow (v2)", "Enable redesigned 3-step checkout for all tenants", true],
                ["WhatsApp Notifications", "Enable WhatsApp as notification channel globally", true],
                ["AI Pricing Suggestions", "Beta: ML-powered dynamic pricing recommendations", false],
                ["Multi-Currency (Beta)", "Guest-facing multi-currency display", true],
                ["BNPL Payments", "Buy-now-pay-later installment plans", false],
                ["OTA Channel Sync", "Automatic two-way OTA synchronisation", true],
              ].map(([name, desc, def]) => {
                const [on, setOn] = useState(def);
                return (
                  <div key={name} className="flex-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--gray-100)' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{name}</div>
                      <div className="text-xs text-muted">{desc}</div>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={on} onChange={e => { setOn(e.target.checked); onToast(`${name} ${e.target.checked ? 'enabled' : 'disabled'} globally`); }} />
                      <span className="slider" />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ============================================================
// EMBEDDABLE WIDGET PORTAL
// ============================================================
function WidgetPortal({ onToast }) {
  const [selSlot, setSelSlot] = useState(null);
  const [widgetStep, setWidgetStep] = useState("slots");
  const [embedMode, setEmbedMode] = useState("single");

  const miniSlots = ["09:00","11:00","14:00","17:00"];
  const [availMap] = useState({ "09:00": 4, "11:00": 8, "14:00": 12, "17:00": 2 });

  return (
    <>
      <div className="topbar">
        <div className="topbar-title">Embeddable Widget</div>
        <div className="topbar-actions">
          <button className="btn btn-secondary btn-sm" onClick={() => setEmbedMode(embedMode === 'single' ? 'catalog' : 'single')}>
            Switch to {embedMode === 'single' ? 'Catalog' : 'Single Product'} Widget
          </button>
        </div>
      </div>
      <div className="page">
        <div className="two-col">
          <div>
            <div className="card mb-4">
              <div className="card-header"><span className="card-title">Widget Preview</span><span className="tag tag-amber">{embedMode === 'single' ? 'Product Widget' : 'Catalog Widget'}</span></div>
              <div className="card-body" style={{ background: 'var(--gray-100)', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="widget-shell">
                  <div className="widget-header">
                    <div className="flex gap-2" style={{ alignItems: 'center' }}>
                      <div style={{ fontSize: 20 }}>🚣</div>
                      <div>
                        <div style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>Sunset Kayak Tour</div>
                        <div style={{ color: 'var(--navy-200)', fontSize: 10 }}>adventureco.platform.com</div>
                      </div>
                    </div>
                  </div>
                  <div className="widget-body">
                    {widgetStep === "slots" && (
                      <>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>Select a Time Slot</div>
                        <div style={{ fontSize: 12, marginBottom: 8, color: 'var(--gray-700)' }}>📅 Sat, March 15, 2025</div>
                        <div className="mini-slots">
                          {miniSlots.map(s => (
                            <div key={s} className={`mini-slot ${selSlot === s ? 'sel' : ''}`} onClick={() => setSelSlot(s)}>
                              {s}
                              <div style={{ fontSize: 9, color: selSlot === s ? 'var(--navy)' : 'var(--gray-500)', marginTop: 1 }}>{availMap[s]} left</div>
                            </div>
                          ))}
                        </div>
                        <div style={{ margin: '12px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--amber-600)' }}>$99</span>
                          <span style={{ fontSize: 11, color: 'var(--gray-500)' }}>per person</span>
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 12 }} disabled={!selSlot} onClick={() => { setWidgetStep("confirm"); onToast("Opening checkout..."); }}>
                          {selSlot ? `Book ${selSlot} →` : "Select a Time"}
                        </button>
                      </>
                    )}
                    {widgetStep === "confirm" && (
                      <div style={{ textAlign: 'center', padding: '12px 0' }}>
                        <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy)', marginBottom: 4 }}>Almost there!</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-500)', marginBottom: 12 }}>Complete checkout on our secure page</div>
                        <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Open Checkout →</button>
                        <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} onClick={() => { setWidgetStep("slots"); setSelSlot(null); }}>← Change Time</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="card mb-4">
              <div className="card-header"><span className="card-title">Embed Code</span></div>
              <div className="card-body">
                <div style={{ background: 'var(--navy)', borderRadius: 8, padding: 16, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--navy-200)', lineHeight: 1.7, overflowX: 'auto' }}>
                  <span style={{ color: 'var(--amber-300)' }}>&lt;!-- Paste before closing &lt;/body&gt; --&gt;</span>{'\n'}
                  <span style={{ color: 'var(--navy-200)' }}>&lt;</span>
                  <span style={{ color: '#93c5fd' }}>script</span>
                  <span style={{ color: 'var(--navy-200)' }}>&gt;</span>{'\n'}
                  {'  '}<span style={{ color: '#93c5fd' }}>window</span>.reservePlatform = {'{'}{'\n'}
                  {'    '}tenantKey: <span style={{ color: '#86efac' }}>"adventureco"</span>,{'\n'}
                  {'    '}productId: <span style={{ color: '#86efac' }}>"P1"</span>,{'\n'}
                  {'    '}primaryColor: <span style={{ color: '#86efac' }}>"#f59e0b"</span>{'\n'}
                  {'  '}{'}'};{'\n'}
                  <span style={{ color: 'var(--navy-200)' }}>&lt;/</span>
                  <span style={{ color: '#93c5fd' }}>script</span>
                  <span style={{ color: 'var(--navy-200)' }}>&gt;</span>{'\n'}
                  <span style={{ color: 'var(--navy-200)' }}>&lt;</span>
                  <span style={{ color: '#93c5fd' }}>script</span>{' '}
                  <span style={{ color: '#fbbf24' }}>src</span>=
                  <span style={{ color: '#86efac' }}>"https://cdn.platform.com/widget.js"</span>
                  <span style={{ color: 'var(--navy-200)' }}>&gt;&lt;/</span>
                  <span style={{ color: '#93c5fd' }}>script</span>
                  <span style={{ color: 'var(--navy-200)' }}>&gt;</span>
                </div>
                <button className="btn btn-secondary btn-sm mt-3" onClick={() => onToast("Copied to clipboard!")}>📋 Copy Code</button>
              </div>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Widget Configuration</span></div>
              <div className="card-body">
                <div className="form-group">
                  <label className="form-label">Product</label>
                  <select className="form-input form-select">
                    {PRODUCTS_DATA.map(p => <option key={p.id}>{p.emoji} {p.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Allowed Domain</label>
                  <input className="form-input" placeholder="https://yourwebsite.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Language</label>
                  <select className="form-input form-select">
                    <option>English</option><option>Spanish</option><option>French</option><option>German</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Currency</label>
                  <select className="form-input form-select">
                    <option>USD ($)</option><option>EUR (€)</option><option>GBP (£)</option><option>AUD (A$)</option>
                  </select>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => onToast("Widget config saved!")}>Save Config</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============================================================
// ROOT APP
// ============================================================
const PORTALS = [
  { id: "admin", label: "Admin", icon: "🏢", nav: [
    { section: "Main", items: [{ icon: "📊", label: "Dashboard", page: "dashboard" }, { icon: "📅", label: "Bookings", page: "bookings", badge: "18" }, { icon: "🎟️", label: "Products", page: "products" }] },
    { section: "Operations", items: [{ icon: "📦", label: "Inventory", page: "inventory" }, { icon: "👥", label: "Staff", page: "staff" }, { icon: "📈", label: "Reports", page: "reports" }] },
    { section: "Config", items: [{ icon: "⚙️", label: "Settings", page: "settings" }] },
  ]},
  { id: "staff", label: "Staff", icon: "👤", nav: [
    { section: "Daily", items: [{ icon: "📋", label: "Manifest", page: "manifest" }, { icon: "📱", label: "Check-In", page: "checkin" }, { icon: "➕", label: "New Booking", page: "newbooking" }] },
  ]},
  { id: "guest", label: "Guest Portal", icon: "🌐", nav: [] },
  { id: "superadmin", label: "Superadmin", icon: "⚡", nav: [
    { section: "Platform", items: [{ icon: "🏢", label: "Tenants", page: "tenants" }, { icon: "💳", label: "Billing", page: "billing" }, { icon: "💻", label: "System", page: "system" }, { icon: "🚩", label: "Feature Flags", page: "flags" }] },
  ]},
  { id: "widget", label: "Widget", icon: "🔲", nav: [] },
];

export default function App() {
  const [portal, setPortal] = useState("admin");
  const [toast, setToast] = useState(null);
  const showToast = (msg) => { setToast(msg); };

  const currentPortal = PORTALS.find(p => p.id === portal);

  const renderPortal = () => {
    const props = { onToast: showToast };
    if (portal === "admin") return <AdminPortal {...props} />;
    if (portal === "staff") return <StaffPortal {...props} />;
    if (portal === "superadmin") return <SuperadminPortal {...props} />;
    if (portal === "widget") return <WidgetPortal {...props} />;
    if (portal === "guest") return <GuestPortal {...props} />;
  };

  const isFullscreen = portal === "guest";

  if (isFullscreen) return (
    <div>
      <style>{css}</style>
      {renderPortal()}
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
      <div style={{ position: 'fixed', bottom: 20, left: 20, display: 'flex', gap: 6, zIndex: 9999, background: 'rgba(13,27,42,0.9)', padding: '8px 12px', borderRadius: 10 }}>
        {PORTALS.map(p => (
          <button key={p.id} className={`portal-btn ${portal === p.id ? 'active' : ''}`} onClick={() => setPortal(p.id)}>{p.icon} {p.label}</button>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <style>{css}</style>
      <div className="app-shell">
        <div className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-logo">
              <div className="brand-icon">🏄</div>
              <div>
                <div className="brand-name">ReserveOS</div>
                <div className="brand-sub">{portal === "superadmin" ? "Platform Admin" : portal === "staff" ? "Staff View" : portal === "widget" ? "Widget Builder" : "Tenant Admin"}</div>
              </div>
            </div>
          </div>
          <div className="sidebar-nav">
            {currentPortal?.nav?.map(section => (
              <div key={section.section}>
                <div className="nav-section-label">{section.section}</div>
                {section.items.map(item => (
                  <div key={item.page} className="nav-item">
                    <span className="nav-icon">{item.icon}</span>
                    {item.label}
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="portal-switcher">
            {PORTALS.map(p => (
              <button key={p.id} className={`portal-btn ${portal === p.id ? 'active' : ''}`} onClick={() => setPortal(p.id)}>{p.icon} {p.label}</button>
            ))}
          </div>
          <div className="sidebar-footer">
            <div className="user-chip">
              <div className="user-avatar">{portal === "superadmin" ? "SA" : portal === "staff" ? "ZH" : "ER"}</div>
              <div className="user-info">
                <div className="user-name">{portal === "superadmin" ? "Super Admin" : portal === "staff" ? "Zoe Hoffman" : "Emma Rodriguez"}</div>
                <div className="user-role">{portal === "superadmin" ? "Platform Operator" : portal === "staff" ? "Staff" : "Tenant Admin"}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-content">
          {renderPortal()}
        </div>
      </div>
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
