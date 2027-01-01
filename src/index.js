const APP_HTML = String.raw`<!doctype html>
<html lang="sw">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#071b2b"><meta name="description" content="MUHIBU – EAM-WIFI Hotspot na usimamizi wa vocha."><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="MUHIBU"><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icon.svg"><title>MUHIBU – EAM-WIFI</title>
<style>
:root{color-scheme:dark;font-family:Inter,system-ui,Arial,sans-serif;background:#071b2b;color:#edf6ff}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 80% 0%,#123d55 0,transparent 38%),#071b2b;min-height:100vh}
main{max-width:none;width:100%;margin:0;padding:26px clamp(12px,2vw,32px) 60px}.brand{display:flex;align-items:center;gap:12px;margin:10px 0 28px}.mark{width:46px;height:46px;border-radius:14px;background:#13b8a6;color:#042b31;display:grid;place-items:center;font-weight:900;font-size:20px}.brand h1{font-size:22px;margin:0}.brand p{margin:3px 0 0;color:#a9c1d1;font-size:13px}
.hero{padding:26px 0 18px}.hero h2{font-size:clamp(28px,6vw,42px);line-height:1.08;margin:0 0 12px}.hero p{color:#b8ccda;max-width:640px;line-height:1.6;margin:0}
.panel{background:#102b3d;border:1px solid #24475b;border-radius:18px;padding:20px;margin:18px 0;box-shadow:0 16px 45px #0002}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.field{display:grid;gap:7px;margin:12px 0}.field label{font-size:13px;color:#b8ccda}.field input,.field select{width:100%;padding:13px 14px;border-radius:11px;border:1px solid #35566a;background:#081f30;color:white;font-size:15px;outline:none}.field input:focus{border-color:#16c5b3}.password-row{display:flex;gap:8px}.password-row input{flex:1;min-width:0}#togglePassword{white-space:nowrap;padding:10px 14px}#dashboard{display:grid;grid-template-columns:250px minmax(0,1fr);gap:18px;align-items:start;width:100%}.dashboard-header{grid-column:1/-1;margin:0}.dashboard-sidebar{grid-column:1;grid-row:2;position:sticky;top:14px;align-self:start;max-height:calc(100vh - 28px);overflow:auto;padding:14px;background:#102b3d;border:1px solid #24475b;border-radius:16px}.dashboard-nav{display:flex;flex-direction:column;gap:8px;padding:0;background:transparent}.dashboard-nav button{width:100%;flex:0 0 auto;padding:12px;text-align:left;line-height:1.35;white-space:normal}.dashboard-nav button.active{background:#e6fbf7;color:#062b31}.dashboard-content{grid-column:2;grid-row:2;min-width:0}.dashboard-content>.panel{margin:0 0 18px}.dashboard-content>.panel:last-child{margin-bottom:0}#sidebarToggle{display:inline-flex;align-items:center;gap:7px}#dashboard.sidebar-collapsed{grid-template-columns:76px minmax(0,1fr)}#dashboard.sidebar-collapsed .dashboard-sidebar{padding:8px}#dashboard.sidebar-collapsed .dashboard-nav button{text-align:center;padding:12px 4px;font-size:0}#dashboard.sidebar-collapsed .dashboard-nav button:before{content:attr(data-short);font-size:16px;font-weight:900}@media(max-width:760px){#dashboard{grid-template-columns:minmax(0,1fr);gap:12px}.dashboard-header{grid-column:1}.dashboard-content{grid-column:1;grid-row:2}.dashboard-sidebar{position:fixed;z-index:80;top:84px;bottom:12px;left:12px;width:min(290px,calc(100vw - 24px));max-height:none;transform:translateX(calc(-100% - 24px));transition:transform .2s ease;box-shadow:0 18px 50px #0008}.dashboard-sidebar .dashboard-nav{max-height:100%;overflow:auto}#dashboard.sidebar-open .dashboard-sidebar{transform:translateX(0)}#sidebarToggle{display:inline-flex;align-items:center;gap:7px}#dashboard.sidebar-collapsed{grid-template-columns:minmax(0,1fr)}main{padding-left:12px;padding-right:12px}}
button{border:0;border-radius:11px;background:#16b8a8;color:#05252b;font-weight:800;padding:13px 17px;font-size:14px;cursor:pointer}button.secondary{background:#24485b;color:#edf6ff}button:disabled{opacity:.55;cursor:wait}.actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:14px}.muted{color:#a9c1d1;font-size:13px}.notice{padding:12px 14px;border-radius:10px;background:#183e50;color:#d9f7f3;margin:12px 0;display:none;line-height:1.5}.notice.error{background:#512d37;color:#ffe0e5}.tabs{display:flex;gap:8px;margin:12px 0 20px}.tabs button{flex:1}.tabs button.active{background:#e6fbf7;color:#062b31}
.card{background:#0a2233;border:1px solid #2b4d60;border-radius:14px;padding:15px}.card h3{margin:0 0 7px;font-size:16px}.price{font-size:24px;font-weight:850;color:#62e0d1}.status{display:inline-block;border-radius:30px;padding:5px 9px;background:#29495a;color:#d5eaf3;font-size:12px}
.voucher-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;margin:16px 0}
.voucher-stat{background:#0a2233;border:1px solid #2b4d60;border-radius:13px;padding:13px}
.voucher-stat strong{display:block;font-size:25px;line-height:1.2;color:#62e0d1}
.voucher-stat span{display:block;font-size:12px;color:#a9c1d1;margin-top:5px}
.voucher-groups{display:grid;gap:12px;margin-top:14px}
.voucher-group{background:#0a2233;border:1px solid #2b4d60;border-radius:15px;padding:15px}
.voucher-group-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.voucher-group-head h3{margin:0 0 5px;font-size:17px}
.voucher-group-counts{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
.voucher-count{font-size:12px;padding:5px 8px;border-radius:20px;background:#18394c;color:#d7eaf3}
.voucher-count.good{background:#17483f;color:#b8f5df}
.voucher-count.warn{background:#55451f;color:#ffe6a6}
.voucher-stat-button{display:flex;flex-direction:column;align-items:flex-start;gap:5px;text-align:left;background:#0a2233;border:1px solid #2b4d60;border-radius:13px;padding:13px;color:#edf6ff;min-width:0}
.voucher-stat-button strong{font-size:25px;line-height:1.2;color:#62e0d1}
.voucher-stat-button span{font-size:12px;color:#a9c1d1}
.voucher-stat-button.active,.voucher-count-button.active{border-color:#16c5b3;background:#17483f;color:#b8f5df}
.voucher-count-button{font-size:12px;padding:7px 10px;border-radius:20px;background:#18394c;color:#d7eaf3;border:1px solid #35566a}
.voucher-count-button:disabled{opacity:.4;cursor:not-allowed}
.voucher-filter-hint{grid-column:1/-1;margin:8px 0}
.voucher-items{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:14px}
.voucher-items[hidden]{display:none!important}
.voucher-group button{padding:10px 13px}
.voucher-group .price{font-size:20px}
header.row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}h2.section{font-size:20px;margin:0 0 14px}.hidden{display:none!important}
@media(max-width:520px){main{padding:18px 13px 40px}.panel{padding:16px}.hero{padding-top:10px}}

/* Full-screen dashboard layout: keep the application flush to the viewport. */
html,body{width:100%;min-width:0;min-height:100%;overflow-x:hidden}
body{min-height:100vh}
body>main{display:block;width:100%;max-width:none;min-width:0;margin:0;padding:14px 14px 32px}
#dashboard{width:100%;max-width:none;min-width:0;min-height:calc(100vh - 150px);grid-template-columns:250px minmax(0,1fr);gap:14px}
.dashboard-header,.dashboard-sidebar,.dashboard-content{min-width:0;max-width:none}
.dashboard-content{width:100%;min-height:calc(100vh - 190px)}
.dashboard-content>.panel{width:100%;max-width:none}
@media(max-width:760px){
 body>main{padding:10px 10px 24px}
 #dashboard{width:100%;min-height:calc(100vh - 130px);grid-template-columns:minmax(0,1fr)}
 .dashboard-content{width:100%;min-height:calc(100vh - 160px)}
}


/* DashCode-inspired navy dashboard with vivid, readable accent colors. */
:root{color-scheme:dark;background:#0f172a;color:#e8eef9}
html,body{background:#0f172a!important;color:#e8eef9}
body{background:radial-gradient(ellipse at 80% -10%,#263b63 0,transparent 42%),#0f172a!important}
body>main{padding:0 14px 28px!important}
.brand{position:sticky;top:0;z-index:90;margin:0 -14px 18px!important;padding:12px 18px;background:rgba(30,41,59,.97);border-bottom:1px solid #334155;box-shadow:0 8px 24px #02061755;backdrop-filter:blur(14px)}
.mark{background:linear-gradient(135deg,#22d3ee,#6366f1)!important;color:#071426!important;box-shadow:0 5px 18px #22d3ee33}
.brand h1{letter-spacing:.04em}.brand p{color:#aab8d0!important}
body:has(#dashboard:not(.hidden)) .hero{display:none}
#dashboard{gap:14px!important;min-height:calc(100vh - 82px)!important}
.dashboard-header{background:#1e293b!important;border:1px solid #334155!important;border-radius:12px!important;padding:14px 18px!important;box-shadow:0 8px 25px #02061735!important}
.dashboard-header strong{color:#f8fafc}
.dashboard-sidebar{background:#1e293b!important;border:1px solid #334155!important;border-radius:12px!important;padding:12px!important;box-shadow:0 8px 25px #02061735}
.dashboard-sidebar:before{content:"MENU";display:block;color:#8292ad;font-size:10px;font-weight:800;letter-spacing:.14em;padding:5px 10px 12px}
.dashboard-nav{gap:5px!important}
.dashboard-nav button{background:transparent!important;color:#c4d0e3!important;border:1px solid transparent!important;border-radius:8px!important;padding:11px 12px!important;font-weight:600!important;font-size:13px!important;transition:background .16s,border-color .16s,transform .16s}
.dashboard-nav button:hover{background:#293951!important;border-color:#3b4b65!important;transform:translateX(2px)}
.dashboard-nav button.active{background:linear-gradient(100deg,#0ea5e9,#6366f1)!important;color:#fff!important;border-color:transparent!important;box-shadow:0 5px 16px #2563eb44}
.dashboard-content{padding:0!important}
.dashboard-content>.panel,.panel{background:#1e293b!important;border:1px solid #334155!important;border-radius:12px!important;color:#e8eef9;box-shadow:0 8px 25px #0206172e!important}
.dashboard-content>.panel{padding:18px!important;margin-bottom:14px!important}
.dashboard-content>.panel>header{padding-bottom:12px;border-bottom:1px solid #334155;margin-bottom:14px}
h2.section,.dashboard-content h2{color:#f1f5f9!important;font-weight:700;letter-spacing:-.02em}
.muted,.field label{color:#a9b8ce!important}
.card,.voucher-stat,.voucher-group,.voucher-stat-button{background:#111e33!important;border-color:#34445e!important;color:#e8eef9}
.voucher-stat strong,.voucher-stat-button strong,.price{color:#22d3ee!important}
.voucher-stat:nth-child(4n+1){border-top:3px solid #3b82f6!important}
.voucher-stat:nth-child(4n+2){border-top:3px solid #06b6d4!important}
.voucher-stat:nth-child(4n+3){border-top:3px solid #f97316!important}
.voucher-stat:nth-child(4n){border-top:3px solid #8b5cf6!important}
.voucher-stat-button:nth-child(4n+1){border-left:3px solid #3b82f6!important}
.voucher-stat-button:nth-child(4n+2){border-left:3px solid #06b6d4!important}
.voucher-stat-button:nth-child(4n+3){border-left:3px solid #f97316!important}
.voucher-stat-button:nth-child(4n){border-left:3px solid #8b5cf6!important}
.field input,.field select,textarea{background:#111e33!important;border:1px solid #3a4b66!important;color:#f8fafc!important;border-radius:8px!important}
.field input:focus,.field select:focus,textarea:focus{border-color:#22d3ee!important;box-shadow:0 0 0 3px #22d3ee20!important}
button{background:linear-gradient(110deg,#06b6d4,#3b82f6)!important;color:#fff!important;border-radius:8px!important;box-shadow:0 4px 12px #0ea5e933}
button.secondary{background:#334155!important;color:#e2e8f0!important;box-shadow:none;border:1px solid #475569}
button.secondary:hover{background:#40516b!important}
.tabs button.active{background:linear-gradient(110deg,#06b6d4,#6366f1)!important;color:white!important}
.status{background:#253c5b!important;color:#c8e5ff!important;border:1px solid #3b5a80}
.notice{background:#123d4b!important;color:#b9f6ff!important;border:1px solid #0e7490}
.notice.error{background:#4b2638!important;color:#ffe0e8!important;border-color:#be4569}
.voucher-count{background:#293951!important;color:#dbeafe!important}
.voucher-count.good{background:#123f3b!important;color:#a7f3d0!important}
.voucher-count.warn{background:#513b20!important;color:#fde68a!important}
.voucher-stat-button.active,.voucher-count-button.active{background:#123f4a!important;border-color:#22d3ee!important;color:#cffafe!important}
#analyticsChart svg{max-width:100%;height:auto}
#analyticsChart svg text{fill:#aebdd2!important}
#analyticsChart svg line{stroke:#40516b!important}
#analyticsChart svg rect{rx:3}
table{border-color:#334155!important}
th{background:#334155!important;color:#e2e8f0!important}
td{border-color:#334155!important;color:#d8e2f1}
@media(max-width:760px){
 body>main{padding:0 10px 20px!important}
 .brand{margin:0 -10px 12px!important;padding:10px 12px}
 #dashboard{min-height:calc(100vh - 70px)!important}
 .dashboard-header{padding:12px!important}
 .dashboard-sidebar{background:#172338!important}
 .dashboard-content>.panel{padding:14px!important}
}

/* Accessibility pass: strengthen text contrast and make interactive states obvious. */
:root{--text-primary:#f8fafc;--text-secondary:#d4deec;--text-muted:#bdc9da;--accent-cyan:#67e8f9;--accent-blue:#93c5fd}
body,#auth,#dashboard,.panel,.card,.voucher-group,.voucher-stat,.voucher-stat-button{color:var(--text-primary)}
p,li,td,.description,.help-text{color:var(--text-secondary)}
.muted,.brand p,.hero p,.field label,.voucher-stat span,.voucher-stat-button span,.caption,.small-text{color:var(--text-muted)!important}
h1,h2,h3,h4,h5,h6,strong,b,th{color:#f8fafc}
a{color:var(--accent-cyan);text-decoration-color:#67e8f966}
a:hover{color:#a5f3fc;text-decoration:underline}
::placeholder{color:#9fb0c8!important;opacity:1}
.field input,.field select,textarea,input,select{color:#f8fafc}
.field select option,select option{background:#172338;color:#f8fafc}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:3px solid #67e8f9!important;outline-offset:2px}
button:disabled{background:#334155!important;color:#cbd5e1!important;box-shadow:none!important}
.status{color:#e0f2fe!important;background:#1e3a5f!important;border-color:#4775a8!important}
.notice{color:#cffafe!important}
.notice.error{color:#ffe4e6!important}
.voucher-count,.voucher-count-button{color:#e2e8f0!important}
.voucher-count.good{color:#bbf7d0!important}
.voucher-count.warn{color:#fef3c7!important}
.voucher-stat strong,.voucher-stat-button strong,.price{color:#67e8f9!important}
table{width:100%;border-collapse:collapse}
th{color:#f8fafc!important;background:#334155!important}
td{color:#e2e8f0!important}
tbody tr:nth-child(even){background:#172338}
tbody tr:hover{background:#24364f}
hr{border:0;border-top:1px solid #475569}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}

</style></head>
<body><main>
<div class="brand"><div class="mark">M</div><div style="flex:1"><h1>MUHIBU</h1><p>EAM-WIFI · Usimamizi wa Hotspot na Vocha</p></div><button id="installApp" class="secondary" type="button" hidden>Sakinisha App</button></div>
<section class="hero"><h2>Karibu kwenye MUHIBU Global</h2><p>Akaunti moja, router nyingi, maeneo tofauti duniani. Simamia MikroTik, vocha, wateja online, matumizi ya data na thamani ya vocha kutoka popote penye intaneti.</p></section>
<section id="auth" class="panel">
<div class="tabs"><button id="loginTab" class="active" type="button">Ingia</button><button id="signupTab" class="secondary" type="button">Fungua akaunti</button></div>
<div id="authNotice" class="notice" role="status"></div>
<form id="authForm">
<div id="nameWrap" class="field hidden"><label for="fullName">Jina kamili</label><input id="fullName" autocomplete="name" maxlength="100"></div>
<div class="field"><label for="email">Barua pepe</label><input id="email" type="email" autocomplete="email" required maxlength="254"></div>
<div class="field"><label for="password">Nenosiri</label><div class="password-row"><input id="password" type="password" autocomplete="current-password" required minlength="8"><button id="togglePassword" class="secondary" type="button" aria-label="Onyesha nenosiri" aria-pressed="false">Ona</button></div></div>
<button id="authSubmit" type="submit">Ingia kwenye akaunti</button>
</form><p class="muted">Tumia nenosiri lenye angalau herufi 8. Usimpe mtu mwingine nenosiri lako.</p>
</section>
<section id="dashboard" class="hidden">
<div class="panel dashboard-header"><header class="row"><div><div class="muted">Umeingia kama</div><strong id="userEmail"></strong></div><div class="actions"><button id="sidebarToggle" class="secondary" type="button" aria-controls="dashboardSidebar" aria-expanded="false">☰ Menyu</button><button id="logout" class="secondary" type="button">Toka</button></div></header><div id="dashNotice" class="notice"></div></div>
<aside id="dashboardSidebar" class="dashboard-sidebar" aria-label="Menyu kuu ya MUHIBU"><nav id="dashboardNav" class="dashboard-nav" aria-label="Sehemu za MUHIBU"></nav></aside>
<div id="dashboardContent" class="dashboard-content">
<div class="panel" id="businessRegistrationPanel" data-dashboard-section="Usajili wa biashara"><header class="row"><h2 class="section">Usajili wa biashara</h2><button id="toggleBusinessForm" class="secondary hidden" type="button">+ Sajili biashara nyingine</button></header><form id="businessForm"><div class="grid">
<div class="field"><label for="businessName">Jina la biashara</label><input id="businessName" required minlength="2" maxlength="120" placeholder="Mfano: EAM Wi-Fi Mtae"></div>
<div class="field"><label for="businessType">Aina ya biashara</label><select id="businessType"><option value="wifi">Wi-Fi / Hotspot</option><option value="hotspot">Hotspot pekee</option><option value="other">Nyingine</option></select></div>
<div class="field"><label for="businessPhone">Namba ya simu</label><input id="businessPhone" maxlength="24" placeholder="07XXXXXXXX"></div>
<div class="field"><label for="businessLocation">Eneo la biashara</label><input id="businessLocation" maxlength="240" placeholder="Kijiji/Mtaa, Wilaya"></div></div><button id="businessSubmit" type="submit">Tuma ombi la usajili</button></form><p class="muted">Ombi litaonekana kama linasubiri idhini hadi msimamizi alipitie.</p></div>
<div class="panel" id="routerRegistrationPanel" data-dashboard-section="Usajili wa router"><header class="row"><h2 class="section">Usajili wa MikroTik Router</h2><button id="toggleRouterForm" class="secondary hidden" type="button">+ Sajili router nyingine</button></header><form id="routerForm"><div class="grid">
<div class="field"><label for="routerBusiness">Biashara</label><select id="routerBusiness" required><option value="">Chagua biashara iliyoidhinishwa</option></select></div>
<div class="field"><label for="routerName">Jina la router</label><input id="routerName" required minlength="2" maxlength="100" placeholder="Mfano: EAM WIFI Router 1"></div>
<div class="field"><label for="routerModel">Model ya router</label><input id="routerModel" maxlength="100" placeholder="Mfano: MikroTik hEX RB750Gr3"></div>
<div class="field"><label for="routerSerial">Serial number (si lazima)</label><input id="routerSerial" maxlength="120"></div>
<div class="field"><label for="routerIdentity">Identity (si lazima)</label><input id="routerIdentity" maxlength="120"></div>
<div class="field"><label for="routerVersion">RouterOS version (si lazima)</label><input id="routerVersion" maxlength="40" placeholder="Mfano: 7.20.8"></div>
</div><button id="routerSubmit" type="submit">Sajili router</button></form><p class="muted">Router itaanza ikiwa haijaunganishwa. Hatua za kuunganisha MikroTik zitaonekana baada ya usajili.</p></div>
<div class="panel" id="routersPanel" data-dashboard-section="Routers zangu"><h2 class="section">Usimamizi wa router duniani</h2><p class="muted">One Account, Multiple Routers, Anywhere in the World. Hali ya kila router, eneo, last-seen, wateja waliounganishwa, matumizi ya data, thamani ya vocha na amri zinazosubiri huonekana hapa. Router ikiwa offline, amri salama hubaki kwenye foleni hadi irudi online.</p><div id="routers" class="grid"><p class="muted">Inapakia routers…</p></div><div id="pairPanel" class="card hidden" style="margin-top:14px"><h3>Amri za kuunganisha MikroTik</h3><p class="muted">Token hii ni ya siri. Itatolewa mara moja tu; ihifadhi salama.</p><textarea id="pairCommands" rows="12" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" style="width:100%;padding:12px;border-radius:10px;background:#081f30;color:white;border:1px solid #35566a"></textarea><div class="actions"><button id="copyPair" type="button">Nakili amri</button><button id="downloadPair" type="button">Pakua .rsc</button><button id="closePair" class="secondary" type="button">Funga</button></div></div></div>
<div class="panel" id="packagesPanel" data-dashboard-section="Vifurushi"><h2 class="section">Vifurushi vya vocha</h2><div id="packages" class="grid"><p class="muted">Inapakia vifurushi…</p></div></div>
<div class="panel" id="voucherManager" data-dashboard-section="Vocha">
<header class="row"><h2 class="section">Tengeneza na simamia vocha</h2><span class="status">Vocha za MikroTik</span></header>
<p class="muted">Tengeneza vocha za biashara yako. Namba kamili zitaonyeshwa mara moja tu baada ya kutengenezwa; zihifadhi au uzichapishe kabla ya kufunga ukurasa.</p>
<div id="voucherNotice" class="notice" role="status"></div>
<form id="voucherForm"><div class="grid">
<div class="field"><label for="voucherRouter">Router</label><select id="voucherRouter" required><option value="">Chagua router</option></select></div>
<div class="field"><label for="voucherPackage">Kifurushi</label><select id="voucherPackage" required><option value="">Chagua kifurushi</option></select></div>
<div class="field"><label for="voucherQuantity">Idadi ya vocha (1–100)</label><input id="voucherQuantity" type="number" min="1" max="100" value="10" required></div>
</div><button id="voucherGenerate" type="submit">Tengeneza vocha</button></form>
<div id="newVoucherCodes" class="hidden" style="margin-top:16px"><h3>Vocha mpya — zihifadhi sasa</h3><textarea id="voucherCodes" rows="8" readonly spellcheck="false" style="width:100%;padding:12px;border-radius:10px;background:#081f30;color:white;border:1px solid #35566a"></textarea><div class="actions"><button id="copyVouchers" type="button">Nakili vocha</button><button id="downloadVouchers" class="secondary" type="button">Pakua orodha</button></div></div>
<h3 style="margin-top:24px">Orodha ya vocha</h3>
<div class="field"><label for="voucherFilter">Chuja kwa router</label><select id="voucherFilter"><option value="">Chagua router</option></select></div>
<div id="voucherSummary" class="voucher-summary" aria-live="polite"></div>
<div id="voucherList"><p class="muted">Chagua router kuona vocha.</p></div>
</div>
<div class="panel" id="clientStatusPanel" data-dashboard-section="Wateja Online na Historia">
<header class="row"><h2 class="section">Wateja na Matumizi</h2><div class="actions"><span class="status" id="clientRefreshLabel">Husasishwa kila sekunde 30</span><button id="clientRefreshButton" class="secondary" type="button">Sasisha sasa</button></div></header>
<p class="muted">Hali ya sasa hutoka MikroTik. Kwa vifurushi vya uptime, muda hupungua mteja akiwa ONLINE pekee; akiwa OFFLINE muda husimama. RouterOS ndiyo chanzo cha muda uliobaki.</p>
<div class="field"><label for="clientStatusSearch">Tafuta vocha</label><input id="clientStatusSearch" type="search" placeholder="Andika username au mwisho wa vocha"></div>
<div class="grid"><div class="field"><label for="historyFrom">Historia kuanzia</label><input id="historyFrom" type="date"></div><div class="field"><label for="historyTo">Historia hadi</label><input id="historyTo" type="date"></div></div>
<div class="actions"><button id="historyFilterButton" class="secondary" type="button">Chuja historia</button><button id="historyNextButton" class="secondary" type="button" hidden>Historia inayofuata</button><button id="historyExportButton" class="secondary" type="button">Pakua historia CSV</button></div>
<p class="muted" id="historyPageLabel">Historia inaonyesha rekodi zilizopakiwa.</p>
<div id="clientStatusSummary" class="voucher-summary" aria-live="polite"></div>
<div id="clientStatusList"><p class="muted">Chagua router kwenye Orodha ya vocha ili kuona wateja.</p></div>
</div>
<div class="panel" id="analyticsPanel" data-dashboard-section="Takwimu na Graph">
<header class="row"><h2 class="section">Takwimu za biashara</h2><span class="status">MUHIBU ANALYTICS</span></header>
<p class="muted">Mwelekeo wa mapato ya vocha na idadi ya mauzo kwa muda. Grafu hutumia rekodi halisi za vocha zilizopo kwenye router uliyochagua.</p>
<div class="grid">
<div class="field"><label for="analyticsPeriod">Kipindi</label><select id="analyticsPeriod"><option value="7">Siku 7</option><option value="30" selected>Siku 30</option><option value="90">Siku 90</option><option value="365">Mwaka 1</option></select></div>
<div class="field"><label for="analyticsMetric">Aina ya grafu</label><select id="analyticsMetric"><option value="revenue">Mapato (TSh)</option><option value="vouchers">Idadi ya vocha</option></select></div>
</div>
<div class="voucher-summary" id="analyticsSummary"></div>
<div class="card" style="padding:10px;overflow:hidden"><div id="analyticsChart" role="img" aria-label="Grafu ya mwenendo wa mauzo"><p class="muted">Chagua router ili kupakia takwimu.</p></div></div>
<p class="muted" id="analyticsCaption">Takwimu zitasasishwa pamoja na taarifa za vocha.</p>
</div>
<div class="panel" id="businessesPanel" data-dashboard-section="Biashara zangu"><h2 class="section">Biashara zangu</h2><div id="businesses" class="grid"><p class="muted">Inapakia taarifa…</p></div></div>
<div id="portalRequestsPanel" class="panel" data-dashboard-section="Maombi ya vocha"><header class="row"><h2 class="section">Maombi ya vocha za malipo ya simu</h2><button id="portalRequestsRefresh" class="secondary" type="button">Sasisha</button></header><p class="muted">Maombi mapya yanaonyesha kifurushi na namba ya mteja. Hakiki muamala mwenyewe kabla ya kumtumia vocha.</p><div id="portalRequestsList" class="grid"><p class="muted">Inapakia maombi…</p></div></div>
<div id="adminPanel" class="panel hidden" data-dashboard-section="Super Admin"><h2 class="section">Usimamizi wa Super Admin</h2><p class="muted">Pitia maombi ya biashara na uidhinishe au ukatae.</p><div id="adminBusinesses" class="grid"><p class="muted">Inapakia maombi…</p></div><h2 class="section" style="margin-top:22px">Routers zote</h2><div id="adminRouters" class="grid"><p class="muted">Inapakia routers…</p></div></div>
</div>
</section>
</main>
<script>
const SUPABASE_URL="https://lkdwpyddrdaqgofbobsc.supabase.co";
const SUPABASE_KEY="sb_publishable_Y6xFWQtMmXHEsPcii01ePA_lx_PUkkX";
let accessToken="",refreshToken="",authRefreshPromise=null,mode="login",voucherPackageCatalog=[];
const $=id=>document.getElementById(id);
function notice(id,msg,error=false){const el=$(id);el.textContent=msg;el.classList.toggle("error",error);el.style.display="block"}
function clearNotice(id){$(id).style.display="none"}
function setMode(next){mode=next;$("loginTab").classList.toggle("active",mode==="login");$("signupTab").classList.toggle("active",mode==="signup");$("loginTab").classList.toggle("secondary",mode!=="login");$("signupTab").classList.toggle("secondary",mode!=="signup");$("nameWrap").classList.toggle("hidden",mode!=="signup");$("authSubmit").textContent=mode==="login"?"Ingia kwenye akaunti":"Fungua akaunti"}
$("loginTab").onclick=()=>setMode("login");$("signupTab").onclick=()=>setMode("signup");$("toggleBusinessForm").onclick=()=>{$("businessForm").classList.toggle("hidden");$("toggleBusinessForm").textContent=$("businessForm").classList.contains("hidden")?"+ Sajili biashara nyingine":"Funga fomu ya biashara"};$("toggleRouterForm").onclick=()=>{$("routerForm").classList.toggle("hidden");$("toggleRouterForm").textContent=$("routerForm").classList.contains("hidden")?"+ Sajili router nyingine":"Funga fomu ya router"};
async function authRequest(path,body){const r=await fetch(SUPABASE_URL+"/auth/v1/"+path,{method:"POST",headers:{"Content-Type":"application/json","apikey":SUPABASE_KEY},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.msg||d.message||d.error_description||d.error||"Imeshindikana. Hakiki taarifa ulizoingiza.");return d}
$("authForm").onsubmit=async e=>{e.preventDefault();clearNotice("authNotice");const btn=$("authSubmit");btn.disabled=true;try{const email=$("email").value.trim(),password=$("password").value;let data;if(mode==="login"){data=await authRequest("token?grant_type=password",{email,password})}else{data=await authRequest("signup",{email,password,data:{full_name:$("fullName").value.trim()}});if(!data.access_token){notice("authNotice","Akaunti imetengenezwa. Fungua barua pepe yako kuthibitisha akaunti, kisha urudi kuingia.");return}}accessToken=data.access_token;refreshToken=data.refresh_token||"";showDashboard(data.user||{});}catch(err){notice("authNotice",err.message,true)}finally{btn.disabled=false}};
async function refreshAuthSession(){
 if(!refreshToken)throw new Error("session_refresh_unavailable");
 if(!authRefreshPromise){
  authRefreshPromise=authRequest("token?grant_type=refresh_token",{refresh_token:refreshToken}).then(data=>{
   if(!data.access_token)throw new Error("session_refresh_failed");
   accessToken=data.access_token;refreshToken=data.refresh_token||refreshToken;return data;
  }).finally(()=>{authRefreshPromise=null});
 }
 return authRefreshPromise;
}
async function api(path,options={}){
 const send=()=>fetch(path,{...options,headers:{"Content-Type":"application/json","Authorization":"Bearer "+accessToken,...(options.headers||{})}});
 let r=await send();
 if(r.status===401&&refreshToken){
  try{await refreshAuthSession();r=await send()}
  catch(error){accessToken="";refreshToken="";$("dashboard").classList.add("hidden");$("auth").classList.remove("hidden");notice("authNotice","Kikao cha kuingia kimeisha. Tafadhali ingia tena.",true);throw new Error("Kikao cha kuingia kimeisha. Tafadhali ingia tena.")}
 }
 const d=await r.json().catch(()=>({}));
 if(!r.ok){
  if(r.status===401){accessToken="";refreshToken="";$("dashboard").classList.add("hidden");$("auth").classList.remove("hidden");notice("authNotice","Kikao cha kuingia kimeisha. Tafadhali ingia tena.",true)}
  throw new Error(d.error||"Ombi halijafanikiwa");
 }
 return d;
}
let statusRefreshTimer=null;
$("sidebarToggle").onclick=()=>{const dashboard=$("dashboard"),mobile=window.matchMedia("(max-width: 760px)").matches;if(mobile){const open=dashboard.classList.toggle("sidebar-open");$("sidebarToggle").setAttribute("aria-expanded",open?"true":"false")}else{const collapsed=dashboard.classList.toggle("sidebar-collapsed");for(const button of $("dashboardNav").querySelectorAll("button")){const label=button.dataset.label||button.textContent;button.dataset.label=label;button.dataset.short=label.trim().charAt(0).toUpperCase();button.title=label;button.setAttribute("aria-label",label)}$("sidebarToggle").textContent=collapsed?"☰ Panua":"☰ Ficha"}};
function setupDashboardTabs(){const nav=$("dashboardNav");if(!nav)return;const sections=[...document.querySelectorAll("[data-dashboard-section]")].filter(section=>section.id!=="adminPanel"||!section.classList.contains("hidden"));nav.innerHTML="";let active=nav.dataset.active||"clientStatusPanel";if(!sections.some(section=>section.id===active))active=sections[0]?.id||"";for(const section of sections){const button=document.createElement("button");button.type="button";button.className=section.id===active?"active":"secondary";button.textContent=section.dataset.dashboardSection;button.dataset.label=section.dataset.dashboardSection;button.dataset.short=section.dataset.dashboardSection.trim().charAt(0).toUpperCase();button.title=section.dataset.dashboardSection;button.setAttribute("aria-label",section.dataset.dashboardSection);button.setAttribute("aria-controls",section.id);button.setAttribute("aria-pressed",section.id===active?"true":"false");button.onclick=()=>{nav.dataset.active=section.id;for(const item of sections)item.classList.toggle("hidden",item!==section);for(const tab of nav.querySelectorAll("button")){const selected=tab.getAttribute("aria-controls")===section.id;tab.classList.toggle("active",selected);tab.classList.toggle("secondary",!selected);tab.setAttribute("aria-pressed",selected?"true":"false")}document.getElementById("dashboard").classList.remove("sidebar-open");document.getElementById("sidebarToggle").setAttribute("aria-expanded","false")};nav.append(button)}for(const section of sections)section.classList.toggle("hidden",section.id!==active);nav.dataset.active=active;}
$("togglePassword").onclick=()=>{const field=$("password"),button=$("togglePassword"),show=field.type==="password";field.type=show?"text":"password";button.textContent=show?"Ficha":"Ona";button.setAttribute("aria-label",show?"Ficha nenosiri":"Onyesha nenosiri");button.setAttribute("aria-pressed",show?"true":"false")};
async function showDashboard(user){$("auth").classList.add("hidden");$("dashboard").classList.remove("hidden");$("userEmail").textContent=user.email||$("email").value;setupDashboardTabs();const packagesPromise=api("/api/packages").catch(e=>{console.warn("Packages unavailable",e);return null});const routersPromise=api("/api/routers").catch(e=>{console.warn("Routers unavailable",e);return null});const mePromise=api("/api/me").catch(e=>{console.warn("Admin status unavailable",e);return null});const [packages,routers]=await Promise.all([packagesPromise,routersPromise]);if(packages){loadPackages(packages);loadVoucherPackages(packages)}else{loadPackages();loadVoucherPackages()}if(routers){loadRouters(routers);loadVoucherControls(routers,packages||null)}else{loadRouters();loadVoucherControls(null,packages||null)}await Promise.all([loadBusinesses(),loadPortalRequests()]);const me=await mePromise;if(me?.is_platform_admin){$("adminPanel").classList.remove("hidden");await Promise.all([loadAdminBusinesses(),loadAdminRouters()]);setupDashboardTabs()}if(statusRefreshTimer)clearInterval(statusRefreshTimer);statusRefreshTimer=setInterval(()=>{if($("dashboard").classList.contains("hidden"))return;const active=document.querySelector("[data-dashboard-section]:not(.hidden)")?.id||"";if(active==="routersPanel")loadRouters();if(active==="portalRequestsPanel")loadPortalRequests();if((active==="clientStatusPanel"||active==="voucherManager")&&$("voucherFilter").value)loadVouchers();if(active==="adminPanel"&&!$("adminPanel").classList.contains("hidden"))loadAdminRouters()},30000)}
async function loadVoucherPackages(data=null){const p=$("voucherPackage");const selected=p.value;p.innerHTML='<option value="">Inapakia vifurushi…</option>';try{const d=data||await api("/api/packages");if(!Array.isArray(d.packages))throw new Error("Jibu la vifurushi si sahihi.");p.innerHTML='<option value="">Chagua kifurushi</option>';for(const item of d.packages){const o=document.createElement("option");o.value=item.id;o.textContent=item.name+" — TSh "+Number(item.price_tzs).toLocaleString("en-US");p.append(o)}if(selected&&[...p.options].some(o=>o.value===selected))p.value=selected;voucherPackageCatalog=d.packages;if(!d.packages.length)p.innerHTML='<option value="">Hakuna kifurushi kinachopatikana</option>';return true}catch(e){p.innerHTML='<option value="">Imeshindikana kupakia vifurushi — gusa hapa kujaribu tena</option>';console.error("EAM-WIFI packages:",e);return false}}async function loadVoucherControls(routerData=null,packageData=null){await loadVoucherPackages(packageData);try{const r=routerData||await api("/api/routers");for(const id of ["voucherRouter","voucherFilter"]){const el=$(id);const old=el.value;el.innerHTML='<option value="">Chagua router</option>';for(const item of r.routers||[]){const o=document.createElement("option");o.value=item.id;o.textContent=item.router_name+" ("+item.integration_status+")";el.append(o)}if(old)el.value=old}if(r.routers?.length){$("voucherRouter").value=$("voucherRouter").value||r.routers[0].id;$("voucherFilter").value=$("voucherFilter").value||r.routers[0].id;await loadVouchers()}}catch(e){$("voucherList").textContent="Imeshindikana kupakia router/vocha: "+(e.message||"");console.error("EAM-WIFI router controls:",e)}}$("voucherPackage").addEventListener("focus",()=>{if($("voucherPackage").options.length<=1)loadVoucherPackages()});
function voucherHasSessionHistory(v){return Boolean(v.has_usage_session||v.has_session_history||Number(v.used_seconds||0)>0||v.is_currently_active)}
function voucherWasSold(v){return Boolean(v.sold_at)}
function voucherSaleTimestamp(v){return v.sold_at||null}
function voucherState(v){const s=String(v.status||"").toLowerCase(),sync=String(v.router_sync_status||"").toLowerCase();if(s==="revoked")return"revoked";if(sync==="failed_timeout")return"failed";if(sync==="pending")return"pending";if(sync==="failed")return"failed";if(sync==="not_queued")return"not_queued";if(s==="expired"||s==="exhausted")return"expired";if(["active","paused"].includes(s)||Number(v.used_seconds||0)>0)return"used";if(voucherWasSold(v))return"sold";return"unused"}
function voucherStatusLabel(s){return({unused:"Haijauzwa",sold:"Imeuzwa",active:"Inatumika",exhausted:"Muda umeisha",expired:"Ime-expire",paused:"Imesitishwa",revoked:"Imewekwa kwenye foleni ya kufutwa",pending:"Inasubiri router",failed:"Imeshindwa kutumwa",not_queued:"Haijawekwa kwenye foleni"})[String(s||"").toLowerCase()]||String(s||"Haijulikani")}
let activeVoucherFilter="";
let activeVoucherAmount=null;
function voucherFilterMatches(v,state){
 const actual=voucherState(v);
 if(state==="sold")return voucherWasSold(v);
 if(state==="history")return voucherHasSessionHistory(v);
 if(state==="pending")return actual==="pending"||actual==="not_queued";
 return actual===state;
}
function makeVoucherCard(v){
 const el=document.createElement("article");el.className="card";
 const h=document.createElement("h3");h.textContent=(v.voucher_type==="legacy"?"Vocha ya zamani · ":"Vocha mpya · ")+(v.package_name||"Vocha");
 const code=String(v.voucher_code||v.router_username||"").trim();
 const credentials=document.createElement("div");credentials.className="voucher-credentials";
 if(code){
  const username=document.createElement("p");username.textContent="Username: "+code;credentials.append(username);
  if(v.voucher_type!=="legacy"){const password=document.createElement("p");password.textContent="Password: "+code;credentials.append(password)}
  const copy=document.createElement("button");copy.type="button";copy.className="secondary";copy.textContent="Nakili vocha";
  copy.onclick=async()=>{const payload=v.voucher_type==="legacy"?"Username: "+code:"Username: "+code+"\\nPassword: "+code;try{await navigator.clipboard.writeText(payload);notice("voucherNotice","Vocha "+code+" imenakiliwa. Bado ipo kwenye orodha.");}catch(e){const temp=document.createElement("textarea");temp.value=payload;temp.style.position="fixed";temp.style.opacity="0";document.body.append(temp);temp.select();const ok=document.execCommand("copy");temp.remove();notice("voucherNotice",ok?"Vocha "+code+" imenakiliwa. Bado ipo kwenye orodha.":"Imeshindikana kunakili vocha.",!ok)}};
  credentials.append(copy);
 }else{const unavailable=document.createElement("p");unavailable.className="muted";unavailable.textContent="Namba kamili haikuhifadhiwa kwa vocha hii ya zamani.";credentials.append(unavailable)}
 const p=document.createElement("p");p.className="muted";
 if(v.voucher_type==="legacy"||v.time_mode==="uptime"){const included=Number(v.included_seconds||0),storedUsed=Math.min(included,Number(v.used_seconds||0));const routerLeft=v.is_currently_active?parseRouterDurationSeconds(v.active_session?.session_time_left):null;const remaining=routerLeft===null?Math.max(0,included-storedUsed):Math.min(included,routerLeft);const used=routerLeft===null?storedUsed:Math.max(0,included-remaining);p.textContent="Imetumika: "+formatDurationClock(used)+" · Imebaki: "+formatDurationClock(remaining)+(v.is_currently_active?" · Inaendelea kutumika":" · Muda umesimama ikiwa offline")+(v.last_router_sync_at?" · Takwimu zimesawazishwa":" · Inasubiri matumizi")}
 else{p.textContent="Kifurushi cha muda wa kalenda"}
 const st=document.createElement("span");st.className="status";st.textContent=v.is_currently_active?"INATUMIKA SASA":voucherStatusLabel(voucherState(v));
 const when=document.createElement("p");when.className="muted";when.textContent=new Date(v.created_at).toLocaleString();
 el.append(h,credentials,p,st,when);if(v.voucher_type!=="legacy"&&voucherState(v)==="unused"){const sale=document.createElement("button");sale.type="button";sale.textContent="Thibitisha imeuzwa";sale.style.marginTop="10px";sale.onclick=()=>sellVoucher(v,sale);el.append(sale)}return el;
}
function renderVoucherGroups(vouchers){
 const summary=$("voucherSummary"),list=$("voucherList");summary.innerHTML="";list.innerHTML="";
 const totals={total:vouchers.length,used:0,sold:0,history:0,unused:0,pending:0,failed:0,expired:0,revoked:0},groups=new Map();
 for(const p of voucherPackageCatalog||[]){const amount=Number(p.price_tzs);if(!groups.has(amount))groups.set(amount,{amount,name:p.name||("Kifurushi TSh "+amount),vouchers:[]})}
 for(const v of vouchers){const amount=Number(v.amount_tzs)||0;if(!groups.has(amount))groups.set(amount,{amount,name:v.package_name||("Kifurushi TSh "+amount),vouchers:[]});groups.get(amount).vouchers.push(v);const state=voucherState(v);if(voucherWasSold(v))totals.sold++;if(voucherHasSessionHistory(v))totals.history++;if(state==="used")totals.used++;else if(state==="unused")totals.unused++;else if(state==="pending"||state==="not_queued")totals.pending++;else if(state==="failed")totals.failed++;else if(state==="expired")totals.expired++;else if(state==="revoked")totals.revoked++}
 const totalBox=document.createElement("div");totalBox.className="voucher-stat";const totalValue=document.createElement("strong");totalValue.textContent=totals.total;const totalLabel=document.createElement("span");totalLabel.textContent="Jumla ya vocha";totalBox.append(totalValue,totalLabel);summary.append(totalBox);
 const filters=[["sold","Zimeuzwa"],["history","Zenye historia ya kuunganishwa"],["unused","Hazijauzwa"],["used","Zimetumika"],["pending","Zinasubiri router"],["failed","Zimeshindwa"],["expired","Zime-expire"],["revoked","Kufutwa (makosa 3)"]];
 for(const [key,label] of filters){const button=document.createElement("button");button.type="button";button.className="voucher-stat-button"+(activeVoucherFilter===key?" active":"");button.innerHTML="<strong>"+totals[key]+"</strong><span>"+label+"</span>";button.setAttribute("aria-pressed",activeVoucherFilter===key?"true":"false");button.onclick=()=>{activeVoucherFilter=activeVoucherFilter===key?"":key;activeVoucherAmount=null;renderVoucherGroups(vouchers)};summary.append(button)}
 if(!activeVoucherFilter){const hint=document.createElement("p");hint.className="muted voucher-filter-hint";hint.textContent="Chagua hali ya vocha hapo juu au kwenye kifurushi husika ili kuona orodha yake pekee.";list.append(hint)}
 const groupsWrap=document.createElement("div");groupsWrap.className="voucher-groups";
 for(const group of [...groups.values()].sort((a,b)=>a.amount-b.amount)){
  if(activeVoucherAmount!==null&&group.amount!==activeVoucherAmount)continue;
  const counts={total:group.vouchers.length,used:0,sold:0,history:0,unused:0,pending:0,failed:0,expired:0,revoked:0};
  for(const v of group.vouchers){const state=voucherState(v);if(voucherWasSold(v))counts.sold++;if(voucherHasSessionHistory(v))counts.history++;if(state==="used")counts.used++;else if(state==="unused")counts.unused++;else if(state==="pending"||state==="not_queued")counts.pending++;else if(state==="failed")counts.failed++;else if(state==="expired")counts.expired++;else if(state==="revoked")counts.revoked++}
  const section=document.createElement("section");section.className="voucher-group";
  const head=document.createElement("div");head.className="voucher-group-head";
  const titleWrap=document.createElement("div");const title=document.createElement("h3");title.textContent=group.name;const price=document.createElement("div");price.className="price";price.textContent="TSh "+group.amount.toLocaleString("en-US");titleWrap.append(title,price);head.append(titleWrap);
  const badges=document.createElement("div");badges.className="voucher-group-counts";
  for(const [key,label] of filters){const button=document.createElement("button");button.type="button";button.className="voucher-count-button"+(activeVoucherFilter===key&&activeVoucherAmount===group.amount?" active":"");button.textContent=label+": "+counts[key];button.disabled=counts[key]===0;button.setAttribute("aria-pressed",activeVoucherFilter===key&&activeVoucherAmount===group.amount?"true":"false");button.onclick=()=>{if(activeVoucherFilter===key&&activeVoucherAmount===group.amount){activeVoucherFilter="";activeVoucherAmount=null}else{activeVoucherFilter=key;activeVoucherAmount=group.amount}renderVoucherGroups(vouchers)};badges.append(button)}
  const items=document.createElement("div");items.className="voucher-items";
  const visible=activeVoucherFilter?group.vouchers.filter(v=>voucherFilterMatches(v,activeVoucherFilter)):[];
  if(activeVoucherFilter&&visible.length){for(const v of visible)items.append(makeVoucherCard(v))}
  else if(activeVoucherFilter){const empty=document.createElement("p");empty.className="muted";empty.textContent="Hakuna vocha za hali hii kwenye kifurushi hiki.";items.append(empty)}
  section.append(head,badges);if(activeVoucherFilter)section.append(items);groupsWrap.append(section);
 }
 list.append(groupsWrap);
}
let latestClientVouchers=[],latestClientSessions=[],latestClientHistory=[],latestClientSync={state:"stale"};
async function disableRemoteHotspotUser(routerId,username,button){
 if(!routerId){notice("dashNotice","Chagua router husika kwanza.",true);return}
 if(!confirm("Unataka kumzuia "+username+" kuingia Hotspot kwenye router hii? Amri itatumwa sasa; router ikiwa offline itasubiri irudi online."))return;
 button.disabled=true;
 try{
  const result=await api("/api/routers/"+encodeURIComponent(routerId)+"/users/"+encodeURIComponent(username)+"/disable",{method:"POST",body:"{}"});
  notice("dashNotice",result.already_queued?"Amri ya kumzuia "+username+" tayari ipo kwenye foleni.":"Amri ya kumzuia "+username+" imewekwa kwenye foleni ya MikroTik. "+(result.delivery==="queued_until_router_reconnects"?"Itatekelezwa router ikirudi online.":"Inasubiri uthibitisho wa MikroTik."));
  await loadVouchers();
 }catch(error){notice("dashNotice",error.message||"Imeshindikana kuweka amri ya kuzima akaunti.",true)}
 finally{button.disabled=false}
}
function renderClientStatus(vouchers,activeSessions=[],clientHistory=[],activeSync={state:"stale"}){
 latestClientVouchers=Array.isArray(vouchers)?vouchers:[];
 latestClientSessions=Array.isArray(activeSessions)?activeSessions:[];
 latestClientHistory=Array.isArray(clientHistory)?clientHistory:[];
 latestClientSync=activeSync||{state:"stale"};
 const syncFresh=latestClientSync.state==="fresh";
 const summary=$("clientStatusSummary"),list=$("clientStatusList"),q=($("clientStatusSearch").value||"").trim().toUpperCase();
 summary.innerHTML="";list.innerHTML="";
 const usernameOf=value=>String(value?.router_username||value?.voucher_code||value?.username||"").trim().toUpperCase();
 // A voucher has exactly one current state. Active Hotspot snapshots take priority
 // over every older disconnected session recorded in client history.
 const activeByUsername=new Map();
 if(syncFresh) for(const session of latestClientSessions){
  const key=usernameOf(session);
  if(key&&!activeByUsername.has(key))activeByUsername.set(key,session);
 }
 // Include both legacy MikroTik imports and newly generated vouchers. Legacy rows may use calendar-time packages, so time_mode must not hide customers who have already used a voucher.
 const synced=latestClientVouchers.filter(v=>Boolean(v.last_router_sync_at||v.source_snapshot_at));
 // Match live Hotspot sessions against every voucher record, including newly activated vouchers whose first router-sync timestamp is still missing.
 const voucherByUsername=new Map(latestClientVouchers.map(v=>[usernameOf(v),v]).filter(([key])=>!!key));
 const online=[...activeByUsername.entries()].filter(([key])=>voucherByUsername.has(key)).map(([key,session])=>{
  const voucher=voucherByUsername.get(key)||latestClientVouchers.find(v=>usernameOf(v)===key)||{};
  return {...voucher,router_username:session.username,is_currently_active:true,active_session:session};
 }).filter(v=>!["expired","exhausted","revoked"].includes(String(v.status||"").toLowerCase()));
 // Build one OFFLINE entry per username from both synced voucher records and
 // disconnected MikroTik history. History is authoritative proof of past use;
 // it must not disappear merely because a voucher row lacks a sync timestamp.
 const historyByUsername=new Map();
 for(const session of latestClientHistory){
  const key=usernameOf(session);
  if(!key||!session.disconnected_at||activeByUsername.has(key))continue;
  const previous=historyByUsername.get(key);
  if(!previous||new Date(session.disconnected_at)>new Date(previous.disconnected_at))historyByUsername.set(key,session);
 }
 const offlineVoucherKeys=[...voucherByUsername.entries()]
  .filter(([key,v])=>Boolean(v.last_router_sync_at||v.source_snapshot_at||v.activated_at||Number(v.used_seconds||0)>0||historyByUsername.has(key)))
  .map(([key])=>key);
 const offline=syncFresh?offlineVoucherKeys
  .filter(key=>!activeByUsername.has(key))
  .map(key=>{
   const voucher=voucherByUsername.get(key)||latestClientVouchers.find(v=>usernameOf(v)===key)||{};
   const history=historyByUsername.get(key)||null;
   return {...voucher,router_username:voucher.router_username||voucher.username||history?.username||key,
    used_seconds:Number(voucher.used_seconds||0),is_currently_active:false,last_history_session:history};
  })
  .filter(v=>!["expired","exhausted","revoked"].includes(String(v.status||"").toLowerCase())&&(Number(v.used_seconds||0)>0||Boolean(v.activated_at)||Boolean(v.last_history_session))):[];
 const expired=syncFresh?[...voucherByUsername.entries()]
  .filter(([key,v])=>String(v.status||"").toLowerCase()==="expired")
  .map(([key,v])=>({...v,router_username:v.router_username||v.username||key,used_seconds:Number(v.used_seconds||0),is_currently_active:false,last_history_session:historyByUsername.get(key)||null})):[];
 const completed=syncFresh?[...voucherByUsername.entries()]
  .filter(([key,v])=>String(v.status||"").toLowerCase()==="exhausted")
  .map(([key,v])=>({...v,router_username:v.router_username||v.username||key,used_seconds:Number(v.used_seconds||0),is_currently_active:false,last_history_session:historyByUsername.get(key)||null})):[];
 // Online and offline totals are shown in their section headings below; keep only the overall usage total here to avoid repeating each function title.
 const summaryItems=syncFresh
  ?[[online.length,"Wateja ONLINE"],[offline.length,"Wateja OFFLINE"],[expired.length,"Vocha EXPIRED"],[completed.length,"Vocha Zilizokamilika"],[online.length+offline.length+expired.length+completed.length,"Jumla ya vocha zenye matumizi"]]
  :[["HAIJATHIBITISHWA","Hali ya sasa"],[activeSync?.last_synced_at?new Date(activeSync.last_synced_at).toLocaleString():"Hakuna sync iliyopokelewa","Active Hotspot sync ya mwisho"],[activeSync?.age_seconds!=null?Math.floor(activeSync.age_seconds/60)+" dk "+(activeSync.age_seconds%60)+" sek":"—","Umri wa taarifa za Active Hotspot"]]
 for(const [value,label] of summaryItems){
  const box=document.createElement("div");box.className="voucher-stat";const n=document.createElement("strong");n.textContent=value;const t=document.createElement("span");t.textContent=label;box.append(n,t);summary.append(box);
 }
 const makeSection=(title,items,isOnline,badgeLabel=isOnline?"ONLINE":"OFFLINE")=>{
  const section=document.createElement("section");section.className="voucher-group";
  const h=document.createElement("h3");h.textContent=title+" ("+items.length+")";section.append(h);
  if(!items.length){const p=document.createElement("p");p.className="muted";p.textContent=isOnline?"Hakuna mteja aliye online kwa sasa.":badgeLabel==="EXPIRED"?"Hakuna vocha iliyo-expire kwa sasa.":"Hakuna vocha iliyo offline yenye matumizi yaliyorekodiwa.";section.append(p);list.append(section);return}
  const wrap=document.createElement("div");wrap.className="voucher-items";wrap.style.display="grid";
  for(const v of items){
   const username=String(v.router_username||"EAM-••••"+(v.code_hint||"----"));
   if(q&&!username.toUpperCase().includes(q)&&!String(v.code_hint||"").toUpperCase().includes(q))continue;
   const card=document.createElement("article");card.className="card";
   const head=document.createElement("header");head.className="row";
   const name=document.createElement("h3");name.textContent=username;
   const badge=document.createElement("span");badge.className="status";badge.textContent=badgeLabel;head.append(name,badge);
    const included=Number(v.included_seconds||0),storedUsed=Math.min(included,Number(v.used_seconds||0));
   const details=document.createElement("p");details.className="muted";
   const session=v.active_session||null;
   const history=v.last_history_session||null;
    const routerRemaining=isOnline?parseRouterDurationSeconds(session?.session_time_left):null;const remaining=routerRemaining===null?Math.max(0,included-storedUsed):Math.min(included,routerRemaining);const used=routerRemaining===null?storedUsed:Math.max(0,included-remaining);details.textContent=(v.amount_tzs?"Kifurushi: TSh "+Number(v.amount_tzs).toLocaleString("en-US")+" · ":"")+(v.included_seconds?"Imetumika: "+formatDurationClock(used)+" · Imebaki: "+formatDurationClock(remaining):history?"Matumizi ya mwisho: "+new Date(history.connected_at).toLocaleString()+" – "+new Date(history.disconnected_at).toLocaleString():"Session: "+(session?.uptime||""));
   const sync=document.createElement("p");sync.className="muted";
   sync.textContent=isOnline?"Login: "+(session?.login_by||"—")+" · Muda online: "+(session?.uptime||"—")+" · Muda uliobaki: "+(session?.session_time_left||"—")+" · Download: "+formatBytes(session?.bytes_out||0)+" · Upload: "+formatBytes(session?.bytes_in||0)+" · Router sync: "+(session?.last_seen_at?new Date(session.last_seen_at).toLocaleString():"—"):badgeLabel==="EXPIRED"?"Hali: EXPIRED · Uhalali wa vocha umeisha · Historia ya mwisho: "+(history?.disconnected_at?new Date(history.disconnected_at).toLocaleString():"Haipo"):badgeLabel==="COMPLETED"?"Hali: IMEKAMILIKA · Kiasi chote cha muda/matumizi kimetumika · Historia ya mwisho: "+(history?.disconnected_at?new Date(history.disconnected_at).toLocaleString():"Haipo"):history?"Hali: OFFLINE · Login: "+(history.login_by||"—")+" · Alitoka: "+new Date(history.disconnected_at).toLocaleString():"Hali: haipo kwenye Active Hotspot · Usawazishaji wa vocha: "+(v.last_router_sync_at?new Date(v.last_router_sync_at).toLocaleString():"Haijulikani");
   const bar=document.createElement("div");bar.style.cssText="height:7px;background:#29495a;border-radius:20px;overflow:hidden;margin-top:10px";
   const fill=document.createElement("div");fill.style.cssText="height:7px;background:"+(isOnline?"#16b8a8":"#d5a84a")+";width:"+(included?Math.min(100,used/included*100):0)+"%";bar.append(fill);
   card.append(head,details,sync,bar);
   const cleanUsername=String(v.router_username||"").trim().toUpperCase();
   if(isOnline&&/^EAM(?:[A-Z0-9]{10}|-[A-Z0-9]{8}-[A-Z0-9]{8})$/.test(cleanUsername)){
    const actions=document.createElement("div");actions.className="actions";
    const disable=document.createElement("button");disable.type="button";disable.className="secondary";disable.textContent="Zima akaunti ya Hotspot";
    disable.onclick=()=>disableRemoteHotspotUser($("voucherFilter").value,cleanUsername,disable);
    actions.append(disable);card.append(actions);
   }
   wrap.append(card);
  }
  if(!wrap.children.length){const p=document.createElement("p");p.className="muted";p.textContent="Hakuna matokeo yanayolingana na utafutaji.";section.append(p)}else section.append(wrap);
  list.append(section);
 };
 if(syncFresh){
  makeSection("Wateja Online",online,true);
  makeSection("Wateja Offline",offline,false);
  makeSection("Vocha Zime-expire",expired,false,"EXPIRED");
  makeSection("Vocha Zilizokamilika",completed,false,"COMPLETED");
 }else{
  const stale=document.createElement("section");stale.className="voucher-group";
  const title=document.createElement("h3");title.textContent="HALI YA WATEJA HAijathibitishwa";stale.append(title);
  const message=document.createElement("p");message.className="muted";
  message.textContent=activeSync?.state==="waiting"
   ?"MUHIBU bado haijapokea usawazishaji wa Active Hotspot kutoka MikroTik. Hatuwezi kuthibitisha mteja kuwa ONLINE au OFFLINE."
   :"Taarifa za Active Hotspot zimepitwa na wakati. Hatuwezi kuthibitisha mteja kuwa ONLINE au OFFLINE mpaka sync mpya ya MikroTik ifike.";
  stale.append(message);list.append(stale);
 }
 // Group past sessions by voucher; retain separate sessions inside each voucher card.
 const groupedHistory=new Map();
 for(const session of latestClientHistory){
  if(!session.disconnected_at)continue;
  const username=String(session.username||"Vocha").trim(),key=username.toUpperCase();
  if(q&&!key.includes(q))continue;
  if(!groupedHistory.has(key))groupedHistory.set(key,{username,sessions:[]});
  const bucket=groupedHistory.get(key);
  const fingerprint=String(session.id||[session.connected_at||"",session.disconnected_at||"",session.login_by||""].join("|"));
  if(!bucket.sessions.some(item=>item.fingerprint===fingerprint))bucket.sessions.push({session,fingerprint});
 }
 const historyGroups=[...groupedHistory.values()].sort((a,b)=>new Date(b.sessions[0]?.session.connected_at||0)-new Date(a.sessions[0]?.session.connected_at||0));
 const historySection=document.createElement("section");historySection.className="voucher-group";
 const sessionTotal=historyGroups.reduce((n,g)=>n+g.sessions.length,0);
 const historyHead=document.createElement("h3");historyHead.textContent="Historia ya matumizi ("+historyGroups.length+" vocha · "+sessionTotal+" sessions)";historySection.append(historyHead);
 if(!historyGroups.length){const p=document.createElement("p");p.className="muted";p.textContent="Hakuna historia ya matumizi iliyorekodiwa.";historySection.append(p)}
 else{
  const historyWrap=document.createElement("div");historyWrap.className="voucher-items";historyWrap.style.display="grid";
  for(const group of historyGroups){
   const card=document.createElement("article");card.className="card";
   const head=document.createElement("header");head.className="row";
   const name=document.createElement("h3");name.textContent=group.username;
   const badge=document.createElement("span");badge.className="status";badge.textContent=group.sessions.length+" sessions";head.append(name,badge);
   const sessionList=document.createElement("div");sessionList.className="voucher-items";sessionList.style.display="grid";
   group.sessions.sort((a,b)=>new Date(b.session.connected_at||0)-new Date(a.session.connected_at||0));
   for(const item of group.sessions){
    const session=item.session,entry=document.createElement("div");entry.className="card";
    const state=document.createElement("span");state.className="status";state.textContent="IMEKAMILIKA";
    const times=document.createElement("p");times.className="muted";times.textContent="Kuingia: "+(session.connected_at?new Date(session.connected_at).toLocaleString():"—")+" · Kutoka: "+(session.disconnected_at?new Date(session.disconnected_at).toLocaleString():"—");
    const details=document.createElement("p");details.className="muted";details.textContent="Njia ya kuingia: "+(session.login_by||"—")+" · Download: "+formatBytes(session.bytes_out||0)+" · Upload: "+formatBytes(session.bytes_in||0);
    entry.append(state,times,details);sessionList.append(entry);
   }
   card.append(head,sessionList);historyWrap.append(card);
  }
  historySection.append(historyWrap);
 }
 list.append(historySection);
}
function parseRouterDurationSeconds(value){if(typeof value==="number"&&Number.isFinite(value)&&value>=0)return Math.floor(value);if(typeof value!=="string"||!value.trim())return null;const raw=value.trim().toLowerCase();if(/^\d+:\d{2}:\d{2}$/.test(raw)){const p=raw.split(":").map(Number);return p[0]*3600+p[1]*60+p[2]}let total=0,matched="";const re=/(\d+(?:\.\d+)?)(w|d|h|m|s)/g;let part;while((part=re.exec(raw))!==null){matched+=part[0];const n=Number(part[1]);total+=n*(part[2]==="w"?604800:part[2]==="d"?86400:part[2]==="h"?3600:part[2]==="m"?60:1)}return matched===raw&&Number.isSafeInteger(Math.floor(total))&&total>=0?Math.floor(total):null}
function formatDurationClock(seconds){seconds=Math.max(0,Math.floor(Number(seconds)||0));const h=Math.floor(seconds/3600),m=Math.floor((seconds%3600)/60),s=seconds%60;return [h,m,s].map(n=>String(n).padStart(2,"0")).join(":")}
function formatDuration(seconds){seconds=Math.max(0,Math.floor(Number(seconds)||0));const h=Math.floor(seconds/3600),m=Math.floor((seconds%3600)/60);return h>0?h+" saa "+m+" dk":m+" dk"}
function formatBytes(value){const bytes=Math.max(0,Number(value)||0);if(bytes<1024)return bytes+" B";const units=["KB","MB","GB","TB"];let n=bytes/1024,i=0;while(n>=1024&&i<units.length-1){n/=1024;i++}return n.toFixed(n>=100?0:n>=10?1:2)+" "+units[i];}
let voucherLoadInProgress=false,voucherLoadQueued=false,lastSuccessfulVoucherRouterId="",historyPageOffset=0,historyHasMore=false,historyPageRows=[];
const waitForVoucherRetry=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function renderAnalyticsGraph(vouchers){
 const chart=$("analyticsChart"),summary=$("analyticsSummary");
 if(!chart||!summary)return;
 const days=Number($("analyticsPeriod")?.value||30),metric=$("analyticsMetric")?.value||"revenue";
 const now=new Date(),start=new Date(now);start.setHours(0,0,0,0);start.setDate(start.getDate()-days+1);
 const buckets=[];
 const keyOf=date=>date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
 const byDay=new Map();
 for(let i=0;i<days;i++){const d=new Date(start);d.setDate(start.getDate()+i);const key=keyOf(d);buckets.push({date:d,key,value:0,count:0});byDay.set(key,buckets[buckets.length-1])}
 for(const v of Array.isArray(vouchers)?vouchers:[]){
  const status=String(v.status||"").toLowerCase();
  const isSold=voucherWasSold(v);
  if(!isSold||["revoked","deleted"].includes(status))continue;
  const stamp=voucherSaleTimestamp(v);if(!stamp)continue;
  const d=new Date(stamp);if(Number.isNaN(d.getTime()))continue;
  const bucket=byDay.get(keyOf(d));if(!bucket)continue;
  bucket.value+=Math.max(0,Number(v.amount_tzs)||0);bucket.count++;
 }
 const values=buckets.map(b=>metric==="vouchers"?b.count:b.value);
 const totalRevenue=buckets.reduce((s,b)=>s+b.value,0),totalVouchers=buckets.reduce((s,b)=>s+b.count,0);
 const average=days?totalRevenue/days:0;
 summary.innerHTML="";
 for(const [value,label] of [[ "TSh "+Math.round(totalRevenue).toLocaleString("en-US"),"Mapato ya kipindi"],[totalVouchers.toLocaleString("en-US"),"Vocha zilizouzwa"],["TSh "+Math.round(average).toLocaleString("en-US"),"Wastani wa mapato kwa siku"]]){
  const box=document.createElement("div");box.className="voucher-stat";const strong=document.createElement("strong");strong.textContent=value;const span=document.createElement("span");span.textContent=label;box.append(strong,span);summary.append(box);
 }
 const width=720,height=270,left=64,right=20,top=20,bottom=42,plotW=width-left-right,plotH=height-top-bottom;
 const max=Math.max(1,...values),scaleMax=max*1.15;
 const y=value=>top+plotH-(value/scaleMax)*plotH;
 const x=i=>left+(days<=1?0:i/(days-1))*plotW;
 const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
 svg.setAttribute("viewBox","0 0 "+width+" "+height);svg.setAttribute("width","100%");svg.setAttribute("role","img");svg.setAttribute("aria-label",metric==="revenue"?"Mapato ya vocha zilizouzwa kwa siku":"Idadi ya vocha zilizotumika kwa siku");
 const add=(tag,attrs,parent=svg)=>{const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));parent.append(node);return node};
 for(let i=0;i<=4;i++){const val=scaleMax*i/4,yy=y(val);add("line",{x1:left,y1:yy,x2:width-right,y2:yy,stroke:"#35566a","stroke-width":1,"stroke-dasharray":"4 5"});const label=metric==="revenue"?Math.round(val).toLocaleString("en-US"):Math.round(val).toString();const tx=add("text",{x:left-9,y:yy+4,"text-anchor":"end",fill:"#a9c1d1","font-size":11});tx.textContent=label}
 const points=buckets.map((b,i)=>[x(i),y(values[i])]);
 const line=points.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
 const area=line+" L "+x(days-1)+" "+(top+plotH)+" L "+left+" "+(top+plotH)+" Z";
 add("path",{d:area,fill:"#16b8a8",opacity:.13});
 add("path",{d:line,fill:"none",stroke:"#62e0d1","stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"});
 for(let i=0;i<points.length;i++){if(days>30&&i%Math.ceil(days/30)!==0&&i!==points.length-1)continue;const circle=add("circle",{cx:points[i][0],cy:points[i][1],r:days<=30?3.2:2.2,fill:"#62e0d1",stroke:"#071b2b","stroke-width":1});circle.append(document.createElementNS(ns,"title"));circle.lastChild.textContent=buckets[i].date.toLocaleDateString()+" · "+(metric==="revenue"?"TSh "+buckets[i].value.toLocaleString("en-US"):buckets[i].count+" vocha")}
 for(let i=0;i<=4;i++){const idx=Math.round((days-1)*i/4),tx=add("text",{x:x(idx),y:height-13,"text-anchor":"middle",fill:"#a9c1d1","font-size":11});tx.textContent=buckets[idx].date.toLocaleDateString("en-US",{day:"numeric",month:"short"})}
 chart.innerHTML="";chart.append(svg);
 const peak=Math.max(0,...values),caption=metric==="revenue"?"Mapato ya juu kwa siku: TSh "+peak.toLocaleString("en-US"):"Vocha zilizouzwa zaidi kwa siku: "+peak;
 $("analyticsCaption").textContent=caption+" · Kipindi: siku "+days+".";
}
$("analyticsPeriod")?.addEventListener("change",()=>renderAnalyticsGraph(latestClientVouchers));
$("analyticsMetric")?.addEventListener("change",()=>renderAnalyticsGraph(latestClientVouchers));
async function loadVouchers(appendHistory=false){
 if(!appendHistory){historyPageOffset=0;historyPageRows=[]}
 const routerId=$("voucherFilter").value;
 if(!routerId){$("voucherSummary").innerHTML="";$("voucherList").textContent="Chagua router kuona vocha.";$("clientStatusSummary").innerHTML="";$("clientStatusList").textContent="Chagua router kuona wateja.";lastSuccessfulVoucherRouterId="";return}
 if(voucherLoadInProgress){voucherLoadQueued=true;return}
 voucherLoadInProgress=true;
 const refreshButton=$("clientRefreshButton"),refreshLabel=$("clientRefreshLabel");
 if(refreshButton){refreshButton.disabled=true;refreshButton.textContent="Inasasisha…"}
 let lastError=null,loaded=false;
 try{
  if(!voucherPackageCatalog.length){
   try{const packages=await api("/api/packages");voucherPackageCatalog=packages.packages||[]}
   catch(packageError){console.warn("MUHIBU package labels temporarily unavailable:",packageError)}
  }
  let d=null;
  for(let attempt=1;attempt<=3;attempt++){
   try{
    const historyParams=new URLSearchParams({router_id:routerId,history_limit:"500",history_offset:String(historyPageOffset),history_tz_offset:String(new Date().getTimezoneOffset())});
     if($("historyFrom").value)historyParams.set("history_from",$("historyFrom").value);
     if($("historyTo").value)historyParams.set("history_to",$("historyTo").value);
     d=await api("/api/vouchers?"+historyParams.toString());
    loaded=true;break;
   }catch(error){
    lastError=error;
    if(attempt<3)await waitForVoucherRetry(attempt*700);
   }
  }
  if(!loaded)throw(lastError||new Error("Imeshindikana kupata taarifa za router."));
  if($("voucherFilter").value!==routerId){voucherLoadQueued=true;return}
  renderVoucherGroups(d.vouchers||[]);
  renderAnalyticsGraph(d.vouchers||[]);
  if(historyPageOffset===0)historyPageRows=d.client_history||[];else historyPageRows=historyPageRows.concat(d.client_history||[]);
  historyHasMore=Boolean(d.history_has_more);
  $("historyNextButton").hidden=!historyHasMore;
  $("historyPageLabel").textContent="Rekodi "+historyPageRows.length+" zimepakiwa"+(historyHasMore?" · kuna rekodi nyingine":" · mwisho wa matokeo");
  renderClientStatus(d.vouchers||[],d.active_sessions||[],historyPageRows,d.active_sync||{state:"stale"});
  lastSuccessfulVoucherRouterId=routerId;
  if(refreshLabel)refreshLabel.textContent="Imesasishwa: "+new Date().toLocaleTimeString();
 }catch(e){
  console.warn("MUHIBU voucher/client refresh failed after retries:",e);
  const hasCurrentData=lastSuccessfulVoucherRouterId===routerId;
  if(!hasCurrentData){
   $("voucherList").textContent=e.message||"Imeshindikana kupakia vocha.";
   $("clientStatusList").textContent=e.message||"Imeshindikana kupakia taarifa za wateja.";
  }
  if(refreshLabel)refreshLabel.textContent=hasCurrentData
   ?"Mtandao umesuasua — taarifa za mwisho zimehifadhiwa"
   :"Usasishaji umeshindwa — jaribu tena";
 }finally{
  voucherLoadInProgress=false;
  if(refreshButton){refreshButton.disabled=false;refreshButton.textContent="Sasisha sasa"}
  if(voucherLoadQueued){voucherLoadQueued=false;if($("voucherFilter").value)setTimeout(()=>loadVouchers(),0)}
 }
}
async function sellVoucher(voucher,button){if(!confirm("Thibitisha kuwa vocha hii imeuzwa kwa TSh "+Number(voucher.amount_tzs||0).toLocaleString("en-US")+"? Baada ya kuthibitisha itapungua kwenye salio la vocha ambazo hazijauzwa."))return;button.disabled=true;try{await api("/api/vouchers/sell",{method:"POST",body:JSON.stringify({router_id:$("voucherFilter").value,voucher_id:voucher.id})});notice("voucherNotice","Mauzo yamerekodiwa. Salio na jumla ya mauzo vimesasishwa.");await loadVouchers()}catch(error){notice("voucherNotice",error.message||"Imeshindikana kurekodi mauzo.",true);button.disabled=false}}
$("clientStatusSearch").addEventListener("input",()=>renderClientStatus(latestClientVouchers,latestClientSessions,latestClientHistory,latestClientSync));
$("clientRefreshButton").addEventListener("click",loadVouchers);
$("voucherFilter").onchange=()=>{historyPageOffset=0;historyPageRows=[];loadVouchers()};
$("historyFilterButton").addEventListener("click",()=>{const from=$("historyFrom").value,to=$("historyTo").value;if(from&&to&&from>to){notice("voucherNotice","Tarehe ya kuanzia haiwezi kuwa baada ya tarehe ya mwisho.",true);return}historyPageOffset=0;historyPageRows=[];loadVouchers()});
$("historyNextButton").addEventListener("click",()=>{if(!historyHasMore)return;historyPageOffset=historyPageRows.length;loadVouchers(true)});
$("historyExportButton").addEventListener("click",()=>{const fields=["username","connected_at","disconnected_at","login_by","bytes_in","bytes_out"];const quote=value=>'"'+String(value??"").replace(/"/g,'""')+'"';const rows=[fields.join(","),...latestClientHistory.map(row=>fields.map(key=>quote(row[key])).join(","))];const blob=new Blob(["\uFEFF"+rows.join("\r\n")],{type:"text/csv;charset=utf-8"});const href=URL.createObjectURL(blob);const a=document.createElement("a");a.href=href;a.download="MUHIBU-historia-ya-matumizi.csv";a.click();URL.revokeObjectURL(href)});
$("voucherForm").onsubmit=async e=>{e.preventDefault();const btn=$("voucherGenerate");btn.disabled=true;$("newVoucherCodes").classList.add("hidden");try{const d=await api("/api/vouchers",{method:"POST",body:JSON.stringify({router_id:$("voucherRouter").value,package_id:$("voucherPackage").value,quantity:Number($("voucherQuantity").value)})});$("voucherCodes").value=d.vouchers.map(v=>v.code).join("\n");$("newVoucherCodes").classList.remove("hidden");notice("voucherNotice",d.vouchers.length+" vocha zimetengenezwa. "+(d.router_sync_status==="queued"?"Zinasubiri MikroTik izipokee; usimkabidhi mteja kabla hazijaonekana kwenye Hotspot Users.":"Zimehifadhiwa lakini hazijathibitishwa kufika MikroTik. Usimkabidhi mteja bado.")+" Unaweza kuzipata tena kwenye Orodha ya vocha kwa kifurushi husika na kunakili kila moja kivyake.");$("voucherFilter").value=$("voucherRouter").value;await loadVouchers()}catch(err){notice("voucherNotice",err.message,true)}finally{btn.disabled=false}};
$("copyVouchers").onclick=async()=>{try{await navigator.clipboard.writeText($("voucherCodes").value);notice("voucherNotice","Orodha ya vocha imenakiliwa.")}catch(e){notice("voucherNotice","Nakili maandishi yaliyo kwenye kisanduku kwa mkono.",true)}};
$("downloadVouchers").onclick=()=>{const blob=new Blob([$("voucherCodes").value+"\n"],{type:"text/plain;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="EAM-WIFI-vocha.txt";a.click();URL.revokeObjectURL(a.href)};
async function loadPackages(data=null){try{const d=data||await api("/api/packages");$("packages").innerHTML="";if(!d.packages?.length){$("packages").textContent="Hakuna vifurushi vilivyowekwa.";return}for(const p of d.packages){const el=document.createElement("article");el.className="card";const h=document.createElement("h3");h.textContent=p.name||p.code;const price=document.createElement("div");price.className="price";price.textContent="TSh "+Number(p.price_tzs).toLocaleString("en-US");const detail=document.createElement("p");detail.className="muted";detail.textContent=p.time_mode==="calendar"?"Muda wa kifurushi: siku za kalenda":("Muda wa matumizi: "+Math.round((p.included_seconds||0)/3600*10)/10+" saa");el.append(h,price,detail);$("packages").append(el)}}catch(e){$("packages").textContent="Vifurushi havijapatikana kwa sasa."}}
async function loadBusinesses(){try{const d=await api("/api/businesses");$("businesses").innerHTML="";const hasBusinesses=!!d.businesses?.length;$("businessForm").classList.toggle("hidden",hasBusinesses);$("toggleBusinessForm").classList.toggle("hidden",!hasBusinesses);$("toggleBusinessForm").textContent=$("businessForm").classList.contains("hidden")?"+ Sajili biashara nyingine":"Funga fomu ya biashara";if(!hasBusinesses){$("businesses").textContent="Bado hujasajili biashara.";return}for(const b of d.businesses){const el=document.createElement("article");el.className="card";const h=document.createElement("h3");h.textContent=b.name;const s=document.createElement("span");s.className="status";s.textContent=b.status==="pending"?"Inasubiri idhini":b.status==="approved"?"Imeidhinishwa":b.status;const p=document.createElement("p");p.className="muted";p.textContent=[b.phone,b.location].filter(Boolean).join(" • ");el.append(h,s,p);$("businesses").append(el)}}catch(e){$("businesses").textContent="Imeshindikana kupakia biashara."}}
function normalizeRouterOsScript(value){return String(value||"").replace(/&#(?:x0*20|0*32);|&nbsp;/gi," ").replace(/&#(?:x[0-9a-f]+|[0-9]+);/gi,entity=>{const n=entity[2].toLowerCase()==="x"?parseInt(entity.slice(3,-1),16):parseInt(entity.slice(2,-1),10);return n===9||n===10||n===13||n===32?" ":entity;}).replace(/\[\s*(https?:\/\/[^\]\s]+)\s*\]\(\s*https?:\/\/[^\s)]+\s*\)/gi,"$1").replace(/\r\n?/g,"\n").split("\n").map(line=>line.replace(/[\t ]+$/g,"")).join("\n").trim();}
function validateRouterOsScript(value){const script=normalizeRouterOsScript(value);const required=[["/system script add name=\"eam-wifi-heartbeat\"","Heartbeat script declaration missing"],["/system script add name=\"eam-wifi-agent\"","Agent script declaration missing"],["/system scheduler add name=\"eam-wifi-heartbeat\"","Heartbeat scheduler missing"],["/system scheduler add name=\"eam-wifi-agent\"","Agent scheduler missing"],["https://muhibu.eckson.workers.dev/api/router/checkin","MUHIBU check-in endpoint missing"],["https://muhibu.eckson.workers.dev/api/router/vouchers/usage-sync","MUHIBU usage-sync endpoint missing"],[":local usedTime [:totime $used]","Usage zero-time normalization missing"],["MUHIBU usage sync:","Usage sync result logging missing"],["https://muhibu.eckson.workers.dev/api/router/commands/ack","MUHIBU acknowledgement endpoint missing"],['commandType="voucher_upsert"',"Voucher upsert handling missing"],['commandType="voucher_disable"',"Voucher disable handling missing"]];if(!script)return {ok:false,error:"Hakuna command iliyopokelewa."};if(/mikro\.eckson\.workers\.dev/i.test(script))return {ok:false,error:"Script bado inaelekea kwenye endpoint ya zamani."};if(/\[[^\]]+\]\(https?:\/\//i.test(script)||/&#(?:x[0-9a-f]+|[0-9]+);|&nbsp;/i.test(script))return {ok:false,error:"Script ina Markdown au HTML entities."};if(!/^\/system scheduler remove \[find name="eam-wifi-heartbeat"\]$/m.test(script)||!/^\/system scheduler remove \[find name="eam-wifi-agent"\]$/m.test(script))return {ok:false,error:"Old scheduler cleanup commands missing"};for(const [needle,error] of required)if(!script.includes(needle))return {ok:false,error};if(!/https:\/\/muhibu\.eckson\.workers\.dev\/api\/router\/checkin/.test(script)||!script.includes("heartbeat_only"))return {ok:false,error:"Heartbeat-only check-in missing"};if(!script.includes("usagePayload")||!script.includes("ackPayload")||!script.includes("commandId"))return {ok:false,error:"Usage sync or command acknowledgement payload missing"};if(script.includes(":if ([:len $activeRecords] > 0) do={"))return {ok:false,error:"Active snapshot must send an empty list when there are no connected clients"};if(script.includes("/ip hotspot user set $existing"))return {ok:false,error:"Unsafe voucher overwrite detected"};if(!script.includes("preserving RouterOS counters")||!script.includes("refusing overwrite"))return {ok:false,error:"Non-destructive voucher guard missing"};if(script.split("\n").length<65)return {ok:false,error:"Paired RouterOS installer is incomplete"};return {ok:true,script};}
$("copyPair").onclick=async()=>{const checked=validateRouterOsScript($("pairCommands").value);if(!checked.ok){notice("dashNotice","Nimesimamisha kunakili command kwa usalama: "+checked.error,true);return;}const clean=checked.script;$("pairCommands").value=clean;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(clean);notice("dashNotice","Amri zimekaguliwa na kunakiliwa. Bandika kwenye MikroTik Terminal.");}else{$("pairCommands").focus();$("pairCommands").select();notice("dashNotice","Amri zimekaguliwa. Chagua maandishi yote kisha Copy.");}}catch(e){$("pairCommands").focus();$("pairCommands").select();notice("dashNotice","Amri zimekaguliwa. Ruhusu Copy au chagua maandishi yote kisha Copy.");}};
$("downloadPair").onclick=()=>{const checked=validateRouterOsScript($("pairCommands").value);if(!checked.ok){notice("dashNotice","Upakuaji umesimamishwa: "+checked.error,true);return;}const blob=new Blob([checked.script+"\n"],{type:"text/plain;charset=utf-8"});const href=URL.createObjectURL(blob);const a=document.createElement("a");a.href=href;a.download="eam-wifi-heartbeat.rsc";document.body.append(a);a.click();a.remove();URL.revokeObjectURL(href);notice("dashNotice","Faili safi la RouterOS limepakuliwa. Fungua faili hilo kwa text editor; usinakili maandishi kutoka kwenye ukurasa uliopambwa.");};
$("closePair").onclick=()=>{$("pairPanel").classList.add("hidden");$("pairCommands").value=""};
async function pairRouter(routerId,button){button.disabled=true;try{const d=await api("/api/routers/"+encodeURIComponent(routerId)+"/pair",{method:"POST",body:"{}"});const decodedScript=atob(d.routeros_script_b64||"");const checked=validateRouterOsScript(decodedScript);if(!checked.ok){$("pairPanel").classList.add("hidden");$("pairCommands").value="";throw new Error("Command imekataliwa na ukaguzi wa usalama: "+checked.error+". Usipaste. Tengeneza pairing mpya baada ya marekebisho.");}$("pairCommands").value=checked.script;$("pairPanel").classList.remove("hidden");$("pairPanel").scrollIntoView({behavior:"smooth",block:"center"});notice("dashNotice","Script ya command-sync imekaguliwa: check-in, kusoma foleni ya amri, voucher upsert/disable na acknowledgement vimepita ukaguzi. Token mpya imezalishwa; sakinisha script kwenye MikroTik ili kuanza kusawazisha vocha.");}catch(e){notice("dashNotice",e.message,true)}finally{button.disabled=false}}
async function loadRouters(data=null){
 try{
  const d=data||await api("/api/routers");
  $("routers").innerHTML="";
  const sel=$("routerBusiness"),current=sel.value;
  sel.innerHTML='<option value="">Chagua biashara iliyoidhinishwa</option>';
  for(const b of d.businesses||[]){const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.append(o)}
  if(current)sel.value=current;
  const hasRouters=!!d.routers?.length;
  $("routerForm").classList.toggle("hidden",hasRouters);
  $("toggleRouterForm").classList.toggle("hidden",!hasRouters);
  $("toggleRouterForm").textContent=$("routerForm").classList.contains("hidden")?"+ Sajili router nyingine":"Funga fomu ya router";
  if(!hasRouters){$("routers").textContent="Bado hujasajili router.";return}
  for(const r of d.routers){
   const stats=r.stats||{};
   const el=document.createElement("article");el.className="card";
   const h=document.createElement("h3");h.textContent=r.router_name;
   const status=document.createElement("span");status.className="status";
   status.textContent=r.integration_status==="suspended"?"IMESITISHWA":r.integration_status==="not_configured"?"Haijaunganishwa":r.integration_status==="online"?"ONLINE":"OFFLINE";
   const location=document.createElement("p");location.className="muted";
   location.textContent=[r.business_name,r.business_location,r.model,r.routeros_version].filter(Boolean).join(" • ");
   const lastSeen=document.createElement("p");lastSeen.className="muted";
   lastSeen.textContent="Mara ya mwisho kuonekana: "+(r.last_seen_at?new Date(r.last_seen_at).toLocaleString():"Bado haijawahi kuwasiliana");
   const activity=document.createElement("p");activity.className="muted";
   activity.textContent="Wateja online: "+(stats.active_sync_state==="fresh"?stats.active_clients||0:"Haijathibitishwa")+
    " · Vocha zilizotengenezwa: "+(stats.voucher_count||0)+
    " · Zimeuzwa: "+(stats.sold_voucher_count||0)+
    " · Zimetumika: "+(stats.used_voucher_count||0)+
    " · Hazijauzwa: "+(stats.unsold_voucher_count||0)+
    " · Mapato ya mauzo: TSh "+Number(stats.sold_value_tzs||0).toLocaleString("en-US");
   const traffic=document.createElement("p");traffic.className="muted";
   traffic.textContent="Download: "+formatBytes(stats.download_bytes||0)+" · Upload: "+formatBytes(stats.upload_bytes||0);
   const queue=document.createElement("p");queue.className="muted";
   queue.textContent="Amri zinazosubiri: "+(stats.pending_commands||0)+" · Zilizoshindwa na zinajaribiwa tena: "+(stats.failed_commands||0);
   const note=document.createElement("p");note.className="muted";
   note.textContent="Takwimu za wateja ni fresh: "+(stats.active_sync_state==="fresh"?"Ndiyo":stats.active_sync_state==="stale"?"Hapana, sync imepitwa na wakati":"Bado hakuna sync mpya")+
    ". Thamani iliyozalishwa: TSh "+Number(stats.voucher_value_tzs||0).toLocaleString("en-US")+
    "; vocha zilizofutwa: "+(stats.revoked_voucher_count||0)+
    ". Mapato ya mauzo ni jumla ya bei za vocha zilizouzwa/kuanza kutumika; si uthibitisho wa miamala ya fedha iliyopokelewa.";
   el.append(h,status,location,lastSeen,activity,traffic,queue,note);
   const actions=document.createElement("div");actions.className="actions";
   const pair=document.createElement("button");pair.type="button";
   pair.textContent=r.integration_status==="online"?"Sasisha amri za MikroTik":"Unganisha MikroTik";
   pair.onclick=()=>{if(r.integration_status==="online"&&!confirm("Sasisho hili litatoa pairing token mpya na kuzima token ya zamani. Baada ya kupakua script, lazima uiweke kwenye MikroTik. Endelea?"))return;pairRouter(r.id,pair)};
   actions.append(pair);el.append(actions);$("routers").append(el);
  }
 }catch(e){$("routers").textContent="Imeshindikana kupakia routers."}
}
let portalRequestsLoadSeq=0;
async function loadPortalRequests(){
 const seq=++portalRequestsLoadSeq;
 try{
  const d=await api("/api/portal/requests");
  if(seq!==portalRequestsLoadSeq)return;
  const list=$("portalRequestsList");
  const fragment=document.createDocumentFragment();
  if(!d.requests?.length){list.textContent="Hakuna maombi mapya ya vocha yanayosubiri kutumiwa.";return}
  for(const request of d.requests){
   const card=document.createElement("article");card.className="card";
   const title=document.createElement("h3");title.textContent=request.package_name||"Kifurushi";
   const price=document.createElement("div");price.className="price";price.textContent="TSh "+Number(request.amount_tzs||0).toLocaleString("en-US");
   const phone=document.createElement("p");phone.className="muted";phone.textContent="Simu ya mteja: "+request.payment_phone;
   const meta=document.createElement("p");meta.className="muted";meta.textContent=[request.router_name,request.business_name,new Date(request.created_at).toLocaleString()].filter(Boolean).join(" · ");
   const label=document.createElement("label");label.textContent="Chagua vocha ambayo haijatumika:";
   const select=document.createElement("select");select.style.width="100%";select.style.padding="12px";select.style.borderRadius="10px";
   const placeholder=document.createElement("option");placeholder.value="";placeholder.textContent="Chagua vocha";select.append(placeholder);
   for(const voucher of request.available_vouchers||[]){const option=document.createElement("option");option.value=voucher.id;option.textContent=(voucher.voucher_code||voucher.code_hint||"Vocha")+" · TSh "+Number(voucher.amount_tzs||0).toLocaleString("en-US");select.append(option)}
   const hint=document.createElement("p");hint.className="muted";hint.textContent=request.available_vouchers?.length?"Vocha hizi hazijatumika na zimethibitishwa kufika MikroTik.":"Hakuna vocha iliyosawazishwa na router kwa kifurushi hiki. Tengeneza vocha au subiri MikroTik isawazishe.";
   const actions=document.createElement("div");actions.className="actions";
   const send=document.createElement("button");send.type="button";send.textContent="Tuma vocha kwa mteja";send.disabled=!(request.available_vouchers||[]).length;
   send.onclick=async()=>{if(!select.value){notice("dashNotice","Chagua vocha moja kabla ya kutuma.",true);return}if(!confirm("Tuma vocha uliyochagua moja kwa moja kwenye captive portal ya mteja? Vocha itafungwa kwenye ombi hili na haitapatikana kwa mteja mwingine."))return;send.disabled=true;send.textContent="INATUMA…";try{await api("/api/portal/requests/"+encodeURIComponent(request.id)+"/assign",{method:"POST",body:JSON.stringify({voucher_id:select.value})});notice("dashNotice","Vocha imetumwa kwenye captive portal ya mteja. Mteja ataona kitufe cha kuingia kwenye intaneti.");await loadPortalRequests()}catch(error){notice("dashNotice",error.message||"Imeshindikana kutuma vocha.",true);send.disabled=false;send.textContent="Tuma vocha kwa mteja"}};
   const reject=document.createElement("button");reject.type="button";reject.className="secondary";reject.textContent="Kataa kutuma";
   reject.onclick=async()=>{if(!confirm("Unakataa ombi hili la vocha? Mteja ataonyeshwa kuwa ombi limekataliwa."))return;reject.disabled=true;reject.textContent="INAKATAA…";try{await api("/api/portal/requests/"+encodeURIComponent(request.id)+"/reject",{method:"POST"});notice("dashNotice","Ombi la vocha limekataliwa. Mteja ataona taarifa ya kukataliwa kwenye ukurasa wa malipo.");await loadPortalRequests()}catch(error){notice("dashNotice",error.message||"Imeshindikana kukataa ombi.",true);reject.disabled=false;reject.textContent="Kataa kutuma"}};
   actions.append(send,reject);card.append(title,price,phone,meta,label,select,hint,actions);fragment.append(card);
  }
  if(seq===portalRequestsLoadSeq)list.replaceChildren(fragment);
 }catch(e){if(seq===portalRequestsLoadSeq&&$("portalRequestsList").childElementCount===0)$("portalRequestsList").textContent="Imeshindikana kupakia maombi ya vocha. Taarifa za mwisho hazijaondolewa."}
}
$("portalRequestsRefresh").onclick=loadPortalRequests;
async function loadAdminRouters(){try{const d=await api("/api/admin/routers");$("adminRouters").innerHTML="";if(!d.routers?.length){$("adminRouters").textContent="Hakuna router iliyosajiliwa.";return}for(const r of d.routers){const el=document.createElement("article");el.className="card";const h=document.createElement("h3");h.textContent=r.router_name;const s=document.createElement("span");s.className="status";s.textContent=r.integration_status==="suspended"?"IMESITISHWA":r.integration_status==="not_configured"?"Haijaunganishwa":r.integration_status==="online"?"ONLINE":"OFFLINE";const p=document.createElement("p");p.className="muted";const b=Array.isArray(r.businesses)?r.businesses[0]:r.businesses;p.textContent=[b?.name,r.model,r.routeros_version].filter(Boolean).join(" • ");el.append(h,s,p);$("adminRouters").append(el)}}catch(e){$("adminRouters").textContent="Imeshindikana kupakia routers za mfumo."}}
async function loadAdminBusinesses(){try{const d=await api("/api/admin/businesses");$("adminBusinesses").innerHTML="";if(!d.businesses?.length){$("adminBusinesses").textContent="Hakuna maombi ya biashara kwa sasa.";return}for(const b of d.businesses){const el=document.createElement("article");el.className="card";const h=document.createElement("h3");h.textContent=b.name;const s=document.createElement("span");s.className="status";s.textContent=b.status==="pending"?"Inasubiri idhini":b.status;const p=document.createElement("p");p.className="muted";p.textContent=[b.phone,b.location].filter(Boolean).join(" • ");el.append(h,s,p);if(b.status==="pending"){const actions=document.createElement("div");actions.className="actions";for(const [label,status] of [["Idhinisha","approved"],["Kataa","rejected"]]){const btn=document.createElement("button");btn.type="button";btn.textContent=label;if(status==="rejected")btn.className="secondary";btn.onclick=async()=>{btn.disabled=true;try{await api("/api/admin/businesses/"+encodeURIComponent(b.id),{method:"POST",body:JSON.stringify({status})});await loadAdminBusinesses();await loadBusinesses()}catch(err){notice("dashNotice",err.message,true);btn.disabled=false}};actions.append(btn)}el.append(actions)}$("adminBusinesses").append(el)}}catch(e){$("adminBusinesses").textContent="Imeshindikana kupakia maombi ya usimamizi."}}
$("businessForm").onsubmit=async e=>{e.preventDefault();const btn=$("businessSubmit");btn.disabled=true;try{const d=await api("/api/businesses",{method:"POST",body:JSON.stringify({name:$("businessName").value.trim(),business_type:$("businessType").value,phone:$("businessPhone").value.trim(),location:$("businessLocation").value.trim()})});notice("dashNotice","Ombi la "+d.business.name+" limetumwa. Linasubiri idhini.");$("businessForm").reset();await loadBusinesses()}catch(err){notice("dashNotice",err.message,true)}finally{btn.disabled=false}};
$("logout").onclick=()=>{accessToken="";refreshToken="";authRefreshPromise=null;$("dashboard").classList.add("hidden");$("auth").classList.remove("hidden");$("password").value="";clearNotice("authNotice");clearNotice("dashNotice")};
</script>
<script>
let deferredInstallPrompt=null;
const installButton=document.getElementById("installApp");
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredInstallPrompt=event;if(installButton)installButton.hidden=false});
if(installButton)installButton.addEventListener("click",async()=>{if(!deferredInstallPrompt){notice("authNotice","Kama kitufe cha kusakinisha hakionekani, fungua menyu ya Chrome kisha chagua Install app au Add to Home screen.");return}deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;installButton.hidden=true});
window.addEventListener("appinstalled",()=>{if(installButton)installButton.hidden=true;});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("/service-worker.js",{scope:"/"}).catch(error=>console.warn("MUHIBU offline support:",error)))}
</script></body></html>`;

