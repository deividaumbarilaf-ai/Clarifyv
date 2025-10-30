const USERS_KEY = 'clarify_users_v2';
const SESSION_KEY = 'clarify_current_user_v2';
const NEWS_KEY = 'clarify_news_auth_v2';

const btnLogin = document.getElementById('btnLogin');
const btnRegister = document.getElementById('btnRegister');
const btnCreate = document.getElementById('btnCreate');
const authArea = document.getElementById('authArea');

const modalRegister = document.getElementById('modalRegister');
const modalLogin = document.getElementById('modalLogin');
const modalCreate = document.getElementById('modalCreate');
const modalView = document.getElementById('modalView');

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const createForm = document.getElementById('createForm');

const newsListEl = document.getElementById('newsList');
const summaryTbody = document.querySelector('#summaryTable tbody');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearSearchBtn = document.getElementById('clearSearch');
const chips = document.querySelectorAll('.chip');

const viewTitle = document.getElementById('viewTitle');
const viewMeta = document.getElementById('viewMeta');
const viewImage = document.getElementById('viewImage');
const viewBody = document.getElementById('viewBody');
const viewEdit = document.getElementById('viewEdit');
const viewDelete = document.getElementById('viewDelete');

const newsImageInput = document.getElementById('newsImage');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');

document.getElementById('year').textContent = new Date().getFullYear();

function uid(prefix='id'){ 
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2,6); 
}

function loadUsers(){ 
  try { return JSON.parse(localStorage.getItem(USERS_KEY))||[] } 
  catch { return [] } 
}
function saveUsers(arr){ 
  localStorage.setItem(USERS_KEY, JSON.stringify(arr)); 
}
function saveSession(user){ 
  localStorage.setItem(SESSION_KEY, JSON.stringify(user)); 
}
function loadSession(){ 
  try { return JSON.parse(localStorage.getItem(SESSION_KEY))||null } 
  catch { return null } 
}
function clearSession(){ 
  localStorage.removeItem(SESSION_KEY); 
}
function loadNews(){ 
  try { return JSON.parse(localStorage.getItem(NEWS_KEY))||[] } 
  catch { return [] } 
}
function saveNews(arr){ 
  localStorage.setItem(NEWS_KEY, JSON.stringify(arr)); 
}

function escapeHtml(s=''){ 
  return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') 
}

function generatePlaceholder(category, seed){
  
  const specificImages = {
    'n1': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=700&fit=crop', 
    'n2': 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=1200&h=700&fit=crop',
    'n3': 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&h=700&fit=crop', 
    'n4': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=700&fit=crop', 
    'n5': 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=1200&h=700&fit=crop'  // Clima
  };

  if (specificImages[seed]) {
    return specificImages[seed];
  }

  return `https://picsum.photos/seed/${seed}-${category}/1200/700.jpg`;
}

function timeAgo(ts){
  const s = Math.floor((Date.now()-ts)/1000);
  if(s<60) return `${s}s`;
  const m = Math.floor(s/60); if(m<60) return `${m}m`;
  const h = Math.floor(m/60); if(h<24) return `${h}h`;
  const d = Math.floor(h/24); if(d<30) return `${d}d`;
  const mo = Math.floor(d/30); if(mo<12) return `${mo}mo`;
  return `${Math.floor(mo/12)}y`;
}

function processImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      resolve(null);
      return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
      resolve(e.target.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

newsImageInput.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = function(e) {
      previewImg.src = e.target.result;
      imagePreview.style.display = 'block'; 
    };
    reader.readAsDataURL(file);
  } else {
    imagePreview.style.display = 'none';
  }
});

