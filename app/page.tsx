"use client";

import { useEffect, useRef } from "react";

/* ── Landing Page — ported from flitide.html ── */

export default function LandingPage() {
  const numRef = useRef<HTMLSpanElement>(null);
  const monthIdx = useRef(0);

  /* month cycling animation */
  useEffect(() => {
    const months = [
      { n: "2", c: "#15803D" },
      { n: "3", c: "#15803D" },
      { n: "6", c: "#92400E" },
      { n: "12", c: "#be3c0c" },
      { n: "18", c: "#7C3AED" },
      { n: "24", c: "#7C3AED" },
    ];
    const el = numRef.current;
    if (!el) return;
    el.style.color = months[0].c;

    const id = setInterval(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
      setTimeout(() => {
        monthIdx.current = (monthIdx.current + 1) % months.length;
        const m = months[monthIdx.current];
        el.textContent = m.n;
        el.style.color = m.c;
        el.style.transform = "translateY(6px)";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          });
        });
      }, 280);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  /* scroll reveal */
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const observers: IntersectionObserver[] = [];
    els.forEach((el) => {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("v");
          });
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <style>{`
        .lp{font-family:var(--font-newsreader),'Newsreader',Georgia,serif;background:#FAF8F4!important;color:#1a1714!important;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
        .lp ::selection{background:rgba(190,60,12,.12);color:#1a1714}
        .lp nav{position:fixed;top:0;width:100%;z-index:100;padding:16px 28px;display:flex;justify-content:space-between;align-items:center;background:rgba(250,248,244,.88);backdrop-filter:blur(16px)}
        .mark{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:13px;font-weight:500;letter-spacing:1px;text-transform:uppercase;color:#1a1714;text-decoration:none}
        .cta{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:11px;letter-spacing:.5px;text-transform:uppercase;color:#FAF8F4;background:#be3c0c;border:none;padding:10px 22px;cursor:pointer;transition:background .2s}
        .cta:hover{background:#9a3009}
        .hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:120px 28px 80px}
        .hero h1{font-size:clamp(34px,6vw,64px);font-weight:300;line-height:1.15;letter-spacing:-.5px;max-width:620px;opacity:0;animation:rise 1s ease .2s forwards}
        .hero h1 em{font-weight:700;font-style:italic;color:#be3c0c}
        .hero p{font-size:clamp(16px,2vw,19px);font-weight:300;color:#7a7168;line-height:1.7;max-width:420px;margin:28px auto 40px;opacity:0;animation:rise 1s ease .4s forwards}
        .hero .cta{opacity:0;animation:rise 1s ease .6s forwards;padding:14px 36px;font-size:12px}
        .hero-fine{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;color:#b0a89e;margin-top:14px;opacity:0;animation:rise 1s ease .75s forwards}
        @keyframes rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .s{padding:100px 28px;max-width:540px;margin:0 auto;text-align:center}
        .s h2{font-size:clamp(26px,4.5vw,42px);font-weight:300;line-height:1.2;letter-spacing:-.3px;margin-bottom:20px}
        .s h2 em{font-weight:700;font-style:italic;color:#be3c0c}
        .s p{font-size:17px;font-weight:300;color:#7a7168;line-height:1.75;margin-bottom:14px}
        .kicker{color:#be3c0c!important;font-weight:400!important;font-size:18px!important}
        .rule{width:1px;height:64px;background:linear-gradient(180deg,transparent,#d4cec6,transparent);margin:0 auto}
        .cards{max-width:480px;margin:32px auto 0;text-align:left}
        .lp-card{border:1px solid #d4cec6;padding:24px 28px;margin-bottom:12px;position:relative}
        .lp-card.old{opacity:.4;transform:rotate(-.4deg);border-style:dashed}
        .lp-card.truth{border-color:#be3c0c;transform:rotate(.3deg)}
        .card-label{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px}
        .lp-card.old .card-label{color:#b0a89e}
        .lp-card.truth .card-label{color:#be3c0c}
        .card-stars{color:#92400E;opacity:.35;letter-spacing:3px;margin-bottom:6px;font-size:13px}
        .lp-card blockquote{font-size:17px;font-weight:300;font-style:italic;line-height:1.55;color:#44403C}
        .lp-card.old blockquote{text-decoration:line-through;color:#b0a89e}
        .card-between{text-align:center;padding:4px 0;color:#be3c0c;font-size:18px;animation:pulse 2.5s ease-in-out infinite}
        @keyframes pulse{0%,100%{opacity:.25}50%{opacity:.7}}
        .how{max-width:720px;margin:0 auto;padding:100px 28px;text-align:center}
        .how h2{font-size:clamp(26px,4.5vw,42px);font-weight:300;line-height:1.2;letter-spacing:-.3px;margin-bottom:48px}
        .how h2 em{font-weight:700;font-style:italic;color:#be3c0c}
        .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;text-align:center}
        .step{padding:32px 20px}
        .step-num{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:11px;color:#be3c0c;letter-spacing:1px;margin-bottom:14px}
        .step h3{font-size:18px;font-weight:400;margin-bottom:10px}
        .step p{font-size:14px;font-weight:300;color:#7a7168;line-height:1.65}
        .pricing{max-width:760px;margin:0 auto;padding:100px 28px;text-align:center}
        .pricing h2{font-size:clamp(26px,4.5vw,42px);font-weight:300;line-height:1.2;letter-spacing:-.3px;margin-bottom:8px}
        .pricing h2 em{font-weight:700;font-style:italic;color:#be3c0c}
        .pricing>p{font-size:16px;font-weight:300;color:#b0a89e;margin-bottom:40px}
        .tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;text-align:left}
        .tier{padding:32px 24px;border:1px solid #d4cec6}
        .tier.hot{border-color:#be3c0c;position:relative}
        .tier.hot::after{content:'·';position:absolute;top:12px;right:16px;color:#be3c0c;font-size:24px;line-height:1}
        .tier-name{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:#b0a89e;margin-bottom:14px}
        .tier.hot .tier-name{color:#be3c0c}
        .tier-price{font-size:36px;font-weight:700;line-height:1;margin-bottom:2px}
        .tier-price span{font-size:15px;font-weight:300;color:#b0a89e}
        .tier-per{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;color:#b0a89e;margin-bottom:20px}
        .tier-list{list-style:none;margin-bottom:24px;padding:0}
        .tier-list li{font-size:14px;font-weight:300;color:#7a7168;padding:6px 0;border-bottom:1px solid rgba(212,206,198,.3)}
        .tier-btn{width:100%;font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:11px;letter-spacing:.5px;text-transform:uppercase;padding:12px;border:1px solid #d4cec6;background:none;color:#1a1714;cursor:pointer;transition:all .2s}
        .tier-btn:hover{background:#1a1714;color:#FAF8F4}
        .tier.hot .tier-btn{background:#be3c0c;border-color:#be3c0c;color:#FAF8F4}
        .tier.hot .tier-btn:hover{background:#9a3009}
        .integrations{max-width:600px;margin:0 auto;padding:100px 28px;text-align:center}
        .integrations h2{font-size:clamp(26px,4.5vw,42px);font-weight:300;line-height:1.2;letter-spacing:-.3px;margin-bottom:12px}
        .integrations h2 em{font-weight:700;font-style:italic;color:#be3c0c}
        .integrations>p{font-size:16px;font-weight:300;color:#7a7168;margin-bottom:40px;line-height:1.7}
        .int-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-bottom:32px}
        .int-item{padding:28px 16px;text-align:center;border:1px solid #d4cec6;transition:all .3s cubic-bezier(.16,1,.3,1);cursor:default}
        .int-item:hover{border-color:#be3c0c;transform:translateY(-2px)}
        .int-icon{margin:0 auto 12px;display:block}
        .int-name{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#1a1714;margin-bottom:4px}
        .int-desc{font-size:13px;font-weight:300;color:#b0a89e;line-height:1.4}
        .int-more{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:11px;color:#7a7168;letter-spacing:.5px}
        .int-more span{color:#be3c0c}
        .final{padding:120px 28px;text-align:center;max-width:500px;margin:0 auto}
        .final h2{font-size:clamp(28px,5vw,46px);font-weight:300;line-height:1.15;letter-spacing:-.5px;margin-bottom:16px}
        .final h2 em{font-weight:700;font-style:italic;color:#be3c0c}
        .final>p{font-size:16px;font-weight:300;color:#7a7168;margin-bottom:32px}
        .email-row{display:flex;max-width:380px;margin:0 auto;border:1px solid #d4cec6;overflow:hidden}
        .email-row input{flex:1;font-family:var(--font-newsreader),'Newsreader',serif;font-size:15px;padding:14px 16px;border:none;background:#FAF8F4;color:#1a1714;outline:none}
        .email-row input::placeholder{color:#b0a89e}
        .email-row button{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:11px;letter-spacing:.5px;text-transform:uppercase;background:#be3c0c;color:#FAF8F4;border:none;padding:14px 20px;cursor:pointer;white-space:nowrap;transition:background .2s}
        .email-row button:hover{background:#9a3009}
        .final-fine{font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;color:#b0a89e;margin-top:12px}
        .lp footer{padding:28px;text-align:center;font-family:var(--font-dm-mono),'DM Mono',monospace;font-size:10px;color:#d4cec6}
        .illo{display:block;margin:0 auto 32px;width:min(220px,55vw);opacity:0;animation:rise 1s ease .1s forwards}
        .s .illo,.how .illo,.integrations .illo,.final .illo{animation:none}
        .rv .illo{opacity:1}
        .rv{opacity:0;transform:translateY(24px);transition:all .8s cubic-bezier(.16,1,.3,1)}
        .rv.v{opacity:1;transform:translateY(0)}
        @media(max-width:600px){
          .s,.how,.pricing,.final,.integrations{padding:72px 20px}
          .steps{grid-template-columns:1fr;gap:0}
          .int-grid{grid-template-columns:1fr 1fr;gap:8px}
          .step{padding:24px 0;border-bottom:1px solid rgba(212,206,198,.2)}
          .step:last-child{border:none}
          .tiers{grid-template-columns:1fr;gap:12px}
          .email-row{flex-direction:column;border:none}
          .email-row input{border:1px solid #d4cec6;margin-bottom:8px}
          .email-row button{padding:14px}
          .cards{margin-top:24px}
        }
      `}</style>

      <div className="lp">
        {/* nav */}
        <nav>
          <a className="mark" href="#">Flitide</a>
          <button className="cta">Book a Demo</button>
        </nav>

        {/* hero */}
        <section className="hero">
          <svg className="illo" viewBox="0 0 240 140" fill="none" style={{ width: "min(260px,65vw)", marginBottom: 40 }}>
            <g opacity=".3">
              <path d="M24 28Q24 16 36 16H104Q116 16 116 28V56Q116 68 104 68H56L40 80V68H36Q24 68 24 56Z" stroke="#d4cec6" strokeWidth="1.2" fill="none" />
              <text x="70" y="38" textAnchor="middle" fontFamily="serif" fontSize="14" fill="#d4cec6">★★★★★</text>
              <text x="70" y="56" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="7" fill="#d4cec6" letterSpacing=".5">DAY 1</text>
            </g>
            <line x1="34" y1="42" x2="34" y2="42" stroke="#be3c0c" strokeWidth="1" opacity=".5">
              <animate attributeName="x2" values="34;106" dur="1.5s" fill="freeze" />
            </line>
            <path d="M124 52Q124 40 136 40H208Q220 40 220 52V88Q220 100 208 100H160L148 112V100H136Q124 100 124 88Z" stroke="#be3c0c" strokeWidth="1.2" fill="none">
              <animate attributeName="stroke-opacity" values=".4;1;.4" dur="3s" repeatCount="indefinite" />
            </path>
            <text x="172" y="64" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#be3c0c" letterSpacing="1.5">MONTH 6</text>
            <text x="172" y="80" textAnchor="middle" fontFamily="'Newsreader',serif" fontSize="11" fill="#1a1714" fontStyle="italic">&ldquo;The real answer.&rdquo;</text>
            <text x="172" y="94" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#7a7168" letterSpacing=".5">— your customer</text>
            <path d="M100 44Q130 10 140 48" stroke="#d4cec6" strokeWidth="1" fill="none" strokeDasharray="3 3">
              <animate attributeName="stroke-dashoffset" values="12;0" dur="1.5s" repeatCount="indefinite" />
            </path>
            <line x1="60" y1="120" x2="190" y2="120" stroke="#d4cec6" strokeWidth="1" />
            <path d="M186 116L192 120L186 124" stroke="#d4cec6" strokeWidth="1" fill="none" strokeLinecap="round" />
            <text x="125" y="134" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#b0a89e" letterSpacing="1.5">TIME PASSES</text>
          </svg>

          <h1>
            Your customers have an opinion about you{" "}
            <em>
              <span
                ref={numRef}
                style={{
                  display: "inline-block",
                  minWidth: ".65em",
                  textAlign: "center",
                  transition: "all .5s cubic-bezier(.16,1,.3,1)",
                }}
              >
                2
              </span>{" "}
              months later.
            </em>
          </h1>
          <p>
            Flitide asks them one question after the honeymoon ends — at any interval
            you choose. You get the answer no one else can give you.
          </p>
          <button className="cta">Book a Demo</button>
          <div className="hero-fine">No contracts · Cancel anytime · Results in 90 days</div>
        </section>

        <div className="rule" />

        {/* problem */}
        <section className="s rv">
          <svg className="illo" viewBox="0 0 160 100" fill="none" style={{ width: "min(160px,40vw)", marginBottom: 24 }}>
            <ellipse cx="80" cy="50" rx="32" ry="20" stroke="#d4cec6" strokeWidth="1.2" fill="none" />
            <circle cx="80" cy="50" r="8" stroke="#d4cec6" strokeWidth="1" fill="none" />
            <circle cx="80" cy="50" r="3" fill="#d4cec6" />
            <rect x="40" y="40" width="80" height="18" rx="2" fill="none" stroke="#be3c0c" strokeWidth="1.2" />
            <line x1="44" y1="44" x2="116" y2="44" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
            <line x1="44" y1="48" x2="116" y2="48" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
            <line x1="44" y1="52" x2="116" y2="52" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
            <text x="80" y="78" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#b0a89e" letterSpacing="1">BLIND AFTER THE SALE</text>
            <text x="30" y="30" fontFamily="'Newsreader',serif" fontSize="12" fill="#d4cec6">
              ?<animate attributeName="y" values="30;24;30" dur="2.5s" repeatCount="indefinite" />
            </text>
            <text x="126" y="26" fontFamily="'Newsreader',serif" fontSize="10" fill="#d4cec6">
              ?<animate attributeName="y" values="26;21;26" dur="3s" repeatCount="indefinite" />
            </text>
          </svg>
          <h2>
            You measure <em>everything</em> except what happens after the sale.
          </h2>
          <p>
            Clicks. Opens. Conversions. LTV. You track it all. But after the money lands, you go
            blind. NPS gets 5% response. Support tickets catch the angriest 2%.
          </p>
          <p className="kicker">The other 98% just disappear.</p>
        </section>

        <div className="rule" />

        {/* compare */}
        <section className="s rv">
          <h2>
            Same product.<br />
            <em>Different truth.</em>
          </h2>
          <div className="cards">
            <div className="lp-card old">
              <div className="card-label">Amazon · Day 1</div>
              <div className="card-stars">★★★★★</div>
              <blockquote>
                &ldquo;Just set up my Peloton! Best investment I&rsquo;ve ever made. This will
                change my life!!&rdquo;
              </blockquote>
            </div>
            <div className="card-between">↓</div>
            <div className="lp-card truth">
              <div className="card-label">Flitide · 7 months later</div>
              <blockquote>
                &ldquo;It&rsquo;s a coat rack. A $2,495 coat rack. My kids hang towels on it. The
                guilt of seeing it every morning is worse than the money.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <div className="rule" />

        {/* how */}
        <section className="how rv">
          <h2>
            One question.<br />
            <em>Three moments of truth.</em>
          </h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">01</div>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ display: "block", margin: "0 auto 10px" }}>
                <rect x="10" y="8" width="28" height="32" rx="2" stroke="#be3c0c" strokeWidth="1.2" fill="none" />
                <path d="M20 28V20H17L24 12L31 20H28V28H20Z" stroke="#be3c0c" strokeWidth="1" fill="none" strokeLinejoin="round">
                  <animate attributeName="opacity" values=".3;1;.3" dur="2.5s" repeatCount="indefinite" />
                </path>
              </svg>
              <h3>You share your customers</h3>
              <p>Upload a CSV or connect your API. Name, email, product, purchase date. That&rsquo;s it.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ display: "block", margin: "0 auto 10px" }}>
                <circle cx="24" cy="24" r="14" stroke="#be3c0c" strokeWidth="1.2" fill="none" />
                <path d="M24 14V24L30 28" stroke="#be3c0c" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="24" r="2" fill="#be3c0c" />
                <circle cx="24" cy="24" r="18" stroke="#be3c0c" strokeWidth=".5" fill="none" opacity="0">
                  <animate attributeName="r" values="14;20" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values=".3;0" dur="2s" repeatCount="indefinite" />
                </circle>
              </svg>
              <h3>We ask them one thing</h3>
              <p>
                At any interval you set — 2, 3, 6, 12, even 24 months. &ldquo;Would you buy this
                again?&rdquo; SMS or email. Takes 10 seconds.
              </p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ display: "block", margin: "0 auto 10px" }}>
                <rect x="10" y="6" width="28" height="34" rx="2" stroke="#be3c0c" strokeWidth="1.2" fill="none" />
                <line x1="20" y1="6" x2="20" y2="40" stroke="#be3c0c" strokeWidth=".7" opacity=".2" />
                <line x1="24" y1="14" x2="34" y2="14" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
                <line x1="24" y1="20" x2="32" y2="20" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
                <line x1="24" y1="26" x2="33" y2="26" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
                <line x1="24" y1="32" x2="30" y2="32" stroke="#be3c0c" strokeWidth=".8" opacity=".3" />
                <circle cx="36" cy="8" r="5" fill="#FAF8F4" stroke="#15803D" strokeWidth="1" />
                <text x="36" y="10.5" textAnchor="middle" fontSize="6" fill="#15803D" fontWeight="700">!</text>
              </svg>
              <h3>You learn what nobody else knows</h3>
              <p>A searchable knowledge base of real long-term satisfaction. Patterns. Themes. Truth.</p>
            </div>
          </div>
        </section>

        <div className="rule" />

        {/* integrations */}
        <section className="integrations rv">
          <svg className="illo" viewBox="0 0 160 80" fill="none" style={{ width: "min(160px,40vw)", marginBottom: 24 }}>
            <rect x="20" y="20" width="44" height="40" rx="2" stroke="#d4cec6" strokeWidth="1.2" fill="none" />
            <path d="M64 32H72Q78 32 78 38V42Q78 48 72 48H64" stroke="#d4cec6" strokeWidth="1.2" fill="none" />
            <rect x="84" y="20" width="56" height="40" rx="2" stroke="#be3c0c" strokeWidth="1.2" fill="none" />
            <path d="M84 32H76Q70 32 70 38V42Q70 48 76 48H84" stroke="#be3c0c" strokeWidth="1.2" fill="none" />
            <circle cx="77" cy="40" r="2" fill="#be3c0c" opacity="0">
              <animate attributeName="opacity" values="0;.8;0" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="r" values="1;3;1" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <text x="42" y="44" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#b0a89e">YOUR</text>
            <text x="42" y="52" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#b0a89e">STORE</text>
            <text x="112" y="44" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#be3c0c" letterSpacing=".5">FLITIDE</text>
            <text x="80" y="72" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="5" fill="#d4cec6" letterSpacing="1">ONE CLICK CONNECT</text>
          </svg>
          <h2>
            Connects where you <em>already sell.</em>
          </h2>
          <p>One click to pull your customer data. No CSV wrangling. No engineering time.</p>
          <div className="int-grid">
            <div className="int-item">
              <svg className="int-icon" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M8 8h8v8H8zM20 8h8v8h-8zM8 20h8v8H8zM20 20h8v8h-8z" stroke="#95BF47" strokeWidth="1.5" fill="none" />
                <path d="M24 12L28 8" stroke="#95BF47" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <div className="int-name">Shopify</div>
              <div className="int-desc">Auto-sync orders</div>
            </div>
            <div className="int-item">
              <svg className="int-icon" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="10" stroke="#0C6EFC" strokeWidth="1.5" fill="none" />
                <path d="M14 18l3 3 5-6" stroke="#0C6EFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="int-name">Wix</div>
              <div className="int-desc">eCommerce plugin</div>
            </div>
            <div className="int-item">
              <svg className="int-icon" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect x="8" y="10" width="20" height="16" rx="2" stroke="#96588A" strokeWidth="1.5" fill="none" />
                <path d="M12 18h4M20 18h4M12 22h12" stroke="#96588A" strokeWidth="1" strokeLinecap="round" opacity=".5" />
                <text x="18" y="17" textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#96588A" fontWeight="700">W</text>
              </svg>
              <div className="int-name">WooCommerce</div>
              <div className="int-desc">WordPress plugin</div>
            </div>
            <div className="int-item">
              <svg className="int-icon" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect x="8" y="8" width="20" height="20" rx="4" stroke="#F26522" strokeWidth="1.5" fill="none" />
                <text x="18" y="22" textAnchor="middle" fontFamily="serif" fontSize="12" fill="#F26522" fontWeight="700">M</text>
              </svg>
              <div className="int-name">Magento</div>
              <div className="int-desc">Adobe Commerce</div>
            </div>
            <div className="int-item">
              <svg className="int-icon" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M10 12h16v4l-8 6-8-6v-4z" stroke="#004CEE" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
                <path d="M10 16v10h16V16" stroke="#004CEE" strokeWidth="1.5" fill="none" />
              </svg>
              <div className="int-name">BigCommerce</div>
              <div className="int-desc">Native integration</div>
            </div>
            <div className="int-item">
              <svg className="int-icon" width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect x="8" y="8" width="20" height="20" rx="3" stroke="#5850EC" strokeWidth="1.5" fill="none" />
                <path d="M13 18h10M18 13v10" stroke="#5850EC" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <div className="int-name">Custom API</div>
              <div className="int-desc">REST &amp; webhooks</div>
            </div>
          </div>
          <div className="int-more">
            Plus <span>Squarespace</span>, <span>Stripe</span>, <span>Square</span>, and CSV upload
          </div>
        </section>

        <div className="rule" />

        {/* interstitial */}
        <section className="s rv">
          <svg className="illo" viewBox="0 0 140 100" fill="none" style={{ width: "min(140px,35vw)", marginBottom: 24 }}>
            <circle cx="56" cy="44" r="26" stroke="#1a1714" strokeWidth="1.2" fill="none" />
            <line x1="76" y1="64" x2="100" y2="84" stroke="#1a1714" strokeWidth="2" strokeLinecap="round" />
            <text x="56" y="40" textAnchor="middle" fontFamily="'Newsreader',serif" fontSize="9" fill="#be3c0c" fontWeight="700" fontStyle="italic" opacity="0">
              reality
              <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
            </text>
            <text x="56" y="52" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="5" fill="#b0a89e" letterSpacing=".5">not intention</text>
            <text x="108" y="20" fontSize="8" fill="#d4cec6">★</text>
            <text x="18" y="24" fontSize="6" fill="#d4cec6">★</text>
            <text x="118" y="52" fontSize="5" fill="#d4cec6">★</text>
          </svg>
          <h2>
            NPS measures <em>intention.</em>
            <br />
            Flitide measures <em>reality.</em>
          </h2>
        </section>

        <div className="rule" />

        {/* pricing */}
        <section className="pricing rv">
          <h2>
            Simple <em>pricing.</em>
          </h2>
          <p>Start small. Scale as you learn.</p>
          <div className="tiers">
            <div className="tier">
              <div className="tier-name">Starter</div>
              <div className="tier-price">
                $19<span>/mo</span>
              </div>
              <div className="tier-per">per brand</div>
              <ul className="tier-list">
                <li>500 customers/month</li>
                <li>3 &amp; 6 month check-ins</li>
                <li>Regret Rate dashboard</li>
                <li>Email support</li>
              </ul>
              <button className="tier-btn">Start trial</button>
            </div>
            <div className="tier hot">
              <div className="tier-name">Brand</div>
              <div className="tier-price">
                $49<span>/mo</span>
              </div>
              <div className="tier-per">per brand</div>
              <ul className="tier-list">
                <li>5,000 customers/month</li>
                <li>3, 6 &amp; 12 month check-ins</li>
                <li>Knowledge base</li>
                <li>Category benchmarking</li>
                <li>Verified badge</li>
              </ul>
              <button className="tier-btn">Start trial</button>
            </div>
            <div className="tier">
              <div className="tier-name">Enterprise</div>
              <div className="tier-price">Custom</div>
              <div className="tier-per">let&rsquo;s talk</div>
              <ul className="tier-list">
                <li>Unlimited customers</li>
                <li>API integration</li>
                <li>Custom intervals</li>
                <li>White-label option</li>
                <li>Dedicated team</li>
              </ul>
              <button className="tier-btn">Book a call</button>
            </div>
          </div>
        </section>

        <div className="rule" />

        {/* final */}
        <section className="final rv">
          <svg className="illo" viewBox="0 0 120 90" fill="none" style={{ width: "min(120px,30vw)", marginBottom: 28 }}>
            <rect x="20" y="14" width="80" height="52" rx="2" stroke="#be3c0c" strokeWidth="1.2" fill="none" />
            <path d="M20 18L60 46L100 18" stroke="#be3c0c" strokeWidth="1" fill="none" strokeLinecap="round" />
            <circle cx="90" cy="18" r="8" fill="#FAF8F4" stroke="#15803D" strokeWidth="1.2" />
            <text x="90" y="21" textAnchor="middle" fontSize="9" fill="#15803D" fontWeight="700">1</text>
            <text x="60" y="80" textAnchor="middle" fontFamily="'DM Mono',monospace" fontSize="6" fill="#b0a89e" letterSpacing="1">ONE QUESTION</text>
          </svg>
          <h2>
            See what they <em>won&rsquo;t tell you</em> until it&rsquo;s too late.
          </h2>
          <p>Book a demo. We&rsquo;ll show you your blind spot.</p>
          <div className="email-row">
            <input type="email" placeholder="work@company.com" />
            <button>Book a Demo</button>
          </div>
          <div className="final-fine">Free 30-day trial · No credit card</div>
        </section>

        <footer>&copy; 2026 Flitide</footer>
      </div>
    </>
  );
}
