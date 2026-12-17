export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1009 — Forest Lab</title>
<style>
:root{--bg:#07110c;--panel:rgba(255,255,255,.05);--line:rgba(52,211,153,.25);--txt:#ecfdf5;--mut:#9db8a9;--acc:#34d399;--acc2:#a3e635}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 90% -10%,rgba(52,211,153,.18),transparent),radial-gradient(700px 480px at -10% 110%,rgba(163,230,53,.10),transparent),var(--bg);color:var(--txt);padding:22px}
.wrap{max-width:1120px;margin:auto}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
h1{margin:0;font-size:clamp(26px,4vw,40px)}h1 span{color:var(--acc)}.sub{color:var(--mut);margin:4px 0 0}
.langs{display:flex;gap:6px}.langs button{background:var(--panel);color:var(--mut);border:1px solid var(--line);border-radius:999px;padding:7px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:var(--acc);color:#04120b;border-color:var(--acc)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px;backdrop-filter:blur(10px);margin-top:18px}
.sliders{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px 26px}
label{display:block;color:var(--mut);font-size:14px;margin:12px 0 4px}input[type=range]{width:100%;accent-color:var(--acc)}
.val{font-weight:800;color:var(--acc2)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-top:16px}
.stat{background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:14px}
.stat .n{font-size:32px;font-weight:900}.stat .l{color:var(--mut);font-size:13px}
.legend{display:flex;flex-wrap:wrap;gap:18px;color:var(--mut);font-size:14px;margin-top:8px}
.sw{display:inline-block;width:22px;height:5px;border-radius:3px;vertical-align:middle;margin-right:7px}
.note{color:var(--mut);font-size:13px;margin-top:16px;line-height:1.5}
svg{width:100%;height:auto;display:block}
</style></head><body><div class="wrap">
<header><div><h1>ARA 1009 · <span data-i18n="title"></span></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>

<section class="card"><h2 data-i18n="experiment"></h2>
<div class="sliders">
<div><label><span data-i18n="rainfall"></span> <span class="val" id="vRain"></span></label><input type="range" id="rain" min="200" max="2800" step="50" value="1450"></div>
<div><label><span data-i18n="species"></span> <span class="val" id="vSpecies"></span></label><input type="range" id="species" min="1" max="120" value="48"></div>
<div><label><span data-i18n="years"></span> <span class="val" id="vYears"></span></label><input type="range" id="years" min="5" max="60" value="30"></div>
<div><label><span data-i18n="survival"></span> <span class="val" id="vSurv"></span></label><input type="range" id="surv" min="10" max="100" value="82"></div>
</div></section>

<section class="card"><h2 data-i18n="curves"></h2>
<svg viewBox="0 0 880 360" role="img"><rect width="880" height="360" fill="rgba(0,0,0,.25)" rx="16"/>
<polyline id="lineCarbon" fill="none" stroke="#34d399" stroke-width="4" stroke-linejoin="round"/>
<polyline id="lineBio" fill="none" stroke="#a3e635" stroke-width="4" stroke-linejoin="round"/>
<text id="axisStart" x="60" y="338" font-size="14" fill="#9db8a9"></text>
<text id="axisEnd" x="760" y="338" font-size="14" fill="#9db8a9"></text></svg>
<div class="legend"><span><span class="sw" style="background:#34d399"></span><span data-i18n="carbon"></span></span>
<span><span class="sw" style="background:#a3e635"></span><span data-i18n="biodiversity"></span></span></div>
<div class="stats">
<div class="stat"><div class="n" id="sCanopy"></div><div class="l" data-i18n="canopy"></div></div>
<div class="stat"><div class="n" id="sCarbon"></div><div class="l" data-i18n="carbonTotal"></div></div>
<div class="stat"><div class="n" id="sBio"></div><div class="l" data-i18n="biodiversity"></div></div>
<div class="stat"><div class="n" id="sVerdict"></div><div class="l" data-i18n="verdict"></div></div>
</div></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N = {
"en":{"title":"Forest Lab","subtitle":"Simulate forest restoration: rainfall, species mix and time — carbon and biodiversity curves, fully local.","experiment":"Experiment bench","rainfall":"Rainfall (mm/year)","species":"Native species","years":"Horizon (years)","survival":"Seedling survival (%)","curves":"Growth curves","carbon":"Carbon (tCO2e/ha)","biodiversity":"Biodiversity index","canopy":"Final canopy cover","carbonTotal":"Total carbon, 120 ha (tCO2e)","verdict":"Verdict","year":"year","thriving":"Thriving","establishing":"Establishing","struggling":"Struggling","limits":"Honest limits: this is an illustrative teaching model (logistic canopy growth), not a carbon-credit calculation. Real sequestration depends on soil, species, management and verification standards — it does not replace a forester, an inventory, or official environmental agencies."},
"pt":{"title":"Laboratório de Florestas","subtitle":"Simule a restauração florestal: chuva, mistura de espécies e tempo — curvas de carbono e biodiversidade, tudo local.","experiment":"Bancada de experimento","rainfall":"Chuva (mm/ano)","species":"Espécies nativas","years":"Horizonte (anos)","survival":"Sobrevivência das mudas (%)","curves":"Curvas de crescimento","carbon":"Carbono (tCO2e/ha)","biodiversity":"Índice de biodiversidade","canopy":"Cobertura de copa final","carbonTotal":"Carbono total, 120 ha (tCO2e)","verdict":"Veredito","year":"ano","thriving":"Prosperando","establishing":"Se estabelecendo","struggling":"Com dificuldade","limits":"Limites honestos: este é um modelo ilustrativo de ensino (crescimento logístico de copa), não um cálculo de crédito de carbono. O sequestro real depende de solo, espécies, manejo e padrões de verificação — não substitui engenheiro florestal, inventário nem órgãos ambientais oficiais."},
"es":{"title":"Laboratorio de Bosques","subtitle":"Simula la restauración forestal: lluvia, mezcla de especies y tiempo — curvas de carbono y biodiversidad, todo local.","experiment":"Banco de experimentos","rainfall":"Lluvia (mm/año)","species":"Especies nativas","years":"Horizonte (años)","survival":"Supervivencia de plántulas (%)","curves":"Curvas de crecimiento","carbon":"Carbono (tCO2e/ha)","biodiversity":"Índice de biodiversidad","canopy":"Cobertura de copa final","carbonTotal":"Carbono total, 120 ha (tCO2e)","verdict":"Veredicto","year":"año","thriving":"Prosperando","establishing":"Estableciéndose","struggling":"Con dificultades","limits":"Límites honestos: es un modelo ilustrativo de enseñanza (crecimiento logístico de copa), no un cálculo de créditos de carbono. El secuestro real depende del suelo, las especies, el manejo y los estándares de verificación; no sustituye a un ingeniero forestal, un inventario ni a los organismos ambientales oficiales."}
};
let lang = localStorage.getItem("ara1009-lang") || "en";
const AREA = 120;
function simulate(s){
 const rainF=Math.min(1,s.rainfallMm/1600), mix=0.55+0.45*Math.min(1,s.species/60), surv=s.survivalPct/100;
 const carrying=96*rainF*(0.6+0.4*surv), rate=0.16*(0.4+0.6*rainF)*mix, pts=[];
 for(let y=0;y<=s.years;y++){
  const canopy=carrying/(1+Math.exp(-rate*(y-9)));
  const carbon=1.55*canopy*(0.7+0.3*mix);
  const bio=Math.min(100,100*Math.min(1,s.species/80)*Math.pow(canopy/100,0.6)*(0.5+0.5*surv));
  pts.push({year:y,canopy,carbon,bio});
 }
 return pts;
}
function render(){
 const t=I18N[lang];
 document.documentElement.lang = lang==="pt" ? "pt-BR" : lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t[el.dataset.i18n]);
 document.querySelectorAll(".langs button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 const s={rainfallMm:+rain.value,species:+species.value,years:+years.value,survivalPct:+surv.value};
 vRain.textContent=s.rainfallMm+" mm";vSpecies.textContent=s.species;vYears.textContent=s.years;vSurv.textContent=s.survivalPct+"%";
 const pts=simulate(s), f=pts[pts.length-1];
 const maxC=Math.max(...pts.map(p=>p.carbon),1);
 const X=y=>60+760*y/s.years, Yc=v=>310-260*v/maxC, Yb=v=>310-260*v/100;
 lineCarbon.setAttribute("points",pts.map(p=>X(p.year).toFixed(1)+","+Yc(p.carbon).toFixed(1)).join(" "));
 lineBio.setAttribute("points",pts.map(p=>X(p.year).toFixed(1)+","+Yb(p.bio).toFixed(1)).join(" "));
 axisStart.textContent=t.year+" 0";axisEnd.textContent=t.year+" "+s.years;
 sCanopy.textContent=f.canopy.toFixed(1)+"%";
 sCarbon.textContent=Math.round(f.carbon*AREA).toLocaleString(lang==="pt"?"pt-BR":lang);
 sBio.textContent=f.bio.toFixed(1);
 sVerdict.textContent=t[f.canopy>=65&&f.bio>=45?"thriving":f.canopy>=35?"establishing":"struggling"];
}
document.querySelectorAll(".langs button").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1009-lang",lang);render();});
[rain,species,years,surv].forEach(el=>el.oninput=render);
render();
</script></body></html>
`;
