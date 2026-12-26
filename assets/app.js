{
const P = JSON.parse(document.getElementById('data').textContent);
const B = P.b, C = P.c, R = P.root;
const SP = B?.specialAccounts?.length || 0, ACC = [...(B?.specialAccounts || []), ...C.accounts];
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pd = s => { const [a,b,c] = s.split('-').map(Number); return new Date(a, b-1, c); };
const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const won = v => Number(v).toLocaleString('ko-KR');
const longDate = s => { const d = pd(s); return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`; };

/* ---------- 머리 그림 ---------- */
const candle = (x, y, h, col, lit) => {
  const hi = col === '#e07a98' ? '#f0a0b8' : col === '#f7f4ee' ? '#fff' : '#8466ad';
  return `<rect x="${x}" y="${y}" width="${col==='#f7f4ee'?28:26}" height="${h}" rx="3" fill="${col}"/><rect x="${x}" y="${y}" width="8" height="${h}" fill="${hi}"/>` +
    (lit ? `<path fill="url(#fl)" d="M${x+13} ${y-4}c-8-10-4-22 0-30 4 8 8 20 0 30z"/>` : `<line x1="${x+13}" y1="${y}" x2="${x+13}" y2="${y-10}" stroke="#333" stroke-width="2"/>`);
};
const wreath = (n, xmas) => `<svg viewBox="0 0 360 300" role="img" aria-label="대림절 화환, 초 ${n}개 켜짐">
<defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>
<ellipse cx="180" cy="250" rx="160" ry="34" fill="#1d4a50"/><ellipse cx="180" cy="240" rx="150" ry="36" fill="#3f7d4a"/><ellipse cx="180" cy="234" rx="118" ry="22" fill="#2f6f78"/>
<g fill="#5c9a5a"><circle cx="50" cy="236" r="16"/><circle cx="90" cy="258" r="18"/><circle cx="140" cy="268" r="18"/><circle cx="200" cy="268" r="18"/><circle cx="255" cy="260" r="18"/><circle cx="305" cy="240" r="16"/><circle cx="290" cy="218" r="12"/><circle cx="70" cy="216" r="12"/></g>
<g fill="#c4486b"><circle cx="110" cy="262" r="5"/><circle cx="230" cy="266" r="5"/><circle cx="285" cy="252" r="5"/><circle cx="62" cy="246" r="5"/></g>
${candle(166,96,140,'#f7f4ee',xmas)}${candle(62,150,92,'#6a4c93',n>=1)}${candle(118,132,114,'#6a4c93',n>=2)}${candle(216,132,114,'#e07a98',n>=3)}${candle(272,150,92,'#6a4c93',n>=4)}
</svg>`;
const hills = () => `<svg viewBox="0 0 360 300" role="img" aria-label="광교산 능선과 새싹">
<path d="M0 220 Q90 120 180 170 T360 140 V300 H0z" fill="#5c9a8f"/><path d="M0 250 Q120 180 220 220 T360 210 V300 H0z" fill="#24575e"/>
<path d="M180 250 V190" stroke="#e8f5e9" stroke-width="5" stroke-linecap="round"/>
<path d="M180 205 C150 200 140 175 150 160 C170 165 182 185 180 205z" fill="#a5d6a7"/><path d="M180 195 C205 188 220 165 212 150 C192 155 178 175 180 195z" fill="#c8e6c9"/>
<circle cx="285" cy="70" r="26" fill="#f6e7b0" opacity=".9"/></svg>`;
const star = () => `<svg viewBox="0 0 360 300" role="img" aria-label="밤하늘의 큰 별과 언덕 위의 양들">
<g fill="#fff" opacity=".8"><circle cx="40" cy="40" r="2"/><circle cx="320" cy="60" r="2.5"/><circle cx="70" cy="150" r="1.5"/><circle cx="300" cy="170" r="2"/><circle cx="110" cy="70" r="1.5"/></g>
<g stroke="#f2c664" stroke-width="3" stroke-linecap="round"><path d="M215 30v18M215 192v18M155 120h18M257 120h18M175 80l11 11M244 149l11 11M255 80l-11 11M186 149l-11 11"/></g>
<path d="M215 52 C221 100 232 112 268 120 C232 128 221 140 215 188 C209 140 198 128 162 120 C198 112 209 100 215 52z" fill="#f2c664"/>
<path d="M14 272 Q180 196 346 272 Z" fill="#f4f1ea"/>
<g fill="#fff"><ellipse cx="96" cy="236" rx="22" ry="14"/><circle cx="76" cy="232" r="8" fill="#2b2b2b"/><ellipse cx="150" cy="226" rx="26" ry="16"/><circle cx="174" cy="220" r="9" fill="#2b2b2b"/></g>
<g stroke="#2b2b2b" stroke-width="3"><path d="M88 248v10M104 248v10M140 240v12M158 240v12"/></g></svg>`;
const art = B => B.art?.type === 'star' ? star() : !B.art ? hills() : B.art.type === 'advent' ? wreath(B.art.week, false) : B.art.type === 'christmas' ? wreath(4, true) : hills();

/* ---------- 구역 ---------- */
const sec = (id, title, body, cls = '') => `<section class="band ${cls}" id="${id}"><div class="wrap"><h2>${esc(title)}</h2>${body}</div></section>`;

function issue() {
  const tabs = [...(B.special ? [['gift', B.special.tab || '특별헌금']] : []),['order','예배 순서'],...(B.program?.length ? [['program', B.programTab || '발표']] : []),['share','설교 나눔'],['news','광고'],['cal','일정'],['qt','주간 묵상'],['column', B.column?.label || '칼럼'],['book','추천도서'],['give','헌금'],['serve','섬김'],['info','교회 안내']]
    .filter(([id]) => ['give','info','serve','gift','program'].includes(id) ? true : id==='cal' ? B.events?.length : id==='share' ? B.share?.length : id==='book' ? B.book : id==='column' ? B.column : B[id]?.length);
  let h = `<nav class="tabs scroll" aria-label="주보 바로가기">${tabs.map(([i,t]) => `<a href="#${i}">${t}</a>`).join('')}<a href="${R}archive/">지난 주보</a></nav>`;
  if (!P.isLatest) h += `<div class="old">${esc(longDate(B.date))} 주보입니다. <a href="${R}">이번 주 주보 보기</a></div>`;

  h += `<section class="band hero${B.theme ? ' ' + esc(B.theme) : ''}"><div>
<div class="k">${[longDate(B.date), B.volume, [B.season, B.service].filter(Boolean).join(' ')].filter(Boolean).map(esc).join(' · ')}</div>
<h1>${esc(B.sermon.title)}</h1><div class="ref">${esc(B.sermon.ref)} · ${esc(B.sermon.preacher)}</div>
<div class="times">${(B.times||[]).map(t => `<span>${esc(t)}</span>`).join('')}</div>
${B.verse ? `<p class="verse">${esc(B.verse.text)} (${esc(B.verse.ref)})</p>` : ''}
</div>${art(B)}</section>`;

  if (B.special) { const x = B.special, i = ACC.findIndex(a => a[2] === x.account[2]);
    h += `<section class="band gift" id="gift"><div class="wrap"><div class="gk">${esc(x.kicker || '특별헌금')}</div><h2>${esc(x.title)}</h2>
<div class="gacc"><div><span>${esc(x.account[1])}</span><b>${esc(x.account[2])}</b><small>예금주 ${esc(C.accountHolder)}</small></div><button type="button" class="gcopy" data-i="${i}">계좌번호 복사</button></div>
${(x.paras||[]).map(p => `<p>${esc(p)}</p>`).join('')}${x.note ? `<p class="gn">${esc(x.note)}</p>` : ''}</div></section>`; }

  h += sec('order','예배 순서', `${B.leaders?.length ? `<div class="lead"><span>인도</span>${B.leaders.map(l => `<span>${esc(l)}</span>`).join('')}</div>` : ''}
<ol class="order">${B.order.map(o => `<li><b>${esc(o.name)}${o.stand ? ' <span class="stand">●</span>' : ''}</b><div>${esc(o.detail)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</div></li>`).join('')}</ol>
<p class="note"><span class="stand">●</span> 표시 순서에는 일어나 주시기 바랍니다. ${esc(C.offeringNote)}</p>`);

  if (B.program?.length) h += sec('program', B.programTitle || '발표 순서', `<div class="prog">${B.program.map(x => `<details><summary><b>${esc(x.dept)}</b><span>${(x.songs||[]).map(s => esc(s.title)).join(' · ')}</span></summary>${(x.songs||[]).map(s => `<div class="song"><h3>${esc(s.title)}</h3>${s.note ? `<small>${esc(s.note)}</small>` : ''}${s.lyrics ? `<pre class="lyr">${esc(s.lyrics)}</pre>` : ''}</div>`).join('')}</details>`).join('')}</div><p class="note">부서 이름을 누르면 곡 정보가 펼쳐집니다.</p>`, 'pale');

  if (B.share?.length) h += sec('share','주일 설교 나눔', `<ol>${B.share.map(q => `<li>${esc(q)}</li>`).join('')}</ol>`, 'pale qs');

  if (B.news?.length) h += sec('news','교회 소식 및 광고', `<div class="news">${B.news.map((n,i) => `<article><h3><span class="n">${i+1}</span>${esc(n.title)}</h3>${n.lines.map(l => `<p>${esc(l)}</p>`).join('')}${(n.links||[]).map(k => `<p><a class="nl" href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.text)}</a></p>`).join('')}</article>`).join('')}</div>`);

  if (B.events?.length) h += sec('cal', B.eventsTitle || '교회 행사', `<div class="tl">${B.events.map(e => {
    const ds = e.date.replace(/-/g,''), t = s => s.replace(':','') + '00';
    const ymd = d => `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
    let dates;
    if (e.start) dates = ds + 'T' + t(e.start) + '/' + ds + 'T' + t(e.end || e.start);
    else { const x = pd(e.endDate || e.date); x.setDate(x.getDate() + 1); dates = ds + '/' + ymd(x); }
    const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Asia/Seoul&text=' + encodeURIComponent(C.name + ' ' + e.title) +
      '&dates=' + dates + '&location=' + encodeURIComponent((C.name + ' ' + (e.place||'')).trim());
    return `<div class="${pd(e.endDate || e.date) < today ? 'past' : ''}"><span class="d">${esc(e.label)}</span><span>${esc(e.title)}${e.place ? ' · ' + esc(e.place) : ''}</span><a href="${url}" target="_blank" rel="noopener">캘린더에 추가</a></div>`;
  }).join('')}</div>`, 'dark');

  if (B.qt?.length) h += sec('qt', B.qt.some(q => q.read) ? '주간 묵상 및 성경읽기' : '주간 묵상', `<div class="qt${B.qt.some(q => q.read) ? '' : ' one'}">${B.qt.map(q => {
    const on = pd(q.date).getTime() === today.getTime(), d = pd(q.date);
    return `<div class="${on ? 'today' : ''}"><b>${esc(q.day)}<small>${d.getMonth()+1}/${d.getDate()}${on ? ' 오늘' : ''}</small></b><span><small>묵상</small>${esc(q.meditate)}</span>${q.read ? `<span><small>읽기</small>${esc(q.read)}</span>` : ''}${q.preacher ? `<span><small>새벽 설교</small>${esc(q.preacher)}</span>` : ''}</div>`;
  }).join('')}</div>${B.qtNote ? `<p class="note">${esc(B.qtNote)}</p>` : ''}`);

  if (B.column) { const k = B.column;
    h += sec('column', k.title, `<div class="letter">${k.paras.map(p => `<p>${esc(p)}</p>`).join('')}${k.author ? `<p class="sign">${esc(k.author)}</p>` : ''}</div>`); }

  if (B.book) { const k = B.book;
    h += sec('book', `이달의 추천도서 (${k.month})`, `<div class="bk"><div class="cover" aria-hidden="true"><b>${esc(k.title)}</b><span>${esc(k.author)}</span></div>
<div><div>${esc(k.author)} 지음 · ${esc(k.publisher)} · ${esc(k.price)}</div>${k.review ? `<blockquote>“${esc(k.review)}”</blockquote><div class="note" style="font-size:15px">${esc(k.reviewer)} 한 줄 평</div>` : ''}</div></div>
${k.essay ? `<details><summary>기고 · ${esc(k.essay.title)} (${esc(k.essay.author)})</summary>${k.essay.paras.map(p => `<p>${esc(p)}</p>`).join('')}</details>` : ''}`, 'pale'); }

  let give = `<p style="margin-top:-6px">예금주 <b>${esc(C.accountHolder)}</b> · ${esc(C.accountNote)}</p>
<div class="acc">${ACC.map(([n,b,a],i) => `<div class="${i < SP ? 'sp' : ''}"><span><b>${esc(n)}</b><small>${esc(b)} ${esc(a)}</small></span><button type="button" data-i="${i}">복사</button></div>`).join('')}</div>`;
  if (C.showStats && (B.offering || B.attendance)) give += `<div class="cols stats">
${B.offering ? `<div><h3>지난 주 헌금 (온라인 포함)</h3><div class="tot">${won(B.offering.total)}원</div><table><tbody>${B.offering.items.map(([n,v]) => `<tr><td>${esc(n)}</td><td class="r">${won(v)}</td></tr>`).join('')}</tbody></table>${B.offering.note ? `<p class="note">${esc(B.offering.note)}</p>` : ''}</div>` : ''}
${B.attendance ? `<div><h3>지난 주 예배 인원</h3><div class="tot">${esc(B.attendance.at(-1)[4])}명</div><table><thead><tr><th>부서</th><th class="r">남</th><th class="r">여</th><th class="r">온라인</th><th class="r">계</th></tr></thead><tbody>${B.attendance.map((r,i,a) => `<tr class="${i===a.length-1?'sum':''}">${r.map((c,j) => `<td class="${j?'r':''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
</div>`;
  h += sec('give','헌금 안내', give);

  const r = B.roster;
  h += sec('serve','섬김', `<div class="cols">
${r?.rows ? `<div><h3>주일 예배 봉사</h3><table><thead><tr><th>날짜</th><th>기도 및 봉헌 (1·2·3부)</th><th>청소</th><th>식당</th></tr></thead><tbody>${r.rows.map(x => `<tr><td>${esc(x.date)}</td><td>${x.people.map(esc).join(' · ')}</td><td>${esc(x.cleaning)}</td><td>${esc(x.kitchen)}</td></tr>`).join('')}</tbody></table></div>` : ''}
${r?.prayer ? `<div><h3>주일 예배 봉사</h3><table><thead><tr><th></th>${r.prayer.map(p => `<th>${esc(p[0])}</th>`).join('')}</tr></thead><tbody><tr><td>기도 및 봉헌</td>${r.prayer.map(p => `<td>${p.slice(1).map(esc).join('<br>')}</td>`).join('')}</tr></tbody></table>
<table style="margin-top:12px"><tbody>${r.cleaning ? `<tr><td>청소봉사</td><td>${esc(r.cleaning)}</td></tr>` : ''}${r.kitchen ? `<tr><td>식당봉사</td><td>${esc(r.kitchen)}</td></tr>` : ''}</tbody></table></div>` : ''}
<div class="staff"><h3>교회를 섬기는 분들</h3>${C.staff.map(([a,b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
</div><div class="chips">${C.communities.map(c => `<span>${esc(c)}</span>`).join('')}</div>`, 'pale');

  h += info();
  h += sec('more','지난 주보', `${arcList(6)}<a class="ln" href="${R}archive/">전체 목록 보기</a>${P.pdf ? `<br><a class="pdf" href="${esc(P.pdf)}">이번 호 인쇄본 PDF</a>` : ''}`, 'dark arc');
  return h;
}

function info() {
  const map = 'https://map.naver.com/p/search/' + encodeURIComponent(C.address);
  return sec('info','교회 안내', `<div class="cols">
<div class="wt"><h3>예배 및 기도회</h3>${C.worshipTimes.map(([a,b]) => `<div><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}${C.worshipNote ? `<p class="note">${esc(C.worshipNote)}</p>` : ''}</div>
<div class="ct"><h3>오시는 길 · 연락처</h3><p>${esc(C.address)}</p><p><a class="ln" href="${map}" target="_blank" rel="noopener">네이버 지도에서 보기</a></p>
<p>전화 ${esc(C.phone)} · 팩스 ${esc(C.fax)}</p><p>이메일 ${esc(C.email)}</p></div></div>`);
}

function arcList(limit) {
  const L = limit ? P.list.slice(0, limit) : P.list;
  let out = '', yr = '';
  for (const it of L) {
    const y = it.date.slice(0,4);
    if (!limit && y !== yr) { if (yr) out += '</ul>'; out += `<div class="yr">${y}년</div><ul>`; yr = y; }
    else if (limit && !out) out += '<ul>';
    const d = pd(it.date);
    out += `<li><a href="${R}${it.date}/"><b>${d.getMonth()+1}월 ${d.getDate()}일 · ${esc(it.season)}</b><span>${esc(it.title)} · ${esc(it.ref)}</span></a></li>`;
  }
  return out + (out ? '</ul>' : '');
}

function archive() {
  return `<section class="band arc"><div class="wrap"><h2>지난 주보</h2><p>매주 주보가 여기에 쌓입니다. 날짜를 누르면 그 주의 주보가 열립니다.</p>${arcList(0)}</div></section>` + info();
}

$('app').innerHTML = P.mode === 'archive' ? archive() : issue();
$('foot').innerHTML = `${esc(C.denomination)} ${esc(C.name)} · ${esc(C.motto)}<br>${esc(C.address)} · ${esc(C.phone)}`;

/* ---------- 동작 ---------- */
let tt;
const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 1800); };
document.addEventListener('click', async e => {
  const b = e.target.closest('.acc button, .gcopy'); if (!b) return;
  const [n, bk, a] = ACC[b.dataset.i];
  try { await navigator.clipboard.writeText(a); toast(`${n} 계좌(${bk})를 복사했습니다`); } catch (_) { toast(`${bk} ${a}`); }
});

const home = C.siteUrl || new URL(R, location.href).href;
let drawn = false;
$('qrBtn').addEventListener('click', () => {
  $('qrDlg').showModal();
  $('qrUrl').textContent = home;
  if (!drawn && window.QRCode) { new QRCode($('qrBox'), {text: home, width: 240, height: 240, correctLevel: QRCode.CorrectLevel.M}); drawn = true; }
  else if (!window.QRCode) $('qrBox').textContent = 'QR 도구를 불러오지 못했습니다';
});
$('qrClose').addEventListener('click', () => $('qrDlg').close());
}