function ensureSeed(){
  const arr = loadNews();
  if(arr.length) return; 
  
  const seed = [
    { 
      id:'n1', 
      title:'La IA en la educación transforma aulas', 
      category:'Tecnología', 
      content:'La inteligencia artificial ayuda a personalizar el aprendizaje adaptándose a las necesidades individuales de cada estudiante. Las plataformas educativas ahora utilizan algoritmos avanzados para identificar áreas de mejora y sugerir contenido personalizado.', 
      image:generatePlaceholder('Tecnología', 'n1'), 
      createdAt:Date.now()-1000*60*60*6, 
      authorId:null, 
      authorName:'Sistema' 
    },
    { 
      id:'n2', 
      title:'Descubren exoplaneta con posible agua', 
      category:'Ciencia', 
      content:'Un equipo internacional de astrónomos ha anunciado el descubrimiento de un exoplaneta en la zona habitable de su estrella. Las observaciones preliminares sugieren la presencia de vapor de agua en su atmósfera, lo que aumenta las posibilidades de encontrar vida.', 
      image:generatePlaceholder('Ciencia', 'n2'), 
      createdAt:Date.now()-1000*60*60*24, 
      authorId:null, 
      authorName:'Sistema' 
    },
    { 
      id:'n3', 
      title:'Festival cultural local impulsa jóvenes', 
      category:'Cultura', 
      content:'La feria cultural anual reunió el trabajo de más de 100 estudiantes y artistas locales. El evento, que contó con la participación de más de 5,000 visitantes, incluyó exposiciones de arte, música en vivo y talleres interactivos para todas las edades.', 
      image:generatePlaceholder('Cultura', 'n3'), 
      createdAt:Date.now()-1000*60*60*48, 
      authorId:null, 
      authorName:'Sistema' 
    },
    { 
      id:'n4', 
      title:'Selección nacional clasifica al mundial', 
      category:'Deportes', 
      content:'En un partido emocionante que se definió en los últimos minutos, la selección nacional logró su clasificación al próximo mundial. Los jugadores celebraron con los aficionados en un estadio lleno que no paró de cantar durante todo el encuentro.', 
      image:generatePlaceholder('Deportes', 'n4'), 
      createdAt:Date.now()-1000*60*60*72, 
      authorId:null, 
      authorName:'Sistema' 
    },
    { 
      id:'n5', 
      title:'Cumbre global sobre cambio climático', 
      category:'Mundo', 
      content:'Líderes de más de 190 países se reunieron en la cumbre anual sobre cambio climático. Los principales temas de discusión incluyeron la reducción de emisiones, la transición hacia energías renovables y la ayuda a los países más vulnerables frente al cambio climático.', 
      image:generatePlaceholder('Mundo', 'n5'), 
      createdAt:Date.now()-1000*60*60*96, 
      authorId:null, 
      authorName:'Sistema' 
    }
  ];
  
  saveNews(seed);
  console.log('📰 Noticias iniciales creadas con imágenes específicas');
}

function renderAll(list){
  newsListEl.innerHTML = '';
  if(!list.length){ 
    newsListEl.innerHTML = '<p class="muted">No hay noticias para mostrar.</p>'; 
    summaryTbody.innerHTML=''; 
    return; 
  }
  
  const session = loadSession();
  list.forEach(n=>{
    const card = document.createElement('article'); 
    card.className='news-card'; 
    card.tabIndex=0;
    
    const img = n.image || generatePlaceholder(n.category, n.id);
    const time = timeAgo(n.createdAt);
    const isAuthor = session && n.authorId && session.id === n.authorId;
    
    card.innerHTML = `
      <div class="news-media">
        <img src="${img}" alt="${escapeHtml(n.title)}" 
             onerror="this.src='https://picsum.photos/seed/fallback-${n.id}/1200/700.jpg'">
      </div>
      <div class="news-body">
        <div class="news-title">
          <span>${escapeHtml(n.title)}</span>
          ${isAuthor ? '<span class="author-badge">Mi noticia</span>' : ''}
          <span class="time-pill">${time}</span>
        </div>
        <div class="news-meta">${escapeHtml(n.category)} • ${new Date(n.createdAt).toLocaleDateString()}</div>
        <div class="news-text">${escapeHtml(n.content.slice(0,160))}${n.content.length>160?'…':''}</div>
        <div class="news-actions">
          <button class="btn view-btn" data-id="${n.id}">Leer</button>
          ${isAuthor ? `<button class="btn danger delete-btn" data-id="${n.id}" title="Eliminar mi noticia">Eliminar</button>` : ''}
        </div>
      </div>
    `;
    newsListEl.appendChild(card);
  });

  summaryTbody.innerHTML = '';
  list.forEach(n=>{
    const tr = document.createElement('tr');
    const sessionNow = loadSession();
    const canEdit = sessionNow && n.authorId && sessionNow.id === n.authorId;
    tr.innerHTML = `<td>${escapeHtml(n.title)}</td><td>${escapeHtml(n.category)}</td><td>${new Date(n.createdAt).toLocaleString()}</td><td>${escapeHtml(n.authorName || '—')}</td>
      <td>
        <button class="btn small view-row" data-id="${n.id}">Ver</button>
        ${canEdit ? `<button class="btn small edit-row" data-id="${n.id}">Editar</button>
        <button class="btn small danger delete-row" data-id="${n.id}">Eliminar</button>` : ''}
      </td>`;
    summaryTbody.appendChild(tr);
  });
}

