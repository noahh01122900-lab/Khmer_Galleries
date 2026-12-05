(function(){

function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
// draw a picture filling the box without stretching; crops the sides, or the bottom (faces are usually near the top)
function drawCover(g,im,x,y,w,h){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,r=Math.max(w/iw,h/ih),sw=w/r,sh=h/r;g.drawImage(im,(iw-sw)/2,(ih-sh)*.2,sw,sh,x,y,w,h)}
const PAL=[['#e8913c','#3b1f2b','#f8d58a'],['#0f5c55','#f6a5b6','#9cc47a'],['#274b7a','#f2c14e','#c8452f'],['#1c1a3a','#f4e3b1','#c9486a'],
 ['#b3262e','#f3ede0','#f2c14e'],['#5d7a3a','#f1d9a7','#e8913c'],['#7a3b3a','#f8d58a','#e46f8c'],['#2b4f6b','#f4b6a0','#f2e9d8']];
// a poster for each singer, drawn from their era: record, chapei, cassette or microphone
function paint(a,i){
 const[c,g]=mk(480,620),[bg,fg,ac]=PAL[i%PAL.length];
 const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 const O=(x,y,rx,ry,f,r)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,r||0,0,7);g.fill()};
 const P=(pts,f)=>{g.fillStyle=f;g.beginPath();pts.forEach((p,k)=>k?g.lineTo(...p):g.moveTo(...p));g.fill()};
 R(0,0,480,620,bg);
 // empty card: dashed frame with a big plus, waiting for a photo
 if((a.empty||a.blank)&&!a.image){R(0,0,480,620,'#ecebe6');g.strokeStyle='#9a9892';g.lineWidth=6;g.setLineDash([22,16]);g.strokeRect(40,40,400,540);g.setLineDash([]);R(225,210,30,160,'#9a9892');R(160,275,160,30,'#9a9892');return c}
 for(let k=0;k<30;k++)O((k*113+i*41)%480,(k*59+i*23)%620,2,2,fg+'55');
 if(a.era=='golden'){
  for(let k=0;k<24;k++){const t=k/24*6.283+i*.1;P([[240,290],[240+Math.cos(t)*800,290+Math.sin(t)*800],[240+Math.cos(t+.13)*800,290+Math.sin(t+.13)*800]],fg+'2a')}
  O(240,290,175,175,'#121214');g.strokeStyle='#2c2c30';g.lineWidth=2;for(let r=160;r>70;r-=12){g.beginPath();g.arc(240,290,r,0,7);g.stroke()}
  O(240,290,58,58,ac);O(240,290,9,9,'#121214');O(195,230,40,14,'#ffffff18',-.7);
  R(0,520,480,100,fg);for(let k=0;k<4;k++)R(40,540+k*16,400-k*70,5,bg)}
 else if(a.era=='classic'){
  O(340,150,82,82,ac);R(0,540,480,80,fg+'55');
  g.save();g.translate(170,460);g.rotate(.55);R(-12,-420,24,400,fg);for(let k=0;k<4;k++)R(-28,-400+k*30,56,8,fg);g.restore();
  O(170,460,92,78,fg,.55);O(170,460,26,26,bg)}
 else if(a.era=='nineties'){
  for(let k=0;k<6;k++)R(0,450+k*26,480,10,fg+'40');
  g.save();g.translate(240,300);g.rotate((i%3-1)*.08);
  R(-190,-125,380,250,fg);R(-160,-95,320,110,ac);R(-90,-55,180,40,'#14151c');O(-70,-35,32,32,bg);O(70,-35,32,32,bg);O(-70,-35,10,10,fg);O(70,-35,10,10,fg);
  P([[-110,125],[-90,60],[90,60],[110,125]],bg+'aa');O(-170,-105,6,6,bg);O(170,-105,6,6,bg);g.restore()}
 else{
  P([[240,0],[70,560],[410,560]],fg+'22');
  for(let k=0;k<16;k++){const h=50+((k*73+i*31)%200);R(14+k*29,620-h,20,h,ac+'cc')}
  O(240,195,58,72,fg);for(let k=0;k<8;k++)R(186,150+k*12,108,3,bg+'55');
  R(232,262,16,170,fg);R(188,428,104,14,fg)}
 return c;
}
// Singers added or edited in the page are kept in this browser (localStorage).
// edits: changes to singers from artworks.js, by English name. added: new singers.
const STORE='khmer-gallery-v1';
const saved=(()=>{try{return JSON.parse(localStorage.getItem(STORE))||{}}catch(e){return{}}})();
// removed: English names of singers from artworks.js that were deleted (Restore brings them back)
saved.edits=saved.edits||{};saved.added=saved.added||[];saved.removed=saved.removed||[];
saved.removed=saved.removed.filter(k=>ART.some(a=>a.t==k));   // only singers that still exist in artworks.js
// sessionStorage can be blocked (private mode, embedded previews): never let that stop the page
const ss={note(m){try{sessionStorage.setItem(STORE+'-note',m)}catch(e){}},takeNote(){try{const m=sessionStorage.getItem(STORE+'-note');sessionStorage.removeItem(STORE+'-note');return m}catch(e){return null}},get(){try{const v=sessionStorage.getItem(STORE+'-open');sessionStorage.removeItem(STORE+'-open');return v}catch(e){return null}},set(v){try{sessionStorage.setItem(STORE+'-open',v)}catch(e){}}};
const reopenKey=ss.get();
// language menus (top bar and welcome screen): the page is reloaded in the new language, on the same view
translatePage();
document.querySelectorAll('select.lang').forEach(sel=>sel.onchange=()=>{
 try{localStorage.setItem('khmer-gallery-lang',sel.value)}catch(e){}
 if(view!='welcome')ss.set(view=='gallery'?(focus?focus.art.key:''):'#'+(view=='list'?'list':view));
 stopScreenRec().then(()=>location.reload())});
