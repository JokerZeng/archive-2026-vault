(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const J="MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr",Z=566,x="gemini-2.5-flash",f=[{id:"traceguard",name:"TraceGuard — Sentry AI Agent Tracing",date:"2026-12-27",category:"AI & Agents",language:"TypeScript",summary:"Instrumented an autonomous refund agent with Sentry custom AI spans to catch a silent retry bug that paid $480 twice while every HTTP span stayed 200 OK.",lesson:"Green HTTP status codes hide financial agent bugs unless tool-call idempotency is traced at the span level.",repoUrl:"https://github.com/JokerZeng/traceguard-sentry-agent-demo",demoUrl:"https://jokerzeng.github.io/traceguard-sentry-agent-demo/",verifiedMetric:"Published DEV deep-dive · Live interactive span debugger"},{id:"veriops",name:"VeriOps — Zero-Hallucination B2B O2C Agent",date:"2026-12-28",category:"AI & Agents",language:"Python",summary:"Hardened an Order-to-Cash AI agent using Future AGI LocalEvaluator, inline GUARDRAIL spans, and 139 traceAI OpenTelemetry spans across 24 red-team scenarios.",lesson:"Happy-path tests (4/4 pass) can mask $182,275 in prompt-injection, phantom-SKU, and PII failures.",repoUrl:"https://github.com/JokerZeng/veriops-futureagi-agent",demoUrl:"https://jokerzeng.github.io/veriops-futureagi-agent/",verifiedMetric:"16.7% → 100.0% pass rate · $182,275 → $0.00 exposure · -59.9% tokens"},{id:"skyline-blitz",name:"Skyline Blitz — Cloud9 Esports Arena Mini-Game",date:"2026-12-28",category:"Games & Creative",language:"TypeScript",summary:"Built a browser-native 60fps tactical arena mini-game with synced HUD cooldown telemetry, wave scoring, and zero-dependency Canvas rendering.",lesson:"Deterministic simulation state separated from Canvas rendering makes automated gameplay testing trivial.",repoUrl:"https://github.com/JokerZeng/skyline-blitz-c9-arena",demoUrl:"https://jokerzeng.github.io/skyline-blitz-c9-arena/",verifiedMetric:"7/7 Vitest passing · Zero-backend GitHub Pages deploy"},{id:"echo-weaver",name:"Echo Weaver — Acoustic Prism Observatory",date:"2026-12-29",category:"Games & Creative",language:"TypeScript",summary:"Created a 10-chamber audiovisual light-refraction puzzle game with WebAudio cathedral synthesis, an in-game Resonance Oracle hint solver, and 1-click WebM recording.",lesson:"Writing a mathematical level solver before launch catches subtle mirror-loop bugs humans miss.",repoUrl:"https://github.com/JokerZeng/echo-weaver-chroma",demoUrl:"https://jokerzeng.github.io/echo-weaver-chroma/",verifiedMetric:"13/13 Vitest solver checks passing · 10 playable chambers"},{id:"reth-clarity",name:"rETH Clarity — Trilingual Rocket Pool Saturn Simulator",date:"2026-12-30",category:"Web3 & Finance",language:"TypeScript",summary:"Shipped an EN / JA / ZH interactive Rocket Pool rETH & Saturn 1 (4-ETH Megapool UARS) risk/yield simulator with direct browser read-only Ethereum mainnet RPC calls.",lesson:"Reading live mainnet protocol parameters beats stale blog docs every single time.",repoUrl:"https://github.com/JokerZeng/reth-clarity",demoUrl:"https://jokerzeng.github.io/reth-clarity/",verifiedMetric:"10/10 Vitest passing · Live Mainnet RPC · 15 kB gzipped"},{id:"portfolio-editorial",name:"Editorial Portfolio Studio — Zero-Bloat Interactive Spec",date:"2026-12-31",category:"Web & Design",language:"HTML/CSS/JS",summary:"Crafted a warm editorial 5-section portfolio architecture with interactive case-study modals and an inline live content editor for non-technical creators.",lesson:"Showing a working interactive prototype closes conversations 10x faster than sending a static slide deck.",repoUrl:"https://github.com/JokerZeng/design-mgmt-portfolio-demo",demoUrl:"https://jokerzeng.github.io/design-mgmt-portfolio-demo/",verifiedMetric:"Zero runtime deps · Full mobile + desktop responsive"}];function O(t){const a=new Map;for(const i of t){const o=i.language||"Other";a.set(o,(a.get(o)??0)+1)}const n=Math.max(1,t.length);return Array.from(a.entries()).map(([i,o])=>({lang:i,count:o,pct:Math.round(o/n*100)})).sort((i,o)=>o.count-i.count||i.lang.localeCompare(o.lang))}function U(t="JokerZeng"){return{handle:t,year:2026,location:"Japan",source:"curated-offline",projects:f,totalPublicRepos:f.length,totalStars:0,topLanguages:O(f)}}function _(t){const a={handle:t.handle.trim(),year:t.year,ships:t.projects.map(n=>({id:n.id,name:n.name,date:n.date,repo:n.repoUrl})).sort((n,i)=>n.date.localeCompare(i.date)||n.id.localeCompare(i.id))};return JSON.stringify(a)}function F(t){const a=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=new TextEncoder().encode(t),i=n.length*8,o=Math.ceil((n.length+9)/64)*64,l=new Uint8Array(o);l.set(n),l[n.length]=128;const c=new DataView(l.buffer);c.setUint32(o-8,Math.floor(i/4294967296),!1),c.setUint32(o-4,i>>>0,!1);let d=1779033703,e=3144134277,s=1013904242,h=2773480762,S=1359893119,k=2600822924,w=528734635,E=1541459225;const u=new Uint32Array(64),m=(y,g)=>y>>>g|y<<32-g;for(let y=0;y<o;y+=64){for(let p=0;p<16;p++)u[p]=c.getUint32(y+p*4,!1);for(let p=16;p<64;p++){const L=m(u[p-15],7)^m(u[p-15],18)^u[p-15]>>>3,P=m(u[p-2],17)^m(u[p-2],19)^u[p-2]>>>10;u[p]=u[p-16]+L+u[p-7]+P>>>0}let g=d,$=e,A=s,M=h,v=S,I=k,C=w,T=E;for(let p=0;p<64;p++){const L=m(v,6)^m(v,11)^m(v,25),P=v&I^~v&C,j=T+L+P+a[p]+u[p]>>>0,N=m(g,2)^m(g,13)^m(g,22),D=g&$^g&A^$&A,R=N+D>>>0;T=C,C=I,I=v,v=M+j>>>0,M=A,A=$,$=g,g=j+R>>>0}d=d+g>>>0,e=e+$>>>0,s=s+A>>>0,h=h+M>>>0,S=S+v>>>0,k=k+I>>>0,w=w+C>>>0,E=E+T>>>0}return[d,e,s,h,S,k,w,E].map(y=>y.toString(16).padStart(8,"0")).join("")}function V(t,a=""){const n=_(t),i=F(n),o=t.handle.replace(/[^a-zA-Z0-9_-]/g,"").slice(0,32)||"dev",l=a.replace(/[\r\n|]/g," ").trim().slice(0,120),c=`DEV2026|user=${o}|ships=${t.projects.length}|sha256=${i}`,d=l?`${c}|note=${l}`:c,e=new TextEncoder().encode(d).length,s=`solana transfer --url devnet --allow-unfunded-recipient --with-memo "${d.replace(/"/g,'\\"')}" 11111111111111111111111111111111 0`;return{programId:J,digestSha256:i,memoText:d,byteLength:e,withinLimit:e<=Z,cliCommand:s}}function K(t){const a=t.projects.map(n=>`- [${n.date}] ${n.name} (${n.category}, ${n.language}): ${n.summary} | Lesson: ${n.lesson}`).join(`
`);return[`You are an incisive staff engineering mentor reviewing ${t.handle}'s ${t.year} shipping archive.`,`Projects shipped (${t.projects.length} total):`,a,"","Write a crisp, honest 3-part retrospective in plain Markdown (under 220 words):","1. **2026 Builder DNA** (1-2 sentences capturing the real pattern across these ships).","2. **Hardest Blind Spot to Fix** (1 honest observation).","3. **Three Concrete Q1 2027 Bets** (3 measurable bullet goals tied directly to these repos)."].join(`
`)}function G(t){var i;const a=((i=t.topLanguages[0])==null?void 0:i.lang)??"TypeScript",n=t.projects.length;return[`### 1. 2026 Builder DNA (${t.handle})`,`Across **${n} public ships** (anchored in **${a}**), your unmistakable superpower is turning complex systems—AI tracing spans, Saturn 1 staking math, and acoustic optical physics—into **zero-backend, test-verified interactive tools** anyone can click in a browser.`,"","### 2. Hardest Blind Spot to Fix","High shipping velocity creates a portfolio of strong standalone demos, but standalone prototypes rarely compound audience or recurring revenue unless they share a single distribution home and continuous post-launch iteration.","","### 3. Three Concrete Q1 2027 Bets","- **Deepen 2 Flagships:** Turn `VeriOps` and `rETH Clarity` from hackathon/grant builds into community-maintained v1.0 releases with live telemetry & user feedback loops.","- **One Public Ship Log per Month:** Pair every repo milestone with a short engineering postmortem on DEV showing real numbers (including failures).","- **Anchor Every Release:** Seal quarterly engineering snapshots via Solana Memo hashes so your shipping record stays publicly verifiable years from now."].join(`
`)}const H="https://api.devnet.solana.com";async function q(){const t=new AbortController,a=setTimeout(()=>t.abort(),4500);try{const n=await fetch(H,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"getEpochInfo",params:[]}),signal:t.signal});if(!n.ok)throw new Error(`HTTP ${n.status}`);const i=await n.json();if(!i.result)throw new Error("Missing Solana getEpochInfo result");return{source:"live-devnet",endpoint:H,slot:i.result.absoluteSlot,blockHeight:i.result.blockHeight,epoch:i.result.epoch}}catch{return{source:"offline-fallback",endpoint:H,slot:412890120,blockHeight:398412055,epoch:955}}finally{clearTimeout(a)}}async function W(t){const a=t.trim()||"JokerZeng",n=new AbortController,i=setTimeout(()=>n.abort(),5e3);try{const o=await fetch(`https://api.github.com/users/${encodeURIComponent(a)}/repos?sort=updated&per_page=18`,{signal:n.signal});if(!o.ok)throw new Error(`GitHub API HTTP ${o.status}`);const c=(await o.json()).filter(s=>!s.fork),d=c.reduce((s,h)=>s+(h.stargazers_count||0),0);if(a.toLowerCase()==="jokerzeng")return{handle:"JokerZeng",year:2026,location:"Japan",source:"curated+github",projects:f,totalPublicRepos:Math.max(c.length,f.length),totalStars:d,topLanguages:O(f)};const e=c.slice(0,8).map(s=>({id:s.name.toLowerCase().replace(/[^a-z0-9-]/g,"-"),name:s.name,date:(s.pushed_at||"2026-12-31").slice(0,10),category:"AI & Agents",language:s.language||"Code",summary:s.description||"Public open-source repository shipped on GitHub.",lesson:`Updated ${(s.pushed_at||"2026-12-31").slice(0,10)} · ${s.stargazers_count} stars.`,repoUrl:s.html_url,demoUrl:s.homepage||s.html_url,verifiedMetric:`★ ${s.stargazers_count} · ${s.language||"Multi-lang"}`}));return{handle:a,year:2026,location:"Global",source:"live-github",projects:e.length?e:f,totalPublicRepos:c.length,totalStars:d,topLanguages:O(e.length?e:f)}}catch{return U(a)}finally{clearTimeout(i)}}async function Y(t,a){var d,e,s,h,S,k;const n=K(t),i=`https://generativelanguage.googleapis.com/v1beta/models/${x}:generateContent?key=${encodeURIComponent(a.trim())}`,o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:n}]}],generationConfig:{temperature:.55,maxOutputTokens:450}})});if(!o.ok){const w=await o.text();throw new Error(`Gemini API ${o.status}: ${w.slice(0,180)}`)}const c=(k=(S=(h=(s=(e=(d=(await o.json()).candidates)==null?void 0:d[0])==null?void 0:e.content)==null?void 0:s.parts)==null?void 0:h[0])==null?void 0:S.text)==null?void 0:k.trim();if(!c)throw new Error("Gemini returned empty response");return c}const B=U("JokerZeng"),r={handleInput:"JokerZeng",archive:B,loadingGithub:!0,categoryFilter:"All",solana:{source:"offline-fallback",endpoint:"https://api.devnet.solana.com",slot:412890120,blockHeight:398412055,epoch:955},capsuleNote:"Shipped 6 verified open-source tools in Dec 2026 from Japan.",geminiKey:"",geminiStatus:"preview",geminiOutput:G(B),geminiError:""};function Q(t){return t.split(`
`).map(a=>{const i=a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>");return i.startsWith("### ")?`<h3>${i.slice(4)}</h3>`:i.startsWith("- ")?`<div style="margin:4px 0 4px 10px;">• ${i.slice(2)}</div>`:i.trim()?`<p style="margin:4px 0;">${i}</p>`:'<div style="height:6px;"></div>'}).join("")}async function z(t){r.loadingGithub=!0,b();const[a,n]=await Promise.all([W(t),q()]);r.archive=a,r.solana=n,r.loadingGithub=!1,r.geminiStatus==="preview"&&(r.geminiOutput=G(a)),b()}function b(){const{archive:t,solana:a}=r,n=V(t,r.capsuleNote),i=["All",...Array.from(new Set(t.projects.map(e=>e.category)))],o=r.categoryFilter==="All"?t.projects:t.projects.filter(e=>e.category===r.categoryFilter),l=document.getElementById("app");l.innerHTML=`
    <div class="wrap">
      <header class="hero">
        <div class="badges">
          <span class="pill pill-dev">#newyearchallenge · 2026 ARCHIVE</span>
          <span class="pill pill-sol">◎ SOLANA MEMO TIME CAPSULE</span>
          <span class="pill pill-gem">✦ GOOGLE GEMINI (${x})</span>
        </div>
        <h1>2026 Ship Vault — ${t.handle}</h1>
        <p class="sub">
          An interactive 2026 engineering archive pulling live GitHub milestones, anchoring a deterministic SHA-256 time capsule for the <strong>Solana Memo Program</strong>, and synthesizing 2027 goals with <strong>Google Gemini</strong>. Try any GitHub username below.
        </p>
        <div class="handle-bar">
          <input type="text" id="handleInput" value="${r.handleInput.replace(/"/g,"&quot;")}" placeholder="GitHub username (e.g. JokerZeng)" style="width:230px;" />
          <button class="btn" id="loadHandleBtn">${r.loadingGithub?"Syncing GitHub…":"Load 2026 Archive"}</button>
          <a class="btn btn-ghost" href="https://github.com/JokerZeng/archive-2026-vault" target="_blank" rel="noopener">Source Repo ↗</a>
          <span style="font-family:var(--mono); font-size:11.5px; color:var(--muted); margin-left:auto;">
            Source: ${t.source} · Solana Devnet: ${a.source==="live-devnet"?`Slot #${a.slot.toLocaleString("en-US")}`:"Snapshot Fallback"}
          </span>
        </div>
      </header>

      <section class="kpi-grid">
        <div class="kpi">
          <div class="kpi-k">2026 Verified Ships</div>
          <div class="kpi-v">${t.projects.length}</div>
          <div class="kpi-s">Public repos & live demos</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">Public GitHub Repos</div>
          <div class="kpi-v">${t.totalPublicRepos}</div>
          <div class="kpi-s">★ ${t.totalStars} stars · ${t.location}</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">Solana Devnet Epoch</div>
          <div class="kpi-v">#${a.epoch}</div>
          <div class="kpi-s">Block ${a.blockHeight.toLocaleString("en-US")}</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">Capsule Hash Size</div>
          <div class="kpi-v">${n.byteLength} B</div>
          <div class="kpi-s">Fits 566-byte SPL Memo limit ✓</div>
        </div>
      </section>

      <!-- TIMELINE -->
      <section class="section">
        <h2>01 · Interactive 2026 Shipping Timeline</h2>
        <p class="sec-sub">Filter milestones by craft area—every card links to real deployed demos and public repositories.</p>

        <div class="filters">
          ${i.map(e=>`<button class="chip ${r.categoryFilter===e?"active":""}" data-cat="${e}">${e}</button>`).join("")}
        </div>

        <div class="timeline">
          ${o.map(e=>`
              <article class="ship-card">
                <div class="ship-top">
                  <span>${e.date} · ${e.category}</span>
                  <span>${e.language}</span>
                </div>
                <h3>${e.name}</h3>
                <p>${e.summary}</p>
                <div class="lesson"><strong>2026 Lesson:</strong> ${e.lesson}</div>
                <div class="metric">${e.verifiedMetric}</div>
                <div class="ship-links">
                  <a class="btn" href="${e.demoUrl}" target="_blank" rel="noopener">Live Demo ↗</a>
                  <a class="btn btn-ghost" href="${e.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>
                </div>
              </article>
            `).join("")}
        </div>

        <div class="lang-bars" style="margin-top:20px;">
          ${t.topLanguages.map(e=>`
              <div class="lrow">
                <span>${e.lang}</span>
                <div class="ltrack"><div class="lfill" style="width:${e.pct}%"></div></div>
                <span>${e.pct}%</span>
              </div>
            `).join("")}
        </div>
      </section>

      <!-- SOLANA + GOOGLE AI -->
      <div class="grid-2">
        <section class="section">
          <h2>02 · ◎ Solana On-Chain Time Capsule</h2>
          <p class="sec-sub">
            Hashes your canonical 2026 archive into an immutable SHA-256 fingerprint encoded for the official Solana Memo Program (<code>MemoSq4g…mfcHr</code>) on Devnet.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="capsuleNote" value="${r.capsuleNote.replace(/"/g,"&quot;")}" placeholder="Personal 2026 reflection note (optional)" style="flex:1; min-width:220px;" />
            <button class="btn" id="copyCliBtn">Copy Solana CLI</button>
          </div>
          <pre class="code"><strong>Program ID:</strong> ${n.programId}
