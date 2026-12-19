/*! Lapso partner widget · MIT · https://trylapso.com/developpeurs.html#widget */
(function(){
  var BASE='https://trylapso.com';
  var CSS=':host{all:initial;display:block;font-family:Geist,Inter,system-ui,-apple-system,sans-serif}'+
  '.c{box-sizing:border-box;display:flex;gap:16px;align-items:center;max-width:560px;padding:18px 20px;border:1px solid #E6E2D9;border-radius:18px;background:#fff;color:#0A0A0B;text-decoration:none;transition:box-shadow .15s,border-color .15s}'+
  '.c:hover{border-color:#CFC9BC;box-shadow:0 14px 30px -20px rgba(0,0,0,.35)}'+
  '.d .c{background:#0B0B0C;color:#F4F1EA;border-color:#232326}'+
  '.l{flex:none;width:44px;height:44px;border-radius:12px;background:#0B0B0C;display:flex;align-items:center;justify-content:center}'+
  '.t{flex:1;min-width:0}.t b{display:block;font-size:15.5px;font-weight:600;letter-spacing:-.01em}.t span{display:block;font-size:13.5px;color:#6B6862;margin-top:2px;line-height:1.4}.d .t span{color:#A6A198}'+
  '.b{flex:none;font-size:13.5px;font-weight:600;background:#FF5B2E;color:#fff;border-radius:999px;padding:9px 14px}'+
  '.s .c{padding:10px 14px;gap:10px;display:inline-flex}.s .l{width:28px;height:28px;border-radius:8px}.s .t span,.s .b{display:none}.s .t b{font-size:14px}';
  var LOGO='<svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true"><path d="M27 8.5A15 15 0 1 1 9 11" fill="none" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round"/><circle cx="31" cy="9" r="4.5" fill="#FF5B2E"/></svg>';
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function render(el){
    var code=(el.getAttribute('code')||el.getAttribute('data-code')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,16);
    var page=el.getAttribute('page')||'inscription.html';
    if(!/^[a-z0-9-]+\.html$/.test(page))page='inscription.html';
    var theme=el.getAttribute('theme')==='dark'?'d':'';
    var size=el.getAttribute('size')==='small'?'s':'';
    var title=el.getAttribute('title-text')||'Essayez vos logiciels avec Lapso';
    var text=el.getAttribute('text')||'Carte d\u2019essai plafonn\u00e9e \u00e0 0 \u20ac et rappel avant chaque fin d\u2019essai.';
    var href=BASE+'/'+page+(code?('?ref='+encodeURIComponent(code)):'');
    var root=el.shadowRoot||el.attachShadow({mode:'open'});
    root.innerHTML='<style>'+CSS+'</style><div class="'+theme+' '+size+'"><a class="c" href="'+href+'" target="_blank" rel="noopener"><span class="l">'+LOGO+'</span><span class="t"><b>'+esc(title)+'</b><span>'+esc(text)+'</span></span><span class="b">D\u00e9couvrir</span></a></div>';
  }
  if(window.customElements&&!customElements.get('lapso-partner')){
    customElements.define('lapso-partner',class extends HTMLElement{connectedCallback(){render(this)}static get observedAttributes(){return['code','theme','size','page','title-text','text']}attributeChangedCallback(){if(this.isConnected)render(this)}});
  }
  // Variante sans balise personnalisée : <div data-lapso-partner data-code="votre-code"></div>
  function scan(){var n=document.querySelectorAll('[data-lapso-partner]');for(var i=0;i<n.length;i++)render(n[i])}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
})();