const all=ART.filter(a=>!saved.removed.includes(a.t)).map(a=>({...a,key:a.t,builtIn:true})).concat(saved.added.map(a=>({...a})));
all.forEach(a=>{Object.assign(a,saved.edits[a.key]);if(a.photo){a.image=a.photo;delete a.credit}
 // cards can have no name yet (empty cards, uploaded photos): keep the real names for the form, show a placeholder
 a.rawT=a.t||'';a.rawKm=a.km||'';a.empty=!a.rawT&&!a.rawKm;
 if(a.empty){a.t='No name yet';a.km='មិនទាន់មានឈ្មោះ'}});
const art=all.map((a,i)=>({...a,canvas:paint(a,i)}));
const eraOf=a=>ERAS[a.era]||{en:'',km:''};
art.forEach(a=>{a.src=a.image||a.canvas.toDataURL('image/jpeg',.9)});
const $=s=>document.querySelector(s);
let view='gallery',focus=null,goTo=()=>{},has3d=true;
function show(v){if(v=='gallery'&&!has3d)v='list';view=v;$('#welcome').hidden=v!='welcome';document.querySelectorAll('header,#gl').forEach(x=>x.inert=v=='welcome');$('#list').hidden=v!='list';$('#info').hidden=v!='info';$('#videos').hidden=v!='videos';if(v=='videos')renderVideos();$('#walk').hidden=v!='gallery'||!!focus;$('#focus').hidden=v!='gallery'||!focus;$('.toggle').hidden=v=='welcome'||v=='info'||v=='videos'||(v=='gallery'&&!!focus);
 document.querySelectorAll('.toggle button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.view==v))}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
const el=(tag,props,...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
$('.grid').append(el('button',{className:'addcard',onclick:()=>openEditor()},t('addOne')));
// search ignores case, spaces and dashes: "sisamouth", "Sinn Si", "ស៊ីន", "golden" all match
const norm=s=>s.toLowerCase().replace(/[\s\-·.]+/g,'');
art.forEach(a=>{
 const pic=el('img',{src:a.src,alt:a.t});
 a.card=el('div',{className:'card'},
  el('button',{onclick:()=>selecting?pick1(a):goTo(a)},pic,el('b',{lang:'km'},a.km),el('br'),[a.t,eraLabel(eraOf(a))].filter(Boolean).join(' · ')),
  el('button',{className:'ed',onclick:()=>openEditor(a),ariaLabel:t('editAria',a.t||a.km)},t('editPhoto')),
  // tick circle: select this card for deleting (one or more), without pressing Select first
  el('button',{className:'tick',onclick:()=>{selecting=true;pick1(a)},ariaLabel:t('selectAria',a.t||a.km)}));
 a.q=norm([a.t,a.km,...Object.values(eraOf(a))].join(' '));
 $('.grid').append(a.card)});
let found=art;
function search(){
 const raw=$('#q').value.trim(),q=norm(raw);
 found=q?art.filter(a=>a.q.includes(q)):art;
 art.forEach(a=>a.card.hidden=!found.includes(a));
 $('.addcard').hidden=!!q;
 $('#count').textContent=q?t('countOf',found.length,art.length):t('count',art.length);
 $('#none').hidden=art.length?!q||found.length>0:false;
 $('#none p').textContent=art.length?t('notFound',raw):t(saved.removed.length?'emptyGalleryRestore':'emptyGallery');
 $('#addfound').textContent=t(art.length?'addThis':'addOne');
 if(typeof selUI=='function')selUI();
}
$('#q').oninput=search;
// Enter walks to the first match in the 3D gallery
$('#search').onsubmit=e=>{e.preventDefault();if(found.length&&$('#q').value.trim())goTo(found[0])};
$('#q').onkeydown=e=>{if(e.key=='Escape'&&$('#q').value){e.preventDefault();$('#q').value='';search()}};
$('#searchbtn').onclick=()=>{show('list');$('#q').focus();$('#q').select()};
$('#addfound').onclick=()=>{const v=$('#q').value.trim();openEditor();$(/[ក-៿]/.test(v)?'#edkm':'#edt').value=v};

// ---- Select, delete, restore ----
// Delete buttons ask for a second click instead of a pop-up (some browsers block pop-ups)
let armedBtn=null;
function disarm(){if(armedBtn){armedBtn.textContent=armedBtn.dataset.label;armedBtn=null}}
function twice(btn,label,fn){if(armedBtn!==btn){disarm();armedBtn=btn;btn.dataset.label=btn.textContent;btn.textContent=label;return}disarm();fn()}
let selecting=false;const picked=new Set();
// unticking the last card leaves select mode
function pick1(a){picked.has(a)?picked.delete(a):picked.add(a);if(!picked.size)selecting=false;selUI()}
function selUI(){
 disarm();
 $('#list').classList.toggle('selecting',selecting);
 $('#selbtn').textContent=t(selecting?'done':'select');$('#selbtn').hidden=!art.length;
 ['#selall','#seldel','#delall'].forEach(s=>$(s).hidden=!selecting);
 $('#selall').textContent=t(found.length&&found.every(a=>picked.has(a))?'selectNone':'selectAll');
 $('#seldel').disabled=!picked.size;$('#seldel').textContent=t('delSelected',picked.size);
 $('#delall').textContent=t('delAll',art.length);
 $('#selinfo').textContent=selecting?t('selInfoOn',picked.size):t('selInfoOff');
 $('#restore').hidden=selecting||!saved.removed.length;$('#restore').textContent=t('restore',saved.removed.length);
 art.forEach(a=>{a.card.classList.toggle('sel',picked.has(a));a.card.querySelector('.tick').setAttribute('aria-pressed',picked.has(a))});
}
// singers from artworks.js are hidden (and can be restored); added singers are removed for good
function del(list,back){
 persist(()=>list.forEach(a=>{
  if(a.builtIn){if(!saved.removed.includes(a.key))saved.removed.push(a.key)}
  else saved.added=saved.added.filter(x=>x.key!=a.key)}),back);
}
$('#selbtn').onclick=()=>{selecting=!selecting;picked.clear();selUI()};
$('#selall').onclick=()=>{const none=found.every(a=>picked.has(a));found.forEach(a=>none?picked.delete(a):picked.add(a));selUI()};
$('#seldel').onclick=()=>twice($('#seldel'),t('confirmDelN',picked.size),()=>del([...picked],'#list'));
$('#delall').onclick=()=>twice($('#delall'),t('confirmDelAll',art.length),()=>del(art,'#list'));
$('#restore').onclick=()=>persist(()=>{saved.removed=[]},'#list');
// ---- Empty cards, and uploading many photos at once ----
// Empty cards are named Picture 1, Picture 2, … (Khmer: រូបភាព ១, ២, …) and show a placeholder until they get a photo.
let nextId=Date.now();const newKey=()=>'u'+(nextId++);
const kmNum=n=>String(n).replace(/\d/g,d=>'០១២៣៤៥៦៧៨៩'[d]);
// next free picture number, continuing after the highest "Picture N" already in the gallery
function nextPicture(){let m=0;saved.added.forEach(a=>{const r=/^Picture (\d+)$/.exec(a.t||'');if(r)m=Math.max(m,+r[1])});return m+1}
const pictureCard=n=>({key:newKey(),t:'Picture '+n,km:'រូបភាព '+kmNum(n),era:'',blank:true});
$('#addempty').onclick=()=>{
 const n=Math.min(100,Math.max(1,Math.round(+$('#ncards').value)||1));
 persist(()=>{let p=nextPicture();for(let i=0;i<n;i++)saved.added.push(pictureCard(p++))},'#listend');
};
// load one photo and crop it to the card shape (it can be re-cropped later in Edit / photo)
function readPhoto(file){return new Promise(ok=>{
 const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{const[c,g]=mk(340,440),s=Math.max(340/im.width,440/im.height),w=im.width*s,h=im.height*s;
  g.fillStyle='#fff';g.fillRect(0,0,340,440);g.drawImage(im,(340-w)/2,(440-h)*.2,w,h);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};
 im.onerror=()=>{URL.revokeObjectURL(u);ok(null)};im.src=u})}
// Photos fill the empty cards (cards with no photo made by + Empty cards) in order; extra photos get new
// Picture N cards. Files are taken in name order (photo2 before photo10). Saved one by one, so if browser
// storage fills up the photos that fit are kept.
async function bulkUpload(files){
 files=[...files].filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|webp|gif|bmp|avif|hei[cf])$/i.test(f.name))
  .sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
 if(!files.length){$('#selinfo').textContent=t('noPhotos');return}
 show('list');
 const slots=saved.added.filter(a=>(a.blank||(!a.t&&!a.km))&&!a.photo);
 let pic=nextPicture(),done=0,heic=0,bad=0,full=false;
 for(let i=0;i<files.length;i++){
  $('#selinfo').textContent=t('loadingN',i+1,files.length);
  const f=files[i];if(/hei[cf]/i.test(f.type)||/\.hei[cf]$/i.test(f.name)){heic++;continue}
  const photo=await readPhoto(f);if(!photo){bad++;continue}
  const slot=slots.shift(),card=slot||pictureCard(pic++);
  if(!card.t&&!card.km){card.t='Picture '+pic;card.km='រូបភាព '+kmNum(pic);pic++}   // old unnamed empty cards
  card.photo=photo;if(!slot)saved.added.push(card);
  try{localStorage.setItem(STORE,JSON.stringify(saved));done++}
  catch(e){delete card.photo;if(!slot)saved.added.pop();full=true;break}
 }
 const notes=[t('added',done)];
 if(heic)notes.push(t('heicSkip',heic));
 if(bad)notes.push(t('badFiles',bad));
 if(full)notes.push(t('storageFullBulk'));
 if(!done){$('#selinfo').textContent=notes.slice(1).join(' ')||t('noneAdded');return}
 ss.note(notes.join(' '));ss.set('#listend');stopScreenRec().then(()=>location.reload());
}
$('#bulkfile').onchange=()=>{const fl=[...$('#bulkfile').files];$('#bulkfile').value='';bulkUpload(fl)};
// drop photos from the computer anywhere on the List
const lst=$('#list');
lst.ondragover=e=>{if([...e.dataTransfer.types].includes('Files')){e.preventDefault();lst.classList.add('dropping')}};
lst.ondragleave=e=>{if(!lst.contains(e.relatedTarget))lst.classList.remove('dropping')};
lst.ondrop=e=>{e.preventDefault();lst.classList.remove('dropping');if(e.dataTransfer.files.length)bulkUpload(e.dataTransfer.files)};
search();
// photo credits on the About page (required by the Creative Commons licences)
const credited=art.filter(a=>a.credit);
if(credited.length)$('#info>div').append(el('h2',{style:'margin-top:24px'},t('creditsH2')),
 el('ul',{className:'credits'},...credited.map(a=>el('li',{},(a.t||a.km)+': '+a.credit))),
 el('p',{},t('creditsP')));
[2,0,1].filter(i=>art[i]).forEach(i=>{const im=new Image();im.src=art[i].src;im.alt='';$('#frames').appendChild(im)});
let walkIn=()=>{},entered=false;
$('#enter').onclick=()=>{show(gl?'gallery':'list');if(!entered){entered=true;walkIn()}};
$('#home').onclick=()=>show('welcome');
$('#home').onkeydown=e=>{if(e.key=='Enter')show('welcome')};

// ---- Add / edit a singer ----
const dlg=$('#editor');let editing=null,newPhoto=null;
$('#edera').append(...Object.entries(ERAS).map(([k,v])=>el('option',{value:k},LANG=='km'?v.km:eraLabel(v)+' · '+v.km)));
const say=(t,ok)=>{$('#edmsg').textContent=t;$('#edmsg').className=ok?'ok':''};
// older browsers have no <dialog>: show it as a plain box instead
const openDlg=()=>{if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')};
const closeDlg=()=>{disarm();if(dlg.close)dlg.close();else dlg.removeAttribute('open')};
function setBusy(b){$('#edsave').disabled=$('#edurlbtn').disabled=b;$('#edsave').textContent=t(b?'loadingPhoto':'save')}
function openEditor(a){
 editing=a||null;newPhoto=null;disarm();setBusy(false);
 $('#edtitle').textContent=a?(a.empty?t('fillCard'):t('editTitle',a.t||a.km)):t('addTitle');
 $('#edt').value=a?a.rawT:'';$('#edkm').value=a?a.rawKm:'';$('#edera').value=a&&ERAS[a.era]?a.era:'today';
 $('#edpreview').src=a?a.src:'';$('#edpreview').hidden=!a;hideCrop();
 $('.pick span').textContent=t(a?'changePhoto':'choosePhoto');
 // a singer with a photo: load it into the crop frame so it can be re-cropped (saved only if moved or zoomed)
 if(a&&a.image){const im=new Image(),tok=cropTok;im.onload=()=>{if(tok==cropTok&&editing==a)startCrop(im,false)};im.src=a.src}
 $('#edfile').value='';$('#edfile').multiple=!a;$('#edurl').value='';say('');
 // a singer from artworks.js can be reset to how it was; an added one can be removed
 $('#edremove').hidden=!a;$('#edreset').hidden=!(a&&a.builtIn&&saved.edits[a.key]);$('#edagain').hidden=!!a;
 openDlg();
}
// ---- Crop: the photo sits in a card-shaped (17:22) frame; drag to move, wheel or slider to zoom ----
// The frame is 340×440 pixels: what it shows is exactly what is saved, small enough for browser storage.
const ccv=$('#cropcv'),cg=ccv.getContext('2d'),CW=340,CH=440;
let cim=null,cz=1,cx=0,cy=0,cropDirty=false,cropTok=0,cdrag=null;
const coverScale=()=>Math.max(CW/cim.width,CH/cim.height);
function cropDraw(){
 const s=coverScale()*cz,w=cim.width*s,h=cim.height*s;
 cx=Math.min(0,Math.max(CW-w,cx));cy=Math.min(0,Math.max(CH-h,cy));   // never show empty edges
 cg.fillStyle='#fff';cg.fillRect(0,0,CW,CH);cg.drawImage(cim,cx,cy,w,h);
}
// fresh: a newly chosen photo (always saved). Not fresh: the singer's current photo (saved only if changed)
function startCrop(im,fresh){
 cim=im;cz=1;$('#zoom').value=1;const s=coverScale();
 cx=(CW-im.width*s)/2;cy=(CH-im.height*s)*.2;cropDirty=fresh;if(fresh)newPhoto=null;
 cropDraw();$('#crop').hidden=false;$('#edpreview').hidden=true;
}
function hideCrop(){cropTok++;cim=null;cropDirty=false;$('#crop').hidden=true}
// zoom keeping the point under the mouse (or the centre) in place
function zoomTo(z,px=CW/2,py=CH/2){
 if(!cim)return;z=Math.min(4,Math.max(1,z));const k=z/cz;
 cx=px-(px-cx)*k;cy=py-(py-cy)*k;cz=z;$('#zoom').value=z;cropDirty=true;cropDraw();
}
$('#zoom').oninput=()=>zoomTo(+$('#zoom').value);
$('#cropfit').onclick=()=>{if(cim){startCrop(cim,true);cropDirty=true}};
const toFrame=e=>{const r=ccv.getBoundingClientRect(),k=CW/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k,k]};
ccv.onwheel=e=>{if(!cim)return;e.preventDefault();const[x,y]=toFrame(e);zoomTo(cz*Math.exp(-e.deltaY*.0015),x,y)};
ccv.onpointerdown=e=>{if(!cim)return;cdrag=[e.clientX,e.clientY];ccv.setPointerCapture(e.pointerId)};
ccv.onpointermove=e=>{if(!cdrag)return;const k=toFrame(e)[2];cx+=(e.clientX-cdrag[0])*k;cy+=(e.clientY-cdrag[1])*k;cdrag=[e.clientX,e.clientY];cropDirty=true;cropDraw()};
ccv.onpointerup=ccv.onpointercancel=()=>cdrag=null;
ccv.onkeydown=e=>{if(!cim)return;
 const m={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
 if(m){e.preventDefault();cx+=m[0];cy+=m[1];cropDirty=true;cropDraw()}
 else if(e.key=='+'||e.key=='='){e.preventDefault();zoomTo(cz*1.1)}
 else if(e.key=='-'){e.preventDefault();zoomTo(cz/1.1)}};
// the cropped photo, or null if the browser will not let the page read it (photo from a site that blocks it)
function cropResult(){try{return ccv.toDataURL('image/jpeg',.85)}catch(e){return null}}

$('#edfile').onchange=()=>{
 // several photos picked in the Add form: they all go to cards (Picture 1, 2, …) like Upload many photos
 if($('#edfile').files.length>1){const fl=[...$('#edfile').files];$('#edfile').value='';closeDlg();bulkUpload(fl);return}
 const f=$('#edfile').files[0];if(!f)return;
 if(/\.hei[cf]$/i.test(f.name)||/hei[cf]/i.test(f.type)){say(t('heic'));$('#edfile').value='';return}
 setBusy(true);say('');
 const im=new Image(),u=URL.createObjectURL(f);
 hideCrop();
 im.onload=()=>{startCrop(im,true);$('#edurl').value='';setBusy(false)};
 im.onerror=()=>{say(t('badFile'));URL.revokeObjectURL(u);$('#edfile').value='';setBusy(false)};
 im.src=u;
};
// a photo that cannot be cropped (from a site that blocks it): kept as a link and shown as it is
function usePhoto(src){hideCrop();newPhoto=src;$('#edpreview').src=src;$('#edpreview').hidden=false}
// Photo from a link. If the website shares its photos (CORS: Wikipedia, Imgur and many others) it is cropped and
// saved like an uploaded photo. If not, the browser only lets the page show it as a plain picture: it is kept as a
// link, shows in the List, and the 3D wall keeps the drawn poster. Resolves true when ready to save.
function loadUrl(){
 const url=$('#edurl').value.trim();
 if(!url)return Promise.resolve(true);
 if(!/^https?:\/\/\S+$/i.test(url)){say(t('needHttps'));return Promise.resolve(false)}
 setBusy(true);say('');
 const load=cors=>new Promise((ok,no)=>{const im=new Image();if(cors)im.crossOrigin='anonymous';im.onload=()=>ok(im);im.onerror=no;im.src=url});
 return load(true).then(im=>{startCrop(im,true);$('#edurl').value='';say(t('linkOk'),true);return true})
  .catch(()=>load(false).then(()=>{usePhoto(url);$('#edurl').value='';say(t('linkNoCors'));return false}))
  .catch(()=>{say(t('linkNone'));return false})
  .finally(()=>setBusy(false));
}
$('#edurlbtn').onclick=()=>loadUrl();
$('#edurl').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();loadUrl()}};
$('#edurl').onpaste=()=>setTimeout(loadUrl);
// error text goes in the form when it is open, otherwise next to the List buttons
const report=m=>dlg.open?say(m):($('#selinfo').textContent=m);
// key: which singer to walk to after the reload; '#list' opens the List, '#add' opens a new Add form
function persist(change,key){
 const before=JSON.stringify(saved);change();
 try{localStorage.setItem(STORE,JSON.stringify(saved))}
 catch(e){Object.assign(saved,JSON.parse(before));
  report(t(e&&e.name=='QuotaExceededError'?'storageFull':'storageBlocked'));return false}
 // rebuild the gallery with the change, then come back to this singer
 ss.set(key||'');stopScreenRec().then(()=>location.reload());return true;
}
$('#edform').onsubmit=async e=>{
 e.preventDefault();
 if($('#edsave').disabled)return;
 // a link typed but not loaded yet: load it first (stops if it fails or needs the user to read a note)
 if($('#edurl').value.trim()&&!(await loadUrl()))return;
 const d={t:$('#edt').value.trim(),km:$('#edkm').value.trim(),era:$('#edera').value};
 if(!d.t&&!d.km){say(t('needName'));return}
 // take the crop: always for a newly chosen photo, for the current photo only if it was moved or zoomed
 if(cim&&cropDirty){const r=cropResult();
  if(!r){say(t('cannotRecrop'));return}
  newPhoto=r}
 const key=editing?editing.key:'u'+Date.now(),again=e.submitter&&e.submitter.id=='edagain';
 persist(()=>{
  if(!editing)saved.added.push({key,...d,...(newPhoto&&{photo:newPhoto})});
  else{const t=editing.builtIn?(saved.edits[key]=saved.edits[key]||{}):saved.added.find(x=>x.key==key);Object.assign(t,d);if(newPhoto)t.photo=newPhoto}
 },again?'#add':key);
};
// Delete removes the singer; Reset (singers from artworks.js you changed) puts back the original name and photo
$('#edremove').onclick=()=>{const a=editing;if(a)twice($('#edremove'),t('confirmDel'),()=>del([a],view=='list'?'#list':''))};
$('#edreset').onclick=()=>{const a=editing;if(a)twice($('#edreset'),t('confirmReset'),()=>persist(()=>delete saved.edits[a.key],a.key))};
$('#edcancel').onclick=closeDlg;
$('#add').onclick=()=>openEditor();
$('#edit').onclick=()=>{if(focus)openEditor(focus.art)};