const corsHeaders = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "authorization,content-type",
  "access-control-max-age": "86400",
};

const json = (data, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...corsHeaders,
      ...extraHeaders,
    },
  });

const fail = (message, status = 400) => json({ ok: false, error: message }, status);

const readJson = async (request, maxBytes = 8192) => {
  const raw = await request.text();
  if (raw.length > maxBytes) throw new Error("request_too_large");
  try {
    return JSON.parse(raw || "{}");
  } catch {
    throw new Error("invalid_json");
  }
};

const supabaseRequest = async (env, path, options = {}) => {
  const base = env.SUPABASE_URL.replace(/\/$/, "");
  return fetch(base + path, {
    ...options,
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      authorization: "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY,
      "content-type": "application/json",
      ...(options.headers || {}),
    },
  });
};

const supabaseGetAllRows = async (env, path, pageSize = 1000) => {
  const rows = [];
  for (let offset = 0; ; offset += pageSize) {
    const response = await supabaseRequest(env, path, {
      headers: { "Range-Unit": "items", Range: `${offset}-${offset + pageSize - 1}` }
    });
    if (!response.ok) return response;
    const page = await response.json();
    if (!Array.isArray(page)) return new Response(JSON.stringify({ error: "invalid_paged_response" }), { status: 502, headers: { "content-type": "application/json" } });
    rows.push(...page);
    if (page.length < pageSize) break;
  }
  return new Response(JSON.stringify(rows), { status: 200, headers: { "content-type": "application/json" } });
};

