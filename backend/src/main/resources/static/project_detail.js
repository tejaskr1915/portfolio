
document.addEventListener('DOMContentLoaded', async ()=>{
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if(!id) return document.getElementById('projectDetail').innerText='No project specified.';
  const res = await fetch('/api/projects/' + id);
  if(!res.ok) return document.getElementById('projectDetail').innerText='Project not found.';
  const p = await res.json();
  const container = document.getElementById('projectDetail');
  container.innerHTML = `<h1>${p.title}</h1><p><em>${p.shortDesc}</em></p><div>${p.content}</div>`;
});