// ---- Videos: visitors record themselves with their camera (only after they press Record and allow it) ----
// Videos are kept in this browser (IndexedDB, which can hold large files); nothing is uploaded anywhere.
const vdb=(()=>{let p;
 const open=()=>p||(p=new Promise((ok,no)=>{const r=indexedDB.open('khmer-gallery',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('videos',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>{p=null;no(r.error)}}));
 const tx=(mode,fn)=>open().then(db=>new Promise((ok,no)=>{const t=db.transaction('videos',mode),r=fn(t.objectStore('videos'));
  t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)}));
 return{all:()=>tx('readonly',s=>s.getAll()),put:v=>tx('readwrite',s=>s.put(v)),del:id=>tx('readwrite',s=>s.delete(id))};
})();
const fmtTime=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const singerName=k=>{const a=art.find(x=>x.key==k);return a?[a.km,a.t].filter(Boolean).join(' · '):''};
const extOf=type=>/mp4/.test(type)?'mp4':/quicktime/.test(type)?'mov':'webm';
const safeName=s=>(s||'video').replace(/[\\/:*?"<>|]+/g,'-').trim().slice(0,60)||'video';
// recorded WebM files have no length stored, so browsers cannot seek them: this makes the player work it out
function fixDuration(v){v.addEventListener('loadedmetadata',()=>{if(v.duration===Infinity){v.currentTime=1e101;v.addEventListener('timeupdate',function f(){v.removeEventListener('timeupdate',f);v.currentTime=0})}})}
let vurls=[];
function renderVideos(){
 vurls.forEach(u=>URL.revokeObjectURL(u));vurls=[];
 vdb.all().then(list=>{
  list.sort((a,b)=>b.date-a.date);$('#vgrid').textContent='';$('#vnone').hidden=list.length>0;
  list.forEach(v=>{
   const u=URL.createObjectURL(v.blob);vurls.push(u);
   const vid=el('video',{src:u,controls:true,preload:'metadata',playsInline:true});fixDuration(vid);
   const del=el('button',{className:'pill del',type:'button'},t('del'));
   del.onclick=()=>twice(del,t('confirmDel'),()=>vdb.del(v.id).then(renderVideos));
   $('#vgrid').append(el('div',{className:'vcard'},vid,el('b',{},v.title),
    el('div',{className:'vmeta'},[v.singer&&singerName(v.singer),new Date(v.date).toLocaleDateString(LOCALES[LANG]),v.dur?fmtTime(v.dur):''].filter(Boolean).join(' · ')),
    el('div',{className:'vbtns'},el('a',{className:'pill',href:u,download:safeName(v.title)+'.'+extOf(v.type)},t('download')),del)));
  });
 }).catch(()=>{$('#vnone').hidden=false;$('#vnone').textContent=t('videosBlocked')});
}
function saveVideo(v){return vdb.put({id:'v'+Date.now(),date:Date.now(),...v}).then(()=>true,e=>{
 $('#vinfo').textContent=e&&t(e&&e.name=='QuotaExceededError'?'vidNoSpace':'vidBlocked');return false})}
// ---- Screen recording: only the screen picture (no camera, no microphone) ----
// The visitor presses Record screen, the browser asks which screen, window or tab to share, and recording starts.
// Stop (the red bar, or the browser's own "Stop sharing") ends it and the video goes straight into Videos.
let srec=null,sstream=null,schunks=[],sT0=0,sTimer=null,sDone=null;
const MAXREC=600;   // 10 minutes
const recording=()=>!!(srec&&srec.state=='recording');
const recType=()=>['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t))||'';
const vsay=t=>$('#vinfo').textContent=t;
function downloadBlob(blob,name){const u=URL.createObjectURL(blob),a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
async function startScreenRec(){
 if(recording())return;
 if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia||!window.MediaRecorder){
  vsay(t('recUnsupported'));return}
 try{sstream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30},audio:false})}
 catch(e){vsay(t(e.name=='NotAllowedError'?'recCancelled':'recFailed'));return}
 sstream.getAudioTracks().forEach(t=>{t.stop();sstream.removeTrack(t)});   // picture only
 schunks=[];
 try{srec=new MediaRecorder(sstream,recType()?{mimeType:recType()}:{})}
 catch(e){sstream.getTracks().forEach(t=>t.stop());vsay(t('recNoMR'));return}
 let done;sDone=new Promise(r=>done=r);
 srec.ondataavailable=e=>{if(e.data.size)schunks.push(e.data)};
 srec.onstop=async()=>{
  clearInterval(sTimer);$('#recbar').hidden=true;sstream.getTracks().forEach(t=>t.stop());
  const dur=(Date.now()-sT0)/1000,type=srec.mimeType||'video/webm';srec=null;
  if(schunks.length){
   const blob=new Blob(schunks,{type}),d=new Date();
   const title=t('recTitle',d.toLocaleDateString(LOCALES[LANG])+' '+d.toLocaleTimeString(LOCALES[LANG],{hour:'2-digit',minute:'2-digit'}));
   if(await saveVideo({title,blob,type,dur}))vsay(t('recSaved'));
   else{downloadBlob(blob,safeName(title)+'.'+extOf(type));vsay(t('recDownloaded'))}
   show('videos');
  }
  done();
 };
 sstream.getVideoTracks()[0].addEventListener('ended',stopScreenRec);   // browser's "Stop sharing" button
 srec.start(1000);sT0=Date.now();$('#rectime').textContent='REC 0:00';$('#recbar').hidden=false;vsay('');
 sTimer=setInterval(()=>{const s=(Date.now()-sT0)/1000;$('#rectime').textContent='REC '+fmtTime(s)+' / '+fmtTime(MAXREC);if(s>=MAXREC)stopScreenRec()},250);
}
// stops and resolves once the video is saved (also used before the page reloads after an edit)
function stopScreenRec(){if(recording())srec.stop();return sDone||Promise.resolve()}
$('#recbtn').onclick=startScreenRec;
$('#recstop').onclick=stopScreenRec;
addEventListener('beforeunload',e=>{if(recording()){e.preventDefault();e.returnValue=''}});

// no singers left: no 3D walls, the List shows how to add or restore
// the 3D room always opens, even with no cards: its walls are then just empty
const cv=$('#gl'),gl=cv.getContext('webgl2');
has3d=!!gl;cv.hidden=!gl;
// no cards at all: the room still opens, and the caption says how to fill it
if(!art.length){$('.caption div').textContent=t('emptyWalls');$('.caption h1').textContent=t('emptyWallsH');$('.caption button').textContent=t('emptyWallsBtn')}
show('welcome');
if(reopenKey!==null&&(!gl||reopenKey[0]=='#')){entered=true;show('list')}
if(reopenKey=='#listend')setTimeout(()=>$('#list').scrollTop=1e9,50);
{const m=ss.takeNote();if(m)$('#selinfo').textContent=m}
if(reopenKey=='#add'){openEditor();say(t('savedNext'),true)}
if(reopenKey=='#info'||reopenKey=='#videos')show(reopenKey.slice(1));
if(!gl)return;
const pr=gl.createProgram();
[[gl.VERTEX_SHADER,'attribute vec3 p;attribute vec2 t;uniform mat4 m;varying vec2 v;varying vec3 w;void main(){v=t;w=p;gl_Position=m*vec4(p,1.);}'],
 [gl.FRAGMENT_SHADER,'precision highp float;uniform sampler2D s;uniform bool fl;varying vec2 v;varying vec3 w;void main(){if(fl){float r=length(w.xz);float e=smoothstep(1.7,0.,min(r-9.,12.4-r));gl_FragColor=vec4(vec3(.13,.13,.15)+e*.12,1.);return;}gl_FragColor=texture2D(s,v);}']]
.forEach(([k,src])=>{const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));gl.attachShader(pr,s)});
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
const aP=gl.getAttribLocation(pr,'p'),aT=gl.getAttribLocation(pr,'t');gl.enableVertexAttribArray(aP);gl.enableVertexAttribArray(aT);
function buffer(d){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return{b,n:d.length/5}}
const H=4.4,PW=1.7,PH=2.2,PY=2.15;
function wallTex(a,wu){
 const px=170,[c,g]=mk(Math.round(wu*px),Math.round(H*px)),W=c.width,h=c.height,cx=W/2,cy=h-PY*px;
 g.fillStyle='#dddbd6';g.fillRect(0,0,W,h);
 g.save();g.translate(cx,cy);g.scale(1,1.45);const gr=g.createRadialGradient(0,0,60,0,0,Math.min(W/2,360));gr.addColorStop(0,'#fffdf4');gr.addColorStop(.55,'#f7f4ea');gr.addColorStop(1,'#dddbd600');g.fillStyle=gr;g.fillRect(-W,-h,W*2,h*2);g.restore();
 // nothing hangs here (no singers yet), or an empty card: plain wall, but the spot can still be clicked
 if(!a||((a.empty||a.blank)&&!a.image))return c;
 const x=cx-PW*px/2,y=cy-PH*px/2;g.shadowColor='#0005';g.shadowBlur=18;g.shadowOffsetY=10;drawCover(g,a.pic||a.canvas,x,y,PW*px,PH*px);g.shadowColor='transparent';
 const s=px/220,bw=PW*px*.86;g.fillStyle='#fff';g.fillRect(x,y+PH*px+24*s,bw,94*s);g.fillStyle='#222';
 const fit=(txt,size,fam,yy)=>{let f=size*s;do g.font=f--+'px '+fam;while(g.measureText(txt).width>bw-32*s&&f>8);g.fillText(txt,x+16*s,yy)};
 fit(a.km,28,"'Noto Serif Khmer',serif",y+PH*px+66*s);fit(a.t,22,"'Space Mono',monospace",y+PH*px+104*s);
 return c;
}
const panels=[],textures=new Map();
function ring(r,n,outer,offset){
 const step=6.2831853/n;
 for(let i=0;i<n;i++){
  const a0=i*step,idx=art.length?(i+offset)%art.length:-1,d=[],S=12;
  const pt=(u,v)=>{const a=outer?a0+u*step:a0+(1-u)*step;return[r*Math.cos(a),v*H,r*Math.sin(a),u,1-v]};
  for(let k=0;k<S;k++){const u=k/S,q=(k+1)/S;d.push(...pt(u,0),...pt(q,0),...pt(q,1),...pt(u,0),...pt(q,1),...pt(u,1))}
  const hw=PW/2/(r*step),q=[[-hw,PY-PH/2],[hw,PY-PH/2],[hw,PY+PH/2],[-hw,PY+PH/2]].map(([du,y])=>pt(.5+du,y/H).slice(0,3));
  const key=idx+(outer?'o':'i');if(!textures.has(key))textures.set(key,{art:art[idx]||null,wu:r*step,tex:gl.createTexture()});
  panels.push({mesh:buffer(d),art:art[idx],tex:textures.get(key).tex,quad:q,outer,r,a:a0+step/2,i,n});
 }
}
const RO=12.4,RI=9,RM=10.7;
// wall count follows the number of singers so each hangs once (50 → 30 outer + 20 inner).
// The rings hold at most 38 + 28; past 66 singers the rest are in the List view only.
const nO=Math.min(38,Math.max(12,Math.ceil(art.length*.6))),nI=Math.min(28,Math.max(8,art.length-nO));
ring(RO,nO,true,0);ring(RI,nI,false,nO%art.length);
// Photos from the images folder can only go on the 3D walls when the page is served (Live Server).
// Opened straight from disk the browser blocks them, so that wall keeps its drawn poster.
function upload(){textures.forEach(p=>{gl.bindTexture(gl.TEXTURE_2D,p.tex);
 try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,wallTex(p.art,p.wu))}
 catch(e){if(!p.art.pic)throw e;console.warn('Photo for '+p.art.t+' cannot go on the 3D wall (opened from disk, or a website that does not share its photos); showing the drawn poster.');p.art.pic=null;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,wallTex(p.art,p.wu))}gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)})}
