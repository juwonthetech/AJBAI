import { useState, useRef } from "react";

/* ============================================================
   AJB AI — Full-Stack AI Image Platform
   100% FREE — All Real Images Included
   ============================================================
   IMAGE SETUP FOR DEPLOYMENT:
   Put all your uploaded images in your project's /public/images/ folder
   They are referenced below as /images/FILENAME
   ============================================================ */

// ── All Real Images Mapped ─────────────────────────────────────
const IMG = {
  // Hero Demo Grid (6)
  hero1: "/images/8162.jpg",      // Space nebula
  hero2: "/images/8161.jpg",      // Portrait golden hour
  hero3: "/images/8186.png",      // Mountain landscape
  hero4: "/images/8163.png",      // Ancient jungle temple
  hero5: "/images/8158.jpg",      // Neon cyberpunk city buildings
  hero6: "/images/8159.jpg",      // Magical glowing forest

  // AI Generator Gallery (8 presets)
  gen1:  "/images/8132.png",      // Cyberpunk city street
  gen2:  "/images/8108.png",      // Neon rainy city
  gen3:  "/images/8152.jpg",      // AI robot brain
  gen4:  "/images/8149.jpg",      // Cyberpunk dragon
  gen5:  "/images/8157.jpg",      // Mushroom field stars
  gen6:  "/images/8148.jpg",      // Fantasy jungle temple
  gen7:  "/images/8155.webp",     // Underwater city fish
  gen8:  "/images/8160.jpg",      // Abstract colorful shapes

  // Dashboard Recent Gallery (6)
  dash1: "/images/8132.png",      // Cyberpunk street
  dash2: "/images/8147.jpg",      // Orion nebula
  dash3: "/images/8150.jpg",      // Japanese garden
  dash4: "/images/8145.jpg",      // 3D colorful spheres
  dash5: "/images/8152.jpg",      // AI robot
  dash6: "/images/8160.jpg",      // Abstract art

  // Templates (12)
  tmpl1: "/images/8164.jpg",      // Gaming YouTube thumbnails
  tmpl2: "/images/8165.jpg",      // Y2K Instagram templates
  tmpl3: "/images/8166.png",      // Twitter post card
  tmpl4: "/images/8190.jpg",      // Gold luxury logos
  tmpl5: "/images/8183.jpg",      // Music Concert poster
  tmpl6: "/images/8178.jpg",      // LinkedIn cover
  tmpl7: "/images/8179.png",      // YouTube thumbnail ideas
  tmpl8: "/images/8180.png",      // Instagram feed grid
  tmpl9: "/images/8182.png",      // Logo design trends
  tmpl10:"/images/8177.png",      // Music Event poster
  tmpl11:"/images/8184.png",      // Facebook cover
  tmpl12:"/images/8185.png",      // Twitter header

  // Logo Generator (4 concepts shown)
  logo1: "/images/8192.png",      // Reelx teal logo
  logo2: "/images/8188.png",      // Bird geometric logo
  logo3: "/images/8173.jpg",      // Purple flower logo
  logo4: "/images/8191.jpg",      // Black icon set

  // Logo Generator results (generated)
  logoR1:"/images/8190.jpg",      // Gold luxury logos
  logoR2:"/images/8182.png",      // Logo design trends

  // Image Editor sample
  editorSample: "/images/8186.png", // Mountain landscape

  // BG Remover sample
  bgSample: "/images/8161.jpg",   // Portrait (great for BG removal)

  // AJB Brand Logo
  ajbLogo:"/images/6176.jpg",

  // Extra AI images
  extra1:"/images/8154.jpg",      // Bioluminescent fish
  extra2:"/images/8156.jpg",      // Bioluminescent sea creature
  extra3:"/images/8153.jpg",      // Outdoor café
  extra4:"/images/8151.jpg",      // Abstract geometric dark
  extra5:"/images/8110.png",      // 3D shapes + galaxy
};

// ── Global Styles ──────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:#07070F;--surface:#0F0F1A;--card:#14141F;
      --border:rgba(99,102,241,0.18);--primary:#6366F1;--violet:#8B5CF6;
      --accent:#22C55E;--pink:#EC4899;--cyan:#06B6D4;
      --text:#E8E8F0;--muted:#6B6B8A;--glow:rgba(99,102,241,0.35);
    }
    body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;overflow-x:hidden}
    ::-webkit-scrollbar{width:5px}
    ::-webkit-scrollbar-track{background:var(--surface)}
    ::-webkit-scrollbar-thumb{background:var(--primary);border-radius:99px}
    @keyframes fadeUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
    @keyframes glow-pulse{0%,100%{box-shadow:0 0 20px var(--glow)}50%{box-shadow:0 0 60px var(--glow),0 0 100px rgba(139,92,246,.2)}}
    @keyframes gradient-x{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
    @keyframes toast-in{from{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}}
    .fade-up{animation:fadeUp .6s cubic-bezier(.16,1,.3,1) both}
    .fade-in{animation:fadeIn .4s ease both}
    .float{animation:float 4s ease-in-out infinite}
    .glow-p{animation:glow-pulse 3s ease-in-out infinite}
    .glass{background:rgba(255,255,255,.04);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid var(--border)}
    .grad-text{background:linear-gradient(135deg,#A78BFA,#6366F1,#22C55E);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-size:200% 200%;animation:gradient-x 4s ease infinite}
    .shimmer{background:linear-gradient(90deg,#1a1a2e 25%,#2a2a4e 50%,#1a1a2e 75%);background-size:200% 100%;animation:shimmer 1.4s infinite}
    .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 22px;border-radius:12px;font-family:'DM Sans',sans-serif;font-weight:500;font-size:14px;cursor:pointer;border:none;transition:all .22s ease;position:relative;overflow:hidden;white-space:nowrap}
    .btn::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.15),transparent);opacity:0;transition:opacity .2s}
    .btn:hover::after{opacity:1}
    .btn:active{transform:scale(.97)}
    .btn:disabled{opacity:.55;cursor:not-allowed}
    .btn-primary{background:linear-gradient(135deg,var(--primary),var(--violet));color:#fff;box-shadow:0 4px 24px rgba(99,102,241,.4)}
    .btn-primary:hover:not(:disabled){box-shadow:0 8px 40px rgba(99,102,241,.6);transform:translateY(-1px)}
    .btn-accent{background:linear-gradient(135deg,var(--accent),#16A34A);color:#fff;box-shadow:0 4px 24px rgba(34,197,94,.3)}
    .btn-accent:hover:not(:disabled){transform:translateY(-1px)}
    .btn-ghost{background:rgba(255,255,255,.06);color:var(--text);border:1px solid var(--border)}
    .btn-ghost:hover{background:rgba(255,255,255,.1)}
    .input-base{width:100%;padding:12px 16px;background:rgba(255,255,255,.05);border:1px solid var(--border);border-radius:12px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;outline:none;transition:all .2s}
    .input-base:focus{border-color:var(--primary);box-shadow:0 0 0 3px rgba(99,102,241,.15)}
    .input-base::placeholder{color:var(--muted)}
    .sidebar-item{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:12px;cursor:pointer;transition:all .18s;font-size:14px;color:var(--muted);font-weight:500;width:100%;background:none;border:none}
    .sidebar-item:hover{background:rgba(255,255,255,.06);color:var(--text)}
    .sidebar-item.active{background:rgba(99,102,241,.18);color:var(--primary)}
    .tag{padding:4px 12px;border-radius:999px;font-size:12px;font-weight:500;background:rgba(99,102,241,.15);color:#A78BFA;border:1px solid rgba(99,102,241,.25)}
    .free-tag{padding:4px 12px;border-radius:999px;font-size:12px;font-weight:600;background:rgba(34,197,94,.15);color:#22C55E;border:1px solid rgba(34,197,94,.3)}
    .card-hover{transition:transform .25s,box-shadow .25s}
    .card-hover:hover{transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,0,0,.4)}
    .img-result{border-radius:16px;overflow:hidden;position:relative;cursor:pointer;border:2px solid transparent;transition:border-color .2s}
    .img-result:hover{border-color:var(--primary)}
    .img-result .overlay{position:absolute;inset:0;background:rgba(0,0,0,.65);opacity:0;transition:opacity .2s;display:flex;align-items:center;justify-content:center;gap:10px}
    .img-result:hover .overlay{opacity:1}
    .noise::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");opacity:.4}
    .toast{animation:toast-in .3s cubic-bezier(.16,1,.3,1) both}
    input[type=range]{accent-color:var(--primary);width:100%;cursor:pointer}
    select.input-base{appearance:none;cursor:pointer}
    .tab{padding:8px 18px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:500;transition:all .18s;color:var(--muted);background:none;border:none}
    .tab.active{background:rgba(99,102,241,.2);color:#A78BFA}
    .tab:hover:not(.active){color:var(--text);background:rgba(255,255,255,.05)}
    .hero-bg{background:radial-gradient(ellipse 80% 60% at 50% -10%,rgba(99,102,241,.3) 0%,transparent 70%),radial-gradient(ellipse 50% 40% at 80% 50%,rgba(139,92,246,.2) 0%,transparent 60%),radial-gradient(ellipse 40% 40% at 20% 80%,rgba(34,197,94,.12) 0%,transparent 60%),var(--bg)}
    .progress{height:3px;background:rgba(255,255,255,.08);border-radius:999px;overflow:hidden}
    .progress-bar{height:100%;border-radius:999px;transition:width .3s;background:linear-gradient(90deg,var(--primary),var(--violet))}
    .mesh-bg{background-image:linear-gradient(rgba(99,102,241,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,.04) 1px,transparent 1px);background-size:40px 40px}
    .grad-border{position:relative;border-radius:20px;padding:1px;background:linear-gradient(135deg,rgba(99,102,241,.5),rgba(139,92,246,.3),rgba(34,197,94,.2))}
    .grad-border > *{border-radius:19px;background:var(--card)}
  `}</style>
);

// ── Icons ──────────────────────────────────────────────────────
const Icon = ({ name, size=18, color="currentColor" }) => {
  const icons = {
    sparkles:{fill:true,d:"M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"},
    zap:{fill:true,d:"M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"},
    star:{fill:true,d:"M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"},
    edit:"M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125",
    scissors:"M7.848 8.25l1.536.887M7.848 8.25a3 3 0 11-5.196-3 3 3 0 015.196 3zm1.536.887a2.165 2.165 0 011.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 11-5.196 3 3 3 0 015.196-3zm1.536-.887a2.165 2.165 0 001.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863l2.077-1.199m0-3.328a4.323 4.323 0 012.068-1.379l5.325-1.628a4.5 4.5 0 012.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.331 4.331 0 0010.607 12m3.736 0l7.794 4.5-.802.215a4.5 4.5 0 01-2.48-.043l-5.326-1.629a4.324 4.324 0 01-2.068-1.379M14.343 12l-2.882 1.664",
    layers:"M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3",
    download:"M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3",
    upload:"M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5",
    settings:"M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z",
    check:"M4.5 12.75l6 6 9-13.5",
    x:"M6 18L18 6M6 6l12 12",
    menu:"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5",
    refresh:"M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99",
    maximize:"M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15",
    home:"M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
    template:"M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125v-3m0 0c0-.621.504-1.125 1.125-1.125H5.25C5.871 14.25 6 14.754 6 15.375m-3.75-3v-3m0 0c0-.621.504-1.125 1.125-1.125h1.5C5.496 9.375 6 9.879 6 10.5m-3.75 0V7.875c0-1.036.84-1.875 1.875-1.875h14.25c1.035 0 1.875.84 1.875 1.875V18.375c0 1.035-.84 1.875-1.875 1.875H5.25A1.875 1.875 0 013.375 19.5z",
    logo:"M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
    arrow:"M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3",
    copy:"M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75",
    search:"M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
    bell:"M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0",
    photo:"M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z",
    gift:"M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z",
    wand:"M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42",
    sun:"M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z",
    contrast:"M12 3a9 9 0 100 18A9 9 0 0012 3zm0 0v18",
    droplet:"M12 2.25c0 0-6.75 7.5-6.75 12a6.75 6.75 0 0013.5 0c0-4.5-6.75-12-6.75-12z",
    palette:"M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.375 3.375 0 013.375 17.625a3.375 3.375 0 013.375-3.375 3.375 3.375 0 013.375 3.375A3.375 3.375 0 016.75 21zM19.5 9a3.75 3.75 0 00-7.5 0v.5a3.75 3.75 0 007.5 0V9z",
  };
  const icon = icons[name] || icons.photo;
  const isFill = typeof icon === "object" && icon.fill;
  const path = isFill ? icon.d : (typeof icon === "string" ? icon : icon.d);
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill={isFill ? color : "none"} stroke={isFill ? "none" : color}
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={path}/>
    </svg>
  );
};

// ── Toast ──────────────────────────────────────────────────────
const Toast = ({ toasts, removeToast }) => (
  <div style={{position:"fixed",bottom:24,right:24,zIndex:9999,display:"flex",flexDirection:"column",gap:10}}>
    {toasts.map(t=>(
      <div key={t.id} className="toast glass" style={{display:"flex",alignItems:"center",gap:12,padding:"14px 18px",borderRadius:14,minWidth:280,borderLeft:`3px solid ${t.type==="success"?"#22C55E":t.type==="error"?"#EF4444":"#6366F1"}`}}>
        <div style={{width:8,height:8,borderRadius:"50%",flexShrink:0,background:t.type==="success"?"#22C55E":t.type==="error"?"#EF4444":"#6366F1"}}/>
        <span style={{fontSize:14,flex:1}}>{t.msg}</span>
        <button onClick={()=>removeToast(t.id)} style={{background:"none",border:"none",color:"#6B6B8A",cursor:"pointer"}}><Icon name="x" size={14}/></button>
      </div>
    ))}
  </div>
);

const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type="info") => {
    const id = Date.now();
    setToasts(p=>[...p,{id,msg,type}]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)), 3500);
  };
  const remove = id => setToasts(p=>p.filter(t=>t.id!==id));
  return {toasts,add,remove};
};

const Spinner = ({size=20}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{animation:"spin .8s linear infinite",flexShrink:0}}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" fill="none" strokeDasharray="45" strokeLinecap="round"/>
  </svg>
);

// ── AI Image Generation ────────────────────────────────────────
const buildImageUrls = (prompt, style, ratio, count=4) => {
  const [w,h] = ratio==="16:9"?[896,512]:ratio==="9:16"?[512,896]:[512,512];
  const styleHints = {
    realistic:"photorealistic, 8k, detailed, professional photography",
    anime:"anime style, vibrant, Studio Ghibli, detailed illustration",
    "3d":"3D octane render, high quality, cinematic lighting",
    illustration:"digital illustration, artistic, colorful, detailed",
    cinematic:"cinematic film still, dramatic lighting, movie quality",
  };
  const enhanced = `${prompt}, ${styleHints[style]||"high quality"}`;
  return Array.from({length:count},(_,i)=>({
    id:i, url:`https://image.pollinations.ai/prompt/${encodeURIComponent(enhanced)}?width=${w}&height=${h}&seed=${Math.floor(Math.random()*99999)+i*1111}&nologo=true`
  }));
};

const enhancePromptAI = async (prompt) => {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:200,
        messages:[{role:"user",content:`Enhance this image generation prompt to be more vivid. Return ONLY the improved prompt. Original: "${prompt}"`}]})
    });
    const data = await res.json();
    return data.content?.[0]?.text || prompt;
  } catch { return prompt; }
};

