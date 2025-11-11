
document.addEventListener('DOMContentLoaded', loadList);
async function loadList(){
  const res = await fetch('/api/projects');
  const list = await res.json();
  const container = document.getElementById('projectsList');
  container.innerHTML = '';
  list.forEach(p=>{
    const d = document.createElement('div');
    d.className = 'project';
    d.innerHTML = `<h3>${p.title}</h3><p>${p.shortDesc}</p><a href="/project_detail.html?id=${p.id}">Open</a>`;
    container.appendChild(d);
  });
}
