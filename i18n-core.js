/* generado por i18n/build.py: no editar a mano */
/* ilargi i18n: traduce la interfaz en el navegador, sin pedir nada fuera.
   Las frases viven en i18n/strings.tsv (es, en, eu, ca, gl); build.py genera i18n.js. */
(function(){
var LOCS={es:'es-ES',en:'en-GB',eu:'eu-ES',ca:'ca-ES',gl:'gl-ES'};
var NAMES={es:'Español',en:'English',eu:'Euskara',ca:'Català',gl:'Galego'};
function pick(){
  var s=null;try{s=localStorage.getItem('ilargi.lang')}catch(e){}
  if(s&&LOCS[s])return s;
  var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'es'];
  for(var i=0;i<l.length;i++){var b=String(l[i]).slice(0,2).toLowerCase();if(LOCS[b])return b}
  return 'en';
}
var lang=pick(),D=(window.I18N_DICT||{})[lang]||{},exact={},pats=[],html={},nHtml=0;
function load(D){for(var k in D){if(!Object.prototype.hasOwnProperty.call(D,k)||!D[k])continue;
  if(/\{\d\}/.test(k)){
    var lit=k.replace(/\{\d\}/g,''),idx=[];
    var re='^'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\\\{(\d)\\\}/g,function(_,n){idx.push(+n);return '([\\s\\S]+?)'})+'$';
    pats.push({re:new RegExp(re),out:D[k],idx:idx,w:lit.length});
  }else if(k.indexOf('<')>=0){html[k]=D[k];nHtml++}
  else exact[k]=D[k];
}
pats.sort(function(a,b){return b.w-a.w});}
load(D);
/* contracciones que aparecen al encajar una frase dentro de otra */
var FIX={
  gl:[[/\b([Ee])n (o|a|os|as) /g,function(_,e,x){return (e==='E'?'N':'n')+x+' '}],[/\b([Dd])e (o|a|os|as) /g,function(_,d,x){return d+x+' '}]],
  ca:[[/\b([Aa]) els /g,'$1ls '],[/\b([Dd])e els /g,'$1els '],[/\b([Aa]) el /g,'$1l '],[/\b([Dd])e el /g,'$1el '],[/\b([Dd])e ([aeiouàèéíòóú])/gi,"$1'$2"]]
}[lang]||[];
function fix(s){for(var i=0;i<FIX.length;i++)s=s.replace(FIX[i][0],FIX[i][1]);return s}
function tx(c,depth){
  if(Object.prototype.hasOwnProperty.call(exact,c))return exact[c];
  var C=c.charAt(0).toUpperCase()+c.slice(1);
  if(C!==c&&Object.prototype.hasOwnProperty.call(exact,C)){var e=exact[C];return e.charAt(0).toLowerCase()+e.slice(1)}
  if(depth>3)return null;
  for(var i=0;i<pats.length;i++){var p=pats[i],m=c.match(p.re);if(!m)continue;
    var vals={};p.idx.forEach(function(n,j){var v=m[j+1],t=tx(v,depth+1);vals[n]=t==null?v:t});
    var o=fix(p.out.replace(/\{(\d)\}/g,function(_,n){return vals[n]!=null?vals[n]:''}));
    if(/^[A-ZÁÉÍÓÚÑ]/.test(c)&&/^[a-záéíóúñàèòç]/.test(o))o=o.charAt(0).toUpperCase()+o.slice(1);
    return o;
  }
  return null;
}
var miss=new Set();
function tr(s){
  if(lang==='es'||s==null)return s;s=String(s);
  var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return s;
  var r=tx(m[2],0);
  if(r==null){if(/[a-záéíóúñü]{2}/i.test(m[2]))miss.add(m[2]);return s}
  return m[1]+r+m[3];
}
function trText(s){return lang==='es'?s:String(s).split('\n').map(tr).join('\n')}
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1};
var ATTRS=['aria-label','placeholder','title','alt','data-t'];
var seen=new WeakMap(),seenA=new WeakMap();
function skipEl(el){return !el||SKIP[el.nodeName]||(el.closest&&el.closest('[translate="no"]'))}
function doText(n){var v=n.nodeValue;if(seen.get(n)===v)return;if(skipEl(n.parentNode)){seen.set(n,v);return}
  var r=tr(v);seen.set(n,r);if(r!==v)n.nodeValue=r}
function doAttr(el,a){var v=el.getAttribute(a);if(v==null)return;var o=seenA.get(el);if(!o){o={};seenA.set(el,o)}
  if(o[a]===v)return;if(el.closest&&el.closest('[translate="no"]')){o[a]=v;return}var r=tr(v);o[a]=r;if(r!==v)el.setAttribute(a,r)}
