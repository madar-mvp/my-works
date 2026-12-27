// رقم التواصل: اكتبه بالصيغة الدولية بدون + مثل 9665XXXXXXXX
const PHONE = '966566586719';
const TIKTOK = 'madar.mvp';

const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const nf = n => Math.round(n).toLocaleString('en-US');
const iso = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

const contact = () => PHONE
  ? `<a href="https://wa.me/${PHONE}?text=${encodeURIComponent('السلام عليكم، شفت لوحات مدار وأبي لوحة لشغلي')}" style="display:inline-block;background:#25d366;color:#08331a;padding:10px 20px;border-radius:8px;margin-block:12px;text-decoration:none">راسلنا واتساب <bdi dir="ltr">${PHONE.replace(/^(966)(\d\d)(\d{3})(\d{4})$/, '+$1 $2 $3 $4')}</bdi></a>`
  : `راسلنا على تيك توك: <a href="https://www.tiktok.com/@${TIKTOK}"><bdi dir="ltr">@${TIKTOK}</bdi></a>`;

let S, B, back, timer;
const fresh = () => ({ day: iso(), ...B.seed() });
function toast(text, undo) {
  $('toast').hidden = false;
  $('toast').firstChild.textContent = text;
  $('undo').hidden = !undo;
  clearTimeout(timer);
  timer = setTimeout(() => $('toast').hidden = true, 5000);
}
function save() { try { localStorage.setItem(B.key, JSON.stringify(S)) } catch { } }
function act(text, change) { back = JSON.stringify(S); change(); save(); B.draw(); if (text) toast(text, true) }
async function copy(text, done) { try { await navigator.clipboard.writeText(text); toast(done) } catch { toast('تعذّر النسخ من هذا المتصفح') } }

function start(board) {
  B = board;
  document.body.insertAdjacentHTML('afterbegin', `<header class="top"><div class="w"><a href="index.html" class="br"><img src="icon.png" width="44" height="44" alt=""><span><b>مدار</b> | ${B.name}</span></a><button id="reset">إعادة البيانات</button></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer><div class="w"><h2>تبي لوحة مثلها لشغلك؟</h2><p>${contact()}</p><p><a href="index.html">شوف باقي اللوحات</a></p></div></footer><div id="toast" role="status" hidden><span></span><button id="undo">تراجع</button></div>`);
  try { S = JSON.parse(localStorage.getItem(B.key)) } catch { }
  if (!S || S.day !== iso()) S = fresh();
  $('reset').onclick = () => act('عادت البيانات التجريبية', () => S = fresh());
  $('undo').onclick = () => { if (back) { S = JSON.parse(back); back = null; save(); B.draw() } $('toast').hidden = true };
  B.draw();
}
