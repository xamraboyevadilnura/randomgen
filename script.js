var defaultVals = 'Olma,Banan,Anor,Uzum,Apelsin';
document.getElementById('nums').value = defaultVals;
function pick() { var items = document.getElementById('nums').value.split(',').trim(); if (items.length < 2) { alert('Kamida 2 ta variant!'); return; } var r = items[Math.floor(Math.random() * items.length)]; document.getElementById('result').textContent = r; }