(function(){
var inp=document.getElementById('kronikaSearch'),out=document.getElementById('kronikaResults');
if(!inp||!out||!window.KRONIKA_INDEX)return;
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');}
inp.addEventListener('input',function(){
  var q=norm(inp.value.trim());
  if(q.length<2){out.innerHTML='';return;}
  var words=q.split(/\s+/),res=[];
  for(var i=0;i<window.KRONIKA_INDEX.length;i++){var e=window.KRONIKA_INDEX[i],hay=norm(e.t+' '+e.x+' '+e.d);
    if(words.every(function(w){return hay.indexOf(w)>-1;}))res.push(e);}
  res.sort(function(a,b){return b.y-a.y;});
  if(!res.length){out.innerHTML='<p>Nie znaleziono wydarzeń dla „'+inp.value.trim()+'”.</p>';return;}
  var h='<p style="color:var(--n500);font-size:.85rem">Znaleziono: '+res.length+'</p>';
  res.slice(0,50).forEach(function(e){
    h+='<div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r);padding:.8rem 1rem;margin-bottom:.5rem"><a href="kronika-'+e.y+'.html" style="font-weight:700;color:var(--g700);text-decoration:none">'+e.t+'</a> <span style="color:var(--n500);font-size:.82rem">'+e.d+'</span><p style="margin:.3rem 0 0;font-size:.88rem">'+e.x.slice(0,180)+'…</p></div>';
  });
  if(res.length>50)h+='<p style="color:var(--n500);font-size:.85rem">Pokazano 50 pierwszych - doprecyzuj wyszukiwanie.</p>';
  out.innerHTML=h;
});
})();