upload();
if(document.fonts)Promise.all([document.fonts.load("18px 'Noto Serif Khmer'",'ក'),document.fonts.load("14px 'Space Mono'")]).then(upload,()=>{});
art.filter(a=>a.image).forEach(a=>{const im=new Image();im.onload=()=>{a.pic=im;upload()};im.src=a.image});
const floor=buffer([-14,0,-14,0,0, 14,0,-14,0,0, 14,0,14,0,0, -14,0,-14,0,0, 14,0,14,0,0, -14,0,14,0,0]);
let target=.3,M,drag=null,moved=0,last=0;
const cam={a:.3,r:RM,y:1.8,yaw:0};
const fov=asp=>(asp<1?92:66)*Math.PI/180;
function matrix(asp){
 const{a,r,y,yaw}=cam,e=[r*Math.cos(a),y,r*Math.sin(a)];
 const fw=[Math.sin(a),0,-Math.cos(a)],out=[Math.cos(a),0,Math.sin(a)];
 const f=fw.map((v,i)=>v*Math.cos(yaw)+out[i]*Math.sin(yaw)),s=[-f[2],0,f[0]];
 const t=1/Math.tan(fov(asp)/2),n=.1,F=60,A=(F+n)/(n-F),B=2*F*n/(n-F);
 const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],es=dot(e,s),ef=dot(e,f);
 const rows=[[s[0]*t/asp,0,s[2]*t/asp,-es*t/asp],[0,t,0,-y*t],[-f[0]*A,0,-f[2]*A,ef*A+B],[f[0],0,f[2],-ef]];
 return[0,1,2,3].flatMap(c=>rows.map(row=>row[c]));
}
// where the camera is heading: along the corridor, or square-on to a painting
function goal(asp){
 if(!focus)return{a:target,r:RM,y:1.8,yaw:0};
 const t=Math.tan(fov(asp)/2),d=Math.min(3,Math.max(1.9/t,1.05/(t*asp)));
 const turn=Math.atan2(Math.sin(focus.a-cam.a),Math.cos(focus.a-cam.a));
 return{a:cam.a+turn,r:focus.outer?focus.r-d:focus.r+d,y:1.65,yaw:focus.outer?Math.PI/2:-Math.PI/2};
}
function draw(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(aT,2,gl.FLOAT,false,20,12);gl.drawArrays(gl.TRIANGLES,0,m.n)}
function frame(now){
 const k=Math.min(devicePixelRatio||1,2),w=cv.clientWidth*k|0,h=cv.clientHeight*k|0;
 if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 const dt=Math.min((now-last)/1000,.1)||.016;last=now;
 const ease=matchMedia('(prefers-reduced-motion:reduce)').matches?1:1-Math.exp(-dt*4.5),to=goal(w/h);
 for(const k in cam)cam[k]+=(to[k]-cam[k])*ease;
 M=matrix(w/h);gl.viewport(0,0,w,h);gl.clearColor(.07,.08,.11,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix4fv(gl.getUniformLocation(pr,'m'),false,M);
 const fl=gl.getUniformLocation(pr,'fl');gl.uniform1i(fl,1);draw(floor);gl.uniform1i(fl,0);
 panels.forEach(p=>{gl.bindTexture(gl.TEXTURE_2D,p.tex);draw(p.mesh)});
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
function pick(x,y){
 let best=null,depth=1e9;
 panels.forEach(p=>{
  const q=p.quad.map(v=>{const c=[0,1,3].map(r=>M[r]*v[0]+M[4+r]*v[1]+M[8+r]*v[2]+M[12+r]);return{x:(c[0]/c[2]+1)/2*cv.clientWidth,y:(1-c[1]/c[2])/2*cv.clientHeight,w:c[2]}});
  if(!p.art||q.some(v=>v.w<.2))return;
  let inside=false;for(let i=0,j=3;i<4;j=i++){const a=q[i],b=q[j];if((a.y>y)!=(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside}
  const d=q.reduce((s,v)=>s+v.w,0)/4;if(inside&&d<depth){depth=d;best=p}
 });
 return best;
}
walkIn=()=>{cam.a=target+.9};
function look(p){focus=p;$('#focus h3').textContent=[p.art.km,p.art.t].filter(Boolean).join(' · ');$('#era').textContent=[...new Set([eraOf(p.art).km,eraLabel(eraOf(p.art))])].concat(p.art.credit?t('photoCredit',p.art.credit):'').filter(Boolean).join(' · ');show('gallery')}
function leave(){if(!focus)return;target=cam.a;focus=null;show('gallery')}
function step(d){const ring=panels.filter(p=>p.outer==focus.outer);look(ring[(focus.i+d+focus.n)%focus.n])}
goTo=a=>{if(!panels.some(p=>p.art==a))return show('list');const near=p=>Math.abs(Math.atan2(Math.sin(p.a-cam.a),Math.cos(p.a-cam.a)));look(panels.filter(p=>p.art==a).sort((p,q)=>near(p)-near(q))[0])};
$('#leave').onclick=leave;$('#next').onclick=()=>step(-1);$('#prev').onclick=()=>step(1);
// walking forward means the angle goes down
cv.onpointerdown=e=>{drag=e.clientX+e.clientY;moved=0;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag===null){cv.style.cursor=M&&pick(e.clientX,e.clientY)?'pointer':'';return}const n=e.clientX+e.clientY,d=n-drag;drag=n;moved+=Math.abs(d);if(moved>=6){leave();target+=d*.003}};
cv.onpointerup=e=>{if(drag!==null&&moved<6){const p=pick(e.clientX,e.clientY);if(p&&p!==focus)look(p);else leave()}drag=null};
cv.onpointercancel=()=>drag=null;
addEventListener('wheel',e=>{if(view!='gallery'||dlg.open)return;leave();target-=(e.deltaY+e.deltaX)*.0012},{passive:true});
$('#fwd').onclick=()=>target-=.35;$('#back').onclick=()=>target+=.35;
addEventListener('keydown',e=>{if(view!='gallery'||dlg.open)return;if(e.key=='Escape')return leave();
 const d=e.key=='ArrowRight'||e.key=='ArrowUp'?-1:e.key=='ArrowLeft'||e.key=='ArrowDown'?1:0;if(!d)return;if(focus)step(d);else target+=d*.2});
// just saved a change: skip the welcome screen and walk to that singer
if(reopenKey!==null&&reopenKey[0]!='#'){entered=true;show('gallery');const a=art.find(x=>x.key==reopenKey);if(a&&panels.some(p=>p.art==a))goTo(a)}
})();
