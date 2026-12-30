/* Defensive startup: surfaces runtime failures instead of leaving a blank page. */
(function(){
 const showFailure=(err)=>{try{const host=document.getElementById('screen')||document.querySelector('main')||document.body; if(!host)return; host.innerHTML='<section style="margin:18px;padding:18px;background:#fff;border:1px solid #e3e9e2;border-radius:16px;color:#24342b;font:16px/1.5 system-ui,sans-serif"><h2 style="color:#1f5c3e">Dr. Kshetra</h2><p>The app could not finish loading on this browser. Please open the downloaded HTML file directly in Safari or Chrome, not in a file-preview pane.</p><p style="font-size:12px;color:#718078;overflow-wrap:anywhere">Details: '+String(err&&err.message||err||'Unknown startup error').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))+'</p><button onclick="location.reload()" style="padding:12px 18px;background:#1f5c3e;color:white;border:0;border-radius:10px">Reload / మళ్లీ తెరవండి</button></section>'; }catch(_){}};
 window.addEventListener('error',e=>{if(e&&e.error)showFailure(e.error)});
 window.addEventListener('unhandledrejection',e=>showFailure(e.reason));
 // Initial render is already performed by the app's own startup code above.
})();
