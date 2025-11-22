// bookmarks
const input = document.getElementById('bookmarkInput');
const addBtn = document.getElementById('addBookmarkBtn');
const list = document.getElementById('bookmarkList');

let bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
render();

addBtn.onclick = () => {
  if (!input.value.trim()) return;
  bookmarks.push(input.value.trim());
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  input.value='';
  render();
};

function render(){
  list.innerHTML='';
  bookmarks.forEach((url,i)=>{
    const li=document.createElement('li');
    const a=document.createElement('a');
    a.href=url; a.textContent=url;
    const del=document.createElement('button');
    del.textContent='X';
    del.className='delete';
    del.onclick=()=>{ bookmarks.splice(i,1);
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      render();
    };
    li.appendChild(a); li.appendChild(del);
    list.appendChild(li);
  });
}

// form
document.getElementById('saveBtn').onclick = () => {
  localStorage.setItem('username', document.getElementById('username').value);
  localStorage.setItem('password', document.getElementById('password').value);
};

window.onload = ()=>{
  document.getElementById('username').value = localStorage.getItem('username') || '';
  document.getElementById('password').value = localStorage.getItem('password') || '';
};

// products
importTpl();

async function importTpl(){
  const tpl = await fetch('template.hbs').then(r=>r.text());
  const container = document.getElementById('products');
  const data = [
    {name:'Apple', price:10, description:'Fresh'},
    {name:'Orange', price:12, description:'Citrus'},
    {name:'Milk', price:20, description:'Dairy'}
  ];

  const renderProducts = (arr)=>{
    container.innerHTML = arr.map(p=>{
      return `<ul class="product-list">
<li class="product-item">
<h2>${p.name}</h2>
<p class="price">Price: ${p.price}</p>
<p class="description">${p.description}</p>
</li></ul>`;
    }).join('');
  };

  renderProducts(data);

  document.getElementById('search').oninput = (e)=>{
    const q=e.target.value.toLowerCase();
    renderProducts(data.filter(p=>p.name.toLowerCase().includes(q)));
  };
}
