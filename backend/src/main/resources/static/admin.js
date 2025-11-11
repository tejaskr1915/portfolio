
document.addEventListener('DOMContentLoaded', ()=>{
  const loginForm = document.getElementById('loginForm');
  const createForm = document.getElementById('createForm');
  if(loginForm) loginForm.addEventListener('submit', login);
  if(createForm) createForm.addEventListener('submit', createProject);
  checkToken();
});

async function login(e){
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const res = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ username, password }) });
  const msg = document.getElementById('loginMsg');
  if(res.ok){ const data = await res.json(); localStorage.setItem('ptoken', data.token); msg.innerText='Logged in'; showAdmin(); loadAdminProjects(); } else { msg.innerText='Login failed'; }
}

function checkToken(){ if(localStorage.getItem('ptoken')) showAdmin(); }

function showAdmin(){ document.getElementById('loginSection').style.display='none'; document.getElementById('adminSection').style.display='block'; }

async function loadAdminProjects(){
  const res = await fetch('/api/projects');
  const list = await res.json();
  const container = document.getElementById('adminProjects');
  container.innerHTML='';
  list.forEach(p=>{
    const d = document.createElement('div');
    d.style.border='1px solid #eee'; d.style.padding='8px'; d.style.margin='8px 0';
    d.innerHTML = `<strong>${p.title}</strong> <button data-id="${p.id}" class="del">Delete</button>`;
    container.appendChild(d);
  });
  document.querySelectorAll('.del').forEach(btn=>btn.addEventListener('click', async (e)=>{
    const id = e.target.getAttribute('data-id');
    if(!confirm('Delete?')) return;
    await fetch('/api/projects/' + id, { method:'DELETE', headers: { 'X-ADMIN-TOKEN': localStorage.getItem('ptoken') } });
    loadAdminProjects();
  }));
}

async function createProject(e){
  e.preventDefault();
  const form = e.target;
  const data = { title: form.title.value, shortDesc: form.short_desc.value, content: form.content.value, imageUrl: form.image_url.value };
  await fetch('/api/projects', { method:'POST', headers:{ 'Content-Type':'application/json', 'X-ADMIN-TOKEN': localStorage.getItem('ptoken') }, body: JSON.stringify(data) });
  form.reset();
  loadAdminProjects();
}