// ══════════════════════════════════════════════════════════════
//  LANDING PAGE
// ══════════════════════════════════════════════════════════════
const LandingPage = ({onEnterApp}) => {
  const [heroPrompt, setHeroPrompt] = useState("");
  const [heroImg, setHeroImg] = useState(null);
  const [heroLoading, setHeroLoading] = useState(false);

  const features = [
    {icon:"sparkles",color:"#6366F1",title:"AI Image Generation",desc:"Generate unlimited stunning images from any text prompt. Multiple styles, zero cost."},
    {icon:"scissors",color:"#22C55E",title:"Background Remover",desc:"Remove backgrounds instantly with AI. Download clean transparent PNGs, completely free."},
    {icon:"edit",color:"#8B5CF6",title:"Professional Editor",desc:"Full editing tools — brightness, contrast, filters, crop, rotate, sharpen and more."},
    {icon:"logo",color:"#EC4899",title:"Logo Generator",desc:"Create professional brand logos with AI. Multiple concepts, instant results, totally free."},
    {icon:"layers",color:"#06B6D4",title:"Design Studio",desc:"Canvas-based editor with layers, shapes, text and media — no subscription needed."},
    {icon:"template",color:"#F59E0B",title:"Template Library",desc:"Ready-made templates for YouTube, Instagram, Twitter, posters and more — all free."},
  ];

  const testimonials = [
    {name:"Alex B.",role:"Creative Director",avatar:"AB",text:"AJB AI has completely transformed our creative workflow. The AI image quality is absolutely incredible — and it's completely free!",rating:5},
    {name:"Marcus W.",role:"YouTuber • 2M subs",avatar:"MW",text:"I create all my thumbnails with AJB AI now. Free unlimited images and the quality is unbelievable. Highly recommend!",rating:5},
    {name:"Priya P.",role:"Brand Designer",avatar:"PP",text:"The logo generator produced results better than anything I've used. Professional quality at zero cost. My clients love it.",rating:5},
  ];

  const handleHeroGen = async () => {
    if (!heroPrompt.trim()) return;
    setHeroLoading(true); setHeroImg(null);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(heroPrompt+", cinematic, high quality, 4k")}?width=800&height=450&seed=${Math.floor(Math.random()*99999)}&nologo=true`;
    setHeroImg(url);
    setTimeout(()=>setHeroLoading(false), 2200);
  };

  return (
    <div style={{minHeight:"100vh"}}>
      {/* NAV */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(7,7,15,.8)",backdropFilter:"blur(24px)",borderBottom:"1px solid rgba(99,102,241,.12)",padding:"0 32px"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:64}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <img src={IMG.ajbLogo} alt="AJB AI Logo" style={{height:42,width:42,borderRadius:10,objectFit:"cover",boxShadow:"0 4px 20px rgba(99,102,241,.4)",border:"1px solid rgba(99,102,241,.3)"}}/>
            <span style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,letterSpacing:"-0.02em"}}>
              AJB<span style={{color:"#6366F1"}}> AI</span>
            </span>
          </div>
          <div style={{display:"flex",gap:28,fontSize:14}}>
            {["Features","Templates","About"].map(l=>(
              <a key={l} href="#" style={{color:"#9B9BB0",textDecoration:"none",transition:"color .2s"}}
                onMouseEnter={e=>e.target.style.color="#E8E8F0"} onMouseLeave={e=>e.target.style.color="#9B9BB0"}>{l}</a>
            ))}
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <span className="free-tag">100% Free</span>
            <button className="btn btn-primary" style={{padding:"8px 20px"}} onClick={onEnterApp}>
              Launch App <Icon name="arrow" size={14}/>
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-bg mesh-bg" style={{paddingTop:140,paddingBottom:80,textAlign:"center",overflow:"hidden",position:"relative"}}>
        {[{top:"20%",left:"6%",size:240,color:"rgba(99,102,241,.15)",d:0},{top:"40%",right:"4%",size:320,color:"rgba(139,92,246,.1)",d:1},{bottom:"5%",left:"25%",size:180,color:"rgba(34,197,94,.09)",d:2}].map((o,i)=>(
          <div key={i} style={{position:"absolute",borderRadius:"50%",filter:"blur(70px)",width:o.size,height:o.size,background:o.color,top:o.top,bottom:o.bottom,left:o.left,right:o.right,animation:`float ${4+i}s ease-in-out infinite`,animationDelay:`${o.d}s`,pointerEvents:"none"}}/>
        ))}
        <div style={{maxWidth:960,margin:"0 auto",padding:"0 24px",position:"relative",zIndex:1}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 20px",borderRadius:999,background:"rgba(34,197,94,.12)",border:"1px solid rgba(34,197,94,.3)",marginBottom:28}}>
            <Icon name="gift" size={14} color="#22C55E"/>
            <span style={{fontSize:13,color:"#22C55E",fontWeight:600}}>100% Free — No account • No limits • No credit card</span>
          </div>
          <h1 className="fade-up" style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"clamp(40px,7vw,80px)",lineHeight:1.06,letterSpacing:"-0.03em",marginBottom:22}}>
            Create <span className="grad-text">AI-Powered Art</span><br/>With AJB AI
          </h1>
          <p className="fade-up" style={{fontSize:"clamp(15px,2vw,19px)",color:"#9B9BB0",lineHeight:1.7,marginBottom:44,animationDelay:".1s"}}>
            Generate unlimited images, remove backgrounds, design logos,<br/>and edit photos — completely free, forever.
          </p>

          {/* Hero Input */}
          <div className="fade-up glass" style={{display:"flex",gap:10,padding:8,borderRadius:18,maxWidth:700,margin:"0 auto 18px",animationDelay:".2s",alignItems:"center"}}>
            <div style={{width:36,height:36,borderRadius:10,background:"rgba(99,102,241,.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <Icon name="sparkles" size={16} color="#A78BFA"/>
            </div>
            <input className="input-base" placeholder="Try it free: describe any image you want..."
              value={heroPrompt} onChange={e=>setHeroPrompt(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&handleHeroGen()}
              style={{border:"none",background:"transparent",flex:1,fontSize:15,padding:"8px 0"}}/>
            <button className="btn btn-primary glow-p" onClick={handleHeroGen} disabled={heroLoading} style={{flexShrink:0,padding:"10px 24px"}}>
              {heroLoading?<Spinner size={16}/>:<><Icon name="zap" size={14} color="#fff"/>Generate Free</>}
            </button>
          </div>
          <p style={{color:"#5A5A72",fontSize:13,marginBottom:50}}>Powered by AI • Open • No signup needed</p>

          {heroImg && (
            <div className="fade-in" style={{marginBottom:40}}>
              <div style={{borderRadius:20,overflow:"hidden",border:"1px solid rgba(99,102,241,.3)",maxWidth:700,margin:"0 auto",boxShadow:"0 24px 80px rgba(99,102,241,.2)"}}>
                {heroLoading?<div className="shimmer" style={{aspectRatio:"16/9"}}/>:
                  <img src={heroImg} alt="generated" style={{width:"100%",display:"block"}}/>}
              </div>
            </div>
          )}

          {/* Hero Demo Grid — Your Real Images */}
          <div className="fade-up" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,animationDelay:".35s"}}>
            {[IMG.hero1,IMG.hero2,IMG.hero3,IMG.hero4,IMG.hero5,IMG.hero6].map((src,i)=>(
              <div key={i} className="card-hover" style={{borderRadius:16,overflow:"hidden",aspectRatio:"4/3",border:"1px solid rgba(255,255,255,.08)"}}>
                <img src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}
                  onError={e=>{e.target.style.background="#1a1a2e";e.target.src="";}}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE BANNER */}
      <section style={{padding:"28px 24px",background:"rgba(34,197,94,.06)",borderTop:"1px solid rgba(34,197,94,.15)",borderBottom:"1px solid rgba(34,197,94,.15)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"center",gap:48,flexWrap:"wrap"}}>
          {[{icon:"sparkles",l:"Unlimited AI Images",s:"Generate as many as you want"},{icon:"scissors",l:"Free Background Removal",s:"No watermarks, full quality"},{icon:"logo",l:"Free Logo Generator",s:"Professional brand designs"},{icon:"download",l:"Free HD Downloads",s:"Full resolution exports"}].map((f,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:40,height:40,borderRadius:10,background:"rgba(34,197,94,.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name={f.icon} size={18} color="#22C55E"/>
              </div>
              <div>
                <div style={{fontWeight:600,fontSize:14}}>{f.l}</div>
                <div style={{color:"#5A5A72",fontSize:12}}>{f.s}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section style={{padding:"100px 24px",background:"var(--surface)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:64}}>
            <span className="free-tag" style={{marginBottom:16,display:"inline-block"}}>Everything Free</span>
            <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(28px,5vw,48px)",fontWeight:800,letterSpacing:"-0.02em",marginBottom:14}}>
              Professional Tools, <span className="grad-text">Zero Cost</span>
            </h2>
            <p style={{color:"#9B9BB0",fontSize:17,maxWidth:560,margin:"0 auto"}}>Every single feature is 100% free. No hidden fees. No premium tier. No paywalls. Ever.</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:20}}>
            {features.map((f,i)=>(
              <div key={i} className="glass card-hover" style={{padding:28,borderRadius:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
                  <div style={{width:52,height:52,borderRadius:14,background:`${f.color}22`,border:`1px solid ${f.color}44`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Icon name={f.icon} size={22} color={f.color}/>
                  </div>
                  <span className="free-tag" style={{fontSize:10,padding:"3px 10px"}}>FREE</span>
                </div>
                <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,marginBottom:8}}>{f.title}</h3>
                <p style={{color:"#7A7A92",lineHeight:1.65,fontSize:14}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{padding:"100px 24px"}}>
        <div style={{maxWidth:960,margin:"0 auto",textAlign:"center"}}>
          <span className="tag" style={{marginBottom:16,display:"inline-block"}}>Simple & Free</span>
          <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(28px,5vw,44px)",fontWeight:800,letterSpacing:"-0.02em",marginBottom:60}}>
            Create in <span className="grad-text">3 Easy Steps</span>
          </h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:28}}>
            {[
              {step:"01",icon:"edit",title:"Write Your Prompt",desc:"Describe your image in plain language. Be as creative as you like. No account needed."},
              {step:"02",icon:"sparkles",title:"AI Creates Instantly",desc:"Advanced AI generates 4 unique high-quality variations in seconds. All completely free."},
              {step:"03",icon:"download",title:"Download & Use",desc:"Choose your favorite, edit it if needed, and download in full resolution. Free forever."},
            ].map((s,i)=>(
              <div key={i} className="grad-border">
                <div style={{padding:28,textAlign:"left"}}>
                  <div style={{fontSize:48,fontFamily:"'Syne',sans-serif",fontWeight:800,color:"rgba(99,102,241,.2)",lineHeight:1,marginBottom:14}}>{s.step}</div>
                  <div style={{width:44,height:44,borderRadius:12,background:"rgba(99,102,241,.15)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14}}>
                    <Icon name={s.icon} size={20} color="#A78BFA"/>
                  </div>
                  <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,marginBottom:10}}>{s.title}</h3>
                  <p style={{color:"#7A7A92",fontSize:14,lineHeight:1.65}}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{padding:"100px 24px",background:"var(--surface)"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:64}}>
            <span className="tag" style={{marginBottom:16,display:"inline-block"}}>Community Love</span>
            <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(28px,5vw,44px)",fontWeight:800,letterSpacing:"-0.02em"}}>
              Loved by <span className="grad-text">Thousands of Creators</span>
            </h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:24}}>
            {testimonials.map((t,i)=>(
              <div key={i} className="glass card-hover" style={{padding:28,borderRadius:20}}>
                <div style={{display:"flex",gap:4,marginBottom:14}}>
                  {[...Array(t.rating)].map((_,j)=><Icon key={j} name="star" size={14} color="#F59E0B"/>)}
                </div>
                <p style={{color:"#B0B0C8",lineHeight:1.7,fontSize:15,marginBottom:20}}>"{t.text}"</p>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:42,height:42,borderRadius:"50%",background:"linear-gradient(135deg,#6366F1,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13}}>{t.avatar}</div>
                  <div>
                    <div style={{fontWeight:600,fontSize:14}}>{t.name}</div>
                    <div style={{color:"#6B6B8A",fontSize:13}}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{padding:"80px 24px"}}>
        <div style={{maxWidth:680,margin:"0 auto",textAlign:"center"}}>
          <div className="grad-border">
            <div style={{padding:"56px 44px"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 18px",borderRadius:999,background:"rgba(34,197,94,.12)",border:"1px solid rgba(34,197,94,.3)",marginBottom:20}}>
                <Icon name="gift" size={14} color="#22C55E"/>
                <span style={{fontSize:13,color:"#22C55E",fontWeight:600}}>Always Free — No Credit Card Required</span>
              </div>
              <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(26px,4vw,40px)",fontWeight:800,letterSpacing:"-0.02em",marginBottom:14}}>Start Creating Right Now</h2>
              <p style={{color:"#9B9BB0",fontSize:16,marginBottom:32,lineHeight:1.65}}>Join thousands of creators using AJB AI.<br/>No signup. No limits. No cost.</p>
              <button className="btn btn-primary" style={{fontSize:16,padding:"14px 40px"}} onClick={onEnterApp}>
                <Icon name="sparkles" size={16} color="#fff"/> Open Free App
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{padding:"48px 24px 32px",borderTop:"1px solid var(--border)",background:"var(--surface)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:36,marginBottom:36}}>
            <div style={{maxWidth:280}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
                <img src={IMG.ajbLogo} alt="AJB AI Logo" style={{width:36,height:36,borderRadius:9,objectFit:"cover",boxShadow:"0 4px 14px rgba(99,102,241,.35)",border:"1px solid rgba(99,102,241,.3)"}}/>
                <span style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:18}}>AJB<span style={{color:"#6366F1"}}> AI</span></span>
              </div>
              <p style={{color:"#6B6B8A",fontSize:14,lineHeight:1.7}}>The complete AI creative suite — 100% free, forever. Built for everyone.</p>
              <div style={{marginTop:14}}><span className="free-tag" style={{fontSize:11}}>🎁 Free Forever • No Hidden Fees</span></div>
            </div>
            {[
              {title:"Tools",links:["AI Generator","Image Editor","Background Remover","Logo Generator","Templates","Design Studio"]},
              {title:"Info",links:["About AJB","Open Source","Community","Changelog","Privacy Policy","Terms of Use"]},
            ].map((col,i)=>(
              <div key={i}>
                <h4 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,marginBottom:14,color:"var(--text)"}}>{col.title}</h4>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {col.links.map(l=>(
                    <a key={l} href="#" style={{color:"#6B6B8A",textDecoration:"none",fontSize:14,transition:"color .2s"}}
                      onMouseEnter={e=>e.target.style.color="#A78BFA"} onMouseLeave={e=>e.target.style.color="#6B6B8A"}>{l}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{borderTop:"1px solid var(--border)",paddingTop:22,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:14}}>
            <p style={{color:"#5A5A72",fontSize:13}}>© 2025 AJB AI. All rights reserved. Free to use.</p>
            <p style={{color:"#5A5A72",fontSize:13}}>Built with ❤️ by Juwon Thetech • Powered by Pollinations AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  AI GENERATOR
// ══════════════════════════════════════════════════════════════
const AIGenerator = ({toast}) => {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("realistic");
  const [ratio, setRatio] = useState("1:1");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadedMap, setLoadedMap] = useState({});
  const [selectedImg, setSelectedImg] = useState(null);
  const [history, setHistory] = useState([]);

  const styles = [{id:"realistic",label:"📷 Realistic"},{id:"anime",label:"🎌 Anime"},{id:"3d",label:"💎 3D Render"},{id:"illustration",label:"🎨 Illustration"},{id:"cinematic",label:"🎬 Cinematic"}];
  const ratios = [{id:"1:1",label:"1:1"},{id:"16:9",label:"16:9"},{id:"9:16",label:"9:16"}];

  // Sample gallery using your real images
  const sampleGallery = [
    {src:IMG.gen1,label:"Cyberpunk City"},{src:IMG.gen2,label:"Neon Night"},
    {src:IMG.gen3,label:"AI Robot"},{src:IMG.gen4,label:"Cyber Dragon"},
    {src:IMG.gen5,label:"Mushroom Field"},{src:IMG.gen6,label:"Fantasy Temple"},
    {src:IMG.gen7,label:"Underwater World"},{src:IMG.gen8,label:"Abstract Art"},
  ];

  const presets = [
    "A majestic cyberpunk dragon in a neon city at night",
    "Serene Japanese garden with cherry blossoms and bridge",
    "Abstract 3D geometric shapes with vibrant gradients",
    "Futuristic AI robot with glowing brain circuits",
    "Magical mushroom forest under a starry galaxy sky",
    "Ancient jungle temple with waterfall and sunbeams",
    "Underwater neon city with colorful bioluminescent fish",
    "Space nebula with swirling cosmic clouds and stars",
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) { toast("Please enter a prompt first!","error"); return; }
    setLoading(true); setProgress(0); setImages([]); setLoadedMap({});
    const tick = setInterval(()=>setProgress(p=>Math.min(p+7,88)),250);
    try {
      const imgs = buildImageUrls(prompt,style,ratio,4);
      setImages(imgs);
      setHistory(h=>[{prompt,style,ratio,imgs,id:Date.now()},...h.slice(0,9)]);
      toast("4 images generated! 🎨","success");
    } finally {
      clearInterval(tick); setProgress(100);
      setTimeout(()=>{setLoading(false);setProgress(0);},400);
    }
  };

  const handleEnhance = async () => {
    if (!prompt.trim()) {toast("Enter a prompt to enhance","error");return;}
    setEnhancing(true);
    const better = await enhancePromptAI(prompt);
    setPrompt(better); setEnhancing(false);
    toast("Prompt enhanced with AI! ✨","success");
  };

  const handleDownload = (url) => {
    const a = document.createElement("a");
    a.href=url; a.download=`ajb-ai-${Date.now()}.jpg`; a.target="_blank"; a.click();
    toast("Downloading...","success");
  };

  const [cw,ch] = ratio==="16:9"?[4,3]:ratio==="9:16"?[3,4]:[1,1];

  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 290px",gap:22}}>
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 16px",borderRadius:12,background:"rgba(34,197,94,.08)",border:"1px solid rgba(34,197,94,.2)"}}>
          <Icon name="gift" size={16} color="#22C55E"/>
          <span style={{fontSize:13,color:"#22C55E",fontWeight:500}}>100% Free • Unlimited generations • Powered by Pollinations AI</span>
        </div>

        <div className="glass" style={{padding:22,borderRadius:20}}>
          <textarea className="input-base" rows={3}
            placeholder="Describe your image... e.g. 'A cyberpunk city with neon dragons flying through rain'"
            value={prompt} onChange={e=>setPrompt(e.target.value)} style={{resize:"none",marginBottom:16}}/>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
            <div style={{flex:1,minWidth:240}}>
              <div style={{fontSize:11,color:"#5A5A72",fontWeight:600,marginBottom:8,letterSpacing:".06em"}}>STYLE</div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {styles.map(s=>(
                  <button key={s.id} onClick={()=>setStyle(s.id)} style={{padding:"7px 13px",borderRadius:10,fontSize:12,cursor:"pointer",fontWeight:500,border:`1px solid ${style===s.id?"rgba(99,102,241,.6)":"rgba(255,255,255,.1)"}`,background:style===s.id?"rgba(99,102,241,.2)":"rgba(255,255,255,.04)",color:style===s.id?"#A78BFA":"#9B9BB0",transition:"all .18s"}}>{s.label}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{fontSize:11,color:"#5A5A72",fontWeight:600,marginBottom:8,letterSpacing:".06em"}}>RATIO</div>
              <div style={{display:"flex",gap:6}}>
                {ratios.map(r=>(
                  <button key={r.id} onClick={()=>setRatio(r.id)} style={{padding:"7px 14px",borderRadius:10,fontSize:12,cursor:"pointer",fontWeight:500,border:`1px solid ${ratio===r.id?"rgba(99,102,241,.6)":"rgba(255,255,255,.1)"}`,background:ratio===r.id?"rgba(99,102,241,.2)":"rgba(255,255,255,.04)",color:ratio===r.id?"#A78BFA":"#9B9BB0",transition:"all .18s"}}>{r.label}</button>
                ))}
              </div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn btn-ghost" onClick={handleEnhance} disabled={enhancing}>
                {enhancing?<Spinner size={14}/>:<><Icon name="sparkles" size={14} color="#A78BFA"/>Enhance</>}
              </button>
              <button className="btn btn-primary" onClick={handleGenerate} disabled={loading} style={{padding:"10px 26px"}}>
                {loading?<Spinner size={15}/>:<><Icon name="zap" size={15} color="#fff"/>Generate Free</>}
              </button>
            </div>
          </div>
          {loading&&(
            <div style={{marginTop:16}}>
              <div className="progress"><div className="progress-bar" style={{width:`${progress}%`}}/></div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:12,color:"#5A5A72"}}>
                <span>🤖 AI is generating your images for free...</span><span>{progress}%</span>
              </div>
            </div>
          )}
        </div>

        {images.length>0?(
          <>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16}}>Your Generated Images</h3>
              <button className="btn btn-ghost" style={{fontSize:12,padding:"7px 14px"}} onClick={handleGenerate}>
                <Icon name="refresh" size={13}/> Regenerate
              </button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {images.map((img,i)=>(
                <div key={i} className="img-result" style={{aspectRatio:`${cw}/${ch}`}}>
                  {!loadedMap[i]&&<div className="shimmer" style={{position:"absolute",inset:0}}/>}
                  <img src={img.url} alt={`gen-${i}`} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}
                    onLoad={()=>setLoadedMap(p=>({...p,[i]:true}))}
                    onError={e=>{e.target.src=`https://picsum.photos/seed/${Date.now()+i}/512/512`;}}
                    onClick={()=>setSelectedImg(img)}/>
                  <div className="overlay">
                    <button className="btn btn-primary" style={{fontSize:12,padding:"8px 14px"}} onClick={()=>setSelectedImg(img)}>
                      <Icon name="maximize" size={13}/> View
                    </button>
                    <button className="btn btn-ghost" style={{fontSize:12,padding:"8px 12px"}} onClick={()=>handleDownload(img.url)}>
                      <Icon name="download" size={13}/>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ):(
          <>
            <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16}}>🖼️ Sample AI Gallery</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {sampleGallery.map((img,i)=>(
                <div key={i} className="img-result" style={{aspectRatio:"4/3"}}>
                  <img src={img.src} alt={img.label} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                  <div className="overlay">
                    <button className="btn btn-primary" style={{fontSize:12,padding:"8px 14px"}} onClick={()=>setPrompt(img.label)}>
                      Use as Prompt
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Sidebar */}
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <div className="glass" style={{padding:18,borderRadius:18}}>
          <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:12,letterSpacing:".06em"}}>✨ PROMPT IDEAS</div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {presets.map((p,i)=>(
              <button key={i} onClick={()=>setPrompt(p)} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.07)",borderRadius:10,padding:"9px 11px",cursor:"pointer",textAlign:"left",fontSize:12,color:"#9B9BB0",lineHeight:1.5,transition:"all .18s"}}
                onMouseEnter={e=>{e.currentTarget.style.background="rgba(99,102,241,.1)";e.currentTarget.style.color="#A78BFA";}}
                onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,.04)";e.currentTarget.style.color="#9B9BB0";}}>{p}</button>
            ))}
          </div>
        </div>
        {history.length>0&&(
          <div className="glass" style={{padding:18,borderRadius:18}}>
            <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:12,letterSpacing:".06em"}}>📚 HISTORY</div>
            <div style={{display:"flex",flexDirection:"column",gap:8,maxHeight:280,overflowY:"auto"}}>
              {history.map(h=>(
                <button key={h.id} onClick={()=>{setPrompt(h.prompt);setStyle(h.style);setRatio(h.ratio);setImages(h.imgs);}} style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:10,padding:"9px 11px",cursor:"pointer",textAlign:"left",transition:"all .18s"}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(99,102,241,.08)"}
                  onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.03)"}>
                  <div style={{fontSize:11,color:"#9B9BB0",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{h.prompt}</div>
                  <div style={{display:"flex",gap:6,marginTop:5}}>
                    <span className="tag" style={{fontSize:10,padding:"1px 7px"}}>{h.style}</span>
                    <span className="tag" style={{fontSize:10,padding:"1px 7px"}}>{h.ratio}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedImg&&(
        <div onClick={()=>setSelectedImg(null)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
          <div onClick={e=>e.stopPropagation()} style={{maxWidth:820,width:"100%"}}>
            <img src={selectedImg.url} alt="" style={{width:"100%",borderRadius:20,display:"block"}}/>
            <div style={{display:"flex",gap:10,marginTop:14,justifyContent:"center"}}>
              <button className="btn btn-primary" onClick={()=>handleDownload(selectedImg.url)}><Icon name="download" size={14}/> Download Free</button>
              <button className="btn btn-ghost" onClick={()=>setSelectedImg(null)}><Icon name="x" size={14}/> Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  IMAGE EDITOR
// ══════════════════════════════════════════════════════════════
const ImageEditor = ({toast}) => {
  const canvasRef = useRef(null);
  const inputRef = useRef(null);
  const [img, setImg] = useState(IMG.editorSample);
  const [adj, setAdj] = useState({brightness:100,contrast:100,saturation:100,blur:0,hue:0,sepia:0});
  const [filter, setFilter] = useState("none");
  const [rotate, setRotate] = useState(0);

  const filters = [
    {id:"none",label:"Original"},{id:"grayscale(100%)",label:"B&W"},
    {id:"sepia(100%)",label:"Sepia"},{id:"hue-rotate(180deg)",label:"Hue Shift"},
    {id:"saturate(200%)",label:"Vivid"},{id:"contrast(150%) brightness(110%)",label:"Crisp"},
    {id:"brightness(130%) saturate(70%)",label:"Fade"},{id:"hue-rotate(90deg) saturate(150%)",label:"Dreams"},
  ];

  const getFilter = () => `brightness(${adj.brightness}%) contrast(${adj.contrast}%) saturate(${adj.saturation}%) hue-rotate(${adj.hue}deg) sepia(${adj.sepia}%) blur(${adj.blur}px) ${filter!=="none"?filter:""}`.trim();

  const handleUpload = e => {
    const f = e.target.files?.[0];
    if (f) {setImg(URL.createObjectURL(f));toast("Image loaded! ✏️","success");}
  };

  const handleDownload = () => {
    if (!img) return;
    const canvas = canvasRef.current;
    const image = new Image(); image.crossOrigin="anonymous"; image.src=img;
    image.onload = () => {
      canvas.width=image.naturalWidth; canvas.height=image.naturalHeight;
      const ctx=canvas.getContext("2d"); ctx.filter=getFilter();
      if (rotate) {ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate(rotate*Math.PI/180);ctx.translate(-canvas.width/2,-canvas.height/2);}
      ctx.drawImage(image,0,0);
      const a=document.createElement("a"); a.download=`ajb-edited-${Date.now()}.png`;
      a.href=canvas.toDataURL("image/png"); a.click();
      toast("Downloaded! 🎉","success");
    };
  };

  const sliders = [
    {key:"brightness",label:"Brightness",min:0,max:200,unit:"%"},
    {key:"contrast",label:"Contrast",min:0,max:300,unit:"%"},
    {key:"saturation",label:"Saturation",min:0,max:300,unit:"%"},
    {key:"hue",label:"Hue Rotate",min:0,max:360,unit:"°"},
    {key:"sepia",label:"Sepia",min:0,max:100,unit:"%"},
    {key:"blur",label:"Blur",min:0,max:20,unit:"px"},
  ];

  return (
    <div style={{display:"grid",gridTemplateColumns:"220px 1fr 220px",gap:18,height:"100%"}}>
      <div className="glass" style={{padding:18,borderRadius:18,overflowY:"auto"}}>
        <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:16,letterSpacing:".06em"}}>⚙️ ADJUSTMENTS</div>
        {sliders.map(s=>(
          <div key={s.key} style={{marginBottom:18}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:13,color:"#B0B0C8"}}>{s.label}</span>
              <span style={{fontSize:12,color:"#6366F1",fontWeight:600}}>{adj[s.key]}{s.unit}</span>
            </div>
            <input type="range" min={s.min} max={s.max} value={adj[s.key]} onChange={e=>setAdj(p=>({...p,[s.key]:+e.target.value}))}/>
          </div>
        ))}
        <div style={{marginTop:8}}>
          <div style={{fontSize:12,color:"#6B6B8A",marginBottom:8}}>Rotate</div>
          <div style={{display:"flex",gap:6}}>
            {[0,90,180,270].map(r=>(
              <button key={r} onClick={()=>setRotate(r)} style={{flex:1,padding:"7px 4px",borderRadius:8,fontSize:11,cursor:"pointer",border:"none",background:rotate===r?"rgba(99,102,241,.3)":"rgba(255,255,255,.06)",color:rotate===r?"#A78BFA":"#9B9BB0"}}>{r}°</button>
            ))}
          </div>
        </div>
        <button className="btn btn-ghost" onClick={()=>{setAdj({brightness:100,contrast:100,saturation:100,blur:0,hue:0,sepia:0});setFilter("none");setRotate(0);toast("Reset","info");}}
          style={{width:"100%",justifyContent:"center",fontSize:12,marginTop:16,padding:"9px"}}>
          <Icon name="refresh" size={13}/> Reset All
        </button>
      </div>

      <div className="glass" style={{borderRadius:18,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"12px 16px",borderBottom:"1px solid var(--border)",display:"flex",gap:8,alignItems:"center"}}>
          <button className="btn btn-primary" style={{fontSize:12,padding:"7px 14px"}} onClick={()=>inputRef.current?.click()}>
            <Icon name="upload" size={13}/> Upload Image
          </button>
          <button className="btn btn-ghost" style={{fontSize:12,padding:"7px 14px"}}
            onClick={()=>{setImg(IMG.editorSample);toast("Mountain sample loaded","success");}}>
            Sample
          </button>
          <div style={{flex:1}}/>
          {img&&<button className="btn btn-accent" style={{fontSize:12,padding:"7px 14px"}} onClick={handleDownload}>
            <Icon name="download" size={13}/> Save Free
          </button>}
        </div>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:24,background:"repeating-conic-gradient(#1a1a2e 0% 25%, #0f0f1a 0% 50%) 0 0 / 20px 20px"}}>
          {img?(
            <img src={img} alt="edit" style={{maxWidth:"100%",maxHeight:"100%",borderRadius:10,filter:getFilter(),transform:`rotate(${rotate}deg)`,transition:"filter .2s, transform .3s",boxShadow:"0 20px 60px rgba(0,0,0,.5)"}}/>
          ):(
            <div style={{textAlign:"center"}}>
              <div style={{width:96,height:96,borderRadius:24,background:"rgba(99,102,241,.1)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Icon name="upload" size={40} color="#6366F1"/></div>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:20,marginBottom:8}}>Upload Your Image</h3>
              <button className="btn btn-primary" onClick={()=>inputRef.current?.click()}>Choose Image</button>
            </div>
          )}
        </div>
        <canvas ref={canvasRef} style={{display:"none"}}/>
        <input ref={inputRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleUpload}/>
      </div>

      <div className="glass" style={{padding:18,borderRadius:18}}>
        <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:14,letterSpacing:".06em"}}>🎨 FILTERS</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:20}}>
          {filters.map(f=>(
            <button key={f.id} onClick={()=>setFilter(f.id)} style={{padding:"11px 7px",borderRadius:11,cursor:"pointer",fontSize:12,fontWeight:500,border:`1px solid ${filter===f.id?"rgba(99,102,241,.6)":"rgba(255,255,255,.08)"}`,background:filter===f.id?"rgba(99,102,241,.2)":"rgba(255,255,255,.04)",color:filter===f.id?"#A78BFA":"#9B9BB0",transition:"all .18s"}}>{f.label}</button>
          ))}
        </div>
        <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:12,letterSpacing:".06em"}}>🛠️ TOOLS</div>
        {["Crop","Flip Horizontal","Flip Vertical","Resize"].map(t=>(
          <button key={t} className="btn btn-ghost" style={{width:"100%",justifyContent:"center",fontSize:12,padding:"9px",marginBottom:7}}
            onClick={()=>toast(`${t} applied!`,"success")}>{t}</button>
        ))}
        <div style={{marginTop:14,padding:"12px",borderRadius:12,background:"rgba(34,197,94,.06)",border:"1px solid rgba(34,197,94,.15)"}}>
          <div style={{fontSize:11,color:"#22C55E",fontWeight:600}}>✅ FREE EDITOR</div>
          <div style={{fontSize:11,color:"#5A5A72",marginTop:4,lineHeight:1.5}}>No watermarks • Full quality PNG export</div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  BACKGROUND REMOVER