const authenticatedUser = async (request, env) => {
  const authorization = request.headers.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) return null;
  const token = authorization.slice(7).trim();
  if (!token) return null;

  const response = await fetch(env.SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/user", {
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      authorization: "Bearer " + token,
    },
  });
  if (!response.ok) return null;
  const user = await response.json();
  return user && user.id ? user : null;
};

const hex = (bytes) => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
const sha256Hex = async (value) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
const legacyPasswordHash = async (password, saltBytes) => {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: saltBytes, iterations: 120000, hash: "SHA-256" }, key, 256);
  return hex(bits);
};
const byteaHex = (value) => typeof value === "string" ? value.replace(/^\\x/i, "").toLowerCase() : "";
const safeEqual = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};
const randomToken = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return hex(bytes);
};

const requireBackend = (env) =>
  Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);

const PWA_MANIFEST = {
  name: "MUHIBU – EAM-WIFI",
  short_name: "MUHIBU",
  description: "Usimamizi wa Hotspot na Vocha wa EAM-WIFI",
  id: "/",
  start_url: "/",
  scope: "/",
  display: "standalone",
  display_override: ["standalone", "minimal-ui"],
  orientation: "portrait",
  background_color: "#071b2b",
  theme_color: "#071b2b",
  lang: "sw",
  categories: ["business", "utilities"],
  icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }]
};

