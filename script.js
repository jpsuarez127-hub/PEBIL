function modelo(d,b,g,c){var N=100-c,C=c,A=0,n=[N],cc=[C],a=[A];
for(var t=0;t<d-1;t++){var nu=b*C*N/100,ab=g*C;N-=nu;C+=nu-ab;A+=ab;n.push(N);cc.push(C);a.push(A);}
return{n:n,c:cc,a:a};}
var films=[{id:"o",name:"Odisea",b:.5,g:.1,c:1},{id:"s",name:"Spider-Man",b:.7,g:.15,c:2}];
var root=document.getElementById("sim");
function slider(f,k,label,min,max,step,val){
return '<label class="ctl"><span>'+label+'</span><input type="range" data-f="'+f.id+'" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"><output>'+val+'</output></label>';}
films.forEach(function(f){
var el=document.createElement("div");el.className="card";el.id="p"+f.id;
el.innerHTML='<h3>'+f.name+'</h3>'+slider(f,"d","Días",10,120,1,60)+slider(f,"b","Contagio",0,1,.01,f.b)+slider(f,"g","Aburrimiento",0,1,.01,f.g)+slider(f,"c","Chispa",.1,100,.1,f.c)+
'<div class="chart"></div><div class="leg"><span><span class="dot" style="background:var(--acc)"></span>Contagiados (C)</span><span><span class="dot" style="background:var(--gray)"></span>Nuevos (N)</span><span><span class="dot" style="background:var(--blue)"></span>Aburridos (A)</span></div><div class="stat"></div>';
root.appendChild(el);});
function line(arr,d,W,H,m,col,w){
var p=arr.map(function(v,i){return (i?"L":"M")+(m+i/(d-1)*(W-2*m)).toFixed(1)+" "+(H-m-v/100*(H-2*m)).toFixed(1);}).join(" ");
return '<path d="'+p+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linejoin="round"/>';}
function draw(f){
var el=document.getElementById("p"+f.id),v={};
el.querySelectorAll("input").forEach(function(i){v[i.dataset.k]=+i.value;i.nextElementSibling.textContent=i.value;});
var r=modelo(v.d,v.b,v.g,v.c),W=520,H=240,m=28,mx=Math.max.apply(null,r.c),pk=r.c.indexOf(mx);
var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Curvas del modelo para '+f.name+'">';
for(var y=0;y<=4;y++){var yy=H-m-y/4*(H-2*m);s+='<line x1="'+m+'" x2="'+(W-m)+'" y1="'+yy+'" y2="'+yy+'" stroke="var(--line)"/><text x="2" y="'+(yy+4)+'" font-size="10" fill="var(--mut)">'+(y*25)+'</text>';}
s+=line(r.n,v.d,W,H,m,"var(--gray)",2)+line(r.a,v.d,W,H,m,"var(--blue)",2)+line(r.c,v.d,W,H,m,"var(--acc)",3.5);
var px=m+pk/(v.d-1)*(W-2*m),py=H-m-mx/100*(H-2*m);
s+='<circle cx="'+px+'" cy="'+py+'" r="5" fill="var(--acc)" stroke="var(--card)" stroke-width="2"/><text x="'+m+'" y="'+(H-8)+'" font-size="10" fill="var(--mut)">día 1</text><text x="'+(W-m)+'" y="'+(H-8)+'" font-size="10" text-anchor="end" fill="var(--mut)">día '+v.d+'</text></svg>';
el.querySelector(".chart").innerHTML=s;
el.querySelector(".stat").innerHTML='<span>Pico: <b>día '+(pk+1)+'</b></span><span>Interesados en el pico: <b>'+mx.toFixed(1)+'%</b></span><span>Aburridos al final: <b>'+r.a[r.a.length-1].toFixed(1)+'%</b></span>';}
root.addEventListener("input",function(e){var f=films.filter(function(x){return x.id===e.target.dataset.f})[0];if(f)draw(f);});
films.forEach(draw);