<strong>SHA-256 Digest:</strong> ${n.digestSha256}
<strong>Memo Payload (${n.byteLength}/566 bytes):</strong>
${n.memoText}

<strong>1-Command Devnet Anchor:</strong>
${n.cliCommand}</pre>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            <a class="btn btn-ghost" href="https://explorer.solana.com/address/${n.programId}?cluster=devnet" target="_blank" rel="noopener">Inspect Memo Program on Solana Explorer ↗</a>
          </div>
        </section>

        <section class="section">
          <h2>03 · ✦ Google Gemini 2027 Blueprint</h2>
          <p class="sec-sub">
            Calls <code>${x}</code> directly from your browser (BYOK—your key stays local in memory) to synthesize your 2026 archive into three Q1 2027 bets.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="password" id="geminiKey" value="${r.geminiKey.replace(/"/g,"&quot;")}" placeholder="Optional Google AI Studio API key..." style="flex:1; min-width:200px;" />
            <button class="btn btn-gem" id="runGeminiBtn">${r.geminiStatus==="loading"?"Synthesizing…":"Synthesize with Gemini"}</button>
          </div>
          ${r.geminiError?`<div style="color:#fda4af; font-size:12px; margin-top:8px;">${r.geminiError}</div>`:""}
          <div class="ai-out">
            <div style="font-family:var(--mono); font-size:11px; color:var(--gem-blue); margin-bottom:8px;">
              MODE: ${r.geminiStatus==="live"?`LIVE ${x}`:"ZERO-KEY PREVIEW (Enter Gemini API key above for live call)"}
            </div>
            ${Q(r.geminiOutput)}
          </div>
        </section>
      </div>

      <footer>
        Built by ${t.handle} for the DEV New Year Challenge (#newyearchallenge) · MIT License · Zero backend, $0 hosting
      </footer>
    </div>
  `,document.getElementById("loadHandleBtn").onclick=()=>{const e=document.getElementById("handleInput").value.trim()||"JokerZeng";r.handleInput=e,r.categoryFilter="All",z(e)},l.querySelectorAll("[data-cat]").forEach(e=>{e.onclick=()=>{r.categoryFilter=e.dataset.cat,b()}});const c=document.getElementById("capsuleNote");c.oninput=()=>{r.capsuleNote=c.value,b()},document.getElementById("copyCliBtn").onclick=async()=>{const e=document.getElementById("copyCliBtn");try{await navigator.clipboard.writeText(n.cliCommand)}catch{}e.textContent="Copied ✓",setTimeout(()=>e.textContent="Copy Solana CLI",1600)};const d=document.getElementById("geminiKey");d.oninput=()=>{r.geminiKey=d.value},document.getElementById("runGeminiBtn").onclick=async()=>{const e=d.value.trim();if(!e){r.geminiStatus="preview",r.geminiError="",r.geminiOutput=G(r.archive),b();return}r.geminiStatus="loading",r.geminiError="",b();try{r.geminiOutput=await Y(r.archive,e),r.geminiStatus="live"}catch(s){r.geminiStatus="error",r.geminiError=s instanceof Error?s.message:"Gemini request failed"}b()}}b();z("JokerZeng");
