// Markup of the portfolio. Every value and handler comes from App.renderVals() as `v`.
import { Fragment } from 'react';

export default function View({ v }) {
  return (
    <div className="desk" style={{ position: "relative", height: "100vh", minHeight: "640px", overflow: "hidden", display: "flex", flexDirection: "column", fontFamily: "'Open Sans', 'Segoe UI', system-ui, sans-serif", color: "#0c2740", background: "radial-gradient(900px 500px at 78% 8%, rgba(255,255,255,.55), rgba(255,255,255,0) 60%), radial-gradient(700px 600px at 10% 100%, rgba(170,255,214,.7), rgba(170,255,214,0) 65%), linear-gradient(160deg, #0a5fb0 0%, #2aa7e6 45%, #7fe0cc 100%)" }}>
      <div className="area" style={{ position: "relative", flex: "1 1 auto", minHeight: "0" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "62%", top: "52%", width: "360px", height: "360px", borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.75), rgba(255,255,255,.08) 55%, rgba(255,255,255,.3) 100%)", border: "1px solid rgba(255,255,255,.5)" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: "84%", top: "18%", width: "140px", height: "140px", borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.8), rgba(255,255,255,.08) 55%, rgba(255,255,255,.3) 100%)", border: "1px solid rgba(255,255,255,.5)" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: "6%", top: "66%", width: "90px", height: "90px", borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.8), rgba(255,255,255,.08) 55%, rgba(255,255,255,.3) 100%)", border: "1px solid rgba(255,255,255,.5)" }} />
        <div className="epage" onScroll={v.pageScroll}>
          <section className="ehome" data-sec="home">
            <div className="edesk">
              <h1 className="ehero">
                {v.T?.h1}
                <span className="epar">
                  (
                  <img className="einl ebig" src="/media/9079c8c906.png" alt="" draggable="false" aria-hidden="true" />
                  )
                </span>
                {v.T?.h2}
                <span className="epar">
                  (
                  <img className="einl" src="/media/5c02d4efb3.png" alt="" draggable="false" aria-hidden="true" />
                  )
                </span>
                {v.T?.h3}
                <span className="epar">
                  (
                  <img className="einl" src="/media/dd6b42197a.png" alt="" draggable="false" aria-hidden="true" />
                  )
                </span>
                {v.T?.h4}
                <span className="epar">
                  (
                  <img className="einl" src="/media/76ae6e44e4.png" alt="" draggable="false" aria-hidden="true" />
                  )
                </span>
                {v.T?.h5}
                <span className="epar">
                  (
                  <img className="einl" src="/media/65fd4c4156.png" alt="" draggable="false" data-go="contact" role="button" tabIndex="0" aria-label="Contacto" />
                  )
                </span>
                {v.T?.h6}
              </h1>
              <div className="estk escroll" data-go="projects" data-m="calc(50% - 28px),calc(100% - 178px),56px" style={{ left: "calc(50% - 37px)", bottom: "34px", width: "74px", "--r": "8deg" }}>
                <img src="/media/c88ea9ac73.png" alt="" draggable="false" />
                <span className="escrl">scroll ↓</span>
              </div>
              <div className="estk" data-m="14px,64px,78px" style={{ left: "236px", top: "150px", width: "120px", "--r": "-8deg" }}>
                <img src="/media/3b291be4bb.png" alt="" draggable="false" />
              </div>
              <div className="estk" data-m="calc(100% - 92px),86px,66px" style={{ left: "1046px", top: "226px", width: "88px", "--r": "9deg" }}>
                <svg viewBox="0 0 160 116" aria-hidden="true">
                  <path d="M10 14 C50 2 90 26 150 10 L150 98 C90 114 50 90 10 102 Z" fill="#ffffff" stroke="#ffffff" strokeWidth="16" strokeLinejoin="round" />
                  <path d="M10 14 C50 2 90 26 150 10 L150 54 C90 70 50 46 10 58 Z" fill="#ffd100" />
                  <path d="M10 58 C50 46 90 70 150 54 L150 76 C90 92 50 68 10 80 Z" fill="#034ea2" />
                  <path d="M10 80 C50 68 90 92 150 76 L150 98 C90 114 50 90 10 102 Z" fill="#ed1c24" />
                  <g transform="translate(80 56) rotate(-4) scale(1.3)">
                    <path d="M-17 -6 L-9 -2 L-10 16 L-17 12 Z" fill="#ffd100" />
                    <path d="M-17 4 L-10 8 L-10 12 L-17 8 Z" fill="#034ea2" />
                    <path d="M-17 8 L-10 12 L-10 16 L-17 12 Z" fill="#ed1c24" />
                    <path d="M17 -6 L9 -2 L10 16 L17 12 Z" fill="#ffd100" />
                    <path d="M17 4 L10 8 L10 12 L17 8 Z" fill="#034ea2" />
                    <path d="M17 8 L10 12 L10 16 L17 12 Z" fill="#ed1c24" />
                    <clipPath id="ecov">
                      <ellipse cx="0" cy="4" rx="9.5" ry="12" />
                    </clipPath>
                    <g clipPath="url(#ecov)">
                      <rect x="-10" y="-9" width="20" height="26" fill="#8fd3f5" />
                      <circle cx="0" cy="-3" r="3.2" fill="#ffc400" />
                      <path d="M-10 9 L-3 0 L1 5 L4 2 L10 9 Z" fill="#3c8d3a" />
                      <path d="M-5 -2.5 L-3 0 L-4.4 1.2 Z" fill="#ffffff" />
                      <rect x="-10" y="9" width="20" height="8" fill="#1c6fb8" />
                      <path d="M-4 11 h8 l-1.5 2.5 h-5 Z" fill="#6b4a1f" />
                    </g>
                    <ellipse cx="0" cy="4" rx="9.5" ry="12" fill="none" stroke="#c99a2e" strokeWidth="1.6" />
                    <path d="M0 -9.5 C-4 -13 -10 -12.5 -16 -15 C-12 -10.5 -7 -9.5 -3 -8.5 Z M0 -9.5 C4 -13 10 -12.5 16 -15 C12 -10.5 7 -9.5 3 -8.5 Z" fill="#2b2b2b" />
                    <circle cx="0" cy="-10" r="2" fill="#2b2b2b" />
                  </g>
                </svg>
              </div>
            </div>
          </section>
          <section className="eproj" data-sec="projects">
            <div className="zstage" style={{ position: "sticky", top: "0", height: "100vh", overflow: "hidden" }}>
              <h2 className="esh">{v.T?.proj}</h2>
              <div className="eclk" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="40" height="40">
                  <path d="M9 2.5a1.6 1.6 0 0 1 1.6 1.6V11h.4V9.2a1.5 1.5 0 0 1 3 0V11h.3V9.9a1.5 1.5 0 0 1 3 0v1.5h.2v-.6a1.4 1.4 0 0 1 2.8 0v4.7c0 3.6-2.6 6-6 6h-1.6c-2 0-3.4-.8-4.6-2.4L4.3 14.7a1.5 1.5 0 0 1 2.3-1.9L7.4 14V4.1A1.6 1.6 0 0 1 9 2.5z" fill="#ffffff" stroke="#161616" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M11 11v3.5M14.3 11v3.5M17.4 11.4v3.1" stroke="#161616" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                </svg>
                <span className="eclkl">{v.T?.click}</span>
              </div>
              <span className="zcount" aria-hidden="true">01 / 06</span>
              <span className="zhint" aria-hidden="true">Scroll ↓</span>
              <div className="zfade" aria-hidden="true" />
              <div className="zitem" data-i="0">
                <div className="zimg">
                  <img src="/media/4f03706ede.jpg" alt="" />
                </div>
                <div className="zcap">
                  <h3 className="htit">Sapunica Studio</h3>
                  <span className="hcat">
                    <span aria-hidden="true">|</span>
                    {" "}{v.L?.tagBrandPack}
                  </span>
                </div>
                <button className="hopen" onClick={v.openP?.roblox} aria-label={`${v.L?.viewProject} Sapunica Studio`} />
              </div>
              <div className="zitem" data-i="1" style={{ visibility: "hidden" }}>
                <div className="zimg">
                  <img src="/media/303a0887c4.jpg" alt="" />
                </div>
                <div className="zcap">
                  <h3 className="htit">Kukara Studio</h3>
                  <span className="hcat">
                    <span aria-hidden="true">|</span>
                    {" "}{v.L?.tagLayoutIllu}
                  </span>
                </div>
                <button className="hopen" onClick={v.openP?.scratch} aria-label={`${v.L?.viewProject} Kukara Studio`} />
              </div>
              <div className="zitem" data-i="2" style={{ visibility: "hidden" }}>
                <div className="zimg">
                  <img src="/media/1f1ca0034c.jpg" alt="" />
                </div>
                <div className="zcap">
                  <h3 className="htit">{v.L?.beerTitle}</h3>
                  <span className="hcat">
                    <span aria-hidden="true">|</span>
                    {" "}{v.L?.tagPhotoLayout}
                  </span>
                </div>
                <button className="hopen" onClick={v.openP?.pedidos} aria-label={`${v.L?.viewProject} ${v.L?.beerTitle}`} />
              </div>
              <div className="zitem" data-i="3" style={{ visibility: "hidden" }}>
                <div className="zimg">
                  <img src="/media/ac454a92dc.jpg" alt="" style={{ objectPosition: "50% 40%" }} />
                </div>
                <div className="zcap">
                  <h3 className="htit">Magazine Gracija</h3>
                  <span className="hcat">
                    <span aria-hidden="true">|</span>
                    {" "}{v.L?.tagLayoutBrand}
                  </span>
                </div>
                <button className="hopen" onClick={v.openP?.gracija} aria-label={`${v.L?.viewProject} Magazine Gracija`} />
              </div>
              <div className="zitem" data-i="4" style={{ visibility: "hidden" }}>
                <div className="zimg">
                  <img src="/media/23100365be.jpg" alt="" />
                </div>
                <div className="zcap">
                  <h3 className="htit">UNSEEN</h3>
                  <span className="hcat">
                    <span aria-hidden="true">|</span>
                    {" "}{v.L?.tagWeb}
                  </span>
                </div>
                <button className="hopen" onClick={v.openP?.unseen} aria-label={`${v.L?.viewProject} UNSEEN`} />
              </div>
              <div className="zitem" data-i="5" style={{ visibility: "hidden" }}>
                <div className="zimg">
                  <video src="/media/1bffafab8a.mp4" poster="/media/9b64508aaa.jpg" muted loop playsInline preload="metadata" aria-hidden="true" />
                </div>
                <div className="zcap">
                  <h3 className="htit">Cumbres Inclusivas</h3>
                  <span className="hcat">
                    <span aria-hidden="true">|</span>
                    {" Motion graphics"}
                  </span>
                </div>
                <button className="hopen" onClick={v.openP?.video} aria-label={`${v.L?.viewProject} Cumbres Inclusivas`} />
              </div>
            </div>
          </section>
          <section className="esec eabout" data-sec="about">
            <h2 className="esh3">{v.T?.about}</h2>
            <div className="agrid" style={{ background: "rgba(255,255,255,.93)", border: "1px solid rgba(12,39,64,.25)", borderRadius: "6px", flex: "1 1 auto", minHeight: "0", overflow: "auto", position: "relative", padding: "40px 96px 28px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", columnGap: "72px", rowGap: "16px", alignItems: "start", alignContent: "center" }}>
              <div style={{ display: "contents" }}>
                <div className="ahead" style={{ gridColumn: "1", gridRow: "1", marginBottom: "16px", display: "flex", flexDirection: "column", gap: "2px" }}>
                  <h1 style={{ margin: "0", fontSize: "38px", lineHeight: "1.1", fontWeight: "700" }}>{v.L?.hello}</h1>
                  <p style={{ margin: "0", fontSize: "16px", color: "#3b5670" }}>{v.L?.role}</p>
                </div>
                <p className="aintro" style={{ gridColumn: "1", gridRow: "2", margin: "2px 0 0", fontSize: "19px", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                  {v.L?.intro}
                </p>
              </div>
              <div className="aright" style={{ gridColumn: "2", gridRow: "1 / span 2", alignSelf: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", minWidth: "0" }}>
                <div className="aphw">
                  <div className="aframe">
                    <img className="aphoto" src="/media/40b66a0413.jpg" alt={v.L?.photoAlt} style={{ width: "100%", maxWidth: "400px", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", display: "block", boxSizing: "border-box" }} />
                    <img className="amarco" src="/media/5d0ac50b77.png" alt="" aria-hidden="true" draggable="false" />
                  </div>
                  <img className="apol" src="/media/b1bc56699c.png" alt="" aria-hidden="true" draggable="false" />
                </div>
                <div className="askills" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0", padding: "4px 0 0 4px" }}>
                  <div className="askrow">
                    <span style={{ "--r": "-3deg", "--m": "0px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                      Photoshop
                    </span>
                    <span style={{ "--r": "0deg", "--m": "-7px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                      Illustrator
                    </span>
                    <span style={{ "--r": "2deg", "--m": "8px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                      InDesign
                    </span>
                  </div>
                  <div className="askrow" style={{ margin: "2px 0 0 12px" }}>
                    <span style={{ "--r": "0deg", "--m": "0px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                      Premiere Pro
                    </span>
                    <span style={{ "--r": "-3deg", "--m": "8px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                      Figma
                    </span>
                    <span style={{ "--r": "0deg", "--m": "-7px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                      After Effects
                    </span>
                  </div>
                </div>
              </div>
              <svg className="awm" aria-hidden="true" viewBox="-10 -14 1090 244" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", left: "96px", right: "96px", bottom: "0", display: "block", width: "calc(100% - 192px)", height: "auto", pointerEvents: "none", zIndex: "0" }}>
                <text x="500" y="208" transform="translate(44 0) skewX(-12)" textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" fontFamily="'Inter Tight', 'Inter', sans-serif" fontStyle="italic" fontWeight="700" fontSize="273" fill="#161616" fillOpacity=".07">
                  Fernanda
                </text>
              </svg>
            </div>
          </section>
          <section className="esec econtact" data-sec="contact">
            <div className="cgrid" style={{ background: "rgba(255,255,255,.93)", border: "1px solid rgba(12,39,64,.25)", borderRadius: "6px", flex: "1 1 auto", minHeight: "0", overflow: "auto", padding: "32px 36px 36px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.15fr)", alignItems: "start", columnGap: "36px", rowGap: "18px" }}>
              <h2 style={{ gridColumn: "1 / -1", gridRow: "1", margin: "-6px 0 0 -2px", fontSize: "64px", lineHeight: "1.05", fontWeight: "800", letterSpacing: ".06em", whiteSpace: "nowrap", textTransform: "uppercase", color: "#0b4a8a" }}>
                {v.L?.contact}
              </h2>
              <div style={{ gridColumn: "1", gridRow: "2", display: "flex", flexDirection: "column", gap: "18px", minWidth: "0" }}>
                <div style={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", alignItems: "baseline", columnGap: "32px", rowGap: "20px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#3b5670" }}>Email</span>
                  <span style={{ fontSize: "22px", fontWeight: "500", color: "#0c2740", textAlign: "right", overflowWrap: "anywhere" }}>
                    <a href="mailto:fer.02.xda.30@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>fer.02.xda.30@gmail.com</a>
                  </span>
                  <span style={{ fontSize: "17px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#3b5670" }}>Instagram</span>
                  <span style={{ fontSize: "22px", fontWeight: "500", color: "#0c2740", textAlign: "right", overflowWrap: "anywhere" }}>
                    <a href="https://www.instagram.com/fernanda02_30/" target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "none" }}>
                      @fernanda02_30
                    </a>
                  </span>
                  <span style={{ fontSize: "17px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#3b5670" }}>{v.L?.phone}</span>
                  <span style={{ fontSize: "22px", fontWeight: "500", color: "#0c2740", textAlign: "right", overflowWrap: "anywhere" }}>
                    <a href="tel:+34634974001" style={{ color: "inherit", textDecoration: "none" }}>+34 634 97 40 01</a>
                  </span>
                </div>
              </div>
              <div style={{ gridColumn: "2", gridRow: "2", display: "flex", flexDirection: "column", gap: "12px", minWidth: "0" }}>
                <div className="echatst" aria-hidden="true">
                  <img src="/media/7184cd6f38.png" alt="" draggable="false" />
                </div>
                <div className="chatlog" role="log" aria-label={v.L?.chatLog} style={{ display: "flex", flexDirection: "column", gap: "8px", minHeight: "236px", maxHeight: "300px", overflow: "auto", padding: "12px", border: "1px solid #c4d6e6", borderRadius: "8px", background: "linear-gradient(180deg, #f3f8fc, #dcedfb)" }}>
                  {(v.chat || []).map((m, i1) => (
                    <Fragment key={i1}>
                      <div className="msgin" style={{ alignSelf: m?.side, maxWidth: "90%", display: "flex", alignItems: "flex-end", gap: "8px" }}>
                        {m?.rijad && (
                          <>
                            <div aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none", borderRadius: "8px", background: "linear-gradient(160deg, #6fd0ff, #161616)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                              F
                            </div>
                          </>
                        )}
                        <div style={{ minWidth: "0", padding: "8px 12px", borderRadius: "12px", border: `1px solid ${m?.border}`, background: m?.bg, color: m?.fg, fontSize: "14px", lineHeight: "1.45", whiteSpace: "pre-wrap", overflowWrap: "anywhere", boxShadow: "inset 0 1px 0 rgba(255,255,255,.5)" }}>
                          {m?.text}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                  {v.typing && (
                    <>
                      <div className="msgin" role="status" aria-label={v.L?.typing} style={{ alignSelf: "flex-start", display: "flex", alignItems: "flex-end", gap: "8px" }}>
                        <div aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none", borderRadius: "8px", background: "linear-gradient(160deg, #6fd0ff, #161616)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                          F
                        </div>
                        <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "5px", height: "36px", padding: "0 14px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid #c4d6e6", background: "#ffffff" }}>
                          <span className="tdot" />
                          <span className="tdot" />
                          <span className="tdot" />
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <label htmlFor="msg" style={{ fontSize: "13px", fontWeight: "700", color: "#0c2740" }}>{v.L?.yourMsg}</label>
                <div style={{ display: "flex", alignItems: "stretch", gap: "8px" }}>
                  <textarea id="msg" value={v.draft} onChange={v.setDraft} onKeyDown={v.draftKey} placeholder={v.L?.msgPh} style={{ flex: "1 1 auto", minWidth: "0", height: "64px", resize: "none", boxSizing: "border-box", padding: "8px 10px", border: "1px solid #7f9ab3", borderRadius: "8px", background: "#ffffff", color: "#0c2740", fontFamily: "inherit", fontSize: "14px", lineHeight: "1.45" }} />
                  <button onClick={v.send} style={{ flex: "none", minWidth: "76px", minHeight: "44px", padding: "0 14px", border: "1px solid rgba(0,0,0,.25)", borderRadius: "8px", background: v.accent, color: "#ffffff", fontSize: "14px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.45)" }}>
                    {v.L?.send}
                  </button>
                </div>
              </div>
            </div>
          </section>
          <section className="earch" data-sec="files">
            <h2 className="esh2">{v.T?.files}</h2>
            <div className="etrack-w">
              <div className="etrack">
                <figure className="earc card">
                  <img src="/media/6e2c240f8d.jpg" alt="" draggable="false" />
                </figure>
                <figure className="earc stk">
                  <img src="/media/110150f117.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk">
                  <img src="/media/3b291be4bb.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk">
                  <img src="/media/76ae6e44e4.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk">
                  <img src="/media/c88ea9ac73.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk">
                  <img src="/media/5c02d4efb3.png" alt="" draggable="false" />
                </figure>
                <figure className="earc card" aria-hidden="true">
                  <img src="/media/6e2c240f8d.jpg" alt="" draggable="false" />
                </figure>
                <figure className="earc stk" aria-hidden="true">
                  <img src="/media/110150f117.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk" aria-hidden="true">
                  <img src="/media/3b291be4bb.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk" aria-hidden="true">
                  <img src="/media/76ae6e44e4.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk" aria-hidden="true">
                  <img src="/media/c88ea9ac73.png" alt="" draggable="false" />
                </figure>
                <figure className="earc stk" aria-hidden="true">
                  <img src="/media/5c02d4efb3.png" alt="" draggable="false" />
                </figure>
              </div>
            </div>
          </section>
        </div>
        <div className="icons" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "10px", zIndex: "1", boxSizing: "border-box" }}>
          <button className="task startbtn" onClick={v.goSec?.home} aria-label={v.T?.home} style={{ width: "46px", height: "46px", padding: "0", justifyContent: "center", border: "1px solid rgba(255,255,255,.6)", borderRadius: "8px", background: v.menuBg, backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", color: "#ffffff", fontSize: "14px", fontWeight: "700", textShadow: "0 1px 2px rgba(0,20,50,.6)", display: "flex", alignItems: "center", gap: "8px", boxShadow: "inset 0 1px 0 rgba(255,255,255,.75), inset 0 -1px 0 rgba(0,20,50,.25), 0 2px 8px rgba(0,30,70,.35)" }}>
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
              <path d="M12 3 2.6 11.1h2.6v8.5c0 .8.6 1.4 1.4 1.4h3.7v-5.7h3.4V21h3.7c.8 0 1.4-.6 1.4-1.4v-8.5h2.6z" fill="#161616" />
            </svg>
            <span className="tip">{v.T?.home}</span>
          </button>
          <div className="isep" aria-hidden="true" />
          <button className="ico" data-tab="projects" onClick={v.goSec?.projects} data-tip={v.L?.projects} style={{ width: "104px", padding: "4px 6px 8px", border: "0", borderRadius: "10px", background: "transparent", color: "#ffffff", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", fontSize: "13px", fontWeight: "700", textShadow: "0 1px 3px rgba(4,30,70,.95), 0 0 8px rgba(4,30,70,.7)" }}>
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#161616" />
              <path d="M3.8 10.2h16.4" stroke="#fbfaf6" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            {" "}{v.L?.projects}{" "}
          </button>
          <button className="ico" data-tab="about" onClick={v.goSec?.about} data-tip={v.L?.about} style={{ width: "104px", padding: "4px 6px 8px", border: "0", borderRadius: "10px", background: "transparent", color: "#ffffff", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", fontSize: "13px", fontWeight: "700", textShadow: "0 1px 3px rgba(4,30,70,.95), 0 0 8px rgba(4,30,70,.7)" }}>
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
              <circle cx="12" cy="8" r="4.3" fill="#161616" />
              <path d="M3.8 21.2c0-4.6 3.7-7.3 8.2-7.3s8.2 2.7 8.2 7.3z" fill="#161616" />
            </svg>
            {" "}{v.L?.about}{" "}
          </button>
          <button className="ico" data-tab="contact" onClick={v.goSec?.contact} data-tip={v.L?.contact} style={{ width: "104px", padding: "4px 6px 8px", border: "0", borderRadius: "10px", background: "transparent", color: "#ffffff", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", fontSize: "13px", fontWeight: "700", textShadow: "0 1px 3px rgba(4,30,70,.95), 0 0 8px rgba(4,30,70,.7)" }}>
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
              <rect x="2.5" y="5" width="19" height="14" rx="2" fill="#161616" />
              <path d="M4.5 7.2l7.5 5.8 7.5-5.8" stroke="#fbfaf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            {" "}{v.L?.contact}{" "}
          </button>
          <button className="task elangb" onClick={v.toggleLang} aria-label={v.T?.langAria} style={{ width: "46px", height: "46px", padding: "0", justifyContent: "center", border: "1px solid rgba(255,255,255,.35)", borderRadius: "8px", background: v.notesBg, color: "#ffffff", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
            <span className="elang">{v.T?.langLabel}</span>
          </button>
          <div className="isep isep2" aria-hidden="true" />
          {(v.tabs || []).map((t, i2) => (
            <Fragment key={i2}>
              <div className={`tabw ${t?.cls}`} data-tab={t?.id} style={{ position: "relative", flex: "none", display: "flex", border: "1px solid rgba(255,255,255,.35)", borderRadius: "8px", background: t?.taskBg }}>
                <button className="task" onClick={t?.toggle} style={{ width: "44px", height: "44px", padding: "0", border: "0", borderRadius: "8px", background: "transparent", color: "#ffffff", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {t?.ic?.soap && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <rect x="3" y="10" width="14" height="9.5" rx="3" fill="#161616" />
                        <path d="M6 13.8h8" stroke="#fbfaf6" strokeWidth="1.4" strokeLinecap="round" />
                        <circle cx="18" cy="6" r="2.2" fill="#161616" />
                        <circle cx="13.3" cy="4.8" r="1.3" fill="#161616" />
                        <circle cx="20.6" cy="10.6" r="1.2" fill="#161616" />
                      </svg>
                    </>
                  )}
                  {t?.ic?.tape && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <rect x="2.5" y="5.5" width="19" height="13" rx="2" fill="#161616" />
                        <circle cx="8.5" cy="11" r="2.3" fill="#fbfaf6" />
                        <circle cx="15.5" cy="11" r="2.3" fill="#fbfaf6" />
                        <circle cx="8.5" cy="11" r=".9" fill="#161616" />
                        <circle cx="15.5" cy="11" r=".9" fill="#161616" />
                        <path d="M7.5 18.5l1.2-2.6h6.6l1.2 2.6" stroke="#fbfaf6" strokeWidth="1.3" strokeLinejoin="round" fill="none" />
                      </svg>
                    </>
                  )}
                  {t?.ic?.bottle && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <path d="M10 2h4v4.3l1.6 2.6c.3.5.4 1 .4 1.6v9.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 20v-9.5c0-.6.1-1.1.4-1.6L10 6.3z" fill="#161616" />
                        <rect x="9.2" y="12.5" width="5.6" height="4.6" rx=".4" fill="#fbfaf6" />
                      </svg>
                    </>
                  )}
                  {t?.ic?.peaks && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <path d="M2 20L9 8.5l3.8 6 2.4-3.6L22 20z" fill="#161616" />
                        <path d="M9 8.5l2.2 3.5-1.3-.8-1 1-1.2-1.1-1 .6z" fill="#fbfaf6" />
                      </svg>
                    </>
                  )}
                  {t?.ic?.mag && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <rect x="4.5" y="2.5" width="15" height="19" rx="1.5" fill="#161616" />
                        <rect x="7.5" y="5" width="9" height="2" rx=".6" fill="#fbfaf6" />
                        <rect x="7.5" y="9" width="9" height="6.5" rx=".6" fill="#fbfaf6" />
                        <rect x="7.5" y="17" width="5.5" height="1.6" rx=".6" fill="#fbfaf6" />
                      </svg>
                    </>
                  )}
                  {t?.ic?.eye && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <path d="M2 12s3.6-6.8 10-6.8S22 12 22 12s-3.6 6.8-10 6.8S2 12 2 12z" fill="#161616" />
                        <circle cx="12" cy="12" r="3.6" fill="#fbfaf6" />
                        <circle cx="12" cy="12" r="1.5" fill="#161616" />
                        <path d="M4 20.5L20.5 4" stroke="#fbfaf6" strokeWidth="2.8" strokeLinecap="round" />
                        <path d="M4 20.5L20.5 4" stroke="#161616" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </>
                  )}
                  {t?.ic?.doc && (
                    <>
                      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" stroke="none" style={{ flex: "none" }}>
                        <path d="M6 2.5h8.5l4.5 4.5v14.5H6z" fill="#161616" />
                        <path d="M14.5 2.5V7H19" stroke="#fbfaf6" strokeWidth="1.3" fill="none" />
                      </svg>
                    </>
                  )}
                  <span className="tip">{t?.short}</span>
                </button>
                <button className="tabx" onClick={t?.close} aria-label={t?.closeLabel} style={{ position: "absolute", top: "-8px", right: "-8px", zIndex: "2", width: "20px", height: "20px", padding: "0", border: "1px solid rgba(255,255,255,.7)", borderRadius: "50%", background: "rgba(8,30,60,.88)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </Fragment>
          ))}
        </div>
        {v.about?.open && (
          <>
            <section className="win" data-win="about" aria-label={v.L?.about} onPointerDown={v.about?.focus} style={{ position: "absolute", left: `${v.about?.x}px`, top: `${v.about?.y}px`, zIndex: v.about?.z, width: v.about?.w, height: v.about?.h, display: "flex", flexDirection: "column", padding: "0 8px 8px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,.38))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)" }}>
              <div className="rz" aria-hidden="true" onPointerDown={v.about?.resize} style={{ position: "absolute", right: "0", bottom: "0", zIndex: "2", width: "22px", height: "22px", cursor: "nwse-resize", touchAction: "none", display: v.about?.rzDisplay, color: "#0c2740" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M18 8L8 18M18 13l-5 5" />
                </svg>
              </div>
              <div onPointerDown={v.about?.drag} onDoubleClick={v.about?.toggleMax} style={{ flex: "none", display: "flex", alignItems: "center", gap: "6px", height: "44px", padding: "0 2px 0 8px", cursor: "move", touchAction: "none" }}>
                <span style={{ fontSize: "14px", fontWeight: "700", color: "#0c2740", textShadow: "0 0 10px #ffffff" }}>{v.L?.about}</span>
                <button className="wb" onClick={v.about?.minimize} aria-label={`${v.L?.minimize} ${v.L?.about}`} style={{ marginLeft: "auto", width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M5 18h14" />
                  </svg>
                </button>
                <button className="wb" onClick={v.about?.toggleMax} aria-label={`${v.L?.maximize} ${v.L?.about}`} style={{ width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
                    <rect x="5" y="5" width="14" height="14" />
                  </svg>
                </button>
                <button className="x" onClick={v.about?.close} aria-label={`${v.L?.close} ${v.L?.about}`} style={{ width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="agrid" style={{ background: "rgba(255,255,255,.93)", border: "1px solid rgba(12,39,64,.25)", borderRadius: "6px", flex: "1 1 auto", minHeight: "0", overflow: "auto", position: "relative", padding: "40px 96px 28px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", columnGap: "72px", rowGap: "16px", alignItems: "start", alignContent: "center" }}>
                <div style={{ display: "contents" }}>
                  <div className="ahead" style={{ gridColumn: "1", gridRow: "1", marginBottom: "16px", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <h1 style={{ margin: "0", fontSize: "38px", lineHeight: "1.1", fontWeight: "700" }}>{v.L?.hello}</h1>
                    <p style={{ margin: "0", fontSize: "16px", color: "#3b5670" }}>{v.L?.role}</p>
                  </div>
                  <p className="aintro" style={{ gridColumn: "1", gridRow: "2", margin: "2px 0 0", fontSize: "19px", lineHeight: "1.6", whiteSpace: "pre-line" }}>
                    {v.L?.intro}
                  </p>
                </div>
                <div className="aright" style={{ gridColumn: "2", gridRow: "1 / span 2", alignSelf: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", minWidth: "0" }}>
                  <div className="aphw">
                    <div className="aframe">
                      <img className="aphoto" src="/media/40b66a0413.jpg" alt={v.L?.photoAlt} style={{ width: "100%", maxWidth: "400px", height: "auto", aspectRatio: "4 / 5", objectFit: "cover", display: "block", boxSizing: "border-box" }} />
                      <img className="amarco" src="/media/5d0ac50b77.png" alt="" aria-hidden="true" draggable="false" />
                    </div>
                    <img className="apol" src="/media/b1bc56699c.png" alt="" aria-hidden="true" draggable="false" />
                  </div>
                  <div className="askills" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0", padding: "4px 0 0 4px" }}>
                    <div className="askrow">
                      <span style={{ "--r": "-3deg", "--m": "0px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                        Photoshop
                      </span>
                      <span style={{ "--r": "0deg", "--m": "-7px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                        Illustrator
                      </span>
                      <span style={{ "--r": "2deg", "--m": "8px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                        InDesign
                      </span>
                    </div>
                    <div className="askrow" style={{ margin: "2px 0 0 12px" }}>
                      <span style={{ "--r": "0deg", "--m": "0px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                        Premiere Pro
                      </span>
                      <span style={{ "--r": "-3deg", "--m": "8px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                        Figma
                      </span>
                      <span style={{ "--r": "0deg", "--m": "-7px", padding: "5px 12px", borderRadius: "999px", background: "#e3f1fc", border: "1px solid #b5d6f2", fontSize: "13px", fontWeight: "600" }}>
                        After Effects
                      </span>
                    </div>
                  </div>
                </div>
                <div className="abtns" style={{ gridColumn: "1 / -1", position: "relative", zIndex: "1", display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", margin: "28px 0 0" }}>
                  <button onClick={v.projects?.show} style={{ minHeight: "44px", padding: "0 20px", border: "1px solid rgba(0,0,0,.25)", borderRadius: "8px", background: v.accent, color: "#ffffff", fontSize: "14px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.45)" }}>
                    {v.L?.seeProjects}
                  </button>
                  <button onClick={v.contact?.show} style={{ minHeight: "44px", padding: "0 20px", border: "1px solid #9db4c9", borderRadius: "8px", background: "#f3f8fc", color: "#0c2740", fontSize: "14px", fontWeight: "700" }}>
                    {v.L?.getInTouch}
                  </button>
                </div>
                <svg className="awm" aria-hidden="true" viewBox="-10 -14 1090 244" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", left: "96px", right: "96px", bottom: "0", display: "block", width: "calc(100% - 192px)", height: "auto", pointerEvents: "none", zIndex: "0" }}>
                  <text x="500" y="208" transform="translate(44 0) skewX(-12)" textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" fontFamily="'Inter Tight', 'Inter', sans-serif" fontStyle="italic" fontWeight="700" fontSize="273" fill="#161616" fillOpacity=".07">
                    Fernanda
                  </text>
                </svg>
              </div>
            </section>
          </>
        )}
        {v.projects?.open && (
          <>
            <section className="win" data-win="projects" aria-label={v.L?.projects} onPointerDown={v.projects?.focus} style={{ position: "absolute", left: `${v.projects?.x}px`, top: `${v.projects?.y}px`, zIndex: v.projects?.z, width: v.projects?.w, height: v.projects?.h, display: "flex", flexDirection: "column", padding: "0 8px 8px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,.38))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)" }}>
              <div className="rz" aria-hidden="true" onPointerDown={v.projects?.resize} style={{ position: "absolute", right: "0", bottom: "0", zIndex: "2", width: "22px", height: "22px", cursor: "nwse-resize", touchAction: "none", display: v.projects?.rzDisplay, color: "#0c2740" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M18 8L8 18M18 13l-5 5" />
                </svg>
              </div>
              <div onPointerDown={v.projects?.drag} onDoubleClick={v.projects?.toggleMax} style={{ flex: "none", display: "flex", alignItems: "center", gap: "6px", height: "44px", padding: "0 2px 0 8px", cursor: "move", touchAction: "none" }}>
                <span style={{ fontSize: "14px", fontWeight: "700", color: "#0c2740", textShadow: "0 0 10px #ffffff" }}>{v.L?.projects}</span>
                <button className="wb" onClick={v.projects?.minimize} aria-label={`${v.L?.minimize} ${v.L?.projects}`} style={{ marginLeft: "auto", width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M5 18h14" />
                  </svg>
                </button>
                <button className="wb" onClick={v.projects?.toggleMax} aria-label={`${v.L?.maximize} ${v.L?.projects}`} style={{ width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
                    <rect x="5" y="5" width="14" height="14" />
                  </svg>
                </button>
                <button className="x" onClick={v.projects?.close} aria-label={`${v.L?.close} ${v.L?.projects}`} style={{ width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="zscroll" onScroll={v.zScroll} style={{ flex: "1 1 auto", minHeight: "0", overflowY: "auto", overflowX: "hidden", position: "relative", background: "#fbfaf6" }}>
                <div className="zstage" style={{ position: "sticky", top: "0", height: "100%", overflow: "hidden" }}>
                  <span className="zcount" aria-hidden="true">01 / 06</span>
                  <span className="zhint" aria-hidden="true">Scroll ↓</span>
                  <div className="zfade" aria-hidden="true" />
                  <div className="zitem" data-i="0">
                    <div className="zimg">
                      <img src="/media/4f03706ede.jpg" alt="" />
                    </div>
                    <div className="zcap">
                      <h3 className="htit">Sapunica Studio</h3>
                      <span className="hcat">
                        <span aria-hidden="true">|</span>
                        {" "}{v.L?.tagBrandPack}
                      </span>
                    </div>
                    <button className="hopen" onClick={v.openP?.roblox} aria-label={`${v.L?.viewProject} Sapunica Studio`} />
                  </div>
                  <div className="zitem" data-i="1" style={{ visibility: "hidden" }}>
                    <div className="zimg">
                      <img src="/media/303a0887c4.jpg" alt="" />
                    </div>
                    <div className="zcap">
                      <h3 className="htit">Kukara Studio</h3>
                      <span className="hcat">
                        <span aria-hidden="true">|</span>
                        {" "}{v.L?.tagLayoutIllu}
                      </span>
                    </div>
                    <button className="hopen" onClick={v.openP?.scratch} aria-label={`${v.L?.viewProject} Kukara Studio`} />
                  </div>
                  <div className="zitem" data-i="2" style={{ visibility: "hidden" }}>
                    <div className="zimg">
                      <img src="/media/1f1ca0034c.jpg" alt="" />
                    </div>
                    <div className="zcap">
                      <h3 className="htit">{v.L?.beerTitle}</h3>
                      <span className="hcat">
                        <span aria-hidden="true">|</span>
                        {" "}{v.L?.tagPhotoLayout}
                      </span>
                    </div>
                    <button className="hopen" onClick={v.openP?.pedidos} aria-label={`${v.L?.viewProject} ${v.L?.beerTitle}`} />
                  </div>
                  <div className="zitem" data-i="3" style={{ visibility: "hidden" }}>
                    <div className="zimg">
                      <img src="/media/ac454a92dc.jpg" alt="" style={{ objectPosition: "50% 40%" }} />
                    </div>
                    <div className="zcap">
                      <h3 className="htit">Magazine Gracija</h3>
                      <span className="hcat">
                        <span aria-hidden="true">|</span>
                        {" "}{v.L?.tagLayoutBrand}
                      </span>
                    </div>
                    <button className="hopen" onClick={v.openP?.gracija} aria-label={`${v.L?.viewProject} Magazine Gracija`} />
                  </div>
                  <div className="zitem" data-i="4" style={{ visibility: "hidden" }}>
                    <div className="zimg">
                      <img src="/media/23100365be.jpg" alt="" />
                    </div>
                    <div className="zcap">
                      <h3 className="htit">UNSEEN</h3>
                      <span className="hcat">
                        <span aria-hidden="true">|</span>
                        {" "}{v.L?.tagWeb}
                      </span>
                    </div>
                    <button className="hopen" onClick={v.openP?.unseen} aria-label={`${v.L?.viewProject} UNSEEN`} />
                  </div>
                  <div className="zitem" data-i="5" style={{ visibility: "hidden" }}>
                    <div className="zimg">
                      <video src="/media/1bffafab8a.mp4" poster="/media/9b64508aaa.jpg" muted loop playsInline preload="metadata" aria-hidden="true" />
                    </div>
                    <div className="zcap">
                      <h3 className="htit">Cumbres Inclusivas</h3>
                      <span className="hcat">
                        <span aria-hidden="true">|</span>
                        {" Motion graphics"}
                      </span>
                    </div>
                    <button className="hopen" onClick={v.openP?.video} aria-label={`${v.L?.viewProject} Cumbres Inclusivas`} />
                  </div>
                </div>
                <div className="zspacer" aria-hidden="true" style={{ height: "626%" }} />
              </div>
            </section>
          </>
        )}
        {v.contact?.open && (
          <>
            <section className="win" data-win="contact" aria-label={v.L?.contact} onPointerDown={v.contact?.focus} style={{ position: "absolute", left: `${v.contact?.x}px`, top: `${v.contact?.y}px`, zIndex: v.contact?.z, width: v.contact?.w, height: v.contact?.h, display: "flex", flexDirection: "column", padding: "0 8px 8px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,.38))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)" }}>
              <div className="rz" aria-hidden="true" onPointerDown={v.contact?.resize} style={{ position: "absolute", right: "0", bottom: "0", zIndex: "2", width: "22px", height: "22px", cursor: "nwse-resize", touchAction: "none", display: v.contact?.rzDisplay, color: "#0c2740" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M18 8L8 18M18 13l-5 5" />
                </svg>
              </div>
              <div onPointerDown={v.contact?.drag} onDoubleClick={v.contact?.toggleMax} style={{ flex: "none", display: "flex", alignItems: "center", gap: "6px", height: "44px", padding: "0 2px 0 8px", cursor: "move", touchAction: "none" }}>
                <span style={{ fontSize: "14px", fontWeight: "700", color: "#0c2740", textShadow: "0 0 10px #ffffff" }}>{v.L?.contact}</span>
                <button className="wb" onClick={v.contact?.minimize} aria-label={`${v.L?.minimize} ${v.L?.contact}`} style={{ marginLeft: "auto", width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M5 18h14" />
                  </svg>
                </button>
                <button className="wb" onClick={v.contact?.toggleMax} aria-label={`${v.L?.maximize} ${v.L?.contact}`} style={{ width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
                    <rect x="5" y="5" width="14" height="14" />
                  </svg>
                </button>
                <button className="x" onClick={v.contact?.close} aria-label={`${v.L?.close} ${v.L?.contact}`} style={{ width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="cgrid" style={{ background: "rgba(255,255,255,.93)", border: "1px solid rgba(12,39,64,.25)", borderRadius: "6px", flex: "1 1 auto", minHeight: "0", overflow: "auto", padding: "32px 36px 36px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.15fr)", alignItems: "start", columnGap: "36px", rowGap: "18px" }}>
                <h2 style={{ gridColumn: "1 / -1", gridRow: "1", margin: "-6px 0 0 -2px", fontSize: "64px", lineHeight: "1.05", fontWeight: "800", letterSpacing: ".06em", whiteSpace: "nowrap", textTransform: "uppercase", color: "#0b4a8a" }}>
                  {v.L?.contact}
                </h2>
                <div style={{ gridColumn: "1", gridRow: "2", display: "flex", flexDirection: "column", gap: "18px", minWidth: "0" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", alignItems: "baseline", columnGap: "32px", rowGap: "20px" }}>
                    <span style={{ fontSize: "17px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#3b5670" }}>Email</span>
                    <span style={{ fontSize: "22px", fontWeight: "500", color: "#0c2740", textAlign: "right", overflowWrap: "anywhere" }}>
                      <a href="mailto:fer.02.xda.30@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>fer.02.xda.30@gmail.com</a>
                    </span>
                    <span style={{ fontSize: "17px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#3b5670" }}>Instagram</span>
                    <span style={{ fontSize: "22px", fontWeight: "500", color: "#0c2740", textAlign: "right", overflowWrap: "anywhere" }}>
                      <a href="https://www.instagram.com/fernanda02_30/" target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "none" }}>
                        @fernanda02_30
                      </a>
                    </span>
                    <span style={{ fontSize: "17px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#3b5670" }}>{v.L?.phone}</span>
                    <span style={{ fontSize: "22px", fontWeight: "500", color: "#0c2740", textAlign: "right", overflowWrap: "anywhere" }}>
                      <a href="tel:+34634974001" style={{ color: "inherit", textDecoration: "none" }}>+34 634 97 40 01</a>
                    </span>
                  </div>
                </div>
                <div style={{ gridColumn: "2", gridRow: "2", display: "flex", flexDirection: "column", gap: "12px", minWidth: "0" }}>
                  <div className="chatlog" role="log" aria-label={v.L?.chatLog} style={{ display: "flex", flexDirection: "column", gap: "8px", minHeight: "236px", maxHeight: "300px", overflow: "auto", padding: "12px", border: "1px solid #c4d6e6", borderRadius: "8px", background: "linear-gradient(180deg, #f3f8fc, #dcedfb)" }}>
                    {(v.chat || []).map((m, i3) => (
                      <Fragment key={i3}>
                        <div className="msgin" style={{ alignSelf: m?.side, maxWidth: "90%", display: "flex", alignItems: "flex-end", gap: "8px" }}>
                          {m?.rijad && (
                            <>
                              <div aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none", borderRadius: "8px", background: "linear-gradient(160deg, #6fd0ff, #161616)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                                F
                              </div>
                            </>
                          )}
                          <div style={{ minWidth: "0", padding: "8px 12px", borderRadius: "12px", border: `1px solid ${m?.border}`, background: m?.bg, color: m?.fg, fontSize: "14px", lineHeight: "1.45", whiteSpace: "pre-wrap", overflowWrap: "anywhere", boxShadow: "inset 0 1px 0 rgba(255,255,255,.5)" }}>
                            {m?.text}
                          </div>
                        </div>
                      </Fragment>
                    ))}
                    {v.typing && (
                      <>
                        <div className="msgin" role="status" aria-label={v.L?.typing} style={{ alignSelf: "flex-start", display: "flex", alignItems: "flex-end", gap: "8px" }}>
                          <div aria-hidden="true" style={{ width: "34px", height: "34px", flex: "none", borderRadius: "8px", background: "linear-gradient(160deg, #6fd0ff, #161616)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                            F
                          </div>
                          <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "5px", height: "36px", padding: "0 14px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid #c4d6e6", background: "#ffffff" }}>
                            <span className="tdot" />
                            <span className="tdot" />
                            <span className="tdot" />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <label htmlFor="msg-w" style={{ fontSize: "13px", fontWeight: "700", color: "#0c2740" }}>{v.L?.yourMsg}</label>
                  <div style={{ display: "flex", alignItems: "stretch", gap: "8px" }}>
                    <textarea id="msg-w" value={v.draft} onChange={v.setDraft} onKeyDown={v.draftKey} placeholder={v.L?.msgPh} style={{ flex: "1 1 auto", minWidth: "0", height: "64px", resize: "none", boxSizing: "border-box", padding: "8px 10px", border: "1px solid #7f9ab3", borderRadius: "8px", background: "#ffffff", color: "#0c2740", fontFamily: "inherit", fontSize: "14px", lineHeight: "1.45" }} />
                    <button onClick={v.send} style={{ flex: "none", minWidth: "76px", minHeight: "44px", padding: "0 14px", border: "1px solid rgba(0,0,0,.25)", borderRadius: "8px", background: v.accent, color: "#ffffff", fontSize: "14px", fontWeight: "700", boxShadow: "inset 0 1px 0 rgba(255,255,255,.45)" }}>
                      {v.L?.send}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
        {v.pv?.open && (
          <>
            <div className="pvwrap">
              <div className="pview" aria-label={v.T?.proj}>
                {(v.pv?.items || []).map((d, i4) => (
                  <Fragment key={i4}>
                    <article className="pvitem" data-pv={d?.pid}>
                      <header className="pvhead">
                        <span className="pvnum">{d?.num}</span>
                        <span className="pvtag" style={{ color: d?.tagColor }}>{d?.tag}</span>
                        <h2 className="pvtit">{d?.title}</h2>
                      </header>
                      <div className="pvrow">
                        <div className="dimg pvimg" role="group" aria-roledescription="carrusel" aria-label={v.L?.projImgs} style={{ flex: "none", height: "240px", position: "relative", overflow: "hidden", borderRadius: "8px", background: "#eef6fc", touchAction: "pan-y" }}>
                          <div className="ctrack" style={{ position: "absolute", inset: "0", display: "flex", transform: `translateX(${d?.trackX}%)`, transition: "transform 1.2s cubic-bezier(.65,0,.35,1)" }}>
                            {(d?.slides || []).map((sl, i5) => (
                              <Fragment key={i5}>
                                <div aria-hidden={sl?.hidden} style={{ position: "relative", flex: "0 0 100%", height: "100%", boxSizing: "border-box", background: sl?.bg, border: sl?.border, borderRadius: "8px", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", color: "#2c4760", fontSize: "14px", fontWeight: "700" }}>
                                  {sl?.hasVid && (
                                    <>
                                      <video className={`fit-${sl?.fit}`} src={sl?.vid} poster={sl?.img} muted loop playsInline preload="metadata" aria-label={sl?.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                    </>
                                  )}
                                  {sl?.hasImg && (
                                    <>
                                      <img className={`fit-${sl?.fit}`} src={sl?.img} alt={sl?.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                    </>
                                  )}
                                  {sl?.noImg && (
                                    <>
                                      <span role="img" aria-label={sl?.label}>{sl?.text}</span>
                                    </>
                                  )}
                                </div>
                              </Fragment>
                            ))}
                          </div>
                          <button className="cbtn" onClick={d?.prev} aria-label={v.L?.prevImg} style={{ position: "absolute", left: "10px", top: "50%", marginTop: "-22px", width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: "1px solid rgba(255,255,255,.6)", background: "rgba(255,255,255,.3)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(4,30,70,.25)" }}>
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M15 6l-6 6 6 6" />
                            </svg>
                          </button>
                          <button className="cbtn" onClick={d?.next} aria-label={v.L?.nextImg} style={{ position: "absolute", right: "10px", top: "50%", marginTop: "-22px", width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: "1px solid rgba(255,255,255,.6)", background: "rgba(255,255,255,.3)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(4,30,70,.25)" }}>
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M9 6l6 6-6 6" />
                            </svg>
                          </button>
                          <div style={{ position: "absolute", left: "50%", bottom: "10px", transform: "translateX(-50%)", display: "flex", padding: "0 4px", borderRadius: "999px", background: "rgba(255,255,255,.28)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)" }}>
                            {(d?.slides || []).map((sl, i6) => (
                              <Fragment key={i6}>
                                <button onClick={sl?.go} aria-label={sl?.dotLabel} aria-current={sl?.cur} style={{ width: "30px", height: "30px", padding: "0", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                  <span style={{ display: "block", width: `${sl?.dotW}px`, height: "8px", borderRadius: "999px", background: sl?.dotBg, transition: "width .25s ease, background .25s ease" }} />
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <p className="pvtxt">{d?.detail}</p>
                      </div>
                    </article>
                  </Fragment>
                ))}
                <div className="pvend">
                  <button className="pvback" onClick={v.pv?.close}>{v.T?.backTop}</button>
                </div>
              </div>
              <button className="pvclose" onClick={v.pv?.close} aria-label={v.T?.close}>
                {v.T?.close}{" "}
                <span aria-hidden="true">✕</span>
              </button>
            </div>
          </>
        )}
        {(v.details || []).map((d, i7) => (
          <Fragment key={i7}>
            <section className="win" data-win={d?.id} aria-label={d?.title} onPointerDown={d?.focus} style={{ position: "absolute", left: `${d?.x}px`, top: `${d?.y}px`, zIndex: d?.z, width: d?.w, height: d?.h, display: "flex", flexDirection: "column", padding: "0 8px 8px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,.38))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)" }}>
              <div className="rz" aria-hidden="true" onPointerDown={d?.resize} style={{ position: "absolute", right: "0", bottom: "0", zIndex: "2", width: "22px", height: "22px", cursor: "nwse-resize", touchAction: "none", display: d?.rzDisplay, color: "#0c2740" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M18 8L8 18M18 13l-5 5" />
                </svg>
              </div>
              <div onPointerDown={d?.drag} onDoubleClick={d?.toggleMax} style={{ flex: "none", display: "flex", alignItems: "center", gap: "6px", height: "44px", padding: "0 2px 0 8px", cursor: "move", touchAction: "none" }}>
                <span style={{ minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "14px", fontWeight: "700", color: "#0c2740", textShadow: "0 0 10px #ffffff" }}>
                  {d?.title}
                </span>
                <button className="wb" onClick={d?.minimize} aria-label={d?.minLabel} style={{ marginLeft: "auto", flex: "none", width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M5 18h14" />
                  </svg>
                </button>
                <button className="wb" onClick={d?.toggleMax} aria-label={d?.maxLabel} style={{ flex: "none", width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
                    <rect x="5" y="5" width="14" height="14" />
                  </svg>
                </button>
                <button className="x" onClick={d?.close} aria-label={d?.closeLabel} style={{ flex: "none", width: "44px", height: "30px", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className={`dbody ${d?.bodyCls}`} style={{ background: "rgba(255,255,255,.93)", border: "1px solid rgba(12,39,64,.25)", borderRadius: "6px", flex: "1 1 auto", minHeight: "0", overflow: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".04em", textTransform: "uppercase", color: d?.tagColor }}>{d?.tag}</span>
                <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.2" }}>{d?.title}</h2>
                <div className="dimg" role="group" aria-roledescription="carrusel" aria-label={v.L?.projImgs} onPointerDown={d?.swipeStart} onPointerUp={d?.swipeEnd} style={{ flex: "none", height: "240px", position: "relative", overflow: "hidden", borderRadius: "8px", background: "#eef6fc", touchAction: "pan-y" }}>
                  <div className="ctrack" style={{ position: "absolute", inset: "0", display: "flex", transform: `translateX(${d?.trackX}%)`, transition: "transform 1.2s cubic-bezier(.65,0,.35,1)" }}>
                    {(d?.slides || []).map((sl, i8) => (
                      <Fragment key={i8}>
                        <div aria-hidden={sl?.hidden} style={{ position: "relative", flex: "0 0 100%", height: "100%", boxSizing: "border-box", background: sl?.bg, border: sl?.border, borderRadius: "8px", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", color: "#2c4760", fontSize: "14px", fontWeight: "700" }}>
                          {sl?.hasVid && (
                            <>
                              <video className={`fit-${sl?.fit}`} src={sl?.vid} poster={sl?.img} muted loop playsInline preload="metadata" aria-label={sl?.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                            </>
                          )}
                          {sl?.hasImg && (
                            <>
                              <img className={`fit-${sl?.fit}`} src={sl?.img} alt={sl?.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                            </>
                          )}
                          {sl?.noImg && (
                            <>
                              <span role="img" aria-label={sl?.label}>{sl?.text}</span>
                            </>
                          )}
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <button className="cbtn" onClick={d?.prev} aria-label={v.L?.prevImg} style={{ position: "absolute", left: "10px", top: "50%", marginTop: "-22px", width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: "1px solid rgba(255,255,255,.6)", background: "rgba(255,255,255,.3)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(4,30,70,.25)" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 6l-6 6 6 6" />
                    </svg>
                  </button>
                  <button className="cbtn" onClick={d?.next} aria-label={v.L?.nextImg} style={{ position: "absolute", right: "10px", top: "50%", marginTop: "-22px", width: "44px", height: "44px", padding: "0", borderRadius: "50%", border: "1px solid rgba(255,255,255,.6)", background: "rgba(255,255,255,.3)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(4,30,70,.25)" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </button>
                  <div style={{ position: "absolute", left: "50%", bottom: "10px", transform: "translateX(-50%)", display: "flex", padding: "0 4px", borderRadius: "999px", background: "rgba(255,255,255,.28)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)" }}>
                    {(d?.slides || []).map((sl, i9) => (
                      <Fragment key={i9}>
                        <button onClick={sl?.go} aria-label={sl?.dotLabel} aria-current={sl?.cur} style={{ width: "30px", height: "30px", padding: "0", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span style={{ display: "block", width: `${sl?.dotW}px`, height: "8px", borderRadius: "999px", background: sl?.dotBg, transition: "width .25s ease, background .25s ease" }} />
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "1.6", whiteSpace: "pre-line" }}>{d?.detail}</p>
                <button className="dnext" onClick={d?.goNext}>
                  <span className="dnl">Siguiente proyecto</span>
                  <span className="dnt">{d?.nextTitle}</span>
                  <span className="dnh" aria-hidden="true">Sigue bajando ↓</span>
                  <span className="dnbar" aria-hidden="true" />
                </button>
              </div>
            </section>
          </Fragment>
        ))}
        {v.menuOpen && (
          <>
            <nav className={`menu ${v.menuAnim}`} aria-label={v.L?.menu} onKeyDown={v.menuKey} style={{ maxHeight: "calc(100% - 20px)", overflowY: "auto", position: "absolute", left: "88px", top: "50%", transform: "translateY(-50%)", zIndex: "900", width: "340px", maxWidth: "calc(100% - 24px)", padding: "12px", boxSizing: "border-box", borderRadius: "12px", border: "1px solid rgba(255,255,255,.55)", background: "linear-gradient(180deg, rgba(255,255,255,.34), rgba(255,255,255,.18))", backdropFilter: "blur(16px) saturate(170%)", WebkitBackdropFilter: "blur(16px) saturate(170%)", boxShadow: "0 18px 50px rgba(4,30,70,.35), inset 0 1px 0 rgba(255,255,255,.75)", color: "#0c2740", textShadow: "0 0 10px rgba(255,255,255,.75)", display: "flex", flexDirection: "column", gap: "4px" }}>
              <svg className="grain" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none", opacity: ".28", mixBlendMode: "overlay", borderRadius: "12px" }}>
                <filter id="menuGrain">
                  <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch" />
                  <feColorMatrix type="saturate" values="0" />
                </filter>
                <rect width="100%" height="100%" filter="url(#menuGrain)" />
              </svg>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "8px 10px 12px", marginBottom: "4px", borderBottom: "1px solid rgba(12,39,64,.2)" }}>
                <div role="img" aria-label="Hueco para tu foto" style={{ width: "60px", height: "60px", flex: "none", boxSizing: "border-box", borderRadius: "12px", border: "2px dashed #3b5670", background: "rgba(255,255,255,.7)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: "11px", lineHeight: "1.15", fontWeight: "700" }}>
                  TU FOTO
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "18px", fontWeight: "700" }}>Fernanda</span>
                  <span style={{ fontSize: "12px", color: "#3b5670" }}>{v.L?.menuRole}</span>
                </div>
              </div>
              <button className="mi" onClick={v.about?.menuShow} style={{ minHeight: "56px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", border: "1px solid transparent", borderRadius: "8px", background: "transparent", color: "#0c2740" }}>
                <span aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none", borderRadius: "10px", background: "linear-gradient(160deg, #6fd0ff, #161616)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "700" }}>{v.L?.about}</span>
                  <span style={{ fontSize: "12px", color: "#3b5670" }}>{v.L?.mAbout}</span>
                </span>
              </button>
              <button className="mi" onClick={v.toggleSub} aria-expanded={v.subOpen} style={{ minHeight: "56px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", border: "1px solid transparent", borderRadius: "8px", background: "transparent", color: "#0c2740" }}>
                <span aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none", borderRadius: "10px", background: "linear-gradient(160deg, #8fe9c8, #0a7a5c)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "700" }}>{v.L?.projects}</span>
                  <span style={{ fontSize: "12px", color: "#3b5670" }}>{v.L?.mProjects}</span>
                </span>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "auto", flex: "none", transition: "transform .15s ease", transform: `rotate(${v.subDeg}deg)` }}>
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
              {v.subOpen && (
                <>
                  <div role="group" aria-label={v.L?.projects} style={{ margin: "0 0 4px 30px", paddingLeft: "12px", borderLeft: "2px solid rgba(11,99,184,.35)", display: "flex", flexDirection: "column", gap: "2px" }}>
                    {(v.subs || []).map((s, i10) => (
                      <Fragment key={i10}>
                        <button className="mi" onClick={s?.pick} style={{ minHeight: "44px", padding: "4px 10px", display: "flex", alignItems: "center", gap: "10px", textAlign: "left", border: "1px solid transparent", borderRadius: "8px", background: "transparent", color: "#0c2740", fontSize: "13px", fontWeight: "600" }}>
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                            <path d="M6 3h8l4 4v14H6z" />
                            <path d="M14 3v4h4" />
                          </svg>
                          {" "}{s?.title}{" "}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              )}
              <button className="mi" onClick={v.contact?.menuShow} style={{ minHeight: "56px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", border: "1px solid transparent", borderRadius: "8px", background: "transparent", color: "#0c2740" }}>
                <span aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none", borderRadius: "10px", background: "linear-gradient(160deg, #c9b3ff, #6a3fb5)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "700" }}>{v.L?.contact}</span>
                  <span style={{ fontSize: "12px", color: "#3b5670" }}>{v.L?.mContact}</span>
                </span>
              </button>
              <button className="mi" onClick={v.toggleGadget} aria-pressed={v.gadgetOn} style={{ minHeight: "56px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", border: "1px solid transparent", borderRadius: "8px", background: "transparent", color: "#0c2740" }}>
                <span aria-hidden="true" style={{ width: "40px", height: "40px", flex: "none", borderRadius: "10px", background: "linear-gradient(160deg, #ffd9a0, #b85c0b)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,.7)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "700" }}>{v.L?.clock}</span>
                  <span style={{ fontSize: "12px", color: "#3b5670" }}>{v.gadgetLabel}</span>
                </span>
              </button>
              <div aria-hidden="true" style={{ height: "1px", margin: "4px 10px", background: "rgba(12,39,64,.2)" }} />
              <button className="mi" onClick={v.closeAll} style={{ minHeight: "44px", padding: "0 10px", display: "flex", alignItems: "center", gap: "12px", textAlign: "left", border: "1px solid transparent", borderRadius: "8px", background: "transparent", color: "#0c2740", fontSize: "14px", fontWeight: "600" }}>
                <span aria-hidden="true" style={{ width: "40px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
                {" "}{v.L?.closeAll}{" "}
              </button>
            </nav>
          </>
        )}
        <div className="gadgets">
          {v.dz?.on && (
            <>
              <div className="dz" aria-hidden="true" style={{ position: "absolute", left: "140px", top: "12px", bottom: "12px", width: "240px", boxSizing: "border-box", borderRadius: "12px", border: "2px dashed rgba(255,255,255,.9)", background: v.dz?.l1, pointerEvents: "none" }} />
              <div className="dz" aria-hidden="true" style={{ position: "absolute", right: "278px", top: "12px", bottom: "12px", width: "240px", boxSizing: "border-box", borderRadius: "12px", border: "2px dashed rgba(255,255,255,.9)", background: v.dz?.r2, pointerEvents: "none" }} />
              <div className="dz" aria-hidden="true" style={{ position: "absolute", right: "24px", top: "12px", bottom: "12px", width: "240px", boxSizing: "border-box", borderRadius: "12px", border: "2px dashed rgba(255,255,255,.9)", background: v.dz?.r1, pointerEvents: "none" }} />
            </>
          )}
          <div className="gadget popin" data-w="clock" style={{ animationDelay: ".05s", position: "absolute", left: v.w?.clock?.left, right: v.w?.clock?.right, top: `${v.w?.clock?.top}px`, zIndex: v.w?.clock?.z, width: "240px", transition: "top .18s ease", order: v.w?.clock?.order, outline: v.w?.clock?.outline, boxSizing: "border-box", padding: "18px 20px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.7), rgba(255,255,255,.45))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)", color: "#0c2740", display: v.clockDisplay, flexDirection: "column", gap: "2px" }}>
            <button className="grip" aria-label={v.L?.moveClock} onPointerDown={v.w?.clock?.grab} onKeyDown={v.w?.clock?.key} style={{ alignSelf: "center", width: "44px", height: "24px", marginTop: "-12px", padding: "0", border: "0", borderRadius: "6px", background: "transparent", color: "#3b5670", cursor: "grab", touchAction: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="20" height="10" viewBox="0 0 20 10" fill="currentColor">
                <circle cx="4" cy="2" r="1.4" />
                <circle cx="10" cy="2" r="1.4" />
                <circle cx="16" cy="2" r="1.4" />
                <circle cx="4" cy="8" r="1.4" />
                <circle cx="10" cy="8" r="1.4" />
                <circle cx="16" cy="8" r="1.4" />
              </svg>
            </button>
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#0b4a8a", textShadow: "0 0 10px #ffffff" }}>
              {v.L?.rightNow}
            </span>
            <div className="clk-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", minWidth: "0" }}>
              <span className="clk-time" style={{ fontSize: "40px", lineHeight: "1.05", fontWeight: "700", fontVariantNumeric: "tabular-nums", textShadow: "0 0 14px #ffffff" }}>
                {v.time}
              </span>
              <div className="wxrow" role="group" aria-label={v.wx?.label} style={{ flex: "none", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "2px", textAlign: "right", color: "inherit" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span aria-hidden="true" style={{ width: "26px", height: "26px", display: "flex", alignItems: "center", justifyContent: "center", color: "#0b4a8a" }}>
                    {v.wx?.sun && (
                      <>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                          <circle cx="12" cy="12" r="4.2" />
                          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
                        </svg>
                      </>
                    )}
                    {v.wx?.moon && (
                      <>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
                        </svg>
                      </>
                    )}
                    {v.wx?.cloud && (
                      <>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                          <path d="M7 18.5h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6-1.3A4.7 4.7 0 0 0 7 18.5z" />
                        </svg>
                      </>
                    )}
                    {v.wx?.rain && (
                      <>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 15h10.5a3.6 3.6 0 0 0 .4-7.2 5.2 5.2 0 0 0-10.1-1.2A4.2 4.2 0 0 0 7 15z" />
                          <path d="M8.5 18l-1 2.5M12.5 18l-1 2.5M16.5 18l-1 2.5" />
                        </svg>
                      </>
                    )}
                    {v.wx?.snow && (
                      <>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 15h10.5a3.6 3.6 0 0 0 .4-7.2 5.2 5.2 0 0 0-10.1-1.2A4.2 4.2 0 0 0 7 15z" />
                          <path d="M8.5 19h.01M12 20.5h.01M15.5 19h.01" strokeWidth="2.6" />
                        </svg>
                      </>
                    )}
                    {v.wx?.none && (
                      <>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 13.5V5a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0z" />
                          <path d="M12 9v6.5" />
                        </svg>
                      </>
                    )}
                  </span>
                  <span style={{ fontSize: "22px", lineHeight: "1", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{v.wx?.temp}</span>
                </div>
                <span style={{ fontSize: "11.5px", lineHeight: "1.2", fontWeight: "600", maxWidth: "78px", overflowWrap: "anywhere" }}>{v.wx?.text}</span>
              </div>
            </div>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#0c2740", textShadow: "0 0 10px #ffffff" }}>{v.dateLong}</span>
          </div>
          <section className="popin" aria-label={v.L?.calendar} data-w="cal" style={{ animationDelay: ".18s", position: "absolute", left: v.w?.cal?.left, right: v.w?.cal?.right, top: `${v.w?.cal?.top}px`, zIndex: v.w?.cal?.z, width: "240px", transition: "top .18s ease", order: v.w?.cal?.order, outline: v.w?.cal?.outline, boxSizing: "border-box", padding: "14px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.84), rgba(255,255,255,.68))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)", color: "#0c2740", display: "flex", flexDirection: "column", gap: "8px" }}>
            <button className="grip" aria-label={v.L?.moveCal} onPointerDown={v.w?.cal?.grab} onKeyDown={v.w?.cal?.key} style={{ alignSelf: "center", width: "44px", height: "24px", marginTop: "-10px", padding: "0", border: "0", borderRadius: "6px", background: "transparent", color: "#3b5670", cursor: "grab", touchAction: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="20" height="10" viewBox="0 0 20 10" fill="currentColor">
                <circle cx="4" cy="2" r="1.4" />
                <circle cx="10" cy="2" r="1.4" />
                <circle cx="16" cy="2" r="1.4" />
                <circle cx="4" cy="8" r="1.4" />
                <circle cx="10" cy="8" r="1.4" />
                <circle cx="16" cy="8" r="1.4" />
              </svg>
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <button className="wb" onClick={v.cal?.prev} aria-label={v.L?.prevMonth} style={{ width: "44px", height: "36px", flex: "none", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <span style={{ flex: "1 1 auto", textAlign: "center", fontSize: "14px", fontWeight: "700" }}>{v.cal?.title}</span>
              <button className="wb" onClick={v.cal?.next} aria-label={v.L?.nextMonth} style={{ width: "44px", height: "36px", flex: "none", border: "1px solid rgba(12,39,64,.35)", borderRadius: "6px", background: "rgba(255,255,255,.6)", color: "#0c2740", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "2px", textAlign: "center", fontSize: "12px" }}>
              {(v.cal?.heads || []).map((h, i11) => (
                <Fragment key={i11}>
                  <span style={{ padding: "2px 0", fontWeight: "700", color: "#0b4a8a" }}>{h?.l}</span>
                </Fragment>
              ))}
              {(v.cal?.cells || []).map((c, i12) => (
                <Fragment key={i12}>
                  <span className={c?.cls} style={{ height: "26px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", fontWeight: c?.fw, background: c?.bg, color: c?.fg }}>
                    {c?.d}
                  </span>
                </Fragment>
              ))}
            </div>
            {v.cal?.isBday && (
              <>
                <div className="ecake">
                  <svg viewBox="0 0 90 96" aria-hidden="true">
                    <ellipse cx="45" cy="88" rx="40" ry="6" fill="#e9e5db" stroke="#161616" strokeWidth="2" />
                    <path d="M12 56 h66 v26 a33 6 0 0 1 -66 0 z" fill="#f6a6c1" stroke="#161616" strokeWidth="2" />
                    <path d="M12 60 c6 7 10 7 13 0 c4 9 9 9 12 0 c4 8 9 8 12 0 c4 9 9 9 13 0 c4 7 9 7 16 0 v-4 h-66 z" fill="#fff5e6" stroke="#161616" strokeWidth="1.6" strokeLinejoin="round" />
                    <ellipse cx="45" cy="56" rx="33" ry="6" fill="#fff5e6" stroke="#161616" strokeWidth="2" />
                    <g fill="#d9481c">
                      <circle cx="24" cy="72" r="2" />
                      <circle cx="40" cy="76" r="2" />
                      <circle cx="58" cy="73" r="2" />
                      <circle cx="70" cy="78" r="2" />
                    </g>
                    <g stroke="#161616" strokeWidth="1.6">
                      <rect x="27" y="30" width="6" height="24" rx="1.5" fill="#8fd3f5" />
                      <rect x="42" y="26" width="6" height="28" rx="1.5" fill="#ffe56a" />
                      <rect x="57" y="30" width="6" height="24" rx="1.5" fill="#b9e08a" />
                    </g>
                    <path d="M28 36 l4 -3 M28 44 l4 -3 M43 32 l4 -3 M43 40 l4 -3 M43 48 l4 -3 M58 36 l4 -3 M58 44 l4 -3" stroke="#ffffff" strokeWidth="1.6" />
                    <g className="flame">
                      <path d="M30 28 c-5 -6 -1 -12 0 -17 c2 5 6 10 0 17 z" fill="#ffb300" stroke="#161616" strokeWidth="1.2" />
                    </g>
                    <g className="flame f2">
                      <path d="M45 24 c-5 -6 -1 -12 0 -17 c2 5 6 10 0 17 z" fill="#ffb300" stroke="#161616" strokeWidth="1.2" />
                    </g>
                    <g className="flame f3">
                      <path d="M60 28 c-5 -6 -1 -12 0 -17 c2 5 6 10 0 17 z" fill="#ffb300" stroke="#161616" strokeWidth="1.2" />
                    </g>
                  </svg>
                </div>
              </>
            )}
          </section>
          {v.notesOn && (
            <>
              <section className="popin" aria-label={v.L?.notepad} data-w="notes" onPointerUp={v.remeasure} style={{ animationDelay: ".31s", position: "absolute", left: v.w?.notes?.left, right: v.w?.notes?.right, top: `${v.w?.notes?.top}px`, zIndex: v.w?.notes?.z, width: "240px", transition: "top .18s ease", order: v.w?.notes?.order, outline: v.w?.notes?.outline, boxSizing: "border-box", borderRadius: "12px", overflow: "hidden", border: "1px solid rgba(255,255,255,.75)", background: "linear-gradient(180deg, rgba(255,255,255,.84), rgba(255,255,255,.68))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", boxShadow: "0 18px 50px rgba(4,30,70,.45), inset 0 1px 0 rgba(255,255,255,.9)", color: "#0c2740", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 6px 6px 14px", background: "linear-gradient(180deg, #1f74c4, #0b56a0)", color: "#ffffff", borderBottom: "1px solid rgba(255,255,255,.7)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.45)" }}>
                  <label htmlFor="notas" style={{ flex: "1 1 auto", fontSize: "12px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#ffffff" }}>
                    {v.L?.notepad}
                  </label>
                  <button className="grip" aria-label={v.L?.moveNotes} onPointerDown={v.w?.notes?.grab} onKeyDown={v.w?.notes?.key} style={{ flex: "none", width: "44px", height: "28px", padding: "0", border: "0", borderRadius: "6px", background: "transparent", color: "#ffffff", cursor: "grab", touchAction: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" width="20" height="10" viewBox="0 0 20 10" fill="currentColor">
                      <circle cx="4" cy="2" r="1.4" />
                      <circle cx="10" cy="2" r="1.4" />
                      <circle cx="16" cy="2" r="1.4" />
                      <circle cx="4" cy="8" r="1.4" />
                      <circle cx="10" cy="8" r="1.4" />
                      <circle cx="16" cy="8" r="1.4" />
                    </svg>
                  </button>
                </div>
                <textarea id="notas" value={v.note} onChange={v.setNote} placeholder={v.L?.notesPh} style={{ display: "block", width: "100%", height: "182px", resize: "vertical", boxSizing: "border-box", margin: "0", padding: "0 10px 0 38px", border: "0", borderRadius: "0", backgroundColor: "rgba(240,248,255,.88)", backgroundImage: "linear-gradient(90deg, transparent 28px, #5aa6e6 28px, #5aa6e6 29px, transparent 29px), repeating-linear-gradient(180deg, transparent 0, transparent 25px, #a9cdee 25px, #a9cdee 26px)", backgroundAttachment: "local", color: "#1b2a4a", fontFamily: "'Special Elite', 'Courier New', Courier, monospace", fontSize: "15px", lineHeight: "26px" }} />
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
