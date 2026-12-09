const categories = [
  ['all', 'すべて'], ['motion', '映像・モーション'], ['graphic', 'グラフィック'], ['cg', '3DCG'],
];

const works = [
  { title: 'TOKYOLIGHTS 2026', type: 'Projection Mapping', group: 'motion', image: 'projection', tint: 'blue', pages: [1, 4], year: 2026,
    description: '世界の言葉が交差する「対話」をテーマに、各国の言語を組み合わせたプロジェクションマッピングのチーム制作。',
    links: [['映像を見る', 'https://www.youtube.com/watch?v=hOfuYctrTOk']] },
  { title: '魅力再発見プロジェクト', type: 'Motion Graphics', group: 'motion', image: 'river', tint: 'mint', pages: [5, 10], year: 2026,
    description: 'リバーウォーク北九州の建築に込められた色の魅力を伝える、15秒のプロモーション映像。',
    links: [['映像を見る', 'https://youtu.be/IvDTP5TNJFs?si=utHQ-hXeC9-YWceo'], ['プロジェクト紹介', 'https://www3.nishitech.ac.jp/juken/challenge/archives/132']] },
  { title: 'ご当地めいすいくん', type: 'Character Design', group: 'graphic', image: 'character', tint: 'cream', pages: [11, 17], year: 2025,
    description: '門司港や小倉城など、北九州の風景や文化を取り入れた、選挙キャラクター「めいすいくん」のご当地デザイン。',
    links: [['北九州市公式サイト', 'https://www.city.kitakyushu.lg.jp/senkyo/12300276.html'], ['制作背景・インタビュー', 'https://www3.nishitech.ac.jp/juken/challenge/archives/81']] },
  { title: '大学60周年記念ロゴ', type: 'Logo Design', group: 'graphic', image: 'anniversary', tint: 'blue', pages: [18, 23], year: 2026,
    description: '西日本工業大学の歩みと未来を表現した開学60周年記念シンボルマーク。学内コンペティションで最優秀賞を受賞。',
    links: [['大学の紹介記事', 'https://www3.nishitech.ac.jp/news/archives/1833']] },
  { title: '学校ビジュアルデザイン', type: 'Visual Design', group: 'graphic', image: 'nursing', tint: 'pink', pages: [24, 27], year: 2025,
    description: 'おばせ看護学院の魅力を伝えるポスター。写真とイラストを組み合わせ、支え合う手のやさしさを描きました。',
    links: [['大学の紹介記事', 'https://www3.nishitech.ac.jp/news/archives/1761']] },
  { title: 'ミュージックビデオ「Loveit?」', type: 'Motion Graphics', group: 'motion', image: 'loveit', tint: 'pink', pages: [28, 30], year: 2026,
    description: '歌詞と楽曲の展開に合わせ、赤と黒のビジュアルとタイポグラフィで世界観を表現したミュージックビデオ。',
    links: [['映像を見る', 'https://www.youtube.com/watch?v=B4jJLZJ8YsI']] },
  { title: 'テキストアニメーション', type: 'Motion Graphics', group: 'motion', image: 'lyrics', tint: 'blue', pages: [31, 32], year: 2025,
    description: '楽曲の歌詞とBGMに合わせ、文字の動きや画面の切り替えを演出したリリックビデオ。',
    links: [['映像を見る', 'https://www.youtube.com/watch?v=_iGlWJQJo38']] },
  { title: '3DCG アニメーション', type: '3DCG Animation', group: 'cg', image: 'animation', tint: 'mint', pages: [33, 33], year: 2025,
    description: '身近な素材でできたピタゴラスイッチの仕掛けを、3DCGで再現したアニメーション。',
    links: [['映像を見る', 'https://www.youtube.com/watch?v=3CMU_CsxLcs']] },
  { title: '3DCG ビジュアル制作', type: '3DCG Visual Design', group: 'cg', image: 'pancakes', tint: 'cream', pages: [34, 36], year: 2025,
    description: 'コーラ缶とパンケーキを題材に、光沢や氷、シロップなどの質感とライティングを研究した静止画作品。',
    links: [] },
  { title: 'カジケンのオキテ', type: 'Typography', group: 'graphic', image: 'type', tint: 'mint', pages: [37, 38], year: 2026,
    description: '研究室の10個のルールを題材に、言葉の意味やイメージに合わせて文字の形やレイアウトをデザインしました。',
    links: [] },
];

const tablist = document.querySelector('.filters');
const panel = document.querySelector('#work-panel');
const grid = document.querySelector('.work-grid');
const count = document.querySelector('.work-count');
const dialog = document.querySelector('#project-dialog');
const tabButtons = categories.map(([id, label]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = `tab-${id}`;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', panel.id);
  button.textContent = label;
  button.addEventListener('click', () => selectCategory(id));
  tablist.append(button);
  return button;
});

function videoId(href) {
  const url = new URL(href);
  const id = url.hostname === 'youtu.be' ? url.pathname.slice(1)
    : url.hostname === 'www.youtube.com' ? url.searchParams.get('v') : '';
  return /^[\w-]{11}$/.test(id ?? '') ? id : '';
}