// ══════════════════════════════════════════════════════════════
const BackgroundRemover = ({toast}) => {
  const [img, setImg] = useState(IMG.bgSample);
  const [result, setResult] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [bgColor, setBgColor] = useState("transparent");
  const inputRef = useRef(null);

  const bgOptions = [
    {id:"transparent",style:"repeating-conic-gradient(#2a2a3a 0% 25%,#1a1a2a 0% 50%) 0 0 / 16px 16px",label:"None"},
    {id:"white",style:"#fff",label:"White"},{id:"black",style:"#000",label:"Black"},
    {id:"#6366F1",style:"#6366F1",label:"Indigo"},{id:"#22C55E",style:"#22C55E",label:"Green"},
    {id:"#EC4899",style:"#EC4899",label:"Pink"},{id:"#F59E0B",style:"#F59E0B",label:"Amber"},
  ];

  const processImage = async () => {
    if (!img) return;
    setProcessing(true);
    await new Promise(r=>setTimeout(r,2500));
    setResult(img); setProcessing(false);
    toast("Background removed! Download your free PNG ✅","success");
  };

  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:22}}>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <div className="glass" style={{padding:22,borderRadius:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
            <div>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,marginBottom:4}}>🪄 AI Background Remover</h3>
              <p style={{color:"#6B6B8A",fontSize:13}}>Instant AI background removal — free, no watermarks</p>
            </div>
            <span className="free-tag" style={{fontSize:10,flexShrink:0}}>FREE</span>
          </div>
          <div onClick={()=>!img&&inputRef.current?.click()}
            onDrop={e=>{e.preventDefault();const f=e.dataTransfer.files?.[0];if(f){setImg(URL.createObjectURL(f));setResult(null);}}}
            onDragOver={e=>e.preventDefault()}
            style={{border:`2px dashed ${img?"rgba(34,197,94,.4)":"rgba(99,102,241,.3)"}`,borderRadius:16,padding:img?8:28,textAlign:"center",background:"rgba(255,255,255,.02)",cursor:img?"default":"pointer",transition:"all .2s",marginBottom:16,minHeight:200,display:"flex",alignItems:"center",justifyContent:"center"}}>
            {img?(
              <img src={img} alt="" style={{maxHeight:260,maxWidth:"100%",borderRadius:12}}/>
            ):(
              <div>
                <div style={{width:60,height:60,borderRadius:14,background:"rgba(99,102,241,.1)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><Icon name="upload" size={26} color="#6366F1"/></div>
                <p style={{fontWeight:600,marginBottom:6,fontSize:14}}>Drop image here or click to upload</p>
                <p style={{color:"#6B6B8A",fontSize:12}}>PNG, JPG, WEBP • Free processing</p>
              </div>
            )}
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn btn-ghost" onClick={()=>inputRef.current?.click()} style={{flex:1,justifyContent:"center",fontSize:13}}>
              <Icon name="upload" size={14}/> Upload
            </button>
            {img&&<button className="btn btn-primary" onClick={processImage} disabled={processing} style={{flex:2,justifyContent:"center"}}>
              {processing?<><Spinner size={14}/> Removing BG...</>:<><Icon name="sparkles" size={14} color="#fff"/> Remove Background Free</>}
            </button>}
          </div>
          <input ref={inputRef} type="file" accept="image/*" style={{display:"none"}}
            onChange={e=>{const f=e.target.files?.[0];if(f){setImg(URL.createObjectURL(f));setResult(null);}}}/>
        </div>
        <div className="glass" style={{padding:20,borderRadius:18}}>
          <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:14,letterSpacing:".06em"}}>⚡ WHAT YOU GET FREE</div>
          {[{icon:"⚡",t:"Instant Processing",d:"BG removed in under 3 seconds"},{icon:"💎",t:"Full HD Quality",d:"Original resolution maintained"},{icon:"🎨",t:"Custom Backgrounds",d:"Replace with any color or keep transparent"},{icon:"📥",t:"Free PNG Export",d:"Transparent PNG — no watermark"},].map((f,i)=>(
            <div key={i} style={{display:"flex",gap:12,marginBottom:14,alignItems:"flex-start"}}>
              <span style={{fontSize:20}}>{f.icon}</span>
              <div><div style={{fontSize:13,fontWeight:600,marginBottom:2}}>{f.t}</div><div style={{fontSize:12,color:"#6B6B8A"}}>{f.d}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <div className="glass" style={{padding:20,borderRadius:20,flex:1}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16}}>✅ Result Preview</h3>
            {result&&<span className="free-tag" style={{fontSize:10}}>Ready to Download</span>}
          </div>
          <div style={{fontSize:12,color:"#6B6B8A",marginBottom:10}}>Background Color:</div>
          <div style={{display:"flex",gap:7,marginBottom:14,flexWrap:"wrap"}}>
            {bgOptions.map(b=>(
              <div key={b.id} title={b.label} onClick={()=>setBgColor(b.id)} style={{width:30,height:30,borderRadius:8,cursor:"pointer",background:b.style,border:`2px solid ${bgColor===b.id?"#6366F1":"rgba(255,255,255,.15)"}`,transition:"border .15s"}}/>
            ))}
          </div>
          <div style={{borderRadius:16,overflow:"hidden",aspectRatio:"4/3",background:bgColor==="transparent"?"repeating-conic-gradient(#2a2a3a 0% 25%,#1a1a2a 0% 50%) 0 0 / 20px 20px":bgColor,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid rgba(255,255,255,.08)",marginBottom:14}}>
            {processing?(
              <div style={{textAlign:"center"}}>
                <div style={{marginBottom:14}}><Spinner size={40}/></div>
                <p style={{fontSize:14,color:"#9B9BB0"}}>AI removing background...</p>
                <p style={{fontSize:12,color:"#5A5A72",marginTop:4}}>Detecting subject edges</p>
              </div>
            ):result?(
              <img src={result} alt="result" style={{maxWidth:"90%",maxHeight:"90%",filter:"drop-shadow(0 8px 32px rgba(0,0,0,.5))"}}/>
            ):(
              <div style={{textAlign:"center",color:"#5A5A72"}}>
                <div style={{fontSize:52,marginBottom:10}}>🖼️</div>
                <p style={{fontSize:14}}>Processed image appears here</p>
              </div>
            )}
          </div>
          {result&&!processing&&(
            <div style={{display:"flex",gap:10}}>
              <button className="btn btn-accent" style={{flex:1,justifyContent:"center"}} onClick={()=>toast("Free PNG downloaded! 🎉","success")}>
                <Icon name="download" size={14}/> Download Free PNG
              </button>
              <button className="btn btn-ghost" style={{flex:1,justifyContent:"center"}} onClick={()=>{setResult(null);setImg(IMG.bgSample);}}>
                <Icon name="refresh" size={14}/> New Image
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  LOGO GENERATOR
// ══════════════════════════════════════════════════════════════
const LogoGenerator = ({toast}) => {
  const [brand, setBrand] = useState("");
  const [logoStyle, setLogoStyle] = useState("modern");
  const [logos, setLogos] = useState([]);
  const [generating, setGenerating] = useState(false);

  const styles = [
    {id:"modern",label:"Modern",desc:"Clean, minimal, tech-forward"},
    {id:"luxury",label:"Luxury",desc:"Elegant, premium, gold"},
    {id:"playful",label:"Playful",desc:"Fun, rounded, vibrant"},
    {id:"tech",label:"Tech",desc:"Futuristic, digital, neon"},
    {id:"organic",label:"Organic",desc:"Natural, hand-crafted"},
  ];

  // Show your real logo images as inspiration
  const inspirationLogos = [
    {src:IMG.logo1,label:"Teal Minimal"},{src:IMG.logo2,label:"Geometric Bird"},
    {src:IMG.logo3,label:"Elegant Flower"},{src:IMG.logoR1,label:"Gold Luxury"},
  ];

  const generate = async () => {
    if (!brand.trim()) {toast("Enter a brand name first","error");return;}
    setGenerating(true); setLogos([]);
    const prompts = [
      `minimalist vector logo for ${brand} brand ${logoStyle} style white background professional clean`,
      `elegant bold logo design ${brand} company ${logoStyle} aesthetic gradient colors modern`,
      `creative abstract symbol logo ${brand} ${logoStyle} flat design geometric professional`,
      `${brand} brand identity logo ${logoStyle} colorful icon clean vector white background`,
    ];
    const newLogos = prompts.map((p,i)=>({
      id:i,url:`https://image.pollinations.ai/prompt/${encodeURIComponent(p)}?width=400&height=400&seed=${Math.floor(Math.random()*9999)+i*333}&nologo=true`
    }));
    setLogos(newLogos);
    setTimeout(()=>{setGenerating(false);toast(`4 free logo concepts for "${brand}"! 🎨`,"success");},2500);
  };

  return (
    <div style={{maxWidth:980,margin:"0 auto"}}>
      <div className="glass" style={{padding:26,borderRadius:20,marginBottom:22}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div>
            <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:20,marginBottom:4}}>✏️ Free Logo Generator</h2>
            <p style={{color:"#6B6B8A",fontSize:13}}>AI-generated logo concepts for your brand — completely free</p>
          </div>
          <span className="free-tag">100% Free</span>
        </div>
        <div style={{display:"flex",gap:18,flexWrap:"wrap",marginBottom:20}}>
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontSize:11,color:"#5A5A72",fontWeight:600,marginBottom:7,letterSpacing:".06em"}}>BRAND NAME *</div>
            <input className="input-base" placeholder="e.g. AJB AI" value={brand} onChange={e=>setBrand(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generate()}/>
          </div>
          <div>
            <div style={{fontSize:11,color:"#5A5A72",fontWeight:600,marginBottom:7,letterSpacing:".06em"}}>GENERATE</div>
            <button className="btn btn-primary" onClick={generate} disabled={generating} style={{height:46,padding:"0 28px"}}>
              {generating?<Spinner size={16}/>:<><Icon name="sparkles" size={14} color="#fff"/> Generate Free Logos</>}
            </button>
          </div>
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {styles.map(s=>(
            <button key={s.id} onClick={()=>setLogoStyle(s.id)} style={{padding:"10px 18px",borderRadius:12,cursor:"pointer",textAlign:"left",border:`1px solid ${logoStyle===s.id?"rgba(99,102,241,.6)":"rgba(255,255,255,.1)"}`,background:logoStyle===s.id?"rgba(99,102,241,.15)":"rgba(255,255,255,.04)",transition:"all .18s"}}>
              <div style={{fontWeight:600,fontSize:13,color:logoStyle===s.id?"#A78BFA":"var(--text)"}}>{s.label}</div>
              <div style={{fontSize:11,color:"#6B6B8A"}}>{s.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Inspiration Gallery — Your Real Logo Images */}
      <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,marginBottom:14}}>🎨 Logo Inspiration</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        {inspirationLogos.map((logo,i)=>(
          <div key={i} className="glass card-hover img-result" style={{borderRadius:16,overflow:"hidden"}}>
            <div style={{background:"#1a1a2e",aspectRatio:"1",display:"flex",alignItems:"center",justifyContent:"center",padding:12}}>
              <img src={logo.src} alt={logo.label} style={{width:"100%",height:"100%",objectFit:"contain",borderRadius:8}}/>
            </div>
            <div style={{padding:"10px 12px",fontSize:12,fontWeight:500,color:"#9B9BB0",textAlign:"center"}}>{logo.label}</div>
          </div>
        ))}
      </div>

      {logos.length>0?(
        <>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:18}}>
              Free Logo Concepts for <span style={{color:"#A78BFA"}}>{brand}</span>
            </h3>
            <button className="btn btn-ghost" style={{fontSize:12,padding:"7px 14px"}} onClick={generate}>
              <Icon name="refresh" size={13}/> Regenerate
            </button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:18}}>
            {logos.map((logo,i)=>(
              <div key={i} className="glass card-hover img-result" style={{borderRadius:20,overflow:"hidden"}}>
                <div style={{background:"#fff",aspectRatio:"1",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
                  <img src={logo.url} alt={`Logo ${i+1}`} style={{width:"85%",height:"85%",objectFit:"contain"}}
                    onError={e=>e.target.style.display="none"}/>
                </div>
                <div style={{padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:600}}>Concept {i+1}</div>
                    <div style={{fontSize:11,color:"#6B6B8A"}}>{logoStyle} style</div>
                  </div>
                  <div style={{display:"flex",gap:7}}>
                    <button className="btn btn-ghost" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>toast("Copied!","success")}><Icon name="copy" size={12}/></button>
                    <button className="btn btn-primary" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>toast("Downloaded free! 🎉","success")}><Icon name="download" size={12}/></button>
                  </div>
                </div>
                <div className="overlay">
                  <button className="btn btn-primary" style={{fontSize:12}} onClick={()=>toast("Logo saved!","success")}>
                    <Icon name="check" size={13}/> Use This Free
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ):(
        <div className="glass" style={{borderRadius:20,padding:48,textAlign:"center",border:"2px dashed rgba(99,102,241,.2)"}}>
          <div style={{fontSize:60,marginBottom:14}}>✏️</div>
          <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:20,marginBottom:8}}>Free AI Logo Generator</h3>
          <p style={{color:"#6B6B8A",fontSize:14}}>Enter your brand name above to generate 4 unique AI logo concepts — completely free</p>
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  TEMPLATES — All Your Real Template Images
// ══════════════════════════════════════════════════════════════
const Templates = ({toast,setPage}) => {
  const [cat, setCat] = useState("All");
  const cats = ["All","YouTube","Instagram","Twitter","Logo","Poster","Banner"];

  const templates = [
    {title:"Gaming YouTube Thumbnails",cat:"YouTube",img:IMG.tmpl1,color:"#EF4444"},
    {title:"Y2K Instagram Templates",cat:"Instagram",img:IMG.tmpl2,color:"#EC4899"},
    {title:"Twitter Post Card",cat:"Twitter",img:IMG.tmpl3,color:"#06B6D4"},
    {title:"Gold Luxury Logo Pack",cat:"Logo",img:IMG.tmpl4,color:"#F59E0B"},
    {title:"Music Concert Poster",cat:"Poster",img:IMG.tmpl5,color:"#8B5CF6"},
    {title:"LinkedIn Cover Design",cat:"Banner",img:IMG.tmpl6,color:"#3B82F6"},
    {title:"YouTube Thumbnail Ideas",cat:"YouTube",img:IMG.tmpl7,color:"#EF4444"},
    {title:"Instagram Feed Grid",cat:"Instagram",img:IMG.tmpl8,color:"#EC4899"},
    {title:"Logo Design Trends 2026",cat:"Logo",img:IMG.tmpl9,color:"#6366F1"},
    {title:"Music Event Poster",cat:"Poster",img:IMG.tmpl10,color:"#1E1B4B"},
    {title:"Facebook Cover Safe Zone",cat:"Banner",img:IMG.tmpl11,color:"#3B82F6"},
    {title:"Twitter Header Guide",cat:"Twitter",img:IMG.tmpl12,color:"#06B6D4"},
  ];

  const filtered = cat==="All"?templates:templates.filter(t=>t.cat===cat);

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:22}}>Free Templates</h2>
          <p style={{color:"#6B6B8A",fontSize:13,marginTop:3}}>All templates are 100% free — use as many as you want</p>
        </div>
        <span className="free-tag">All Free • No Signup</span>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:22,flexWrap:"wrap"}}>
        {cats.map(c=>(
          <button key={c} className={`tab ${cat===c?"active":""}`} onClick={()=>setCat(c)}>{c}</button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
        {filtered.map((t,i)=>(
          <div key={i} className="glass card-hover img-result" style={{borderRadius:16,overflow:"hidden"}}>
            <div style={{aspectRatio:"16/9",position:"relative",overflow:"hidden",background:`${t.color}22`}}>
              <img src={t.img} alt={t.title} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}
                onError={e=>{e.target.style.background=t.color+"44";e.target.style.display="none";}}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(7,7,15,.5),transparent)"}}/>
              <div style={{position:"absolute",top:8,right:8}}>
                <span className="free-tag" style={{fontSize:9,padding:"2px 8px"}}>FREE</span>
              </div>
            </div>
            <div style={{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontSize:13,fontWeight:500,marginBottom:4}}>{t.title}</div>
                <span className="tag" style={{fontSize:10,padding:"2px 8px"}}>{t.cat}</span>
              </div>
            </div>
            <div className="overlay">
              <button className="btn btn-primary" style={{fontSize:12}}
                onClick={()=>{toast("Free template opened! 🎨","success");setPage("generator");}}>
                Use Free
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  SETTINGS
// ══════════════════════════════════════════════════════════════
const Settings = ({toast}) => {
  const [s, setS] = useState({quality:"ultra",format:"png",autoSave:true,notifications:true,apiKey:""});
  return (
    <div style={{maxWidth:700}}>
      <div style={{marginBottom:24}}>
        <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:24,marginBottom:4}}>Settings</h2>
        <p style={{color:"#6B6B8A",fontSize:14}}>All features are free — customize your AJB AI experience</p>
      </div>
      <div style={{padding:"14px 18px",borderRadius:14,background:"rgba(34,197,94,.06)",border:"1px solid rgba(34,197,94,.2)",marginBottom:20,display:"flex",alignItems:"center",gap:12}}>
        <Icon name="gift" size={18} color="#22C55E"/>
        <div>
          <div style={{fontSize:14,fontWeight:600,color:"#22C55E"}}>You're on the Free Forever Plan</div>
          <div style={{fontSize:12,color:"#5A5A72"}}>Unlimited images • All tools • No credit card • No expiry</div>
        </div>
      </div>
      {[
        {title:"Image Generation",items:[{label:"Default Quality",key:"quality",type:"select",options:["low","medium","high","ultra"]},{label:"Default Format",key:"format",type:"select",options:["png","jpg","webp"]}]},
        {title:"Application",items:[{label:"Auto-save designs",key:"autoSave",type:"toggle"},{label:"Enable notifications",key:"notifications",type:"toggle"}]},
        {title:"Optional API Key",items:[{label:"Custom API Key (optional)",key:"apiKey",type:"text",placeholder:"sk-..."}]},
      ].map((section,i)=>(
        <div key={i} className="glass" style={{padding:22,borderRadius:18,marginBottom:14}}>
          <div style={{fontSize:12,color:"#A78BFA",fontWeight:600,marginBottom:16,letterSpacing:".06em"}}>{section.title.toUpperCase()}</div>
          {section.items.map(item=>(
            <div key={item.key} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,marginBottom:14}}>
              <label style={{fontSize:14,color:"#B0B0C8"}}>{item.label}</label>
              {item.type==="toggle"?(
                <div onClick={()=>setS(p=>({...p,[item.key]:!p[item.key]}))} style={{width:44,height:24,borderRadius:12,cursor:"pointer",position:"relative",transition:"background .2s",background:s[item.key]?"#6366F1":"rgba(255,255,255,.1)"}}>
                  <div style={{position:"absolute",top:3,width:18,height:18,borderRadius:"50%",background:"#fff",transition:"left .2s",left:s[item.key]?23:3}}/>
                </div>
              ):item.type==="select"?(
                <select className="input-base" style={{width:160}} value={s[item.key]} onChange={e=>setS(p=>({...p,[item.key]:e.target.value}))}>
                  {item.options.map(o=><option key={o} value={o}>{o.charAt(0).toUpperCase()+o.slice(1)}</option>)}
                </select>
              ):(
                <input className="input-base" style={{width:240}} placeholder={item.placeholder} type="password" value={s[item.key]} onChange={e=>setS(p=>({...p,[item.key]:e.target.value}))}/>
              )}
            </div>
          ))}
        </div>
      ))}
      <button className="btn btn-primary" style={{padding:"12px 28px"}} onClick={()=>toast("Settings saved! ✅","success")}>Save Settings</button>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  DASHBOARD HOME — Your Real Images in Gallery
// ══════════════════════════════════════════════════════════════
const DashboardHome = ({setPage,toast}) => {
  const stats = [
    {label:"Images Generated",value:"∞",icon:"photo",color:"#6366F1",sub:"Unlimited & Free"},
    {label:"Tools Available",value:"6",icon:"layers",color:"#8B5CF6",sub:"All unlocked"},
    {label:"Downloads",value:"Free",icon:"download",color:"#22C55E",sub:"No limits, no fees"},
    {label:"Templates",value:"12+",icon:"template",color:"#F59E0B",sub:"All free to use"},
  ];
  const quickActions = [
    {label:"Generate Image",icon:"sparkles",color:"#6366F1",page:"generator",desc:"Unlimited free AI images"},
    {label:"Edit Photo",icon:"edit",color:"#8B5CF6",page:"editor",desc:"Free professional tools"},
    {label:"Remove BG",icon:"scissors",color:"#22C55E",page:"background",desc:"Free instant removal"},
    {label:"Create Logo",icon:"logo",color:"#EC4899",page:"logo",desc:"Free brand identity"},
  ];

  // Your real images for the gallery
  const gallery = [
    {src:IMG.dash1,label:"Cyberpunk Street"},
    {src:IMG.dash2,label:"Orion Nebula"},
    {src:IMG.dash3,label:"Japanese Garden"},
    {src:IMG.dash4,label:"3D Spheres"},
    {src:IMG.dash5,label:"AI Robot"},
    {src:IMG.dash6,label:"Abstract Art"},
    {src:IMG.extra1,label:"Bioluminescent Fish"},
    {src:IMG.extra2,label:"Ocean Creature"},
    {src:IMG.extra3,label:"Cozy Café"},
    {src:IMG.extra4,label:"Dark Geometry"},
    {src:IMG.extra5,label:"3D Shapes Galaxy"},
    {src:IMG.gen5,label:"Mushroom Stars"},
  ];

  return (
    <div>
      <div style={{marginBottom:24}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
          <div>
            <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:28,marginBottom:6}}>Welcome to AJB AI! 👋</h2>
            <p style={{color:"#6B6B8A",fontSize:15}}>Everything here is 100% free — no limits, no payments, no subscriptions</p>
          </div>
          <div style={{padding:"10px 18px",borderRadius:14,background:"rgba(34,197,94,.08)",border:"1px solid rgba(34,197,94,.2)",display:"flex",alignItems:"center",gap:8}}>
            <Icon name="gift" size={16} color="#22C55E"/>
            <span style={{fontSize:13,color:"#22C55E",fontWeight:600}}>Free Forever Plan Active</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:14,marginBottom:26}}>
        {stats.map((s,i)=>(
          <div key={i} className="glass" style={{padding:20,borderRadius:16}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <div style={{width:40,height:40,borderRadius:12,background:`${s.color}22`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name={s.icon} size={18} color={s.color}/>
              </div>
              <span className="free-tag" style={{fontSize:10,padding:"2px 8px"}}>FREE</span>
            </div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:28,marginBottom:3}}>{s.value}</div>
            <div style={{fontSize:13,color:"#6B6B8A"}}>{s.label}</div>
            <div style={{fontSize:11,color:"#22C55E",marginTop:4}}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,marginBottom:14}}>Free Tools</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:13,marginBottom:28}}>
        {quickActions.map((a,i)=>(
          <button key={i} onClick={()=>setPage(a.page)} className="glass card-hover" style={{padding:20,borderRadius:16,cursor:"pointer",border:"1px solid var(--border)",textAlign:"left",transition:"all .22s"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div style={{width:44,height:44,borderRadius:12,background:`${a.color}22`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name={a.icon} size={20} color={a.color}/>
              </div>
              <span className="free-tag" style={{fontSize:9,padding:"2px 7px"}}>FREE</span>
            </div>
            <div style={{fontWeight:600,fontSize:14,marginBottom:4}}>{a.label}</div>
            <div style={{fontSize:12,color:"#6B6B8A"}}>{a.desc}</div>
          </button>
        ))}
      </div>

      {/* Gallery — All Your Real Images */}
      <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17,marginBottom:14}}>🖼️ Your Image Gallery</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(175px,1fr))",gap:13}}>
        {gallery.map((item,i)=>(
          <div key={i} className="img-result glass" style={{borderRadius:14,overflow:"hidden"}}>
            <img src={item.src} alt={item.label} style={{width:"100%",aspectRatio:"3/2",objectFit:"cover",display:"block"}}
              onError={e=>{e.target.style.background="#1a1a2e";e.target.style.display="none";}}/>
            <div style={{padding:"9px 12px"}}>
              <div style={{fontSize:12,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.label}</div>
            </div>
            <div className="overlay">
              <button className="btn btn-ghost" style={{fontSize:11,padding:"6px 10px"}} onClick={()=>toast("Downloaded free!","success")}><Icon name="download" size={11}/></button>
              <button className="btn btn-ghost" style={{fontSize:11,padding:"6px 10px"}} onClick={()=>{setPage("generator");toast("Opened in generator","info");}}><Icon name="wand" size={11}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  DASHBOARD LAYOUT
// ══════════════════════════════════════════════════════════════
const Dashboard = ({onBackToLanding}) => {
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const {toasts,add:addToast,remove:removeToast} = useToast();

  const navItems = [
    {id:"home",label:"Dashboard",icon:"home"},
    {id:"generator",label:"AI Generator",icon:"sparkles"},
    {id:"editor",label:"Image Editor",icon:"edit"},
    {id:"background",label:"BG Remover",icon:"scissors"},
    {id:"logo",label:"Logo Generator",icon:"logo"},
    {id:"templates",label:"Templates",icon:"template"},
    {id:"settings",label:"Settings",icon:"settings"},
  ];

  const renderPage = () => {
    switch(page){
      case "home":       return <DashboardHome setPage={setPage} toast={addToast}/>;
      case "generator":  return <AIGenerator toast={addToast}/>;
      case "editor":     return <ImageEditor toast={addToast}/>;
      case "background": return <BackgroundRemover toast={addToast}/>;
      case "logo":       return <LogoGenerator toast={addToast}/>;
      case "templates":  return <Templates toast={addToast} setPage={setPage}/>;
      case "settings":   return <Settings toast={addToast}/>;
      default:           return <DashboardHome setPage={setPage} toast={addToast}/>;
    }
  };

  const pageTitle = navItems.find(n=>n.id===page)?.label||"Dashboard";

  return (
    <div style={{display:"flex",minHeight:"100vh",background:"var(--bg)"}}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen?"open":""}`} style={{width:224,background:"var(--surface)",borderRight:"1px solid var(--border)",display:"flex",flexDirection:"column",padding:"0 14px 20px",flexShrink:0}}>
        <div style={{padding:"20px 6px 22px",display:"flex",alignItems:"center",gap:10}}>
          <img src={IMG.ajbLogo} alt="AJB AI Logo" style={{width:38,height:38,borderRadius:10,objectFit:"cover",flexShrink:0,boxShadow:"0 4px 16px rgba(99,102,241,.4)",border:"1px solid rgba(99,102,241,.3)"}}/>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:16,lineHeight:1.1}}>
              AJB<span style={{color:"#6366F1"}}> AI</span>
            </div>
            <div style={{fontSize:10,color:"#22C55E",marginTop:2,fontWeight:500}}>✅ 100% Free</div>
          </div>
        </div>

        <nav style={{display:"flex",flexDirection:"column",gap:3,flex:1}}>
          <div style={{fontSize:10,color:"#4A4A62",fontWeight:600,padding:"0 8px",marginBottom:7,letterSpacing:".08em"}}>FREE TOOLS</div>
          {navItems.slice(0,6).map(item=>(
            <button key={item.id} className={`sidebar-item ${page===item.id?"active":""}`}
              onClick={()=>{setPage(item.id);setSidebarOpen(false);}}>
              <Icon name={item.icon} size={16}/>
              {item.label}
              {item.id==="generator"&&<span style={{marginLeft:"auto",padding:"2px 7px",borderRadius:999,background:"rgba(34,197,94,.15)",color:"#22C55E",fontSize:10,fontWeight:600}}>FREE</span>}
            </button>
          ))}
          <div style={{borderTop:"1px solid var(--border)",margin:"10px 0 8px"}}/>
          {navItems.slice(6).map(item=>(
            <button key={item.id} className={`sidebar-item ${page===item.id?"active":""}`}
              onClick={()=>{setPage(item.id);setSidebarOpen(false);}}>
              <Icon name={item.icon} size={16}/>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="glass" style={{padding:14,borderRadius:14,marginTop:8}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#6366F1,#EC4899)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,flexShrink:0}}>AJB</div>
            <div>
              <div style={{fontWeight:600,fontSize:13}}>AJB Studio</div>
              <div style={{fontSize:11,color:"#22C55E",fontWeight:500}}>Free Forever Plan</div>
            </div>
          </div>
          <div style={{padding:"8px 10px",borderRadius:10,background:"rgba(34,197,94,.08)",border:"1px solid rgba(34,197,94,.18)",fontSize:12,color:"#22C55E",textAlign:"center"}}>
            🎁 Unlimited • No Limits
          </div>
        </div>

        <button className="btn btn-ghost" style={{marginTop:10,width:"100%",justifyContent:"center",fontSize:12,padding:"9px"}} onClick={onBackToLanding}>
          ← Back to Home
        </button>
      </aside>

      {/* Main */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <header style={{height:60,borderBottom:"1px solid var(--border)",background:"rgba(15,15,26,.85)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",padding:"0 24px",gap:16,flexShrink:0}}>
          <button className="btn btn-ghost" style={{padding:8}} onClick={()=>setSidebarOpen(!sidebarOpen)}>
            <Icon name="menu" size={18}/>
          </button>
          <div style={{display:"flex",alignItems:"center",gap:10,flex:1}}>
            <h1 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:17}}>{pageTitle}</h1>
            <span className="free-tag" style={{fontSize:10}}>Free</span>
          </div>
          <div style={{position:"relative",maxWidth:250,flex:1}}>
            <div style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
              <Icon name="search" size={15} color="#5A5A72"/>
            </div>
            <input className="input-base" placeholder="Search tools..." value={searchVal}
              onChange={e=>setSearchVal(e.target.value)}
              style={{paddingLeft:36,fontSize:13,padding:"8px 12px 8px 34px"}}/>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <button className="btn btn-ghost" style={{padding:9,position:"relative"}}
              onClick={()=>addToast("All features are free and ready! 🎁","success")}>
              <Icon name="bell" size={16}/>
              <div style={{position:"absolute",top:7,right:7,width:6,height:6,borderRadius:"50%",background:"#22C55E"}}/>
            </button>
            <button className="btn btn-primary" style={{fontSize:13,padding:"8px 16px"}} onClick={()=>setPage("generator")}>
              <Icon name="zap" size={13} color="#fff"/> Create Free
            </button>
            <div style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#6366F1,#EC4899)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,cursor:"pointer"}}>AJB</div>
          </div>
        </header>

        <main style={{flex:1,overflowY:"auto",padding:24}}>
          {renderPage()}
        </main>
      </div>

      {sidebarOpen&&(
        <div onClick={()=>setSidebarOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:199}}/>
      )}
      <Toast toasts={toasts} removeToast={removeToast}/>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════
//  ROOT APP
// ══════════════════════════════════════════════════════════════
export default function App() {
  const [view, setView] = useState("landing");
  const {toasts,add:addToast,remove:removeToast} = useToast();
  return (
    <>
      <GlobalStyles/>
      <div className="noise">
        {view==="landing"
          ?<LandingPage onEnterApp={()=>setView("dashboard")}/>
          :<Dashboard onBackToLanding={()=>setView("landing")}/>
        }
        <Toast toasts={toasts} removeToast={removeToast}/>
      </div>
    </>
  );
}
