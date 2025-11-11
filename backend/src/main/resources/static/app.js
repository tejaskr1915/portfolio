
document.addEventListener('DOMContentLoaded', ()=>{
  loadFeatured();
  const contactForm = document.getElementById('contactForm');
  if(contactForm) contactForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = { name: contactForm.name.value, email: contactForm.email.value, message: contactForm.message.value };
    const res = await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) });
    const msg = document.getElementById('contactMsg');
    if(res.ok){ msg.innerText = 'Message sent — thank you!'; contactForm.reset(); } else { msg.innerText = 'Failed to send message'; }
  });
});

async function loadFeatured(){
  try{
    const res = await fetch('/api/projects');
    const projects = await res.json();
    const container = document.getElementById('projects');
    if(!container) return;
    container.innerHTML = '';
    projects.slice(0,3).forEach(p=>{
      const div = document.createElement('div');
      div.className = 'project';
      div.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.shortDesc)}</p><a href="/project_detail.html?id=${p.id}">Read more</a>`;
      container.appendChild(div);
    });
  }catch(err){ console.error(err); }
}

function escapeHtml(text){ if(!text) return ''; return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