let currentCategory = 'all';
let currentQuery = '';

function getFiltered(){
  let arr = loadNews();
  if(currentCategory !== 'all') arr = arr.filter(x=> x.category === currentCategory);
  if(currentQuery.trim()){
    const q = currentQuery.trim().toLowerCase();
    arr = arr.filter(x=> x.title.toLowerCase().includes(q) || x.content.toLowerCase().includes(q));
  }
  arr.sort((a,b)=> b.createdAt - a.createdAt); 
  return arr;
}

function applyUI(){
  
  updateAuthUI();

  btnRegister.addEventListener('click', ()=> openModal(modalRegister));
  btnLogin.addEventListener('click', ()=> openModal(modalLogin));
  document.querySelectorAll('.modal-close').forEach(b=> b.addEventListener('click', ()=> closeModal(b.closest('.modal'))));

  btnCreate.addEventListener('click', ()=> {
    const session = loadSession();
    if(!session){ 
      alert('Debes iniciar sesión para crear noticias'); 
      openModal(modalLogin); 
      return; 
    }
    createForm.reset();
    imagePreview.style.display = 'none';
    document.getElementById('newsId')?.remove();
    document.getElementById('createTitle').textContent = 'Crear noticia';
    openModal(modalCreate);
  });

  registerForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const pass = document.getElementById('regPass').value;
    
    if(!name || !email || !pass){ alert('Completa todos los campos'); return; }
    if(pass.length < 6){ alert('La contraseña debe tener al menos 6 caracteres'); return; }
    
    const users = loadUsers();
    if(users.find(u=> u.email === email)){ 
      alert('Ya existe una cuenta con este correo'); 
      return; 
    }
    
    const newUser = { id: uid('u'), name, email, password: pass };
    users.push(newUser); 
    saveUsers(users); 
    saveSession({ id:newUser.id, name:newUser.name, email:newUser.email });
    
    closeModal(modalRegister); 
    updateAuthUI(); 
    updateAll(); 
    alert('✅ Registrado e iniciado sesión');
  });

  loginForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    const email = document.getElementById('logEmail').value.trim().toLowerCase();
    const pass = document.getElementById('logPass').value;
    const users = loadUsers();
    const user = users.find(u=> u.email === email && u.password === pass);
    
    if(!user){ 
      alert('❌ Credenciales incorrectas'); 
      return; 
    }
    
    saveSession({ id:user.id, name:user.name, email:user.email });
    closeModal(modalLogin); 
    updateAuthUI(); 
    updateAll(); 
    alert('✅ Inicio de sesión correcto');
  });

  document.body.addEventListener('click', (e)=> {
    const id = e.target.dataset?.id;
    if(e.target.matches('.view-btn') || e.target.matches('.view-row')) {
      openViewById(id);
    }
    if(e.target.matches('.edit-row')) {
      startEdit(id);
    }
    if(e.target.matches('.delete-row') || e.target.matches('.delete-btn')) {
      e.preventDefault();
      e.stopPropagation();
      deleteById(id);
    }
  });

  document.querySelectorAll('.chip').forEach(c=>{
    c.addEventListener('click', ()=> {
      document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));
      c.classList.add('active');
      currentCategory = c.dataset.category;
      updateAll();
    });
  });

  searchBtn.addEventListener('click', ()=> { 
    currentQuery = searchInput.value; 
    updateAll(); 
  });
  clearSearchBtn.addEventListener('click', ()=> { 
    searchInput.value=''; 
    currentQuery=''; 
    updateAll(); 
  });
  searchInput.addEventListener('keyup', (e)=> { 
    if(e.key==='Enter'){ 
      currentQuery = searchInput.value; 
      updateAll(); 
    } 
  });

  document.getElementById('seeHeadlines').addEventListener('click', ()=> { 
    document.querySelector('.chip.active').click(); 
    window.scrollTo({ 
      top: document.getElementById('featured').offsetTop-80, 
      behavior:'smooth'
    }); 
  });
}