function doEl(el){if(nHtml&&document.readyState!=='loading'&&el.firstElementChild&&!seen.has(el)){var hk=el.innerHTML.trim().replace(/\s+/g,' ');seen.set(el,1);if(html[hk]){el.innerHTML=html[hk];}}
  for(var i=0;i<ATTRS.length;i++)if(el.hasAttribute(ATTRS[i]))doAttr(el,ATTRS[i])}
function walk(root){
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1&&root.nodeType!==11)return;
  if(root.nodeType===1){if(SKIP[root.nodeName])return;doEl(root)}
  var w=document.createTreeWalker(root,5,null),n;
  while((n=w.nextNode())){if(n.nodeType===3)doText(n);else doEl(n)}
}
function start(){
  if(lang==='es')return;
  var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
    if(m.type==='childList')for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);
    else if(m.type==='characterData')doText(m.target);
    else if(m.type==='attributes')doAttr(m.target,m.attributeName);}});
  mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  walk(document.documentElement);
  document.addEventListener('DOMContentLoaded',function(){walk(document.documentElement)});
}
/* fechas: Intl si el navegador trae el idioma; si no, nombres propios (eu y gl faltan en algunos navegadores) */
var NAT=(function(){try{return Intl.DateTimeFormat.supportedLocalesOf([LOCS[lang]]).length>0}catch(e){return false}})();
var CAL={
  gl:{m:'xaneiro febreiro marzo abril maio xuño xullo agosto setembro outubro novembro decembro'.split(' '),
      ms:'xan. feb. mar. abr. maio xuño xul. ago. set. out. nov. dec.'.split(' '),
      w:'domingo luns martes mércores xoves venres sábado'.split(' '),ws:'dom. luns mar. mér. xov. ven. sáb.'.split(' '),wn:'DLMMXVS'.split(''),
      f:function(o,d,mo,wd,y){var s=(o.day?d+(o.month==='long'?' de ':' '):'')+(mo||'')+(y?(o.day||mo?' de ':'')+y:'');return wd?wd+(s?', '+s:''):s}},
  eu:{m:'urtarrila otsaila martxoa apirila maiatza ekaina uztaila abuztua iraila urria azaroa abendua'.split(' '),
      ms:'urt. ots. mar. api. mai. eka. uzt. abu. ira. urr. aza. abe.'.split(' '),
      w:'igandea astelehena asteartea asteazkena osteguna ostirala larunbata'.split(' '),ws:'ig. al. ar. az. og. or. lr.'.split(' '),wn:'IAAAOOL'.split(''),
      f:function(o,d,mo,wd,y){var s=o.day?(o.month==='long'?mo+'ren '+d+'a':(mo?mo+' ':'')+d):(mo||'');if(y)s=y+'(e)ko '+s;return wd?(s?s+', ':'')+wd:s}}
};
var FDC={};function fd(d,o){o=o||{day:'numeric',month:'short'};
  if(NAT||!CAL[lang]){var l=NAT?LOCS[lang]:'es-ES',k=l+JSON.stringify(o),F=FDC[k]||(FDC[k]=new Intl.DateTimeFormat(l,o));return F.format(d)}
  var c=CAL[lang],mo=o.month==='long'?c.m[d.getMonth()]:o.month?c.ms[d.getMonth()]:'',
      wd=o.weekday==='long'?c.w[d.getDay()]:o.weekday==='short'?c.ws[d.getDay()]:o.weekday==='narrow'?c.wn[d.getDay()]:'';
  return c.f(o,o.day?d.getDate():'',mo,wd,o.year?d.getFullYear():'');
}
document.documentElement.lang=lang;
function set(l){if(!LOCS[l])return;try{localStorage.setItem('ilargi.lang',l)}catch(e){}location.reload()}
function pickerHTML(id){var h='<select id="'+id+'" class="langsel" translate="no" aria-label="Idioma · Language">';
  for(var c in NAMES)h+='<option value="'+c+'"'+(c===lang?' selected':'')+'>'+NAMES[c]+'</option>';return h+'</select>'}
window.I18N={add:function(d){if(d&&d[lang]){load(d[lang]);if(lang!=='es')walk(document.documentElement)}},lang:lang,loc:LOCS[lang],numLoc:NAT?LOCS[lang]:'es-ES',fd:fd,names:NAMES,tr:tr,trText:trText,set:set,pickerHTML:pickerHTML,miss:miss,walk:walk};
start();
})();
document.addEventListener('change',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('langsel')&&t.value!==window.I18N.lang)window.I18N.set(t.value)});