const PWA_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512" rx="112" fill="#071b2b"/>
<circle cx="256" cy="226" r="142" fill="#123d55"/>
<path d="M118 210c77-73 199-73 276 0M164 258c51-48 133-48 184 0M211 306c25-23 65-23 90 0" fill="none" stroke="#16c5b3" stroke-width="30" stroke-linecap="round"/>
<circle cx="256" cy="357" r="22" fill="#16c5b3"/>
<text x="256" y="458" text-anchor="middle" font-family="Arial,sans-serif" font-size="58" font-weight="800" fill="#edf6ff">M</text>
</svg>`;

const PWA_SERVICE_WORKER = `const CACHE_NAME = "muhibu-pwa-v1";
const APP_SHELL = ["/", "/manifest.webmanifest", "/icon.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put("/", response.clone()));
      return response;
    }).catch(() => caches.match("/")));
  }
});
`;

export default {
  async scheduled(controller, env, ctx) {
    if (!requireBackend(env)) return;
    ctx.waitUntil((async () => {
      try {
        const result = await supabaseRequest(env, "/rest/v1/rpc/eam_expire_dormant_vouchers", {
          method: "POST", body: "{}"
        });
        if (!result.ok) throw new Error("dormant_voucher_expiry_failed_" + result.status);
        const data = await result.json();
        console.log("MUHIBU dormant voucher expiry:", data);
      } catch (error) {
        console.error("MUHIBU dormant voucher expiry failed:", error);
      }
    })());
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/manifest.webmanifest") {
      return new Response(JSON.stringify(PWA_MANIFEST), { headers: { "content-type": "application/manifest+json; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (request.method === "GET" && url.pathname === "/icon.svg") {
      return new Response(PWA_ICON, { headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=86400" } });
    }
    if (request.method === "GET" && url.pathname === "/service-worker.js") {
      return new Response(PWA_SERVICE_WORKER, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "no-cache", "service-worker-allowed": "/" } });
    }
    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      return new Response(APP_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        ok: true,
        service: "EAM-WIFI New API",
        status: "running",
        build_id: "2026-12-16-live-active-hotspot-1",
        timestamp: new Date().toISOString(),
      });
    }

    if (!requireBackend(env)) {
      return fail("backend_not_configured", 503);
    }

    if (request.method === "GET" && url.pathname === "/health/supabase") {
      try {
        const response = await supabaseRequest(
          env,
          "/rest/v1/voucher_packages?select=code&limit=1",
        );
        if (!response.ok) {
          return json({
            ok: false,
            service: "supabase",
            status: "connection_error",
            upstream_status: response.status,
          }, 502);
        }
        return json({
          ok: true,
          service: "supabase",
          status: "connected",
          checked_at: new Date().toISOString(),
        });
      } catch {
        return json({ ok: false, service: "supabase", status: "connection_error" }, 502);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/packages") {
      try {
        const response = await supabaseRequest(
          env,
          "/rest/v1/voucher_packages?select=id,code,name,price_tzs,time_mode,included_seconds,validity_seconds&active=eq.true&order=sort_order.asc",
        );
        if (!response.ok) return fail("packages_unavailable", 502);
        return json({ ok: true, packages: await response.json() });
      } catch {
        return fail("packages_unavailable", 502);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/portal/request") {
      let body;
      try { body = await readJson(request, 4096); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const packageId = typeof body.package_id === "string" ? body.package_id : "";
      const requestToken = typeof body.request_token === "string" ? body.request_token.toLowerCase() : "";
      const phone = typeof body.payment_phone === "string" ? body.payment_phone.trim() : "";
      const digits = phone.replace(/\D/g, "");
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(routerId) || !uuid.test(packageId) || !/^[0-9a-f]{64}$/.test(requestToken) ||
          !/^[+0-9() -]{7,24}$/.test(phone) || digits.length < 7 || digits.length > 15) return fail("invalid_portal_request", 400);
      const routerCheck = await supabaseRequest(env, "/rest/v1/routers?select=id,subscription_status,businesses!inner(status)&id=eq." + encodeURIComponent(routerId));
      if (!routerCheck.ok) return fail("portal_router_check_failed", 502);
      const router = (await routerCheck.json())[0];
      if (!router || router.businesses?.status !== "approved" || !["trial","active"].includes(router.subscription_status)) return fail("router_not_authorized", 403);
      const packageCheck = await supabaseRequest(env, "/rest/v1/voucher_packages?select=id&id=eq." + encodeURIComponent(packageId) + "&active=eq.true");
      if (!packageCheck.ok) return fail("portal_package_check_failed", 502);
      if (!(await packageCheck.json()).length) return fail("active_package_not_found", 404);
      const requestHash = await sha256Hex(requestToken);
      const saved = await supabaseRequest(env, "/rest/v1/captive_portal_requests?on_conflict=router_id,request_token_hash", {
        method: "POST",
        headers: { prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({
          router_id: routerId, package_id: packageId, request_token_hash: requestHash,
          payment_phone: phone, status: "pending", updated_at: new Date().toISOString()
        })
      });
      if (!saved.ok) return fail("portal_request_save_failed", 502);
      const rows = await saved.json();
      if (!rows[0]) return fail("portal_request_save_failed", 502);
      return json({ ok: true, request: { package_id: rows[0].package_id, payment_phone: rows[0].payment_phone, status: rows[0].status, created_at: rows[0].created_at } }, 201);
    }

    if (request.method === "POST" && url.pathname === "/api/portal/request/restore") {
      let body;
      try { body = await readJson(request, 2048); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const requestToken = typeof body.request_token === "string" ? body.request_token.toLowerCase() : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId) ||
          !/^[0-9a-f]{64}$/.test(requestToken)) return fail("invalid_portal_request", 400);
      const requestHash = await sha256Hex(requestToken);
      const saved = await supabaseRequest(env, "/rest/v1/captive_portal_requests?select=package_id,payment_phone,status,created_at,voucher_packages(name,price_tzs),vouchers!captive_portal_requests_assigned_voucher_id_fkey(voucher_code)&router_id=eq." + encodeURIComponent(routerId) + "&request_token_hash=eq." + requestHash + "&limit=1");
      if (!saved.ok) return fail("portal_request_lookup_failed", 502);
      const rows = await saved.json();
      const restored = rows[0] || null;
      return json({ ok: true, request: restored ? { ...restored, assigned_voucher: (Array.isArray(restored.vouchers) ? restored.vouchers[0] : restored.vouchers) || null } : null });
    }

    if (request.method === "GET" && url.pathname === "/api/me") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      try {
        const check = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", {
          method: "POST",
          body: JSON.stringify({ check_user_id: user.id }),
        });
        if (!check.ok) return fail("admin_check_unavailable", 502);
        return json({ ok: true, user: { id: user.id, email: user.email }, is_platform_admin: (await check.json()) === true });
      } catch { return fail("admin_check_unavailable", 502); }
    }

    if (request.method === "GET" && url.pathname === "/api/portal/requests") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const adminCheck = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", {
        method: "POST", body: JSON.stringify({ check_user_id: user.id })
      });
      if (!adminCheck.ok) return fail("admin_check_unavailable", 502);
      const isAdmin = (await adminCheck.json()) === true;
      let routerFilter = "";
      if (!isAdmin) {
        const businessesResponse = await supabaseRequest(env, "/rest/v1/businesses?select=id&owner_user_id=eq." + encodeURIComponent(user.id) + "&status=eq.approved");
        if (!businessesResponse.ok) return fail("business_ownership_check_failed", 502);
        const businesses = await businessesResponse.json();
        if (!businesses.length) return json({ ok: true, requests: [] });
        const businessIds = businesses.map(item => item.id);
        const routersResponse = await supabaseRequest(env, "/rest/v1/routers?select=id&business_id=in.(" + businessIds.map(encodeURIComponent).join(",") + ")");
        if (!routersResponse.ok) return fail("router_ownership_check_failed", 502);
        const routers = await routersResponse.json();
        if (!routers.length) return json({ ok: true, requests: [] });
        routerFilter = "&router_id=in.(" + routers.map(item => encodeURIComponent(item.id)).join(",") + ")";
      }
      const response = await supabaseRequest(env, "/rest/v1/captive_portal_requests?select=id,router_id,package_id,payment_phone,status,created_at,voucher_packages(name,price_tzs),routers!inner(router_name,businesses!inner(name))&status=eq.pending" + routerFilter + "&order=created_at.desc&limit=100");
      if (!response.ok) return fail("portal_requests_unavailable", 502);
      const rows = await response.json();
      const requests = await Promise.all(rows.map(async item => {
        const router = Array.isArray(item.routers) ? item.routers[0] : item.routers;
        const business = Array.isArray(router?.businesses) ? router.businesses[0] : router?.businesses;
        const pkg = Array.isArray(item.voucher_packages) ? item.voucher_packages[0] : item.voucher_packages;
        const availableResponse = await supabaseRequest(env, "/rest/v1/vouchers?select=id,voucher_code,code_hint,amount_tzs,last_router_sync_at&router_id=eq." + encodeURIComponent(item.router_id) + "&package_id=eq." + encodeURIComponent(item.package_id) + "&status=eq.unused&sold_at=is.null&last_router_sync_at=not.is.null&order=created_at.asc&limit=100");
        if (!availableResponse.ok) throw new Error("portal_available_vouchers_unavailable");
        const availableVouchers = await availableResponse.json();
        return {
          id: item.id, payment_phone: item.payment_phone, status: item.status, created_at: item.created_at,
          package_name: pkg?.name || "Kifurushi", amount_tzs: pkg?.price_tzs || 0,
          router_name: router?.router_name || "", business_name: business?.name || "",
          available_vouchers: availableVouchers
        };
      }));
      return json({ ok: true, requests });
    }

    if (request.method === "POST" && url.pathname.startsWith("/api/portal/requests/") && url.pathname.endsWith("/assign")) {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const requestId = url.pathname.split("/")[4];
      let body;
      try { body = await readJson(request, 2048); } catch (error) { return fail(error.message, 400); }
      const voucherId = typeof body.voucher_id === "string" ? body.voucher_id : "";
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(requestId) || !uuid.test(voucherId)) return fail("invalid_portal_request_or_voucher");
      const adminCheck = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", {
        method: "POST", body: JSON.stringify({ check_user_id: user.id })
      });
      if (!adminCheck.ok) return fail("admin_check_unavailable", 502);
      const isAdmin = (await adminCheck.json()) === true;
      const lookup = await supabaseRequest(env, "/rest/v1/captive_portal_requests?select=id,router_id,package_id,status,routers!inner(businesses!inner(owner_user_id))&id=eq." + encodeURIComponent(requestId) + "&status=eq.pending");
      if (!lookup.ok) return fail("portal_request_lookup_failed", 502);
      const row = (await lookup.json())[0];
      if (!row) return fail("pending_portal_request_not_found", 404);
      const router = Array.isArray(row.routers) ? row.routers[0] : row.routers;
      const business = Array.isArray(router?.businesses) ? router.businesses[0] : router?.businesses;
      if (!isAdmin && business?.owner_user_id !== user.id) return fail("portal_request_forbidden", 403);
      const assigned = await supabaseRequest(env, "/rest/v1/rpc/eam_assign_portal_voucher", {
        method: "POST", body: JSON.stringify({ p_request_id: requestId, p_voucher_id: voucherId })
      });
      if (!assigned.ok) {
        const detail = await assigned.text().catch(() => "");
        if (assigned.status === 404 || detail.includes("voucher_not_available")) return fail("voucher_not_available_for_portal", 409);
        return fail("portal_voucher_assignment_failed", 502);
      }
      const result = await assigned.json();
      return json({ ok: true, assignment: result });
    }

    if (request.method === "POST" && url.pathname.startsWith("/api/portal/requests/") && url.pathname.endsWith("/fulfill")) {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const requestId = url.pathname.split("/")[4];
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)) return fail("invalid_portal_request_id");
      const adminCheck = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", {
        method: "POST", body: JSON.stringify({ check_user_id: user.id })
      });
      if (!adminCheck.ok) return fail("admin_check_unavailable", 502);
      const isAdmin = (await adminCheck.json()) === true;
      const lookup = await supabaseRequest(env, "/rest/v1/captive_portal_requests?select=id,router_id,routers!inner(businesses!inner(owner_user_id))&id=eq." + encodeURIComponent(requestId) + "&status=eq.pending");
      if (!lookup.ok) return fail("portal_request_lookup_failed", 502);
      const row = (await lookup.json())[0];
      if (!row) return fail("pending_portal_request_not_found", 404);
      const router = Array.isArray(row.routers) ? row.routers[0] : row.routers;
      const business = Array.isArray(router?.businesses) ? router.businesses[0] : router?.businesses;
      if (!isAdmin && business?.owner_user_id !== user.id) return fail("portal_request_forbidden", 403);
      const updated = await supabaseRequest(env, "/rest/v1/captive_portal_requests?id=eq." + encodeURIComponent(requestId) + "&status=eq.pending", {
        method: "PATCH", headers: { prefer: "return=representation" },
        body: JSON.stringify({ status: "fulfilled", updated_at: new Date().toISOString() })
      });
      if (!updated.ok) return fail("portal_request_update_failed", 502);
      const rows = await updated.json();
      if (!rows.length) return fail("pending_portal_request_not_found", 404);
      return json({ ok: true, status: "fulfilled" });
    }

    if (request.method === "POST" && url.pathname.startsWith("/api/portal/requests/") && url.pathname.endsWith("/reject")) {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const requestId = url.pathname.split("/")[4];
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)) return fail("invalid_portal_request_id");
      const adminCheck = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", {
        method: "POST", body: JSON.stringify({ check_user_id: user.id })
      });
      if (!adminCheck.ok) return fail("admin_check_unavailable", 502);
      const isAdmin = (await adminCheck.json()) === true;
      const lookup = await supabaseRequest(env, "/rest/v1/captive_portal_requests?select=id,router_id,routers!inner(businesses!inner(owner_user_id))&id=eq." + encodeURIComponent(requestId) + "&status=eq.pending");
      if (!lookup.ok) return fail("portal_request_lookup_failed", 502);
      const row = (await lookup.json())[0];
      if (!row) return fail("pending_portal_request_not_found", 404);
      const router = Array.isArray(row.routers) ? row.routers[0] : row.routers;
      const business = Array.isArray(router?.businesses) ? router.businesses[0] : router?.businesses;
      if (!isAdmin && business?.owner_user_id !== user.id) return fail("portal_request_forbidden", 403);
      const updated = await supabaseRequest(env, "/rest/v1/captive_portal_requests?id=eq." + encodeURIComponent(requestId) + "&status=eq.pending", {
        method: "PATCH", headers: { prefer: "return=representation" },
        body: JSON.stringify({ status: "cancelled", updated_at: new Date().toISOString() })
      });
      if (!updated.ok) return fail("portal_request_rejection_failed", 502);
      const rows = await updated.json();
      if (!rows.length) return fail("pending_portal_request_not_found", 404);
      return json({ ok: true, status: "cancelled" });
    }

    if (request.method === "GET" && url.pathname === "/api/admin/businesses") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const check = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", { method: "POST", body: JSON.stringify({ check_user_id: user.id }) });
      if (!check.ok || (await check.json()) !== true) return fail("platform_admin_required", 403);
      const response = await supabaseRequest(env, "/rest/v1/businesses?select=id,name,business_type,phone,location,status,created_at,owner_user_id&order=created_at.desc");
      if (!response.ok) return fail("admin_business_list_unavailable", 502);
      return json({ ok: true, businesses: await response.json() });
    }

    if (request.method === "POST" && url.pathname.startsWith("/api/admin/businesses/")) {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const check = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", { method: "POST", body: JSON.stringify({ check_user_id: user.id }) });
      if (!check.ok || (await check.json()) !== true) return fail("platform_admin_required", 403);
      const businessId = decodeURIComponent(url.pathname.slice("/api/admin/businesses/".length));
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(businessId)) return fail("invalid_business_id");
      let body;
      try { body = await readJson(request); } catch (error) { return fail(error.message); }
      if (!["approved", "rejected"].includes(body.status)) return fail("invalid_business_status");
      const response = await supabaseRequest(env, "/rest/v1/businesses?id=eq." + encodeURIComponent(businessId) + "&status=eq.pending", {
        method: "PATCH", headers: { prefer: "return=representation" }, body: JSON.stringify({ status: body.status, updated_at: new Date().toISOString() })
      });
      if (!response.ok) return fail("business_review_failed", 502);
      const rows = await response.json();
      if (!rows.length) return fail("pending_business_not_found", 404);
      return json({ ok: true, business: rows[0] });
    }

    if (request.method === "POST" && url.pathname === "/api/router/checkin") {
      let body;
      try { body = await readJson(request, 4096); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const token = typeof body.token === "string" ? body.token : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId) || !/^[0-9a-f]{64}$/.test(token)) return fail("invalid_router_credentials", 401);
      const lookup = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,router_token_hash,first_seen_at,subscription_status,integration_status&id=eq." + encodeURIComponent(routerId));
      if (!lookup.ok) return fail("router_lookup_failed", 502);
      const rows = await lookup.json();
      const router = rows[0];
      const stored = typeof router?.router_token_hash === "string" ? (router.router_token_hash.startsWith("\\x") ? router.router_token_hash.slice(2) : router.router_token_hash).toLowerCase() : "";
      const supplied = await sha256Hex(token);
      if (!router || !safeEqual(stored, supplied)) return fail("invalid_router_credentials", 401);
      const businessCheck = await supabaseRequest(env, "/rest/v1/businesses?select=id&id=eq." + encodeURIComponent(router.business_id) + "&status=eq.approved");
      if (!businessCheck.ok) return fail("business_check_failed", 502);
      if (!(await businessCheck.json()).length) return fail("business_not_approved", 403);
      const now = new Date().toISOString();
      if (!["trial", "active"].includes(router.subscription_status)) {
        if (router.integration_status !== "suspended") {
          const suspended = await supabaseRequest(env, "/rest/v1/routers?id=eq." + encodeURIComponent(routerId), {
            method: "PATCH", headers: { prefer: "return=minimal" },
            body: JSON.stringify({ integration_status: "suspended", last_seen_at: now, updated_at: now })
          });
          if (!suspended.ok) return fail("router_subscription_state_update_failed", 502);
        }
        return fail("router_subscription_inactive", 402);
      }
      const patch = { integration_status: "online", last_seen_at: now, updated_at: now };
      if (!router.first_seen_at) patch.first_seen_at = now;
      if (typeof body.identity === "string" && body.identity.length <= 120) patch.identity = body.identity;
      if (typeof body.model === "string" && body.model.length <= 120) patch.model = body.model;
      if (typeof body.routeros_version === "string" && body.routeros_version.length <= 40) patch.routeros_version = body.routeros_version;
      const updated = await supabaseRequest(env, "/rest/v1/routers?id=eq." + encodeURIComponent(routerId), {
        method: "PATCH", headers: { prefer: "return=minimal" }, body: JSON.stringify(patch)
      });
      if (!updated.ok) return fail("router_checkin_update_failed", 502);
      const expiredLookup = await supabaseRequest(env, "/rest/v1/vouchers?select=id&router_id=eq." + encodeURIComponent(routerId) + "&status=eq.active&expires_at=lte." + encodeURIComponent(now) + "&limit=100");
      if (!expiredLookup.ok) return fail("voucher_expiry_lookup_failed", 502);
      const expiredVouchers = await expiredLookup.json();
      if (expiredVouchers.length) {
        const expiryCommands = expiredVouchers.map(v => ({
          router_id: routerId,
          command_type: "voucher_disable",
          payload: { voucher_id: v.id }
        }));
        const expiryQueued = await supabaseRequest(env, "/rest/v1/router_commands", {
          method: "POST", headers: { prefer: "return=minimal" }, body: JSON.stringify(expiryCommands)
        });
        if (!expiryQueued.ok) return fail("voucher_expiry_queue_failed", 502);
        const expiredIds = expiredVouchers.map(v => v.id);
        const expirySaved = await supabaseRequest(env, "/rest/v1/vouchers?id=in.(" + expiredIds.map(encodeURIComponent).join(",") + ")", {
          method: "PATCH", headers: { prefer: "return=minimal" }, body: JSON.stringify({ status: "expired" })
        });
        if (!expirySaved.ok) return fail("voucher_expiry_update_failed", 502);
      }
      let commands = [];
      if (body.heartbeat_only !== true) {
        // Deliver new commands immediately, but rate-limit failed-command retries to one attempt per minute.
        // This prevents a 15-second scheduler (or duplicate agents) from hammering the same bad command.
        const pending = await supabaseRequest(env, "/rest/v1/router_commands?select=id,command_type,payload,attempts&router_id=eq." +
          encodeURIComponent(routerId) + "&status=eq.pending&order=created_at.asc&limit=50");
        if (!pending.ok) return fail("router_command_queue_unavailable", 502);
        commands = await pending.json();
        const retrySlots = Math.max(0, 50 - commands.length);
        if (retrySlots > 0) {
          const retryBefore = new Date(Date.now() - 60000).toISOString();
          const failed = await supabaseRequest(env, "/rest/v1/router_commands?select=id,command_type,payload,attempts&router_id=eq." +
            encodeURIComponent(routerId) + "&status=eq.failed&or=(acknowledged_at.is.null,acknowledged_at.lt." +
            encodeURIComponent(retryBefore) + ")&order=attempts.asc,created_at.asc&limit=" + retrySlots);
          if (!failed.ok) return fail("router_command_retry_queue_unavailable", 502);
          commands = commands.concat(await failed.json());
        }
      }
      return json({ ok: true, status: "online", checked_at: now, commands });
    }

    if (request.method === "POST" && url.pathname.startsWith("/api/routers/") && url.pathname.endsWith("/pair")) {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const routerId = url.pathname.split("/")[3];
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId)) return fail("invalid_router_id");
      const ownership = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,businesses!inner(owner_user_id,status)&id=eq." + encodeURIComponent(routerId) + "&businesses.owner_user_id=eq." + encodeURIComponent(user.id) + "&businesses.status=eq.approved");
      if (!ownership.ok) return fail("router_ownership_check_failed", 502);
      const rows = await ownership.json();
      if (!rows[0]) return fail("approved_router_not_found", 404);
      const token = randomToken();
      const tokenHash = await sha256Hex(token);
      const saved = await supabaseRequest(env, "/rest/v1/routers?id=eq." + encodeURIComponent(routerId), {
        method: "PATCH", headers: { prefer: "return=minimal" },
        body: JSON.stringify({ router_token_hash: "\\x" + tokenHash, integration_status: "pending", last_seen_at: null, updated_at: new Date().toISOString() })
      });
      if (!saved.ok) return fail("router_pairing_setup_failed", 502);
      const common = [
        '/system scheduler remove [find name="eam-wifi-heartbeat"]',
        '/system scheduler remove [find name="eam-wifi-agent"]',
        '/system scheduler remove [find name="eam-wifi-command-agent"]',
        '/system script remove [find name="eam-wifi-heartbeat"]',
        '/system script remove [find name="eam-wifi-agent"]',
        '/system script remove [find name="eam-wifi-command-agent"]'
      ];
      const heartbeatLines = [
        ':local routerId "' + routerId + '"',
        ':local token "' + token + '"',
        ":local payload (\"{\\\"router_id\\\":\\\"\" . $routerId . \"\\\",\\\"token\\\":\\\"\" . $token . \"\\\",\\\"heartbeat_only\\\":true}\")",
        ":do {",
        "  :local response [/tool fetch url=\"https://muhibu.eckson.workers.dev/api/router/checkin\" http-method=post http-header-field=\"Content-Type: application/json\" http-data=$payload check-certificate=yes output=user as-value]",
        "  :local responseData ($response->\"data\")",
        "  :local parsed [:deserialize from=json value=$responseData]",
        "  :if (($parsed->\"ok\") != true) do={ :error \"MUHIBU heartbeat rejected\" }",
        "} on-error={ :log warning \"MUHIBU heartbeat failed\"; :return }",
        ":local usageRecords \"\"",
        ":local usageFirst true",
        ":foreach userId in=[/ip hotspot user find] do={",
        "  :local username [/ip hotspot user get $userId name]",
        "  :if ([:pick $username 0 3] = \"EAM\") do={",
        "    :local comment [/ip hotspot user get $userId comment]",
        "    :local voucherId \"\"",
        "    :if ([:pick $comment 0 9] = \"EAM-WIFI:\") do={ :set voucherId [:pick $comment 9 [:len $comment]] }",
        "    :if ($voucherId != \"\") do={",
        "      :local quota [/ip hotspot user get $userId limit-uptime]",
        "      :local used [/ip hotspot user get $userId uptime]",
        "      :local usedTime [:totime $used]",
        "      :local activeIds [/ip hotspot active find where user=$username]",
        "      :local activeTime \"0s\"",
        "      :local activeJson \"false\"",
        "      :if ([:len $activeIds] > 0) do={ :set activeJson \"true\"; :set activeTime [/ip hotspot active get [:pick $activeIds 0] uptime] }",
        "      :if (($usedTime > 0s) || ($activeJson = \"true\")) do={",
        "        :if (!$usageFirst) do={ :set usageRecords ($usageRecords . \",\") }",
        "        :set usageFirst false",
        "        :set usageRecords ($usageRecords . \"{\\\"voucher_id\\\":\\\"\" . $voucherId . \"\\\",\\\"username\\\":\\\"\" . $username . \"\\\",\\\"limit_uptime\\\":\\\"\" . $quota . \"\\\",\\\"uptime\\\":\\\"\" . $used . \"\\\",\\\"active_uptime\\\":\\\"\" . $activeTime . \"\\\",\\\"is_active\\\":\" . $activeJson . \"}\")",
        "      }",
        "    }",
        "  }",
        "}",
        ":if ([:len $usageRecords] > 0) do={",
        "  :local usagePayload (\"{\\\"router_id\\\":\\\"\" . $routerId . \"\\\",\\\"token\\\":\\\"\" . $token . \"\\\",\\\"vouchers\\\":[\" . $usageRecords . \"]}\")",
        "  :do {",
        "    :local usageResponse [/tool fetch url=\"https://muhibu.eckson.workers.dev/api/router/vouchers/usage-sync\" http-method=post http-header-field=\"Content-Type: application/json\" http-data=$usagePayload check-certificate=yes output=user as-value]",
        "    :local usageData ($usageResponse->\"data\")",
        "    :local usageResult [:deserialize from=json value=$usageData]",
        "    :if (($usageResult->\"ok\") = true) do={",
        "      :log info (\"MUHIBU usage sync: \" . ($usageResult->\"synced_count\") . \" saved; \" . ($usageResult->\"ignored_count\") . \" ignored\")",
        "    } else={ :log warning \"MUHIBU usage sync returned an error\" }",
        "  } on-error={ :log warning \"MUHIBU voucher usage sync failed\" }",
        "}",
        ":local activeRecords \"\"",
        ":local activeFirst true",
        ":foreach activeId in=[/ip hotspot active find] do={",
        "  :local activeUser [/ip hotspot active get $activeId user]",
        "  :if ([:pick $activeUser 0 3] = \"EAM\") do={",
        "    :if (!$activeFirst) do={ :set activeRecords ($activeRecords . \",\" ) }",
        "    :set activeFirst false",
        "    :local activeAddress [/ip hotspot active get $activeId address]",
        "    :local activeMac [/ip hotspot active get $activeId mac-address]",
        "    :local activeLogin [/ip hotspot active get $activeId login-by]",
        "    :local activeUptime [/ip hotspot active get $activeId uptime]",
        "    :local activeLeft [/ip hotspot active get $activeId session-time-left]",
        "    :local activeUserIds [/ip hotspot user find where name=$activeUser]",
        "    :local activeIn 0",
        "    :local activeOut 0",
        "    :if ([:len $activeUserIds] > 0) do={",
        "      :set activeIn [/ip hotspot user get [:pick $activeUserIds 0] bytes-in]",
        "      :set activeOut [/ip hotspot user get [:pick $activeUserIds 0] bytes-out]",
        "    }",
        "    :local activeServer [/ip hotspot active get $activeId server]",
        "    :set activeRecords ($activeRecords . \"{\\\"username\\\":\\\"\" . $activeUser . \"\\\",\\\"address\\\":\\\"\" . $activeAddress . \"\\\",\\\"mac_address\\\":\\\"\" . $activeMac . \"\\\",\\\"login_by\\\":\\\"\" . $activeLogin . \"\\\",\\\"uptime\\\":\\\"\" . $activeUptime . \"\\\",\\\"session_time_left\\\":\\\"\" . $activeLeft . \"\\\",\\\"bytes_in\\\":\" . $activeIn . \",\\\"bytes_out\\\":\" . $activeOut . \",\\\"server\\\":\\\"\" . $activeServer . \"\\\"}\")",
        "  }",
        "}",
        ":local activePayload (\"{\\\"router_id\\\":\\\"\" . $routerId . \"\\\",\\\"token\\\":\\\"\" . $token . \"\\\",\\\"sessions\\\":[\" . $activeRecords . \"]}\")",
        ":do {",
        "  :local activeResponse [/tool fetch url=\"https://muhibu.eckson.workers.dev/api/router/active-sessions\" http-method=post http-header-field=\"Content-Type: application/json\" http-data=$activePayload check-certificate=yes output=user as-value]",
        "  :local activeData ($activeResponse->\"data\")",
        "  :local activeResult [:deserialize from=json value=$activeData]",
        "  :if (($activeResult->\"ok\") = true) do={ :log info (\"MUHIBU active sessions: \" . ($activeResult->\"active_count\") . \" saved\") } else={ :log warning \"MUHIBU active session sync returned an error\" }",
        "} on-error={ :log warning \"MUHIBU active session sync failed\" }"
      ];
      const agentLines = [
        ":if ([/system script job print count-only as-value where script=[:jobname]] > 1) do={ :log warning \"MUHIBU agent: overlapping run skipped\"; :return }",
        ":local routerId \"" + routerId + "\"",
        ":local token \"" + token + "\"",
        ":local payload (\"{\\\"router_id\\\":\\\"\" . $routerId . \"\\\",\\\"token\\\":\\\"\" . $token . \"\\\"}\")",
        ":do {",
        "  :local response [/tool fetch url=\"https://muhibu.eckson.workers.dev/api/router/checkin\" http-method=post http-header-field=\"Content-Type: application/json\" http-data=$payload check-certificate=yes output=user as-value]",
        "  :local responseData ($response->\"data\")",
        "  :local parsed [:deserialize from=json value=$responseData]",
        "  :if (($parsed->\"ok\") != true) do={ :error \"MUHIBU command poll rejected\" }",
        "  :foreach cmd in=($parsed->\"commands\") do={",
        "    :local commandId ($cmd->\"id\")",
        "    :local commandType ($cmd->\"command_type\")",
        "    :local commandPayload ($cmd->\"payload\")",
        "    :local voucherId ($commandPayload->\"voucher_id\")",
        "    :local succeeded true",
        ":local commandError \"\"",
        "    :onerror commandError in={",
        "      :if ($commandType=\"voucher_upsert\") do={",
        "        :local username ($commandPayload->\"username\")",
        "        :local password ($commandPayload->\"password\")",
        "        :local seconds ($commandPayload->\"included_seconds\")",
        "        :local timeMode ($commandPayload->\"time_mode\")",
        "        :local validitySecondsRaw ($commandPayload->\"validity_seconds\")",
        ":local validitySeconds $validitySecondsRaw",
        ":if ([:typeof $validitySecondsRaw]=\"str\") do={ :set validitySeconds [:tonum $validitySecondsRaw] }",
        "        :local voucherComment (\"EAM-WIFI:\" . $voucherId)",
        "        :local existingByVoucher [/ip hotspot user find where comment=$voucherComment]",
        "        :if ([:len $existingByVoucher] = 0) do={ :set existingByVoucher [/ip hotspot user find where comment=$voucherId] }",
        "        :if ([:len $existingByVoucher] > 0) do={",
        "          :local existingName [/ip hotspot user get [:pick $existingByVoucher 0] name]",
        "          :if ($existingName != $username) do={ :error \"voucher_id_exists_with_different_username\" }",
        "          :log info (\"MUHIBU voucher already exists and username verified; preserving RouterOS counters: \" . $username)",
        "        } else={",
        "          :local existingByName [/ip hotspot user find where name=$username]",
        "          :if ([:len $existingByName] > 0) do={",
        "            :error \"Hotspot username exists without matching MUHIBU voucher ID; refusing overwrite\"",
        "          } else={",
        "            :local limitText \"0s\"",
        "            :if ($timeMode=\"uptime\") do={",
        "              :if ([:typeof $seconds]!=\"num\" || $seconds <= 0) do={ :error \"Invalid uptime voucher duration\" }",
        "              :set limitText ($seconds . \"s\")",
        "            } else={",
        "              :if ($timeMode!=\"calendar\" || [:typeof $validitySeconds]!=\"num\" || $validitySeconds <= 0) do={ :error \"Invalid calendar voucher validity\" }",
        "            }",
        "            /ip hotspot user add name=$username password=$password profile=default disabled=no limit-uptime=$limitText comment=$voucherComment",
        "            :local verifiedIds [/ip hotspot user find where comment=$voucherComment]",
        "            :if ([:len $verifiedIds] != 1) do={ :error \"voucher_add_not_confirmed_on_router\" }",
        "            :local verifiedName [/ip hotspot user get [:pick $verifiedIds 0] name]",
        "            :if ($verifiedName != $username) do={ :error \"voucher_add_username_verification_failed\" }",
        "            :log info (\"MUHIBU voucher verified on RouterOS: \" . $username)",
        "          }",
        "        }",
        "      } else={",
        "        :if ($commandType=\"voucher_disable\") do={",
        "          :local voucherComment (\"EAM-WIFI:\" . $voucherId)",
        "          :local matches [/ip hotspot user find where comment=$voucherComment]",
        "          :if ([:len $matches] = 0) do={ :set matches [/ip hotspot user find where comment=$voucherId] }",
        "          :local legacyUsername ($commandPayload->\"username\")",
        "          :if ([:len $matches] = 0 && [:typeof $legacyUsername] = \"str\" && [:len $legacyUsername] > 0) do={ :set matches [/ip hotspot user find where name=$legacyUsername] }",
        "          :foreach userId in=$matches do={",
        "            :local username [/ip hotspot user get $userId name]",
        "            :local activeIds [/ip hotspot active find where user=$username]",
        "            :if ([:len $activeIds] > 0) do={ /ip hotspot active remove $activeIds }",
        "            :local cookieIds [/ip hotspot cookie find where user=$username]",
        "            :if ([:len $cookieIds] > 0) do={ /ip hotspot cookie remove $cookieIds }",
        "            /ip hotspot user disable $userId",
        "          }",
        "        } else={ :error \"Unsupported MUHIBU command\" }",
        "      }",
        "    } do={ :set succeeded false; :log warning (\"MUHIBU command failed \" . $commandId . \": \" . $commandError) }",
        "    :local ackOk \"false\"",
        "    :if ($succeeded) do={ :set ackOk \"true\" }",
        "    :local errorJson \"null\"",
        "    :if (!$succeeded) do={ :set errorJson [:serialize value=$commandError to=json] }",
        "    :local ackPayload (\"{\\\"router_id\\\":\\\"\" . $routerId . \"\\\",\\\"token\\\":\\\"\" . $token . \"\\\",\\\"command_id\\\":\\\"\" . $commandId . \"\\\",\\\"ok\\\":\" . $ackOk . \",\\\"error\\\":\" . $errorJson . \"}\")",
        "    :local ackError \"\"",
        "    :local ackFailed [:onerror e in={",
        "      :local ackResponse [/tool fetch url=\"https://muhibu.eckson.workers.dev/api/router/commands/ack\" http-method=post http-header-field=\"Content-Type: application/json\" http-data=$ackPayload check-certificate=yes output=user as-value]",
        "      :if (($ackResponse->\"status\") != \"finished\") do={ :error \"ack_fetch_not_finished\" }",
        "      :local ackData [:deserialize from=json value=($ackResponse->\"data\")]",
        "      :if (($ackData->\"ok\") != true) do={ :error \"ack_api_rejected\" }",
        "    } do={ :set ackError $e }]",
        "    :if ($ackFailed) do={ :log warning (\"MUHIBU command acknowledgement failed: \" . $ackError) } else={ :log info (\"MUHIBU command acknowledgement confirmed: \" . $commandId) }",
        "  }",
        "} on-error={ :log warning \"MUHIBU agent poll failed\" }"
      ];
      const heartbeat = ['/system script add name="eam-wifi-heartbeat" policy=ftp,read,write,test source={', ...heartbeatLines.map(line => "  " + line), '}'];
      const agent = ['/system script add name="eam-wifi-agent" policy=ftp,read,write,test source={', ...agentLines.map(line => "  " + line), '}'];
      const script = [...common, ...heartbeat, '/system scheduler add name="eam-wifi-heartbeat" interval=1m policy=ftp,read,write,test on-event="/system script run eam-wifi-heartbeat"', ...agent, '/system scheduler add name="eam-wifi-agent" interval=15s policy=ftp,read,write,test on-event="/system script run eam-wifi-agent"', '/system script run eam-wifi-heartbeat', '/system script run eam-wifi-agent'].join("\n");
      return json({ ok: true, router_id: routerId, routeros_script_b64: btoa(script), token_once: true });
    }

    if (request.method === "GET" && url.pathname === "/api/routers") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const businessesResponse = await supabaseRequest(env, "/rest/v1/businesses?select=id,name,status,location&owner_user_id=eq." + encodeURIComponent(user.id) + "&status=eq.approved");
      if (!businessesResponse.ok) return fail("router_business_list_unavailable", 502);
      const businesses = await businessesResponse.json();
      if (!businesses.length) return json({ ok: true, businesses: [], routers: [] });
      const ids = businesses.map(b => b.id);
      const routerResponse = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,router_name,identity,serial_number,model,routeros_version,integration_status,subscription_status,last_seen_at,active_sync_at,created_at&business_id=in.(" + ids.map(encodeURIComponent).join(",") + ")&order=created_at.desc");
      if (!routerResponse.ok) return fail("router_list_unavailable", 502);
      const nameById = Object.fromEntries(businesses.map(b => [b.id, b.name]));
      const locationById = Object.fromEntries(businesses.map(b => [b.id, b.location || ""]));
      const routerRows = await routerResponse.json();
      const routers = routerRows.map(r => ({
        ...r,
        integration_status: r.integration_status === "suspended" ? "suspended" : (r.integration_status === "not_configured" ? "not_configured" : (r.last_seen_at && Date.now() - new Date(r.last_seen_at).getTime() <= 150000 ? "online" : "offline")),
        business_name: nameById[r.business_id] || "",
        business_location: locationById[r.business_id] || ""
      }));
      if (!routers.length) return json({ ok: true, businesses, routers: [] });

      // Read-only, owner-scoped rollups for the global multi-location dashboard.
      // Router data continues to arrive through outbound HTTPS; no RouterOS admin ports are exposed.
      const routerFilter = "in.(" + routers.map(r => encodeURIComponent(r.id)).join(",") + ")";
      const [voucherMetricsResponse, voucherSessionMetricsResponse, activeMetricsResponse, commandMetricsResponse] = await Promise.all([
        supabaseRequest(env, "/rest/v1/vouchers?select=id,router_id,amount_tzs,status,sold_at,activated_at,used_seconds&router_id=" + routerFilter + "&limit=50000"),
        supabaseRequest(env, "/rest/v1/voucher_sessions?select=voucher_id,router_id,connected_at,used_seconds&router_id=" + routerFilter + "&limit=50000"),
        supabaseRequest(env, "/rest/v1/router_active_sessions?select=router_id,bytes_in,bytes_out,last_seen_at&router_id=" + routerFilter + "&limit=10000"),
        supabaseRequest(env, "/rest/v1/router_commands?select=router_id,status,attempts,created_at&router_id=" + routerFilter + "&status=in.(pending,failed)&limit=50000")
      ]);
      const voucherMetricRows = voucherMetricsResponse.ok ? await voucherMetricsResponse.json() : [];
      const voucherSessionMetricRows = voucherSessionMetricsResponse.ok ? await voucherSessionMetricsResponse.json() : [];
      const vouchersWithSessionHistory = new Set(voucherSessionMetricRows.map(session => session.voucher_id).filter(Boolean));
      const activeMetricRows = activeMetricsResponse.ok ? await activeMetricsResponse.json() : [];
      const commandMetricRows = commandMetricsResponse.ok ? await commandMetricsResponse.json() : [];
      const statsByRouter = new Map(routers.map(r => [r.id, {
        voucher_count: 0, voucher_value_tzs: 0, sold_voucher_count: 0, unsold_voucher_count: 0, sold_value_tzs: 0, used_voucher_count: 0, revoked_voucher_count: 0, active_clients: 0,
        download_bytes: 0, upload_bytes: 0, pending_commands: 0, failed_commands: 0,
        active_sync_state: "waiting"
      }]));
      for (const voucher of voucherMetricRows) {
        const stats = statsByRouter.get(voucher.router_id);
        if (!stats) continue;
        stats.voucher_count += 1;
        const amount = Math.max(0, Number(voucher.amount_tzs) || 0);
        stats.voucher_value_tzs += amount;
        const status = String(voucher.status || "").toLowerCase();
        const isRevoked = status === "revoked";
        const isSold = Boolean(voucher.sold_at);
        const hasUsage = vouchersWithSessionHistory.has(voucher.id) || Number(voucher.used_seconds || 0) > 0 ||
          ["active", "paused", "exhausted"].includes(status);
        if (hasUsage) stats.used_voucher_count += 1;
        if (isRevoked) {
          stats.revoked_voucher_count += 1;
        } else if (isSold) {
          stats.sold_voucher_count += 1;
          stats.sold_value_tzs += amount;
        } else {
          stats.unsold_voucher_count += 1;
        }
      }
      const routerById = new Map(routers.map(r => [r.id, r]));
      for (const session of activeMetricRows) {
        const stats = statsByRouter.get(session.router_id);
        const router = routerById.get(session.router_id);
        if (!stats || !router?.active_sync_at) continue;
        const syncAge = Date.now() - new Date(router.active_sync_at).getTime();
        const seenAge = Date.now() - new Date(session.last_seen_at).getTime();
        if (!Number.isFinite(syncAge) || syncAge < -30000 || syncAge > 90000 ||
            !Number.isFinite(seenAge) || seenAge < -30000 || seenAge > 90000) continue;
        stats.active_clients += 1;
        stats.download_bytes += Math.max(0, Number(session.bytes_out) || 0);
        stats.upload_bytes += Math.max(0, Number(session.bytes_in) || 0);
      }
      for (const command of commandMetricRows) {
        const stats = statsByRouter.get(command.router_id);
        if (!stats) continue;
        if (command.status === "pending") stats.pending_commands += 1;
        if (command.status === "failed") stats.failed_commands += 1;
      }
      for (const router of routers) {
        const stats = statsByRouter.get(router.id);
        const syncAge = router.active_sync_at ? Date.now() - new Date(router.active_sync_at).getTime() : null;
        stats.active_sync_state = Number.isFinite(syncAge) && syncAge >= -30000 && syncAge <= 90000
          ? "fresh" : (router.active_sync_at ? "stale" : "waiting");
        router.stats = stats;
      }
      return json({ ok: true, businesses, routers });
    }

    if (request.method === "POST" && url.pathname.startsWith("/api/routers/") && url.pathname.endsWith("/disable") && url.pathname.includes("/users/")) {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const parts = url.pathname.split("/");
      const routerId = parts[3] || "";
      const username = decodeURIComponent(parts[5] || "").trim().toUpperCase();
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      const validUsername = /^EAM(?:[A-Z0-9]{10}|-[A-Z0-9]{8}-[A-Z0-9]{8})$/;
      if (!uuid.test(routerId) || !validUsername.test(username)) return fail("invalid_router_or_hotspot_username", 400);
      const ownership = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,last_seen_at,businesses!inner(owner_user_id,status)&id=eq." + encodeURIComponent(routerId) + "&businesses.owner_user_id=eq." + encodeURIComponent(user.id) + "&businesses.status=eq.approved");
      if (!ownership.ok) return fail("router_ownership_check_failed", 502);
      const ownedRouter = (await ownership.json())[0];
      if (!ownedRouter) return fail("approved_router_not_found", 404);

      let voucherId = "";
      const newVoucherLookup = await supabaseRequest(env, "/rest/v1/vouchers?select=id&router_id=eq." + encodeURIComponent(routerId) + "&voucher_code=eq." + encodeURIComponent(username) + "&limit=1");
      if (!newVoucherLookup.ok) return fail("voucher_lookup_failed", 502);
      const newVoucher = (await newVoucherLookup.json())[0];
      if (newVoucher?.id) voucherId = newVoucher.id;
      if (!voucherId) {
        const legacyVoucherLookup = await supabaseRequest(env, "/rest/v1/legacy_vouchers?select=id&router_id=eq." + encodeURIComponent(routerId) + "&username=eq." + encodeURIComponent(username) + "&limit=1");
        if (!legacyVoucherLookup.ok) return fail("legacy_voucher_lookup_failed", 502);
        const legacyVoucher = (await legacyVoucherLookup.json())[0];
        if (legacyVoucher?.id) voucherId = legacyVoucher.id;
      }

      const pendingLookup = await supabaseRequest(env, "/rest/v1/router_commands?select=id,payload&router_id=eq." + encodeURIComponent(routerId) + "&command_type=eq.voucher_disable&status=in.(pending,failed)&order=created_at.desc&limit=100");
      if (!pendingLookup.ok) return fail("router_command_lookup_failed", 502);
      const existingCommand = (await pendingLookup.json()).find(command =>
        String(command.payload?.username || "").toUpperCase() === username
      );
      if (existingCommand) return json({ ok: true, command_id: existingCommand.id, status: "queued", already_queued: true });

      const queued = await supabaseRequest(env, "/rest/v1/router_commands?select=id,status,attempts", {
        method: "POST", headers: { prefer: "return=representation" },
        body: JSON.stringify({
          router_id: routerId,
          command_type: "voucher_disable",
          payload: { voucher_id: voucherId, username }
        })
      });
      if (!queued.ok) return fail("router_command_queue_failed", 502);
      const rows = await queued.json();
      if (!rows[0]) return fail("router_command_queue_failed", 502);
      const routerOnline = ownedRouter.last_seen_at && Date.now() - new Date(ownedRouter.last_seen_at).getTime() <= 150000;
      return json({
        ok: true, command_id: rows[0].id, status: "queued", attempts: rows[0].attempts || 0,
        delivery: routerOnline ? "waiting_for_router_acknowledgement" : "queued_until_router_reconnects"
      }, 202);
    }

    if (request.method === "POST" && url.pathname === "/api/routers") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      let body;
      try { body = await readJson(request); } catch (error) { return fail(error.message, error.message === "request_too_large" ? 413 : 400); }
      const businessId = typeof body.business_id === "string" ? body.business_id : "";
      const routerName = typeof body.router_name === "string" ? body.router_name.trim() : "";
      const model = typeof body.model === "string" ? body.model.trim() : null;
      const serial = typeof body.serial_number === "string" ? body.serial_number.trim() : null;
      const identity = typeof body.identity === "string" ? body.identity.trim() : null;
      const version = typeof body.routeros_version === "string" ? body.routeros_version.trim() : null;
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(businessId)) return fail("invalid_business_id");
      if (routerName.length < 2 || routerName.length > 100) return fail("invalid_router_name");
      if ([model,serial,identity,version].some(v => v && v.length > 120)) return fail("invalid_router_details");
      const ownerCheck = await supabaseRequest(env, "/rest/v1/businesses?select=id&id=eq." + encodeURIComponent(businessId) + "&owner_user_id=eq." + encodeURIComponent(user.id) + "&status=eq.approved");
      if (!ownerCheck.ok) return fail("business_check_failed", 502);
      if (!(await ownerCheck.json()).length) return fail("approved_business_required", 403);
      const response = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,router_name,model,serial_number,identity,routeros_version,integration_status,subscription_status,created_at", {
        method: "POST", headers: { prefer: "return=representation" },
        body: JSON.stringify({ business_id: businessId, router_name: routerName, model: model || null, serial_number: serial || null, identity: identity || null, routeros_version: version || null, integration_status: "not_configured", subscription_status: "active" })
      });
      if (!response.ok) return fail("router_registration_failed", 502);
      const rows = await response.json();
      if (!rows[0]) return fail("router_registration_failed", 502);
      return json({ ok: true, router: rows[0] }, 201);
    }

    if (request.method === "GET" && url.pathname === "/api/admin/routers") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const check = await supabaseRequest(env, "/rest/v1/rpc/eam_is_platform_admin", { method: "POST", body: JSON.stringify({ check_user_id: user.id }) });
      if (!check.ok || (await check.json()) !== true) return fail("platform_admin_required", 403);
      const response = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,router_name,identity,serial_number,model,routeros_version,integration_status,subscription_status,last_seen_at,created_at,businesses(name)&order=created_at.desc");
      if (!response.ok) return fail("admin_router_list_unavailable", 502);
      const routers = (await response.json()).map(r => ({ ...r, integration_status: r.integration_status === "not_configured" ? "not_configured" : (r.last_seen_at && Date.now() - new Date(r.last_seen_at).getTime() <= 150000 ? "online" : "offline") }));
      return json({ ok: true, routers });
    }

    if (request.method === "POST" && url.pathname === "/api/router/active-sessions") {
      let body;
      try { body = await readJson(request, 32768); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const token = typeof body.token === "string" ? body.token : "";
      const records = Array.isArray(body.sessions) ? body.sessions : null;
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(routerId) || !/^[0-9a-f]{64}$/.test(token) || !records || records.length > 100) return fail("invalid_active_sessions_request", 400);
      const routerLookup = await supabaseRequest(env, "/rest/v1/routers?select=id,router_token_hash,subscription_status,businesses!inner(status)&id=eq." + encodeURIComponent(routerId));
      if (!routerLookup.ok) return fail("router_lookup_failed", 502);
      const router = (await routerLookup.json())[0];
      const stored = typeof router?.router_token_hash === "string" ? (router.router_token_hash.startsWith("\\x") ? router.router_token_hash.slice(2) : router.router_token_hash).toLowerCase() : "";
      if (!router || router.businesses?.status !== "approved" || !["active","trial"].includes(router.subscription_status) || !safeEqual(stored, await sha256Hex(token))) return fail("invalid_router_credentials", 401);
      const now = new Date().toISOString();
      const seen = new Set();
      const rows = [];
      for (const item of records) {
        const username = typeof item.username === "string" ? item.username.trim().slice(0, 64) : "";
        if (!/^[A-Za-z0-9_.@-]{1,64}$/.test(username) || seen.has(username.toUpperCase())) return fail("invalid_or_duplicate_active_username", 400);
        seen.add(username.toUpperCase());
        const clean = value => typeof value === "string" && value.length <= 64 ? value : null;
        const byteCount = value => { const n = typeof value === "number" ? value : (typeof value === "string" && /^\d+$/.test(value) ? Number(value) : 0); return Number.isSafeInteger(n) && n >= 0 ? n : 0; };
        rows.push({
          router_id: routerId, username, address: clean(item.address), mac_address: clean(item.mac_address),
          login_by: clean(item.login_by), uptime: clean(item.uptime), session_time_left: clean(item.session_time_left),
          bytes_in: byteCount(item.bytes_in), bytes_out: byteCount(item.bytes_out),
          server: clean(item.server), last_seen_at: now
        });
      }
      const historyRows = rows.map(row => ({
        username: row.username, address: row.address, mac_address: row.mac_address,
        login_by: row.login_by, server: row.server, uptime: row.uptime,
        session_time_left: row.session_time_left, bytes_in: row.bytes_in, bytes_out: row.bytes_out
      }));
      // The database RPC atomically updates durable history and the live-session table.
      // It also converts cumulative HotSpot user counters into per-session byte deltas.
      const historySaved = await supabaseRequest(env, "/rest/v1/rpc/record_router_client_snapshot", {
        method: "POST", body: JSON.stringify({ p_router_id: routerId, p_sessions: historyRows })
      });
      if (!historySaved.ok) return fail("client_snapshot_save_failed", 502);
      const syncMarked = await supabaseRequest(env, "/rest/v1/routers?id=eq." + encodeURIComponent(routerId), {
        method: "PATCH", headers: { prefer: "return=minimal" }, body: JSON.stringify({ active_sync_at: now })
      });
      if (!syncMarked.ok) return fail("active_sync_timestamp_save_failed", 502);
      return json({ ok: true, router_id: routerId, active_count: rows.length, synced_at: now });
    }

    if (request.method === "POST" && url.pathname === "/api/router/vouchers/usage-sync") {
      let body;
      try { body = await readJson(request, 65536); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const token = typeof body.token === "string" ? body.token : "";
      const records = Array.isArray(body.vouchers) ? body.vouchers : [];
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(routerId) || !/^[0-9a-f]{64}$/.test(token) || records.length < 1 || records.length > 100) return fail("invalid_usage_sync_request", 400);
      const routerLookup = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,router_token_hash,subscription_status,businesses!inner(status)&id=eq." + encodeURIComponent(routerId));
      if (!routerLookup.ok) return fail("router_lookup_failed", 502);
      const router = (await routerLookup.json())[0];
      const stored = typeof router?.router_token_hash === "string" ? (router.router_token_hash.startsWith("\\x") ? router.router_token_hash.slice(2) : router.router_token_hash).toLowerCase() : "";
      if (!router || router.businesses?.status !== "approved" || !["active","trial"].includes(router.subscription_status) || !safeEqual(stored, await sha256Hex(token))) return fail("invalid_router_credentials", 401);

      const parseDurationSeconds = value => {
        if (typeof value === "number" && Number.isFinite(value) && value >= 0) return Math.floor(value);
        if (typeof value !== "string" || value.length > 64) return null;
        const raw = value.trim().toLowerCase();
        if (/^\d+:\d{2}:\d{2}$/.test(raw)) {
          const parts = raw.split(":").map(Number);
          return parts[0] * 3600 + parts[1] * 60 + parts[2];
        }
        let total = 0;
        let matched = "";
        const re = /(\d+(?:\.\d+)?)(w|d|h|m|s)/g;
        let part;
        while ((part = re.exec(raw)) !== null) {
          matched += part[0];
          const n = Number(part[1]);
          const factor = part[2] === "w" ? 604800 : part[2] === "d" ? 86400 : part[2] === "h" ? 3600 : part[2] === "m" ? 60 : 1;
          total += n * factor;
        }
        if (!matched || matched !== raw || !Number.isSafeInteger(Math.floor(total)) || total < 0 || total > 315360000) return null;
        return Math.floor(total);
      };

      const synced = [];
      const ignored = [];
      const seen = new Set();
      const now = new Date().toISOString();
      for (const item of records) {
        const voucherId = typeof item.voucher_id === "string" ? item.voucher_id : "";
        const username = typeof item.username === "string" ? item.username.trim().toUpperCase() : "";
        if (!uuid.test(voucherId) || !/^(?:EAM-[A-Z0-9-]{6,40}|EAM[A-Z0-9]{10})$/.test(username) || seen.has(voucherId)) {
          ignored.push(username || "invalid_record");
          continue;
        }
        seen.add(voucherId);
        const quotaSeconds = parseDurationSeconds(item.limit_uptime);
        const routerUsedSeconds = parseDurationSeconds(item.uptime);
        const activeSeconds = parseDurationSeconds(item.active_uptime ?? "0s");
        if (quotaSeconds === null || routerUsedSeconds === null || activeSeconds === null || typeof item.is_active !== "boolean") {
          ignored.push(username);
          continue;
        }
        const lookup = await supabaseRequest(env, "/rest/v1/vouchers?select=id,included_seconds,time_mode,status,used_seconds&router_id=eq." + encodeURIComponent(routerId) + "&id=eq." + encodeURIComponent(voucherId) + "&limit=1");
        if (!lookup.ok) return fail("voucher_usage_lookup_failed", 502);
        const voucher = (await lookup.json())[0];
        if (!voucher || voucher.time_mode !== "uptime" || !Number.isSafeInteger(Number(voucher.included_seconds)) ||
            Number(voucher.included_seconds) <= 0 || quotaSeconds !== Number(voucher.included_seconds)) {
          ignored.push(username);
          continue;
        }
        const included = Number(voucher.included_seconds);
        // RouterOS cumulative user uptime excludes the live session; preserve the highest observed total.
        const observedUsed = Math.min(included, routerUsedSeconds + activeSeconds);
        const used = Math.min(included, Math.max(Number(voucher.used_seconds || 0), observedUsed));
        const terminal = ["revoked","expired","exhausted"].includes(voucher.status);
        const status = terminal ? voucher.status : (used >= included ? "exhausted" : (used > 0 || item.is_active ? "active" : voucher.status));
        const patch = {
          used_seconds: used,
          active_session_uptime_seconds: item.is_active ? Math.min(activeSeconds, included) : 0,
          is_currently_active: item.is_active && used < included && !terminal,
          last_router_sync_at: now,
          router_username: username,
          status
        };
        const saved = await supabaseRequest(env, "/rest/v1/vouchers?id=eq." + encodeURIComponent(voucherId) + "&router_id=eq." + encodeURIComponent(routerId), {
          method: "PATCH", headers: { prefer: "return=minimal" }, body: JSON.stringify(patch)
        });
        if (!saved.ok) return fail("voucher_usage_save_failed", 502);
        synced.push({ username, used_seconds: used, remaining_seconds: Math.max(0, included - used), is_currently_active: patch.is_currently_active, status });
      }
      return json({ ok: true, router_id: routerId, synced_count: synced.length, ignored_count: ignored.length, synced, ignored, synced_at: now });
    }

    if (request.method === "POST" && url.pathname === "/api/router/vouchers/import") {
      let body;
      try { body = await readJson(request, 65536); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const token = typeof body.token === "string" ? body.token : "";
      const records = Array.isArray(body.vouchers) ? body.vouchers : [];
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(routerId) || !/^[0-9a-f]{64}$/.test(token) || records.length < 1 || records.length > 100) return fail("invalid_legacy_import_request", 400);
      const routerLookup = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,router_token_hash,subscription_status,businesses!inner(status)&id=eq." + encodeURIComponent(routerId));
      if (!routerLookup.ok) return fail("router_lookup_failed", 502);
      const router = (await routerLookup.json())[0];
      const storedTokenHash = typeof router?.router_token_hash === "string" ? (router.router_token_hash.startsWith("\\x") ? router.router_token_hash.slice(2) : router.router_token_hash).toLowerCase() : "";
      if (!router || router.businesses?.status !== "approved" || !safeEqual(storedTokenHash, await sha256Hex(token))) return fail("invalid_router_credentials", 401);
      if (router.subscription_status !== "active") return fail("router_subscription_inactive", 402);
      const packageResponse = await supabaseRequest(env, "/rest/v1/voucher_packages?select=id,price_tzs,time_mode,included_seconds,validity_seconds&active=eq.true");
      if (!packageResponse.ok) return fail("package_lookup_failed", 502);
      const packages = await packageResponse.json();
      const now = new Date().toISOString();
      const rows = [];
      const seen = new Set();
      let skippedNative = 0;
      // Batch-read existing legacy vouchers once. A per-record lookup exceeds
      // the Cloudflare Workers subrequest budget for a 100-voucher import.
      const candidateNames = records
        .map(item => typeof item.username === "string" ? item.username.trim().toUpperCase() : "")
        .filter(username => /^EAM[A-Z0-9-]{3,24}$/i.test(username) && username.toLowerCase() !== "default-trial" &&
          !/^EAM[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/i.test(username) &&
          !/^EAM-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/i.test(username));
      const uniqueCandidateNames = [...new Set(candidateNames)];
      const existingByUsername = new Map();
      if (uniqueCandidateNames.length > 0) {
        const existingResponse = await supabaseRequest(env,
          "/rest/v1/legacy_vouchers?select=username_normalized,used_seconds,status&router_id=eq." +
          encodeURIComponent(routerId) + "&username_normalized=in.(" +
          uniqueCandidateNames.map(encodeURIComponent).join(",") + ")");
        if (!existingResponse.ok) return fail("legacy_voucher_existing_lookup_failed", 502);
        for (const existing of await existingResponse.json()) {
          existingByUsername.set(String(existing.username_normalized).toUpperCase(), existing);
        }
      }
      for (const item of records) {
        const username = typeof item.username === "string" ? item.username.trim() : "";
        const password = typeof item.password === "string" ? item.password : "";
        if (/^EAM[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/i.test(username) || /^EAM-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/i.test(username)) { skippedNative++; continue; }
        const amount = Number(item.amount_tzs);
        const included = Number(item.included_seconds);
        const parseRouterDuration = value => {
          if (typeof value === "number" && Number.isFinite(value) && value >= 0) return Math.floor(value);
          if (typeof value !== "string" || value.length > 64) return null;
          const raw = value.trim().toLowerCase();
          if (/^\d+:\d{2}:\d{2}$/.test(raw)) {
            const parts = raw.split(":").map(Number);
            return parts[0] * 3600 + parts[1] * 60 + parts[2];
          }
          let total = 0, matched = "";
          const re = /(\d+(?:\.\d+)?)(w|d|h|m|s)/g;
          let part;
          while ((part = re.exec(raw)) !== null) {
            matched += part[0];
            const n = Number(part[1]);
            total += n * (part[2] === "w" ? 604800 : part[2] === "d" ? 86400 : part[2] === "h" ? 3600 : part[2] === "m" ? 60 : 1);
          }
          return matched === raw && Number.isSafeInteger(Math.floor(total)) && total >= 0 ? Math.floor(total) : null;
        };
        const used = parseRouterDuration(item.used_seconds);
        const activeSeconds = parseRouterDuration(item.active_session_uptime_seconds || 0);
        const active = item.is_currently_active === true;
        if (!/^EAM[A-Z0-9-]{3,24}$/i.test(username) || username.toLowerCase() === "default-trial" ||
            password.length < 1 || password.length > 128 || !Number.isInteger(amount) ||
            !Number.isSafeInteger(included) || included <= 0 || !Number.isSafeInteger(used) || used < 0 ||
            !Number.isSafeInteger(activeSeconds) || activeSeconds < 0) return fail("invalid_legacy_voucher_record", 400);
        const normalized = username.toUpperCase();
        if (seen.has(normalized)) return fail("duplicate_legacy_username_in_batch", 400);
        seen.add(normalized);
        const pkg = packages.find(p => Number(p.price_tzs) === amount && Number(p.included_seconds) === included && p.time_mode === "uptime");
        if (!pkg) return fail("legacy_voucher_package_not_found", 422);
        const existing = existingByUsername.get(normalized) || null;
        // RouterOS uptime is cumulative. Never allow a later snapshot to reduce stored usage
        // or revive a voucher that MUHIBU has already marked terminal.
        const totalUsed = Math.min(included, Math.max(Number(existing?.used_seconds || 0), used + activeSeconds));
        const terminal = ["revoked", "expired", "exhausted"].includes(existing?.status);
        const status = terminal ? existing.status : (totalUsed >= included ? "exhausted" : (active || totalUsed > 0 ? "active" : "unused"));
        const passwordSalt = crypto.getRandomValues(new Uint8Array(16));
        rows.push({
          business_id: router.business_id,
          router_id: routerId,
          package_id: pkg.id,
          username,
          password_salt: "\\x" + hex(passwordSalt),
          password_hash: "\\x" + await legacyPasswordHash(password, passwordSalt),
          amount_tzs: amount,
          time_mode: pkg.time_mode,
          included_seconds: included,
          used_seconds: totalUsed,
          active_session_uptime_seconds: active && status !== "exhausted" ? activeSeconds : 0,
          validity_seconds: pkg.validity_seconds,
          status,
          is_currently_active: active && status !== "exhausted" && !terminal,
          mac_address: typeof item.mac_address === "string" && item.mac_address.length <= 32 ? item.mac_address : null,
          source_comment: typeof item.comment === "string" ? item.comment.slice(0, 160) : null,
          source_snapshot_at: now,
          updated_at: now
        });
      }
      if (rows.length === 0) return json({ ok: true, router_id: routerId, imported_count: 0, skipped_native_count: skippedNative });
      const saved = await supabaseRequest(env, "/rest/v1/legacy_vouchers?on_conflict=router_id,username_normalized&select=id,username,status,used_seconds,is_currently_active", {
        method: "POST",
        headers: { prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify(rows)
      });
      if (!saved.ok) return fail("legacy_voucher_import_failed", 502);
      const imported = await saved.json();
      return json({ ok: true, imported_count: imported.length, skipped_native_count: skippedNative, snapshot_at: now, vouchers: imported });
    }

    if (request.method === "POST" && url.pathname === "/api/vouchers/legacy/verify") {
      let body;
      try { body = await readJson(request, 4096); } catch (error) { return fail(error.message, 400); }
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const username = typeof body.username === "string" ? body.username.trim().toUpperCase() : "";
      const password = typeof body.password === "string" ? body.password : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId) ||
          !/^EAM[A-Z0-9-]{3,24}$/.test(username) || password.length < 1 || password.length > 128) return fail("invalid_voucher_credentials", 400);
      const ownerCheck = await supabaseRequest(env, "/rest/v1/routers?select=id,businesses!inner(owner_user_id,status)&id=eq." + encodeURIComponent(routerId) + "&businesses.owner_user_id=eq." + encodeURIComponent(user.id) + "&businesses.status=eq.approved");
      if (!ownerCheck.ok) return fail("router_ownership_check_failed", 502);
      if (!(await ownerCheck.json()).length) return fail("approved_router_not_found", 404);
      const lookup = await supabaseRequest(env, "/rest/v1/legacy_vouchers?select=username,password_salt,password_hash,amount_tzs,included_seconds,used_seconds,status,is_currently_active,package_id,voucher_packages(name)&router_id=eq." + encodeURIComponent(routerId) + "&username_normalized=eq." + encodeURIComponent(username) + "&limit=1");
      if (!lookup.ok) return fail("legacy_voucher_lookup_failed", 502);
      const row = (await lookup.json())[0];
      if (!row) return json({ ok: true, valid: false }, 200);
      const salt = byteaHex(row.password_salt);
      const expected = byteaHex(row.password_hash);
      if (!/^[0-9a-f]{32}$/.test(salt) || !/^[0-9a-f]{64}$/.test(expected)) return fail("legacy_voucher_record_invalid", 500);
      const saltBytes = Uint8Array.from(salt.match(/.{2}/g).map(x => parseInt(x, 16)));
      const actual = await legacyPasswordHash(password, saltBytes);
      if (!safeEqual(expected, actual)) return json({ ok: true, valid: false }, 200);
      return json({
        ok: true,
        valid: true,
        username: row.username,
        status: row.status,
        amount_tzs: row.amount_tzs,
        included_seconds: row.included_seconds,
        used_seconds: row.used_seconds,
        remaining_seconds: Math.max(0, Number(row.included_seconds || 0) - Number(row.used_seconds || 0)),
        is_currently_active: row.is_currently_active,
        package_name: Array.isArray(row.voucher_packages) ? row.voucher_packages[0]?.name : row.voucher_packages?.name
      });
    }

    if (request.method === "POST" && url.pathname === "/api/router/commands/ack") {
      let body;
      try { body = await readJson(request, 4096); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const token = typeof body.token === "string" ? body.token : "";
      const commandId = typeof body.command_id === "string" ? body.command_id : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId) ||
          !/^[0-9a-f]{64}$/.test(token) ||
          !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(commandId)) return fail("invalid_router_credentials", 401);
      const lookup = await supabaseRequest(env, "/rest/v1/routers?select=id,router_token_hash&id=eq." + encodeURIComponent(routerId));
      if (!lookup.ok) return fail("router_lookup_failed", 502);
      const router = (await lookup.json())[0];
      const stored = typeof router?.router_token_hash === "string" ? (router.router_token_hash.startsWith("\\x") ? router.router_token_hash.slice(2) : router.router_token_hash).toLowerCase() : "";
      if (!router || !safeEqual(stored, await sha256Hex(token))) return fail("invalid_router_credentials", 401);
      if (typeof body.ok !== "boolean") return fail("invalid_command_ack_result", 400);
      const commandFilter = "id=eq." + encodeURIComponent(commandId) + "&router_id=eq." + encodeURIComponent(routerId);
      const commandLookup = await supabaseRequest(env, "/rest/v1/router_commands?select=id,status,attempts,command_type,payload&" + commandFilter);
      if (!commandLookup.ok) return fail("command_lookup_failed", 502);
      const command = (await commandLookup.json())[0];
      if (!command) return fail("command_not_found", 404);
      const saveVoucherSyncMetadata = async () => {
        if (body.ok !== true || command.command_type !== "voucher_upsert") return true;
        const payload = command.payload && typeof command.payload === "object" ? command.payload : {};
        const voucherId = typeof payload.voucher_id === "string" ? payload.voucher_id : "";
        const username = typeof payload.username === "string" ? payload.username.trim() : "";
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(voucherId) ||
            !/^[A-Za-z0-9_.@-]{1,64}$/.test(username)) return false;
        const syncedAt = new Date().toISOString();
        const saved = await supabaseRequest(env, "/rest/v1/vouchers?id=eq." + encodeURIComponent(voucherId) +
          "&router_id=eq." + encodeURIComponent(routerId), {
          method: "PATCH", headers: { prefer: "return=representation" },
          body: JSON.stringify({ router_username: username, last_router_sync_at: syncedAt })
        });
        if (!saved.ok) return false;
        const savedRows = await saved.json();
        return Array.isArray(savedRows) && savedRows.length === 1;
      };
      if (command.status === "acknowledged") {
        if (!(await saveVoucherSyncMetadata())) return fail("voucher_sync_metadata_save_failed", 502);
        return json({ ok: true, command_id: commandId, status: "acknowledged", attempts: command.attempts || 0, duplicate: true });
      }
      if (!["pending", "failed"].includes(command.status)) return fail("command_not_acknowledgeable", 409);
      if (!(await saveVoucherSyncMetadata())) return fail("voucher_sync_metadata_save_failed", 502);
      // Persist every router acknowledgement. Failed commands remain retryable; a transient
      // RouterOS error must never revoke a valid voucher or queue its removal.
      // Retry counter semantics: attempts: Math.max(0, Number(command.attempts) || 0) + 1
      const attempts = Math.max(0, Number(command.attempts) || 0) + 1;
      const result = await supabaseRequest(env, "/rest/v1/router_commands?" + commandFilter + "&status=in.(pending,failed)", {
        method: "PATCH", headers: { prefer: "return=representation" },
        body: JSON.stringify({
          status: body.ok ? "acknowledged" : "failed",
          attempts,
          acknowledged_at: new Date().toISOString(),
          last_error: body.ok ? null : (typeof body.error === "string" ? body.error.slice(0,300) : "router_command_failed")
        })
      });
      if (!result.ok) return fail("command_ack_failed", 502);
      const rows = await result.json();
      if (!rows.length) {
        const latest = await supabaseRequest(env, "/rest/v1/router_commands?select=id,status,attempts&" + commandFilter);
        if (!latest.ok) return fail("command_ack_confirmation_failed", 502);
        const current = (await latest.json())[0];
        if (current?.status === "acknowledged") {
          return json({ ok: true, command_id: commandId, status: "acknowledged", attempts: current.attempts || 0, duplicate: true });
        }
        return fail("command_ack_race_lost", 409);
      }
      return json({
        ok: true,
        command_id: commandId,
        status: rows[0].status,
        attempts: rows[0].attempts,
        removal_queued: false
      });
    }

    if (request.method === "POST" && url.pathname === "/api/vouchers/activate") {
      let body;
      try { body = await readJson(request, 4096); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      const deviceToken = typeof body.device_token === "string" ? body.device_token : "";
      const mac = typeof body.mac_address === "string" && body.mac_address.length <= 32 ? body.mac_address : null;
      const newCodeFormat = /^EAM[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/.test(code);
      const oldCodeFormat = /^EAM-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/.test(code);
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId) ||
          (!newCodeFormat && !oldCodeFormat) ||
          !/^[0-9a-f]{64}$/.test(deviceToken)) return fail("invalid_voucher_request");
      const dormantExpiry = await supabaseRequest(env, "/rest/v1/rpc/eam_expire_dormant_vouchers", {
        method: "POST", body: "{}"
      });
      if (!dormantExpiry.ok) return fail("voucher_expiry_check_unavailable", 502);
      const codeHash = await sha256Hex(code);
      const deviceHash = await sha256Hex(deviceToken);
      const activated = await supabaseRequest(env, "/rest/v1/rpc/eam_voucher_activate", {
        method: "POST",
        body: JSON.stringify({ p_router_id: routerId, p_code_hash_hex: codeHash, p_device_token_hash_hex: deviceHash, p_mac_address: mac })
      });
      if (!activated.ok) return fail("voucher_activation_unavailable", 502);
      return json(await activated.json());
    }

    if (request.method === "POST" && url.pathname === "/api/vouchers/heartbeat") {
      let body;
      try { body = await readJson(request, 2048); } catch (error) { return fail(error.message, 400); }
      const sessionId = typeof body.session_id === "string" ? body.session_id : "";
      const deviceToken = typeof body.device_token === "string" ? body.device_token : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sessionId) || !/^[0-9a-f]{64}$/.test(deviceToken)) return fail("invalid_session");
      const result = await supabaseRequest(env, "/rest/v1/rpc/eam_voucher_heartbeat", {
        method: "POST", body: JSON.stringify({ p_session_id: sessionId, p_device_token_hash_hex: await sha256Hex(deviceToken) })
      });
      if (!result.ok) return fail("voucher_heartbeat_unavailable", 502);
      return json(await result.json());
    }

    if (request.method === "POST" && url.pathname === "/api/vouchers/disconnect") {
      let body;
      try { body = await readJson(request, 2048); } catch (error) { return fail(error.message, 400); }
      const sessionId = typeof body.session_id === "string" ? body.session_id : "";
      const deviceToken = typeof body.device_token === "string" ? body.device_token : "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sessionId) || !/^[0-9a-f]{64}$/.test(deviceToken)) return fail("invalid_session");
      const result = await supabaseRequest(env, "/rest/v1/rpc/eam_voucher_disconnect", {
        method: "POST", body: JSON.stringify({ p_session_id: sessionId, p_device_token_hash_hex: await sha256Hex(deviceToken) })
      });
      if (!result.ok) return fail("voucher_disconnect_unavailable", 502);
      return json(await result.json());
    }

    if (request.method === "POST" && url.pathname === "/api/vouchers") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      let body;
      try { body = await readJson(request, 8192); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const packageId = typeof body.package_id === "string" ? body.package_id : "";
      const quantity = Number(body.quantity);
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(routerId) || !uuid.test(packageId)) return fail("invalid_router_or_package");
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) return fail("quantity_must_be_1_to_100");
      const ownership = await supabaseRequest(env, "/rest/v1/routers?select=id,business_id,subscription_status,businesses!inner(owner_user_id,status)&id=eq." + encodeURIComponent(routerId) + "&businesses.owner_user_id=eq." + encodeURIComponent(user.id) + "&businesses.status=eq.approved");
      if (!ownership.ok) return fail("router_ownership_check_failed", 502);
      const owned = (await ownership.json())[0];
      if (!owned) return fail("approved_router_not_found", 404);
      if (owned.subscription_status !== "active") return fail("router_subscription_inactive", 402);
      const packageResponse = await supabaseRequest(env, "/rest/v1/voucher_packages?select=id,code,name,price_tzs,time_mode,included_seconds,validity_seconds&id=eq." + encodeURIComponent(packageId) + "&active=eq.true");
      if (!packageResponse.ok) return fail("package_lookup_failed", 502);
      const pkg = (await packageResponse.json())[0];
      if (!pkg) return fail("active_package_not_found", 404);
      const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
      let generated = [];
      let saved = null;
      for (let attempt = 0; attempt < 4; attempt++) {
        generated = [];
        const rows = [];
        for (let i = 0; i < quantity; i++) {
          const bytes = crypto.getRandomValues(new Uint8Array(10));
          let part = "";
          for (const b of bytes) part += alphabet[b & 31];
          const code = "EAM" + part;
          const hash = await sha256Hex(code);
          generated.push({ code, hash });
          rows.push({
            business_id: owned.business_id,
            router_id: routerId,
            package_id: pkg.id,
            code_hash: "\\x" + hash,
            voucher_code: code,
            code_hint: code.slice(-4),
            amount_tzs: pkg.price_tzs,
            time_mode: pkg.time_mode,
            included_seconds: pkg.included_seconds,
            validity_seconds: pkg.validity_seconds,
            status: "unused",
            created_by: user.id
          });
        }
        saved = await supabaseRequest(env, "/rest/v1/vouchers?select=id", {
          method: "POST", headers: { prefer: "return=representation" }, body: JSON.stringify(rows)
        });
        if (saved.ok) break;
        if (saved.status !== 409) return fail("voucher_creation_failed", 502);
      }
      if (!saved?.ok) return fail("voucher_code_collision_retry_exhausted", 503);
      const savedVouchers = await saved.json();
      if (!Array.isArray(savedVouchers) || savedVouchers.length !== generated.length) {
        return json({ ok: true, count: generated.length, vouchers: generated.map(v => ({ code: v.code })), router_sync_status: "pending", warning: "voucher_saved_router_sync_unconfirmed" }, 201);
      }
      const commands = savedVouchers.map((voucher, index) => ({
        router_id: routerId,
        command_type: "voucher_upsert",
        payload: {
          voucher_id: voucher.id,
          username: generated[index].code,
          password: generated[index].code,
          time_mode: pkg.time_mode,
          included_seconds: pkg.included_seconds || null,
          validity_seconds: pkg.validity_seconds == null ? null : Number(pkg.validity_seconds)
        }
      }));
      const queued = await supabaseRequest(env, "/rest/v1/router_commands", {
        method: "POST", headers: { prefer: "return=minimal" }, body: JSON.stringify(commands)
      });
      if (!queued.ok) {
        return json({ ok: true, count: generated.length, vouchers: generated.map(v => ({ code: v.code })), router_sync_status: "pending", warning: "voucher_saved_but_router_queue_failed" }, 201);
      }
      return json({ ok: true, count: generated.length, vouchers: generated.map(v => ({ code: v.code })), router_sync_status: "queued" }, 201);
    }

    if (request.method === "POST" && url.pathname === "/api/vouchers/sell") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      let body;
      try { body = await readJson(request, 2048); } catch (error) { return fail(error.message, 400); }
      const routerId = typeof body.router_id === "string" ? body.router_id : "";
      const voucherId = typeof body.voucher_id === "string" ? body.voucher_id : "";
      const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (!uuid.test(routerId) || !uuid.test(voucherId)) return fail("invalid_router_or_voucher");
      const ownership = await supabaseRequest(env, "/rest/v1/routers?select=id,businesses!inner(owner_user_id,status)&id=eq." + encodeURIComponent(routerId) + "&businesses.owner_user_id=eq." + encodeURIComponent(user.id) + "&businesses.status=eq.approved");
      if (!ownership.ok) return fail("router_ownership_check_failed", 502);
      if (!(await ownership.json())[0]) return fail("approved_router_not_found", 404);
      const sold = await supabaseRequest(env, "/rest/v1/vouchers?id=eq." + encodeURIComponent(voucherId) + "&router_id=eq." + encodeURIComponent(routerId) + "&status=eq.unused&sold_at=is.null&select=id,sold_at,amount_tzs", {
        method: "PATCH", headers: { prefer: "return=representation" },
        body: JSON.stringify({ sold_at: new Date().toISOString() })
      });
      if (!sold.ok) return fail("voucher_sale_failed", 502);
      const rows = await sold.json();
      if (!Array.isArray(rows) || !rows[0]) return fail("voucher_not_available_for_sale", 409);
      return json({ ok: true, sale: rows[0] }, 200);
    }

    if (request.method === "GET" && url.pathname === "/api/vouchers") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      const routerId = url.searchParams.get("router_id") || "";
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routerId)) return fail("invalid_router_id");
      const ownership = await supabaseRequest(env, "/rest/v1/routers?select=id,active_sync_at,last_seen_at,businesses!inner(owner_user_id,status)&id=eq." + encodeURIComponent(routerId) + "&businesses.owner_user_id=eq." + encodeURIComponent(user.id) + "&businesses.status=eq.approved");
      if (!ownership.ok) return fail("router_ownership_check_failed", 502);
      const ownedRouters = await ownership.json();
      const ownedRouter = ownedRouters[0];
      if (!ownedRouter) return fail("approved_router_not_found", 404);
      const response = await supabaseGetAllRows(env, "/rest/v1/vouchers?select=id,package_id,amount_tzs,time_mode,included_seconds,validity_seconds,status,sold_at,code_hint,voucher_code,router_username,used_seconds,active_session_uptime_seconds,is_currently_active,activated_at,last_router_sync_at,created_at,voucher_packages(name)&router_id=eq." + encodeURIComponent(routerId) + "&order=created_at.desc");
      if (!response.ok) return fail("voucher_list_unavailable", 502);
      const sessionUsageResponse = await supabaseGetAllRows(env, "/rest/v1/voucher_sessions?select=voucher_id,used_seconds,status,connected_at&router_id=eq." + encodeURIComponent(routerId));
      if (!sessionUsageResponse.ok) return fail("voucher_usage_unavailable", 502);
      const sessionUsageByVoucher = new Map();
      for (const session of await sessionUsageResponse.json()) {
        const current = sessionUsageByVoucher.get(session.voucher_id) || { used_seconds: 0, active_session_uptime_seconds: 0, first_used_at: null };
        const used = Math.max(0, Number(session.used_seconds || 0));
        current.used_seconds += used;
        if (session.status === "active") current.active_session_uptime_seconds += used;
        if (session.connected_at && (!current.first_used_at || new Date(session.connected_at) < new Date(current.first_used_at))) current.first_used_at = session.connected_at;
        sessionUsageByVoucher.set(session.voucher_id, current);
      }
      const legacyResponse = await supabaseGetAllRows(env, "/rest/v1/legacy_vouchers?select=id,package_id,username,amount_tzs,time_mode,included_seconds,used_seconds,status,is_currently_active,active_session_uptime_seconds,source_snapshot_at,created_at,voucher_packages(name)&router_id=eq." + encodeURIComponent(routerId) + "&order=created_at.desc");
      if (!legacyResponse.ok) return fail("legacy_voucher_list_unavailable", 502);
      const activeResponse = await supabaseRequest(env, "/rest/v1/router_active_sessions?select=username,address,mac_address,login_by,uptime,session_time_left,server,bytes_in,bytes_out,last_seen_at&router_id=eq." + encodeURIComponent(routerId) + "&order=username.asc");
      if (!activeResponse.ok) return fail("active_sessions_unavailable", 502);
      const historyLimitInput = Number(url.searchParams.get("history_limit") || 500);
      const historyOffsetInput = Number(url.searchParams.get("history_offset") || 0);
      const historyLimit = Number.isInteger(historyLimitInput) && historyLimitInput >= 1 && historyLimitInput <= 500 ? historyLimitInput : 500;
      const historyOffset = Number.isInteger(historyOffsetInput) && historyOffsetInput >= 0 && historyOffsetInput <= 1000000 ? historyOffsetInput : 0;
      const historyFrom = url.searchParams.get("history_from") || "";
      const historyTo = url.searchParams.get("history_to") || "";
      const historyTimezoneOffset = Number(url.searchParams.get("history_tz_offset") || 0);
      const validDate = value => !value || (/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value + "T00:00:00.000Z")));
      if (!validDate(historyFrom) || !validDate(historyTo) || (historyFrom && historyTo && historyFrom > historyTo) ||
          !Number.isInteger(historyTimezoneOffset) || Math.abs(historyTimezoneOffset) > 840) return fail("invalid_history_date_range", 400);
      const localDateStartUtc = value => new Date(Date.parse(value + "T00:00:00.000Z") + historyTimezoneOffset * 60000).toISOString();
      const historyDateFilter = (historyFrom ? "&connected_at=gte." + encodeURIComponent(localDateStartUtc(historyFrom)) : "") +
        (historyTo ? "&connected_at=lt." + encodeURIComponent(new Date(Date.parse(localDateStartUtc(historyTo)) + 86400000).toISOString()) : "");
      const historyResponse = await supabaseRequest(env, "/rest/v1/router_client_history?select=id,username,address,mac_address,login_by,server,bytes_in,bytes_out,connected_at,last_seen_at,disconnected_at&router_id=eq." + encodeURIComponent(routerId) + "&order=connected_at.desc&limit=" + encodeURIComponent(String(historyLimit + 1)) + "&offset=" + encodeURIComponent(String(historyOffset)) + historyDateFilter);
      if (!historyResponse.ok) return fail("client_history_unavailable", 502);
      const commandResponse = await supabaseGetAllRows(env, "/rest/v1/router_commands?select=payload,status,created_at,acknowledged_at&router_id=eq." + encodeURIComponent(routerId) + "&command_type=eq.voucher_upsert&status=in.(pending,failed)&order=created_at.desc");
      if (!commandResponse.ok) return fail("voucher_sync_status_unavailable", 502);
      const syncByVoucher = new Map();
      for (const command of await commandResponse.json()) {
        const voucherId = command.payload && typeof command.payload.voucher_id === "string" ? command.payload.voucher_id : "";
        if (voucherId && !syncByVoucher.has(voucherId)) syncByVoucher.set(voucherId, command);
      }
      const vouchers = (await response.json()).map(v => {
        const command = syncByVoucher.get(v.id);
        const commandStatus = command?.status;
        const failedAt = command?.acknowledged_at || command?.created_at;
        const failedForMs = commandStatus === "failed" && failedAt ? Date.now() - new Date(failedAt).getTime() : 0;
        const lastSyncedAt = v.last_router_sync_at ? new Date(v.last_router_sync_at).getTime() : 0;
        const commandAt = command ? new Date(command.acknowledged_at || command.created_at).getTime() : 0;
        const commandIsNewer = Boolean(command && Number.isFinite(commandAt) && commandAt > lastSyncedAt);
        const syncStatus = commandIsNewer
          ? (commandStatus === "failed" && failedForMs >= 120000 ? "failed_timeout" : commandStatus)
          : (lastSyncedAt > 0 ? "synced" : (commandStatus || "not_queued"));
        const usage = sessionUsageByVoucher.get(v.id) || { used_seconds: 0, active_session_uptime_seconds: 0, first_used_at: null };
        return {
          ...v,
          router_username: v.router_username || v.voucher_code,
          used_seconds: Math.max(Number(v.used_seconds || 0), usage.used_seconds),
          active_session_uptime_seconds: usage.active_session_uptime_seconds || Number(v.active_session_uptime_seconds || 0),
          has_usage_session: sessionUsageByVoucher.has(v.id),
          first_used_at: usage.first_used_at,
          voucher_type: "new",
          router_sync_status: syncStatus,
          package_name: Array.isArray(v.voucher_packages) ? v.voucher_packages[0]?.name : v.voucher_packages?.name
        };
      });
      const legacy = (await legacyResponse.json()).map(v => ({ ...v, voucher_type: "legacy", router_username: v.username, router_sync_status: "synced", code_hint: v.username, last_router_sync_at: v.source_snapshot_at, package_name: Array.isArray(v.voucher_packages) ? v.voucher_packages[0]?.name : v.voucher_packages?.name }));
      const storedActiveSessions = await activeResponse.json();
      const historyPage = await historyResponse.json();
      const historyHasMore = historyPage.length > historyLimit;
      const hideClientNetworkIdentifiers = ({ address: _address, mac_address: _macAddress, ...safeSession }) => safeSession;
      const clientHistory = historyPage.slice(0, historyLimit).map(hideClientNetworkIdentifiers);
      const activeSyncAt = ownedRouter.active_sync_at || null;
      const activeSyncAgeMs = activeSyncAt ? Date.now() - new Date(activeSyncAt).getTime() : null;
      const activeSyncFresh = Number.isFinite(activeSyncAgeMs) && activeSyncAgeMs >= -30000 && activeSyncAgeMs <= 90000;
      const activeSessions = activeSyncFresh ? storedActiveSessions.filter(s => {
        const age = Date.now() - new Date(s.last_seen_at).getTime();
        return Number.isFinite(age) && age >= -30000 && age <= 90000;
      }).map(hideClientNetworkIdentifiers) : [];
      const activeSync = {
        state: activeSyncFresh ? "fresh" : (activeSyncAt ? "stale" : "waiting"),
        last_synced_at: activeSyncAt,
        age_seconds: activeSyncAgeMs == null || !Number.isFinite(activeSyncAgeMs) ? null : Math.max(0, Math.floor(activeSyncAgeMs / 1000))
      };
      const activeByUsername = new Map(activeSessions.map(s => [String(s.username).toUpperCase(), s]));
      const markActive = v => {
        const username = String(v.router_username || v.voucher_code || v.username || "").toUpperCase();
        const session = activeByUsername.get(username);
        return session ? { ...v, is_currently_active: true, active_session: session } : { ...v, is_currently_active: false, active_session: null };
      };
      return json({ ok: true, active_sessions: activeSessions, active_sync: activeSync, client_history: clientHistory, history_has_more: historyHasMore, history_offset: historyOffset, history_limit: historyLimit, vouchers: [...legacy.map(markActive), ...vouchers.map(markActive)].sort((a,b) => new Date(b.created_at) - new Date(a.created_at)) });
    }

    if (request.method === "POST" && url.pathname === "/api/businesses") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);

      let body;
      try {
        body = await readJson(request);
      } catch (error) {
        return fail(error.message, error.message === "request_too_large" ? 413 : 400);
      }

      const name = typeof body.name === "string" ? body.name.trim() : "";
      const phone = typeof body.phone === "string" ? body.phone.trim() : null;
      const location = typeof body.location === "string" ? body.location.trim() : null;
      const businessType = body.business_type || "wifi";

      if (name.length < 2 || name.length > 120) return fail("invalid_business_name");
      if (phone && phone.length > 24) return fail("invalid_phone");
      if (location && location.length > 240) return fail("invalid_location");
      if (!["wifi", "hotspot", "other"].includes(businessType)) {
        return fail("invalid_business_type");
      }

      try {
        const response = await supabaseRequest(env, "/rest/v1/businesses?select=id,name,business_type,phone,location,status,created_at", {
          method: "POST",
          headers: { prefer: "return=representation" },
          body: JSON.stringify({
            name,
            business_type: businessType,
            phone,
            location,
            owner_user_id: user.id,
            status: "pending",
          }),
        });
        if (!response.ok) {
          return json({ ok: false, error: "business_registration_failed", upstream_status: response.status }, 502);
        }
        const rows = await response.json();
        if (!Array.isArray(rows) || !rows[0]) return fail("business_registration_failed", 502);
        return json({ ok: true, business: rows[0], message: "Business submitted for approval." }, 201);
      } catch {
        return fail("business_registration_failed", 502);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/businesses") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      try {
        const response = await supabaseRequest(
          env,
          "/rest/v1/businesses?select=id,name,business_type,phone,location,status,created_at&owner_user_id=eq." +
            encodeURIComponent(user.id) + "&order=created_at.desc",
        );
        if (!response.ok) return fail("business_list_unavailable", 502);
        return json({ ok: true, businesses: await response.json() });
      } catch {
        return fail("business_list_unavailable", 502);
      }
    }

    return json({
      ok: false,
      error: "not_found",
      available: ["/health", "/health/supabase", "/api/packages", "/api/businesses"],
    }, 404);
  },
};
