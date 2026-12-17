document.addEventListener('DOMContentLoaded',function(){
  var box=document.getElementById('menuGroups');
  if(!box||!window.fetch)return;
  function el(tag,cls,text){
    var e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!==undefined&&text!==null)e.textContent=text;
    return e;
  }
  fetch('menu.json?ts='+Date.now(),{cache:'no-store'})
    .then(function(r){if(!r.ok)throw new Error('menu');return r.json();})
    .then(function(data){
      if(!data||!Array.isArray(data.categories))return;
      var frag=document.createDocumentFragment();
      var shown=0;
      data.categories.forEach(function(cat){
        var dishes=(cat.dishes||[]).filter(function(d){return d&&!d.hidden;});
        if(!dishes.length)return;
        var group=el('div','mgroup');
        group.appendChild(el('h3','',cat.name));
        dishes.forEach(function(d){
          var dish=el('div','dish');
          var cols=el('div','dish-cols');
          cols.appendChild(el('span','nm',d.name));
          if(d.desc)cols.appendChild(el('span','sub',d.desc));
          dish.appendChild(cols);
          if(d.price)dish.appendChild(el('span','pr',d.price));
          group.appendChild(dish);
        });
        frag.appendChild(group);
        shown++;
      });
      if(!shown)return;
      box.innerHTML='';
      box.appendChild(frag);
    })
    .catch(function(){ /* остаётся статичное меню из HTML */ });
});