function externalLinks(work, inDialog = false) {
  return work.links.map(([label, href]) => {
    const id = label === '映像を見る' ? videoId(href) : '';
    if (id && !inDialog) {
      return `<button type="button" class="external video-link" data-work="${works.indexOf(work)}" data-play="${id}" aria-label="${work.title}の映像をサイト内で再生"><span class="play-icon" aria-hidden="true"></span>映像を見る</button>`;
    }
    const text = id ? 'YouTubeで開く' : label;
    return `<a class="external" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${work.title}：${text}（新しいタブ）">${text} <span aria-hidden="true">↗</span></a>`;
  }).join('');
}

function artwork(image, description) {
  return `<div class="artwork"><span class="image-fallback" hidden>作品画像を表示できません</span><img src="./assets/${image}.webp" alt="${description}"></div>`;
}

function enableImageFallback(root) {
  root.querySelectorAll('.artwork img').forEach((image) => {
    const fallback = () => {
      image.hidden = true;
      image.previousElementSibling.hidden = false;
    };
    image.addEventListener('error', fallback, { once: true });
    if (image.complete && !image.naturalWidth) fallback();
  });
}

function selectCategory(category) {
  tabButtons.forEach((button) => {
    const selected = button.id === `tab-${category}`;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${category}`);
  const visible = works.filter((work) => category === 'all' || work.group === category);
  count.textContent = `${String(visible.length).padStart(2, '0')} PROJECTS`;
  grid.innerHTML = visible.map((work) => `
    <article class="project">
      <button type="button" class="project-image ${work.tint}" data-work="${works.indexOf(work)}" aria-label="${work.title}の詳細を見る">
        ${artwork(work.image, '')}
        <span class="image-arrow" aria-hidden="true">↗</span>
      </button>
      <div class="project-body">
        <div class="project-meta"><span class="badge ${work.tint}">${work.type}</span><span>${work.year}</span></div>
        <h3><button type="button" class="title-button" data-work="${works.indexOf(work)}">${work.title}</button></h3>
        <p>${work.description}</p>
        ${work.links.length ? `<div class="project-links">${externalLinks(work)}</div>` : ''}
      </div>
    </article>`).join('');
  enableImageFallback(grid);
}

tablist.addEventListener('keydown', (event) => {
  const index = tabButtons.indexOf(event.target);
  if (index === -1) return;
  const last = tabButtons.length - 1;
  const next = { ArrowLeft: (index + last) % tabButtons.length, ArrowRight: (index + 1) % tabButtons.length, Home: 0, End: last }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  selectCategory(categories[next][0]);
  tabButtons[next].focus();
});

let opener;
grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-work]');
  if (!button) return;
  opener = button;
  const work = works[Number(button.dataset.work)];
  const source = work.links.find(([label]) => label === '映像を見る');
  const id = source ? videoId(source[1]) : '';
  const [start, end] = work.pages;
  let current = start;
  dialog.innerHTML = `
    <div class="dialog-content">
      <button class="close" type="button" aria-label="閉じる" autofocus>×</button>
      <p class="eyebrow">${work.type} · ${work.year}</p>
      <h2 id="project-title">${work.title}</h2><p>${work.description}</p>
      ${id ? `<div class="player">
        <button type="button" class="external video-link start-video"><span class="play-icon" aria-hidden="true"></span>サイト内で再生</button>
        <p class="player-note">再生できない場合は「YouTubeで開く」をご利用ください。</p>
      </div>` : ''}
      ${work.links.length ? `<div class="dialog-links" aria-label="PDF掲載のQRリンク">${externalLinks(work, true)}</div>` : ''}
      <div class="detail-controls">
        <button class="pager prev" type="button">← 前へ</button>
        <p class="page-count" role="status"></p>
        <button class="pager next" type="button">次へ →</button>
      </div>
      <div class="detail-page"></div>
    </div>`;
  const previous = dialog.querySelector('.prev');
  const next = dialog.querySelector('.next');
  const pageCount = dialog.querySelector('.page-count');
  const page = dialog.querySelector('.detail-page');
  function renderPage() {
    page.innerHTML = artwork(`page-${String(current).padStart(2, '0')}`, `${work.title}のポートフォリオ資料 ${current - start + 1}ページ目`);
    pageCount.textContent = `PDF資料 ${current - start + 1} / ${end - start + 1}`;
    previous.setAttribute('aria-disabled', String(current === start));
    next.setAttribute('aria-disabled', String(current === end));
    enableImageFallback(page);
  }
  previous.addEventListener('click', () => { if (current > start) { current -= 1; renderPage(); } });
  next.addEventListener('click', () => { if (current < end) { current += 1; renderPage(); } });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  renderPage();
  dialog.showModal();
  if (id) {
    const startVideo = dialog.querySelector('.start-video');
    const play = (focusPlayer = false) => {
      const frame = document.createElement('iframe');
      frame.title = `${work.title}のYouTubeプレーヤー`;
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      startVideo.replaceWith(frame);
      if (focusPlayer) frame.focus();
    };
    startVideo.addEventListener('click', () => play(true), { once: true });
    if (button.dataset.play) play();
  }
});

dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  dialog.querySelector('iframe')?.remove();
  opener?.focus();
});
selectCategory('all');
document.querySelector('[data-category="motion"]').addEventListener('click', () => {
  selectCategory('motion');
  document.querySelector('#tab-motion').focus({ preventScroll: true });
});
document.querySelector('.script-note').hidden = true;
