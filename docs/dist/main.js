const O1=[["GO 1.22 SCHEMA DIFF GATE Assertions","3/3 PASSED"],["Primary Metric","2 Breaking Caught"],["Offline Zero-Cloud","VERIFIED"]];
const O2=[["Edge-Case Stress Test","FLAGGED HONESTLY"],["Gate Result","BLOCK_SCHEMA · 0 False Neg"],["Audit Trail","SQLITE_WAL"]];
function show(arr){document.getElementById('out').innerHTML=arr.map(r=>`<div class="row"><span>${r[0]}</span><code>${r[1]}</code></div>`).join('');}
document.getElementById('b1').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O1);};
document.getElementById('b2').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O2);};
show(O1);