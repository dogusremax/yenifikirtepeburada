/* Üst menü açılır başlıkları (menu-a.css ile birlikte). */
(function(){
  var dds=document.querySelectorAll('#mainNav .dd');
  Array.prototype.forEach.call(dds,function(d){
    var b=d.querySelector('button');
    b.setAttribute('aria-haspopup','true');b.setAttribute('aria-expanded','false');
    b.addEventListener('click',function(e){
      e.stopPropagation();var a=d.classList.contains('open');
      Array.prototype.forEach.call(dds,function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
      if(!a){d.classList.add('open');b.setAttribute('aria-expanded','true')}
    });
  });
  document.addEventListener('click',function(){Array.prototype.forEach.call(dds,function(x){x.classList.remove('open')})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')Array.prototype.forEach.call(dds,function(x){x.classList.remove('open')})});
})();