function openModal(mod){ 
  mod.setAttribute('aria-hidden','false'); 
  mod.style.display='flex'; 
}
function closeModal(mod){ 
  mod.setAttribute('aria-hidden','true'); 
  mod.style.display='none'; 
}

function updateAuthUI(){
  const session = loadSession();
  if(session){
   
    authArea.innerHTML = `<span class="muted" style="margin-right:8px">Hola, <strong>${escapeHtml(session.name)}</strong></span>
      <button id="btnLogout" class="btn outline">Cerrar sesión</button>`;
    document.getElementById('btnLogout').addEventListener('click', ()=> { 
      clearSession(); 
      updateAuthUI(); 
      updateAll(); 
      alert('👋 Has cerrado sesión'); 
    });
    btnCreate.style.display = 'inline-block';
  } else {
    
    authArea.innerHTML = `<button id="btnLogin" class="btn outline">Iniciar sesión</button>
      <button id="btnRegister" class="btn">Registrarse</button>`;
    document.getElementById('btnLogin').addEventListener('click', ()=> openModal(modalLogin));
    document.getElementById('btnRegister').addEventListener('click', ()=> openModal(modalRegister));
    btnCreate.style.display = 'none';
  }
}

function deleteById(id){
  const arr = loadNews();
  const n = arr.find(x=> x.id === id);
  
  if(!n) {
    alert('Noticia no encontrada');
    return;
  }
  
  const session = loadSession();
  const canDelete = (session && n.authorId && session.id === n.authorId) || (!n.authorId);
  
  if(!canDelete) {
    alert('❌ Solo el autor puede eliminar esta noticia');
    return;
  }
  
  if(!confirm(`¿Estás seguro de que quieres eliminar la noticia "${n.title}"?\n\nEsta acción no se puede deshacer.`)) {
    return;
  }
  
  const remaining = arr.filter(x=> x.id !== id);
  saveNews(remaining);
  updateAll();
  alert('✅ Noticia eliminada correctamente');
}

function openViewById(id){
  const arr = loadNews();
  const n = arr.find(x=> x.id === id);
  if(!n) return;
  
  modalView.dataset.id = n.id;
  viewTitle.textContent = n.title;
  viewMeta.textContent = `${n.category} • ${new Date(n.createdAt).toLocaleString()} • Autor: ${escapeHtml(n.authorName || '—')}`;
  
  if(n.image){ 
    viewImage.src = n.image; 
    viewImage.style.display='block'; 
    viewImage.alt = n.title 
  } else {
    viewImage.style.display='none';
  }
  
  viewBody.textContent = n.content;

  const session = loadSession();
  const canEdit = session && n.authorId && session.id === n.authorId;
  if(canEdit){
    viewEdit.style.display = 'inline-block';
    viewDelete.style.display = 'inline-block';
  } else {
    viewEdit.style.display = 'none';
    viewDelete.style.display = 'none';
  }

  openModal(modalView);
}

function updateAll(){
  const list = getFiltered();
  renderAll(list);
}

function init(){
  ensureSeed(); 
  applyUI(); 
  updateAuthUI(); 
  updateAll(); 
}

document.addEventListener('DOMContentLoaded', init);