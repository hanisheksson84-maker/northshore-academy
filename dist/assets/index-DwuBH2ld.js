(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function r(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(s){if(s.ep)return;s.ep=!0;const n=r(s);fetch(s.href,n)}})();function $(){location.hash||(location.hash="#/courses");const t=location.hash.slice(2).split("/");return{name:t[0],param:t[1]}}function k(e){window.addEventListener("hashchange",e)}const m="hani_academy_user";function p(e){localStorage.setItem(m,JSON.stringify(e))}function u(){const e=localStorage.getItem(m);return e?JSON.parse(e):null}function f(){localStorage.removeItem(m)}function S(){const e=u();return e||(location.hash="#/login",null)}const L="http://localhost:3000";async function l(e,t={}){const r=await fetch(`${L}${e}`,{headers:{"Content-Type":"application/json"},...t});if(!r.ok){const a=await r.text();throw new Error(`API error ${r.status}: ${a}`)}return r.status===204?null:r.json()}const c={getAll(){return l("/courses")},getById(e){return l(`/courses/${e}`)},create(e){return l("/courses",{method:"POST",body:JSON.stringify(e)})},remove(e){return l(`/courses/${e}`,{method:"DELETE"})}},b={getAll(){return l("/bookings")},getByCourseId(e){return l(`/bookings?courseId=${e}`)},create(e){return l("/bookings",{method:"POST",body:JSON.stringify(e)})}};function x(e){var r,a,s;const t=(r=e.type)!=null&&r.includes("remote")&&((a=e.type)!=null&&a.includes("classroom"))?"Klassrum & Distans":(s=e.type)!=null&&s.includes("remote")?"Distans":"Klassrum";return`
    <article class="card">
      <img class="card__img"
        src="${e.image||"/img/js.jpg"}"
        alt="${e.title}"
        onerror="this.src='/img/js.jpg'"
      >

      <div class="card__body">

        <span class="badge">${e.courseNumber}</span>

        <h3 style="margin:0">${e.title}</h3>

        <div class="row">
          <small>${e.days} dagar</small>
          <small>•</small>
          <small>${t}</small>
        </div>

        <small>Start: ${e.startDate}</small>

        <div class="row">
          <a class="btn secondary" href="#/course/${e.id}">
            Visa detaljer
          </a>

          <a class="btn" href="#/book/${e.id}">
            Boka
          </a>
        </div>

      </div>
    </article>
  `}async function E(){const e=await c.getAll(),t=await b.getAll(),r=e.length,a=t.length,s=e.filter(n=>n.popular).length;return`
    <section class="hero">

      <h2>Northshore Academy</h2>

      <p>
        Utforska moderna techkurser inom JavaScript, TypeScript och Web API i Hani-versionen av plattformen.
      </p>

      <div class="hero-buttons">
        <a class="btn" href="#/courses">Se alla kurser</a>
        <a class="btn secondary" href="#/popular">Populära kurser</a>
      </div>

    </section>

    <section class="stats">

      <div class="stat">
        <h3>${r}</h3>
        <p>Kurser</p>
      </div>

      <div class="stat">
        <h3>${a}</h3>
        <p>Bokningar</p>
      </div>

      <div class="stat">
        <h3>${s}</h3>
        <p>Populära kurser</p>
      </div>

    </section>

    <h2 style="margin-top:30px;">Alla kurser</h2>

    <div class="grid">
      ${e.map(x).join("")}
    </div>
  `}async function N(e){var a,s,n;const t=await c.getById(e),r=(a=t.type)!=null&&a.includes("remote")&&((s=t.type)!=null&&s.includes("classroom"))?"Klassrum & Distans":(n=t.type)!=null&&n.includes("remote")?"Distans":"Klassrum";return`
    <h2>${t.title}</h2>
    <div class="card" style="max-width: 760px;">
      <img class="card__img" src="${t.image}" alt="${t.title}">
      <div class="card__body">
        <div class="row">
          <span class="badge">${t.courseNumber}</span>
          <span class="badge">${t.days} dagar</span>
          <span class="badge">${r}</span>
        </div>
        <p style="margin:0"><strong>Datum:</strong> ${t.startDate}</p>
        <p style="margin:0"><strong>Pris:</strong> ${t.price} SEK</p>
        <div class="row" style="margin-top:10px;">
          <a class="btn secondary" href="#/courses">Tillbaka</a>
          <a class="btn" href="#/book/${t.id}">Boka kurs</a>
        </div>
      </div>
    </div>
  `}const g={async register({email:e,password:t}){if((await l(`/users?email=${encodeURIComponent(e)}`)).length>0)throw new Error("E-post finns redan");return l("/users",{method:"POST",body:JSON.stringify({email:e,password:t})})},async login({email:e,password:t}){const r=await l(`/users?email=${encodeURIComponent(e)}&password=${encodeURIComponent(t)}`);if(r.length===0)throw new Error("Fel e-post eller lösenord");return r[0]}};async function A(){const e=u();return e?`
      <h2>Du är inloggad</h2>
      <p><strong>${e.email}</strong></p>
      <button class="btn" id="logout-btn">Logga ut</button>
      <a class="btn secondary" href="#/courses">Till kurser</a>
    `:`
    <h2>Logga in / Skapa konto</h2>

    <div class="row" style="align-items:flex-start; gap:24px;">
      <form class="form" id="login-form">
        <h3>Logga in</h3>
        <input name="email" type="email" placeholder="E-post" required />
        <input name="password" type="password" placeholder="Lösenord" required />
        <button class="btn" type="submit">Logga in</button>
        <p id="login-msg"></p>
      </form>

      <form class="form" id="register-form">
        <h3>Skapa konto</h3>
        <input name="email" type="email" placeholder="E-post" required />
        <input name="password" type="password" placeholder="Lösenord" required />
        <button class="btn secondary" type="submit">Registrera</button>
        <p id="register-msg"></p>
      </form>
    </div>
  `}function q(){const e=document.querySelector("#login-form"),t=document.querySelector("#register-form"),r=document.querySelector("#logout-btn");r&&r.addEventListener("click",()=>{f(),location.hash="#/courses"}),e&&e.addEventListener("submit",async a=>{a.preventDefault();const s=document.querySelector("#login-msg");s.textContent="";const n=Object.fromEntries(new FormData(e).entries());try{const o=await g.login(n);p(o),location.hash="#/courses"}catch(o){s.textContent=o.message}}),t&&t.addEventListener("submit",async a=>{a.preventDefault();const s=document.querySelector("#register-msg");s.textContent="";const n=Object.fromEntries(new FormData(t).entries());try{const o=await g.register(n);p(o),location.hash="#/courses"}catch(o){s.textContent=o.message}})}async function P(e){const t=S();if(!t)return"<p>Skickar till login...</p>";const r=await c.getById(e);return`
    <h2>Boka: ${r.title}</h2>
    <p><strong>${r.courseNumber}</strong> • ${r.days} dagar • Start ${r.startDate}</p>

    <form class="form" id="booking-form">
      <label>Kundnamn</label>
      <input name="customerName" required />

      <label>Faktureringsadress</label>
      <textarea name="billingAddress" rows="3" required></textarea>

      <label>E-postadress</label>
      <input name="email" type="email" value="${t.email}" required />

      <label>Mobilnummer</label>
      <input name="mobile" required />

      <button class="btn" type="submit">Bekräfta bokning</button>
      <p id="msg" style="margin:0;"></p>
    </form>
  `}function C(e){const t=document.querySelector("#booking-form"),r=document.querySelector("#msg"),a=u();!t||!r||!a||t.addEventListener("submit",async s=>{s.preventDefault(),r.textContent="";const n=Object.fromEntries(new FormData(t).entries());try{await b.create({courseId:Number(e),userId:Number(a.id),...n,createdAt:new Date().toISOString()}),alert("Bokning sparad!"),location.hash="#/courses"}catch(o){r.textContent=String((o==null?void 0:o.message)||o)}})}function _(e){const t=[];return(!e.title||e.title.trim().length<3)&&t.push("Titel måste vara minst 3 tecken"),(!e.courseNumber||e.courseNumber.trim().length<2)&&t.push("Kursnummer är ogiltigt"),(!Number.isInteger(e.days)||e.days<=0)&&t.push("Antal dagar måste vara större än 0"),(!Number.isInteger(e.price)||e.price<=0)&&t.push("Pris måste vara större än 0"),t}function j(e){return`
    <article class="admin-course card">
      <div class="card__body">
        <div class="admin-course__top">
          <div>
            <span class="badge">${e.courseNumber}</span>
            <h3 class="admin-course__title">${e.title}</h3>
            <small>${e.days} dagar • ${e.price} SEK</small>
          </div>

          <button class="btn danger js-delete-course" data-id="${e.id}" type="button">
            Ta bort
          </button>
        </div>
      </div>
    </article>
  `}async function D(){const e=await c.getAll();return`
    <section class="admin-layout">

      <div class="admin-panel card">
        <div class="card__body">
          <h2 style="margin:0;">Admin</h2>
          <p class="muted" style="margin:6px 0 14px;">
            Skapa nya kurser och hantera befintliga. Kursnummer måste vara unikt.
          </p>

          <form class="form" id="admin-course-form">
            <label>Kurstitel</label>
            <input name="title" placeholder="t.ex. JavaScript Grund" required />

            <label>Kursnummer</label>
            <input name="courseNumber" placeholder="t.ex. JS101" required />

            <div class="admin-grid-2">
              <div>
                <label>Antal dagar</label>
                <input name="days" type="number" min="1" placeholder="t.ex. 5" required />
              </div>

              <div>
                <label>Kostnad (SEK)</label>
                <input name="price" type="number" min="1" placeholder="t.ex. 14995" required />
              </div>
            </div>

            <button class="btn" type="submit">Lägg till kurs</button>

            <p id="admin-msg" class="admin-msg" style="margin:0;"></p>
          </form>
        </div>
      </div>

      <div class="admin-list">
        <div class="admin-list__header">
          <h2 style="margin:0;">Kurser</h2>
          <p class="muted" style="margin:6px 0 0;">Totalt: ${e.length}</p>
        </div>

        <div class="admin-courses">
          ${e.map(j).join("")}
        </div>
      </div>

    </section>
  `}function I(){const e=document.querySelector("#admin-course-form"),t=document.querySelector("#admin-msg");!e||!t||(e.addEventListener("submit",async r=>{r.preventDefault(),t.textContent="",t.classList.remove("error-text");const a=new FormData(e),s={title:String(a.get("title")||""),courseNumber:String(a.get("courseNumber")||""),days:Number(a.get("days")),price:Number(a.get("price"))},n=_(s);if(n.length>0){t.textContent=n.join(" • "),t.classList.add("error-text");return}try{if((await c.getAll()).some(w=>String(w.courseNumber).trim().toLowerCase()===s.courseNumber.trim().toLowerCase())){t.textContent="Kursnummer finns redan. Välj ett unikt kursnummer.",t.classList.add("error-text");return}await c.create({...s,type:["classroom","remote"],image:"/img/js.jpg",startDate:"2026-06-15",popular:!1}),e.reset(),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(o){t.textContent=String((o==null?void 0:o.message)||o),t.classList.add("error-text")}}),document.querySelectorAll(".js-delete-course").forEach(r=>{r.addEventListener("click",async()=>{const a=r.dataset.id;if(!(!a||!confirm("Vill du ta bort kursen?")))try{await c.remove(a),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(n){t.textContent=String((n==null?void 0:n.message)||n),t.classList.add("error-text")}})}))}const i=document.querySelector("#app"),d=document.querySelector(".nav");function h(e="Laddar..."){i&&(i.innerHTML=`
    <div class="loader-wrap">
      <div class="spinner" aria-hidden="true"></div>
      <p>${e}</p>
    </div>
  `)}function y(){if(!d)return;if(u()){d.innerHTML=`
      <a href="#/courses">Kurser</a>
      <a href="#/popular">Populärt</a>
      <a href="#/admin">Admin</a>
      <button id="logout-btn" class="btn danger" type="button">Logga ut</button>
    `;const t=document.querySelector("#logout-btn");t==null||t.addEventListener("click",()=>{f(),y()})}else d.innerHTML=`
      <a href="#/courses">Kurser</a>
      <a href="#/popular">Populärt</a>
      <a href="#/login">Logga in</a>
    `}async function T(){return`
    <h2>Populära kurser</h2>

    <div class="grid">
      ${(await c.getAll()).filter(r=>r.popular).map(r=>`
        <article class="card">

          <img class="card__img"
            src="${r.image||"/img/js.jpg"}"
            alt="${r.title}"
            onerror="this.src='/img/js.jpg'"
          >

          <div class="card__body">

            <span class="badge">${r.courseNumber}</span>

            <h3 style="margin:0">${r.title}</h3>

            <small>
              ${r.days} dagar • Start: ${r.startDate}
            </small>

            <div class="row">
              <a class="btn secondary" href="#/course/${r.id}">
                Visa detaljer
              </a>

              <a class="btn" href="#/book/${r.id}">
                Boka
              </a>
            </div>

          </div>
        </article>
      `).join("")}
    </div>
  `}function K(e){var r,a,s;if(console.error(e),!i)return;((r=e==null?void 0:e.message)==null?void 0:r.includes("fetch"))||((a=e==null?void 0:e.message)==null?void 0:a.includes("Network"))||((s=e==null?void 0:e.message)==null?void 0:s.includes("Failed"))?i.innerHTML=`
      <div class="error-card">
        <h2>⚠️ API inte startat</h2>
        <p>Starta backend-servern för att ladda kurser.</p>

        <div class="error-steps">
          <code>npm run dev:api</code>
        </div>

        <p class="muted">
          API körs normalt på http://localhost:3000
        </p>
      </div>
    `:i.innerHTML=`
      <div class="error-card">
        <h2>Något gick fel</h2>
        <p>Se konsolen för mer information.</p>
      </div>
    `}async function v(){try{if(!i)return;y();const{name:e,param:t}=$();if(e==="admin"?h("Laddar admin..."):h(),e==="courses"){i.innerHTML=await E();return}if(e==="popular"){i.innerHTML=await T();return}if(e==="course"){i.innerHTML=await N(t);return}if(e==="login"){i.innerHTML=await A(),q();return}if(e==="book"){i.innerHTML=await P(t),C(t);return}if(e==="admin"){if(!u()){location.hash="#/login";return}i.innerHTML=await D(),I();return}location.hash="#/courses"}catch(e){K(e)}}k(v);v();
