const data=[
{id:1,n:"Website Company Profile",c:"Website",d:"Website profesional untuk memperkenalkan profil dan layanan usaha.",p:799000,o:999000,b:"TERLARIS",r:"4.9",s:120,ic:"▣",a:"a1",pop:1,detail:"5 halaman utama • desain responsif • formulir kontak • revisi 2 kali • estimasi 5–7 hari kerja."},
{id:2,n:"Website Toko Online",c:"Website",d:"Katalog produk dan halaman toko online untuk bisnismu.",p:1299000,o:1599000,b:"FAVORIT",r:"5.0",s:86,ic:"🛍",a:"a2",pop:2,detail:"Halaman katalog • detail produk • keranjang demo • tombol WhatsApp • dashboard sederhana • estimasi 7–14 hari."},
{id:3,n:"Landing Page Promosi",c:"Website",d:"Satu halaman fokus untuk promosi produk, acara, atau jasa.",p:399000,o:499000,b:"HEMAT",r:"4.8",s:97,ic:"▤",a:"a3",pop:3,detail:"1 halaman panjang • tombol CTA • formulir minat • tampilan mobile • revisi 2 kali • estimasi 3–5 hari."},
{id:4,n:"Desain Logo Brand",c:"Desain",d:"Identitas visual untuk usaha, komunitas, atau organisasi.",p:199000,o:249000,b:"PILIHAN",r:"4.9",s:150,ic:"✦",a:"a4",pop:4,detail:"2 konsep awal • file PNG dan JPG • revisi 2 kali • estimasi 2–3 hari."},
{id:5,n:"Paket Desain Feed Sosial Media",c:"Desain",d:"Konten visual seragam untuk Instagram dan media sosial.",p:149000,o:199000,b:"PAKET",r:"4.8",s:73,ic:"▧",a:"a5",pop:5,detail:"5 desain feed • ukuran standar sosial media • file JPG/PNG • 1 kali revisi."},
{id:6,n:"Desain Poster & Brosur",c:"Desain",d:"Materi promosi untuk produk, acara, atau kegiatan sekolah.",p:99000,o:129000,b:"MURAH",r:"4.7",s:64,ic:"▤",a:"a6",pop:6,detail:"1 desain poster/brosur • file JPG/PNG • siap dibagikan atau dicetak • 1 kali revisi."},
{id:7,n:"Paket Domain & Hosting",c:"Digital",d:"Bantuan pengadaan domain dan hosting untuk website.",p:350000,o:450000,b:"PRAKTIS",r:"4.8",s:42,ic:"◎",a:"a7",pop:7,detail:"Bantuan setup domain dan hosting paket awal. Ketersediaan nama domain dan biaya perpanjangan dikonfirmasi sebelum pembelian."},
{id:8,n:"Maintenance Website",c:"Digital",d:"Perawatan berkala agar website tetap terkelola.",p:250000,o:300000,b:"SUPPORT",r:"4.9",s:38,ic:"⚙",a:"a8",pop:8,detail:"Pemeriksaan dasar • update konten ringan • backup sesuai akses • laporan pekerjaan bulanan."}
];
let cart=JSON.parse(localStorage.getItem("weboraCart")||"[]"), favorites=JSON.parse(localStorage.getItem("weboraFav")||"[]"), category="Semua", onlyFav=false;
const rupiah=n=>"Rp"+n.toLocaleString("id-ID");
const toast=t=>{let el=document.getElementById("toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)};
function render(){
 let list=data.filter(x=>(category==="Semua"||x.c===category)&&(!onlyFav||favorites.includes(x.id)));
 let q=document.getElementById("search").value.toLowerCase().trim();if(q)list=list.filter(x=>(x.n+" "+x.c+" "+x.d).toLowerCase().includes(q));
 let sort=document.getElementById("sort").value;if(sort==="low")list.sort((a,b)=>a.p-b.p);else if(sort==="high")list.sort((a,b)=>b.p-a.p);else list.sort((a,b)=>a.pop-b.pop);
 document.getElementById("count").textContent=list.length+" layanan";
 document.getElementById("products").innerHTML=list.length?list.map(x=>`<article class="card"><div class="art ${x.a}"><span class="tag">${x.b}</span><button class="heart ${favorites.includes(x.id)?"liked":""}" data-fav="${x.id}">${favorites.includes(x.id)?"♥":"♡"}</button><div class="symbol">${x.ic}</div></div><div class="info"><div class="catlabel">${x.c}</div><h3>${x.n}</h3><div class="desc">${x.d}</div><div class="rating">★★★★★ <span>${x.r} · ${x.s} terjual</span></div><div class="prices"><b class="price">${rupiah(x.p)}</b><span class="old">${rupiah(x.o)}</span><span class="off">-${Math.round((1-x.p/x.o)*100)}%</span></div><div class="cardbuttons"><button class="detail" data-detail="${x.id}">Detail</button><button class="add" data-add="${x.id}">+ Keranjang</button></div></div></article>`).join(""):`<p class="empty">Belum ada layanan yang cocok. Coba kata kunci atau kategori lain.</p>`;
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>toggleFav(+b.dataset.fav));
 document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>add(+b.dataset.add));
 document.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>showDetail(+b.dataset.detail));
}
function toggleFav(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("weboraFav",JSON.stringify(favorites));render()}
function add(id){let item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();toast("Layanan ditambahkan ke keranjang")}
function saveCart(){localStorage.setItem("weboraCart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);renderCart()}
function renderCart(){
 let box=document.getElementById("cartItems");if(!cart.length){box.innerHTML='<div class="empty">🛒<br><br>Keranjangmu masih kosong.<br>Pilih layanan WEBORA untuk mulai memesan.</div>'}
 else box.innerHTML=cart.map(ci=>{let p=data.find(x=>x.id===ci.id);return `<div class="cartitem"><div class="thumb">${p.ic}</div><div><b>${p.n}</b><small>${rupiah(p.p)}</small><div class="qty"><button data-dec="${p.id}">−</button><span>${ci.qty}</span><button data-inc="${p.id}">+</button></div></div><b class="cartprice">${rupiah(p.p*ci.qty)}</b></div>`}).join("");
 let total=cart.reduce((s,ci)=>s+data.find(p=>p.id===ci.id).p*ci.qty,0);document.getElementById("total").textContent=rupiah(total);
 document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.dec,-1));document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.inc,1));
}
function changeQty(id,d){let it=cart.find(x=>x.id===id);it.qty+=d;if(it.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function openCart(){document.getElementById("drawer").classList.add("open");document.getElementById("shade").classList.add("show")}
function closeCart(){document.getElementById("drawer").classList.remove("open");document.getElementById("shade").classList.remove("show")}
function showDetail(id){let p=data.find(x=>x.id===id);alert(p.n+"\\n\\n"+p.detail+"\\n\\nHarga: "+rupiah(p.p)+"\\n\\nKlik + Keranjang untuk memesan.")}
function setCategory(c){category=c;onlyFav=false;document.querySelectorAll("[data-cat]").forEach(b=>b.classList.toggle("active",b.dataset.cat===c));document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.cat===c));render()}
document.querySelectorAll(".category,.filter").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.cat)));
document.getElementById("searchBtn").onclick=render;document.getElementById("search").addEventListener("keydown",e=>{if(e.key==="Enter")render()});document.getElementById("sort").onchange=render;
document.getElementById("favFilter").onclick=()=>{onlyFav=!onlyFav;category="Semua";render();document.getElementById("produk").scrollIntoView({behavior:"smooth"})};
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("shade").onclick=closeCart;
document.getElementById("checkout").onclick=()=>{if(!cart.length){toast("Keranjang masih kosong");return}let summary=cart.map(ci=>{let p=data.find(x=>x.id===ci.id);return `${p.n} × ${ci.qty} — ${rupiah(p.p*ci.qty)}`}).join("<br>");document.getElementById("summary").innerHTML=summary+"<hr><b>Total: "+rupiah(cart.reduce((s,ci)=>s+data.find(p=>p.id===ci.id).p*ci.qty,0))+"</b>";document.getElementById("modal").classList.add("show")};
document.getElementById("closeModal").onclick=()=>document.getElementById("modal").classList.remove("show");
document.getElementById("orderForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);let lines=cart.map(ci=>{let p=data.find(x=>x.id===ci.id);return `- ${p.n} x ${ci.qty}: ${rupiah(p.p*ci.qty)}`}).join("\\n");let total=cart.reduce((s,ci)=>s+data.find(p=>p.id===ci.id).p*ci.qty,0);let msg=`PESANAN WEBORA\\nNama: ${f.get("name")}\\nWhatsApp: ${f.get("phone")}\\nEmail: ${f.get("email")||"-"}\\nDetail: ${f.get("notes")||"-"}\\n\\n${lines}\\nTOTAL: ${rupiah(total)}\\n\\nMohon hubungi saya untuk konsultasi lanjutan.`;document.getElementById("summary").innerHTML="<b>Ringkasan berhasil dibuat.</b><br>Salin teks berikut untuk dikirim ke admin WEBORA:<br><textarea id='orderText' rows='8' style='width:100%;margin-top:8px;padding:8px;border:1px solid #ddd;border-radius:6px'>"+msg+"</textarea><button type='button' class='btn mainbtn full' id='copyOrder' style='margin-top:8px'>Salin ringkasan</button>";document.getElementById("copyOrder").onclick=()=>{navigator.clipboard.writeText(msg).then(()=>toast("Ringkasan disalin")).catch(()=>toast("Pilih dan salin teks secara manual"))};cart=[];saveCart();toast("Ringkasan pesanan berhasil dibuat");};
document.getElementById("newsForm").onsubmit=e=>{e.preventDefault();toast("Terima kasih! Email berhasil dicatat pada demo.");e.target.reset()};
render();saveCart();
