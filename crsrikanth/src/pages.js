// Every page of crsrikanth.com, built from content/*.json.
const fs = require('fs'), path = require('path');
const L = require('./lib.js'), ART = require('./art.js');
const { concert, spotlight, playlist, esc, tm, page, arrow, chip, kicker, phero, release, video, book, bookCover, milestone, verify, EXT } = L;
const C = n => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content', n + '.json'), 'utf8'));
const lit = C('literature'), music = C('music'), rec = C('recognition'), cat = C('catalogue'), vids = C('videos'), inn = C('innovations');

const section = (cls, id, inner, label) => `<section class="section ${cls}"${id ? ` id="${id}"` : ''}${label ? ` aria-labelledby="${label}"` : ''}>\n<div class="wrap">\n${inner}\n</div>\n</section>`;
const head = (k, h, id, lead = '', cls = '') => cls.includes('split')
  ? `<div class="head ${cls}" data-reveal><div>${kicker(k)}<h2 id="${id}" data-mt="18">${h}</h2></div>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`
  : `<div class="head ${cls}" data-reveal>${kicker(k)}<h2 id="${id}">${h}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const finale = (h, p, btns) => section('finale section--ink', '', `<div data-reveal><h2 id="finale-title">${h}</h2><p class="lead">${p}</p><div class="btn-row">${btns}</div></div>`, 'finale-title');
const featuredBooks = lit.books.filter(b => !b.earlier);

// ---------------- HOME ----------------
const home = page({ path: '/', title: 'CR Srikanth | Composer, Author, Innovator', desc: 'The creative world of CR Srikanth: orchestral and classical composition, VS Pop™ recordings, literary fiction, and CuTTI music technology.' }, `
<section class="hero" aria-labelledby="hero-title">
  <canvas data-lines="all" aria-hidden="true"></canvas>
  <div class="hero__veil"></div>
  <div class="wrap hero__in">
    <h1 class="hero__name" id="hero-title"><span>CR</span><span class="thin">Srikanth</span></h1>
    <ul class="hero__roles"><li>Composer</li><li>Author</li><li>Innovator</li></ul>
    <p class="hero__line">Where music, stories and technology <em>converge</em>.</p>
    <p class="hero__sub">A creative world spanning orchestral composition, contemporary sound, literary fiction and intelligent music-making tools.</p>
    <div class="btn-row">
      <a class="btn btn--gold" href="#worlds">Explore the creative world</a>
      <a class="btn btn--ghost" href="/innovations/">Discover the innovations</a>
    </div>
    ${rec.news && rec.news.length ? `<section class="news" aria-label="News"><p class="news__label">News</p><ul class="news__list">${rec.news.map(n => `<li>${n.text} ${n.url ? `<a href="${n.url}"${/^https?:/.test(n.url) ? ' target="_blank" rel="noopener"' : ''}>${n.cta || 'More'}${/^https?:/.test(n.url) ? EXT : ''}</a>` : ''}</li>`).join('')}</ul></section>` : ''}
  </div>
  <a class="hero__scroll" href="#intro">Scroll<i></i></a>
</section>

${section('section--slate', 'intro', `<div class="intro">
  <div data-reveal>${kicker('A world of music, words and ideas')}<p class="statement" data-mt="26">One creative mind. <em>Many forms</em> of expression.</p></div>
  <div class="intro__body" data-reveal>
    <p>CR Srikanth, also known as Ravi Chandra Srikanth Cherukupalli, is a composer, recording artist, fiction writer and creative-technology innovator.</p>
    <p>His work moves between classical composition and contemporary pop, between literary storytelling and the building of new tools for musical creation. From orchestral scores to published fiction, and from VS Pop™ to the CuTTI tools, it explores the different ways imagination can take form.</p>
    <p>${arrow('/about/', 'Read the biography')}</p>
  </div>
</div>`)}

${section('', 'worlds', `${head('Three creative worlds', 'Sound. Story. <em>Invention.</em>', 'worlds-title', '', 'head--center')}
<div class="worlds">
  <a class="world world--music" href="/music/" data-reveal><div class="world__art">${ART.music}</div><span class="world__label">Music</span><span class="world__title">Sound Without Boundaries</span><span class="world__text">Classical composition, orchestral expression, cinematic music and VS Pop™.</span><span class="arrow">Explore music${L.ARROW}</span></a>
  <a class="world world--words" href="/books/" data-reveal><div class="world__art">${ART.words}</div><span class="world__label">Literature</span><span class="world__title">Stories Beyond the Page</span><span class="world__text">Novels, a story collection and short fiction about memory, identity, family and time.</span><span class="arrow">Explore books &amp; stories${L.ARROW}</span></a>
  <a class="world world--tech" href="/innovations/" data-reveal><div class="world__art">${ART.tech}</div><span class="world__label">Innovation</span><span class="world__title">Technology for Musical Imagination</span><span class="world__text">CuTTI Studio, CuTTI Score and CuTTI Wave: a studio assistant that turns ideas and scores into sessions, a reader that turns printed music into editable scores, and a wavetable synth.</span><span class="arrow">Explore innovations${L.ARROW}</span></a>
</div>`, 'worlds-title')}

${section('section--ink', 'listen', `${head('Selected works · Music', 'A Composer’s Imagination. A <em>Producer’s</em> Sound.', 'listen-title', 'Contemporary VS Pop™ recordings and orchestral works, selected from a catalogue of original music.', 'head--split')}
<div class="spotlights">${music.latest.map(spotlight).join('')}</div>
<div class="releases" data-mt="60">${music.releases.filter(r => r.featured).slice(0, 4).map(release).join('')}</div>
<div class="videos" data-mt="60">${vids.filter(v => v.home).map(video).join('')}</div>
<div data-mt="60">${vids.filter(v => v.kind === 'concert').map(concert).join('')}</div>
<p data-mt="44">${arrow('/music/', 'All music')}</p>`, 'listen-title')}

${section('section--paper', 'read', `${head('Selected works · Literature', 'Stories of Memory, Place and the <em>Human Condition</em>.', 'read-title', 'Short fiction published by independent literary magazines, and books from imagined towns, theatres and inherited histories.', 'head--split')}
<div class="pubs">${lit.publications.map(p => `<article class="pub" data-reveal><p class="pub__outlet">${p.outlet}</p><h3 class="pub__title">${p.title}</h3><p class="pub__meta">${p.issue}</p>${p.honour ? `<p class="pub__honour">${p.honour}</p>` : ''}<p class="pub__text">${p.text}</p><div class="btn-row"><a class="btn btn--ink" href="${p.url}" target="_blank" rel="noopener">Read the story${EXT}</a></div></article>`).join('')}</div>
<div class="books" data-mt="70">${featuredBooks.slice(0, 3).map(book).join('')}</div>
<p data-mt="44">${arrow('/books/', 'All books &amp; stories')}</p>`, 'read-title')}

${section('section--slate', 'milestones', `${head('Selected milestones', 'Achievements You Can <em>Verify</em>.', 'ms-title', 'A few dated records, each with its original source.', 'head--split')}
<div class="timeline">${rec.milestones.filter(m => m.home).map(milestone).join('')}</div>
<p>${arrow('/recognition/', 'All recognition')}</p>`, 'ms-title')}

${finale('Music People Can Listen To. Stories People Can Read.', 'Scores to explore, innovations to discover, and a direct line for collaborations, commissions, literary correspondence and media.', `<a class="btn btn--gold" href="/contact/">Get in touch</a><a class="btn btn--ghost" href="/shop/">Visit the shop</a>`)}
`);

// ---------------- MUSIC ----------------
const platforms = music.platforms.map(p => chip(p.url, p.label)).join('');
const musicPage = page({ path: '/music/', title: 'Music | CR Srikanth: VS Pop™ and Classical Compositions', desc: 'VS Pop™ recordings and classical, orchestral and chamber compositions by CR Srikanth, with streaming links, videos and published scores.', og: 'og-music.jpg' }, `
${phero({ kicker: 'Music', title: 'A Composer’s Imagination. A <em>Producer’s</em> Sound.', lead: 'Two complementary identities: the contemporary songs of VS Pop™, and a classical catalogue of symphonies, quartets, fugues, piano and chamber works credited to Ravi Chandra Srikanth Cherukupalli.', variant: 'music', buttons: `<a class="btn btn--gold" href="#vs-pop">VS Pop™</a><a class="btn btn--ghost" href="#classical">Classical works</a>` })}

${section('section--ink', 'latest', `${head('New releases', 'Just Released.', 'latest-title', 'The newest classical and VS Pop™ recordings. Press play to listen here, or open them on your platform.')}
<div class="spotlights">${music.latest.map(spotlight).join('')}</div>`, 'latest-title')}

${section('', 'identities', `<div class="duo">
  <article class="duo__panel duo__panel--pop" data-reveal>${kicker('Contemporary')}<h3 data-mt="18">VS Pop<span class="tm">™</span>: Very Smooth Pop</h3><p>${music.vspop}</p><div class="btn-row"><a class="btn btn--gold" href="#vs-pop">Listen to VS Pop™</a></div></article>
  <article class="duo__panel duo__panel--classic" data-reveal>${kicker('Classical')}<h3 data-mt="18">Classical and Orchestral</h3><p>${music.classical}</p><div class="btn-row"><a class="btn btn--ghost" href="/music/compositions/">The full catalogue</a></div></article>
</div>`)}

${section('section--ink', 'vs-pop', `${head('VS Pop™ releases', 'Pop Songwriting with a <em>Cinematic</em> Heart.', 'vs-title', 'Selected releases with their original artwork. Each links to the official platforms.')}
<div class="releases">${music.releases.filter(r => r.kind === 'vspop').map(release).join('')}</div>
<p class="small muted" data-mt="34">Also on: </p><div class="btn-row" data-mt="12">${platforms}</div>`, 'vs-title')}

${section('', 'classical', `${head('Classical &amp; orchestral', 'Symphonies, Quartets, <em>Fugues</em> and Piano Works.', 'cl-title', 'Selected works, with recordings and published scores. Scores are freely available on IMSLP, the International Music Score Library Project.')}
${vids.filter(v => v.kind === 'concert').map(concert).join('')}
<div class="releases" data-mt="60">${music.classicalReleases.map(release).join('')}</div>
<div class="videos" data-mt="60">${vids.filter(v => v.kind === 'classical').map(video).join('')}</div>
<div class="note" data-mt="50"><strong>Published scores.</strong> ${music.imslpNote} <a class="link" href="https://imslp.org/wiki/Category:CR,_Srikanth" target="_blank" rel="noopener">Open the IMSLP catalogue${EXT}</a></div>
<p data-mt="34">${arrow('/music/compositions/', 'Browse the full classical catalogue')}</p>`, 'cl-title')}

${section('section--slate', 'streaming', `${head('Streaming &amp; playlists', 'A Global Digital <em>Music</em> Presence.', 'st-title', 'The catalogue is distributed worldwide. Start with a playlist, or follow the artist on the platform you use.')}
<div class="playlists">${music.playlists.map(playlist).join('')}</div>
<div class="btn-row" data-mt="40">${platforms}</div>
<p class="small muted" data-mt="28">${music.playlistNote}</p>`, 'st-title')}

${finale('Commission, License or Collaborate.', 'For film, games, concert works, sync licensing and recordings.', `<a class="btn btn--gold" href="/contact/?topic=music">Music enquiries</a>`)}
`);

const compositions = page({ path: '/music/compositions/', title: 'Classical Compositions | CR Srikanth', desc: 'The classical catalogue of CR Srikanth (Ravi Chandra Srikanth Cherukupalli): symphonies, waltzes, string quartets, nocturnes, sonatas, serenades, études, fugues and more, with IMSLP scores.', og: 'og-music.jpg' }, `
${phero({ kicker: 'Classical catalogue', title: 'Works by Opus.', lead: 'The composer’s own catalogue of classical, orchestral, chamber and piano works, followed by the scores published on IMSLP. The composer reports more than 250 original works in all; this page lists the catalogued opus works.', variant: 'music', crumbs: [['/music/', 'Music']], buttons: `<a class="btn btn--gold" href="https://imslp.org/wiki/Category:CR,_Srikanth" target="_blank" rel="noopener">Scores on IMSLP${EXT}</a>` })}
${section('', 'imslp', `${head('Published scores', 'On IMSLP', 'imslp-title', music.imslpNote)}
<div class="works">${music.imslp.map(w => `<div class="work"><span class="work__title">${esc(w.title)}</span><span class="work__meta">${esc(w.category || '')}</span><span class="work__links">${chip(w.url, 'Score on IMSLP')}</span></div>`).join('')}</div>`, 'imslp-title')}
${section('section--slate', 'catalogue', `${head('Composer’s catalogue', 'The Opus List', 'cat-title', 'As published by the composer. Recordings and scores are linked where they are publicly available.')}
${cat.groups.map(g => `<div class="opus" data-reveal><h3>${esc(g.group)} <small>${g.works.length} works</small></h3><ol>${g.works.map(w => `<li><span>${esc(w.title)}</span><span>${esc(w.opus)}</span></li>`).join('')}</ol></div>`).join('')}`, 'cat-title')}
`);

// ---------------- BOOKS ----------------
const books = page({ path: '/books/', title: 'Books & Stories | CR Srikanth, Author', desc: 'Literary fiction by CR Srikanth: stories in The Hamilton Stone Review and Half and One, the collection Tales from Bellavere and Lindenfeld, and novels.', og: 'og-books.jpg', ld: lit.books.map(b => ({ '@type': 'Book', '@id': `${L.SITE}/books/${b.slug}/#book`, name: b.title.replace(/&amp;/g, '&'), url: `${L.SITE}/books/${b.slug}/`, author: { '@id': L.SITE + '/#person' }, datePublished: b.date || String(b.year), ...(b.isbns ? { isbn: b.isbns[0].split(' ')[0] } : {}) })) }, `
${phero({ kicker: 'Literature &amp; fiction', title: 'Stories of Memory, Place and the <em>Human Condition</em>.', lead: 'Fiction about the emotional architecture of people’s lives: memory, family, identity, moral choices, history and the passage of time, moving through imagined towns, theatrical worlds and inherited histories.', variant: 'words', cls: 'phero--paper', buttons: `<a class="btn btn--gold" href="#published">Published stories</a><a class="btn btn--ghost" href="#books">Books</a>` })}

${section('section--paper', 'published', `${head('In literary magazines', 'Independently Published Fiction', 'pub-title', 'Stories selected and published by independent literary magazines, read in full at the original publication.')}
<div class="pubs">${lit.publications.map(p => `<article class="pub" data-reveal><p class="pub__outlet">${p.outlet}</p><h3 class="pub__title">${p.title}</h3><p class="pub__meta">${p.issue}${p.credit ? ' · ' + p.credit : ''}</p>${p.honour ? `<p class="pub__honour">${p.honour}</p>` : ''}<p class="pub__text">${p.text}</p><div class="btn-row"><a class="btn btn--ink" href="${p.url}" target="_blank" rel="noopener">Read the published story${EXT}</a>${p.issueUrl ? `<a class="btn btn--ghost btn--ghost-paper" href="${p.issueUrl}" target="_blank" rel="noopener">The issue${EXT}</a>` : ''}</div></article>`).join('')}</div>`, 'pub-title')}

${section('section--paper', 'books', `${head('Books &amp; collections', 'From Bellavere to <em>Belogradets</em>.', 'books-title', 'Novels, a novella and a story collection, published in 2026. Several share their towns and families, so the books can be read as one connected world.')}
<div class="books">${featuredBooks.map(book).join('')}</div>`, 'books-title')}

${section('section--paper', 'earlier', `<div class="grid grid--2"><div>${kicker('Earlier edition')}<h2 id="earlier-title" data-mt="18">The First Ten Tales</h2><p class="lead" data-mt="16">The collection first appeared in May 2026 as a ten-story paperback, before the expanded October 2026 edition.</p></div><div class="books books--one">${lit.books.filter(b => b.earlier).map(book).join('')}</div></div>`, 'earlier-title')}

${section('section--paper', 'where', `<div class="note note--paper"><strong>Where to buy.</strong> Availability differs from book to book and from country to country, so each book lists only the stores where it has been confirmed. Ebook editions are distributed to retailers through Draft2Digital. All buying links are gathered in the <a class="link" href="/shop/#books">Shop</a>.</div>`)}

${finale('Literary Correspondence.', 'For editors, publishers, translators, readers and literary events.', `<a class="btn btn--gold" href="/contact/?topic=literary">Write to the author</a>`)}
`);

// ---------------- INNOVATIONS ----------------
const featureList = items => `<div class="feature-list">${items.map(f => `<article class="feature${f.dev ? ' feature--dev' : ''}" data-reveal><h3>${f.title}</h3><p>${f.text}</p>${f.dev ? '<span class="feature__tag">In development</span>' : ''}</article>`).join('')}</div>`;
const statusLine = `<p class="status">${inn.status}</p>`;
const tmNote = `<p class="small muted" data-mt="40">${inn.trademarks}</p>`;
const innovations = page({ path: '/innovations/', title: 'Innovations | CuTTI Studio, Score and Wave by CR Srikanth', desc: 'CuTTI is a set of studio tools built by CR Srikanth for his own composing: CuTTI Studio, an assistant arranger for the DAW; CuTTI Score, which turns printed music into editable scores; and CuTTI Wave, a wavetable synth.', og: 'og-innovations.jpg' }, `
${phero({ kicker: 'Innovation in music creation', title: 'Where Technology Meets <em>Musical Imagination</em>.', lead: inn.intro, variant: 'tech', cls: 'phero--violet', buttons: `<a class="btn btn--violet" href="/innovations/cutti-studio/">CuTTI Studio</a><a class="btn btn--ghost" href="/innovations/cutti-score/">CuTTI Score</a><a class="btn btn--ghost" href="/innovations/cutti-wave/">CuTTI Wave</a>` })}
${section('tech', 'quote', `<blockquote class="quote" data-reveal>“${inn.quote}”<cite>CR Srikanth</cite></blockquote>`)}
${inn.updates && inn.updates.length ? section('section--slate', 'updates', `${head('Updates', 'What’s New in CuTTI', 'updates-title')}<div class="timeline">${inn.updates.map(L.milestone).join('')}</div>`, 'updates-title') : ''}
${section('tech section--ink', 'studio', `<div class="product"><div data-reveal>${kicker('CuTTI Studio')}<h2 data-mt="18">From a Prompt to a Musical Arrangement.</h2><p>${inn.studio.lead}</p><div class="btn-row"><a class="btn btn--violet" href="/innovations/cutti-studio/">Discover CuTTI Studio</a></div></div><figure class="product__visual" data-reveal>${ART.studioViz}<figcaption>Illustration of the idea, not a screenshot.</figcaption></figure></div>`)}
${section('tech', 'score', `<div class="product product--flip"><div data-reveal>${kicker('CuTTI Score')}<h2 data-mt="18">From Paper to an Editable, Playable Score.</h2><p>${inn.score.lead}</p><div class="btn-row"><a class="btn btn--violet" href="/innovations/cutti-score/">Explore CuTTI Score</a></div></div><figure class="product__visual" data-reveal>${ART.scoreViz}<figcaption>Illustration of the workflow, not a screenshot.</figcaption></figure></div>`)}
${section('tech section--ink', 'wave', `<div class="product"><div data-reveal>${kicker('CuTTI Wave · private beta')}<h2 data-mt="18">A Wavetable Synth Inside the DAW.</h2><p>${inn.wave.lead} ${inn.wave.intro.split('. ').slice(1, 2).join('. ')}.</p><div class="btn-row"><a class="btn btn--violet" href="/innovations/cutti-wave/">Discover CuTTI Wave</a></div></div><figure class="product__visual" data-reveal>${ART.waveViz}<figcaption>Illustration of a wavetable, not a screenshot.</figcaption></figure></div>`)}
${section('tech section--slate', 'principles', `${head('Principles', 'The Composer Stays in Charge.', 'pr-title')}<ol class="principles">${inn.principles.map(p => `<li>${p}</li>`).join('')}</ol><div data-mt="40">${statusLine}</div>${tmNote}`, 'pr-title')}
${finale('Try Them in Beta.', 'CuTTI Studio and CuTTI Score are in private beta: early access at a special beta price, by request. For conversations about the ideas behind them, research or collaboration, get in touch.', `<a class="btn btn--violet" href="/shop/#cutti">Beta access</a><a class="btn btn--ghost" href="/contact/?topic=technology">Technology enquiries</a>`)}
`);

const studio = page({ path: '/innovations/cutti-studio/', title: 'CuTTI Studio | Idea Generator and Assistant Arranger', desc: 'CuTTI Studio turns a plain-words brief or a score into a ready-to-work session in Logic Pro, Cubase, Nuendo or Digital Performer. A private tool by CR Srikanth, in active development.', og: 'og-innovations.jpg' }, `
${phero({ kicker: 'CuTTI Studio', title: 'From a Prompt to a <em>Musical Arrangement</em>.', lead: inn.studio.lead, variant: 'tech', cls: 'phero--violet', crumbs: [['/innovations/', 'Innovations']], buttons: `<a class="btn btn--violet" href="#what">What it does</a><a class="btn btn--ghost" href="#demo">See a session being built</a>` })}
${section('tech', 'prompt', `<div class="product"><div data-reveal>${kicker('The brief')}<h2 data-mt="18">Describe the Song. Or Hand Over a Score.</h2><p>${inn.studio.brief}</p><div class="prompt"><b>Example brief</b><br>${inn.studio.example}</div><p class="small muted" data-mt="14">Works in: ${inn.studio.daws}</p></div><figure class="product__visual" data-reveal>${ART.studioViz}<figcaption>Illustration of the idea, not a screenshot.</figcaption></figure></div>`)}
${section('tech section--ink', 'what', `${head('What it does', 'Takes On the Drudgery. Leaves the Music to <em>You</em>.', 'what-title')}${featureList(inn.studio.features)}`, 'what-title')}
${section('tech', 'demo', `<div class="product"><div data-reveal>${kicker('Demonstration')}<h2 data-mt="18">From a Score to a Mastered Song, Step by Step.</h2><p>${inn.studio.demo}</p>${statusLine}</div><figure class="product__visual" data-reveal><video controls playsinline preload="none" poster="/assets/img/cutti-studio-poster.webp" width="720" height="1280"><source src="/assets/video/cutti-studio-demo.mp4" type="video/mp4"><a href="/assets/video/cutti-studio-demo.mp4">Download the demonstration video</a></video><figcaption>Demonstration recording in Logic Pro and WaveLab, with sound. 90 seconds.</figcaption></figure></div>`)}
${section('tech section--slate', 'principles', `${head('Principles', 'Built Around the Composer.', 'pr-title')}<ol class="principles">${inn.principles.map(p => `<li>${p}</li>`).join('')}</ol>${tmNote}`, 'pr-title')}
${finale('Next: CuTTI Score.', 'A score corrected in CuTTI Score becomes a song in the DAW with one line.', `<a class="btn btn--violet" href="/innovations/cutti-score/">Explore CuTTI Score</a>`)}
`);

const score = page({ path: '/innovations/cutti-score/', title: 'CuTTI Score | From Paper to an Editable, Playable Score', desc: 'CuTTI Score is a desktop app that reads printed music from PDFs, scans and phone photos and turns it into scores to edit, play and export. A private tool by CR Srikanth, in active development.', og: 'og-innovations.jpg' }, `
${phero({ kicker: 'CuTTI Score', title: 'From Paper to an Editable, <em>Playable</em> Score.', lead: inn.score.lead, variant: 'tech', cls: 'phero--violet', crumbs: [['/innovations/', 'Innovations']], buttons: `<a class="btn btn--violet" href="#what">What it does</a><a class="btn btn--ghost" href="#workflows">Scan, photo, audio</a>` })}
${section('tech', 'workflows', `<div class="product"><div data-reveal>${kicker('Three ways in')}<h2 data-mt="18">Scan Score. Photo Score. <em>Audio Score</em>.</h2><p>${inn.score.workflows}</p></div><figure class="product__visual" data-reveal>${ART.scoreViz}<figcaption>Illustration of the workflow, not a screenshot.</figcaption></figure></div>`)}
${section('tech section--ink', 'what', `${head('What it does', 'Read, Review, Edit, Play, Export.', 'what-title')}${featureList(inn.score.features)}`, 'what-title')}
${section('tech section--slate', 'status', `<div class="grid grid--2"><div data-reveal>${kicker('Status')}<h2 data-mt="18">Private, and in Active Development.</h2><p class="lead" data-mt="18">${inn.score.statusText}</p></div><div data-reveal>${statusLine}${tmNote}</div></div>`)}
${finale('Next: CuTTI Studio.', 'From a corrected score to a full arrangement in the DAW.', `<a class="btn btn--violet" href="/innovations/cutti-studio/">Discover CuTTI Studio</a>`)}
`);

const waveShots = [['cutti-wave-sound.webp', 'The Sound page: two wavetable oscillators, sub and noise, two filters, the routing view and the voice settings, here on the Kick Bass Punch preset.'], ['cutti-wave-modulation.webp', 'The Modulation page: envelopes, ten LFOs, eight nameable macros and the 32-slot modulation matrix.']]
  .filter(([f]) => fs.existsSync(path.join(__dirname, '..', 'site', 'assets', 'img', f)));
const wave = page({ path: '/innovations/cutti-wave/', title: 'CuTTI Wave | A Wavetable Synth by CR Srikanth (Private Beta)', desc: 'CuTTI Wave is a native wavetable synth for Mac, built by CR Srikanth for his own composing, running as a plug-in in Cubase, Nuendo, Logic Pro and Digital Performer. Private beta.', og: 'og-innovations.jpg' }, `
${phero({ kicker: 'CuTTI Wave · private beta', title: 'A Wavetable Synth for the <em>Composer’s Own</em> DAW.', lead: inn.wave.lead, variant: 'tech', cls: 'phero--violet', crumbs: [['/innovations/', 'Innovations']], buttons: `<a class="btn btn--violet" href="#inside">What’s inside</a><a class="btn btn--ghost" href="#next">Coming next</a>` })}
${section('tech', 'about', `<div class="product"><div data-reveal>${kicker('Sound design, inside the song')}<h2 data-mt="18">Shape a Bass, a Pad or a Lead Without Leaving the Session.</h2><p>${inn.wave.intro}</p></div><figure class="product__visual" data-reveal>${ART.waveViz}<figcaption>Illustration of a wavetable, not a screenshot.</figcaption></figure></div>`)}
${waveShots.length ? section('tech section--ink', 'screens', `${head('The instrument', 'Inside CuTTI Wave', 'screens-title', 'Screens from the current beta.')}${waveShots.map(([f, cap]) => `<figure class="wave-shot" data-reveal><img src="/assets/img/${f}" alt="${esc(cap)}" loading="lazy" width="2000" height="1273"><figcaption>${esc(cap)}</figcaption></figure>`).join('')}`, 'screens-title') : ''}
${section('tech section--ink', 'inside', `${head('What’s inside', 'Oscillators, Filters, <em>Movement</em>, Effects.', 'inside-title')}${featureList(inn.wave.features)}`, 'inside-title')}
${section('tech', 'next', `<div class="grid grid--2"><div data-reveal>${kicker('Coming next')}<h2 id="next-title" data-mt="18">What the Beta Grows Into.</h2></div><ol class="principles" data-reveal>${inn.wave.next.map(n => `<li>${n}</li>`).join('')}</ol></div>`, 'next-title')}
${section('tech section--slate', 'status', `<div class="grid grid--2"><div data-reveal>${kicker('Status')}<h2 data-mt="18">Private Beta Now, Planned for Sale in 2027.</h2><p class="small" data-mt="14">Current version: ${inn.wave.version}.</p><p class="lead" data-mt="18">${inn.wave.statusText}</p><p class="small" data-mt="14">${inn.wave.requirements}</p></div><div data-reveal>${tmNote}<p class="small muted" data-mt="12">${inn.wave.trademarks}</p></div></div>`)}
${finale('Part of CuTTI.', 'CuTTI Studio builds the session, CuTTI Score reads the page, and CuTTI Wave shapes the sound.', `<a class="btn btn--violet" href="/innovations/">All of CuTTI</a><a class="btn btn--ghost" href="/contact/?topic=technology">Technology enquiries</a>`)}
`);

// ---------------- RECOGNITION ----------------
const recognition = page({ path: '/recognition/', title: 'Recognition | CR Srikanth', desc: 'Selected milestones for CR Srikanth: a guest-composer concert at the University of Rhode Island, chart placements, published fiction and published scores, each with its source.', og: 'og-home.jpg' }, `
${phero({ kicker: 'Recognition', title: 'Selected <em>Milestones</em>.', lead: 'A small number of meaningful records, each with a date, context and a link to the original source.', variant: 'music', buttons: `<a class="btn btn--gold" href="/recognition/radio-charts/">Radio &amp; charts archive</a><a class="btn btn--ghost" href="/recognition/press/">Press &amp; media</a>` })}
${rec.highlights ? section('', 'highlights', `${head('At a glance', rec.highlights.year + ' Highlights', 'highlights-title')}<div class="highlights">${rec.highlights.groups.map(g => `<div class="highlights__group" data-reveal><h3>${esc(g.title)}</h3><ul>${g.items.map(it => `<li>${tm(it.html)}${it.url ? ` ${it.url.startsWith('http') ? `<a href="${esc(it.url)}" target="_blank" rel="noopener">Source${EXT}</a>` : `<a href="${esc(it.url)}">More</a>`}` : ''}</li>`).join('')}</ul></div>`).join('')}</div>`, 'highlights-title') : ''}
${section('', 'timeline', `<h2 class="visually-hidden" id="timeline-title">Timeline</h2><div class="timeline">${rec.milestones.map(milestone).join('')}</div>`, 'timeline-title')}
${section('section--slate', 'archives', `<div class="grid grid--2">
  <a class="card card--link" href="/recognition/radio-charts/" data-reveal>${kicker('Archive')}<h3 data-mt="16">Radio &amp; Charts</h3><p>Station records, chart entries and radio-monitoring figures, each with its publisher, scope and date.</p><p data-mt="18"><span class="arrow">Open the archive${L.ARROW}</span></p></a>
  <a class="card card--link" href="/recognition/press/" data-reveal>${kicker('Archive')}<h3 data-mt="16">Press &amp; Media</h3><p>Music journalism, interviews, podcasts and literary publications, with original links.</p><p data-mt="18"><span class="arrow">Open the archive${L.ARROW}</span></p></a>
</div>`)}
`);

const tableRows = (rows, cols) => rows.map(r => `<tr>${cols.map(c => `<td>${c(r)}</td>`).join('')}</tr>`).join('');
const src = r => r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.source || 'Source')}${EXT}</a>` : esc(r.source || '—');
const radio = page({ path: '/recognition/radio-charts/', title: 'Radio & Charts Archive | CR Srikanth', desc: 'An evidence-based archive of chart entries, radio-station plays and radio-monitoring figures for CR Srikanth’s music, with publisher, scope and date for each record.', og: 'og-music.jpg' }, `
${phero({ kicker: 'Archive', title: 'Radio &amp; <em>Charts</em>.', lead: 'An archive of the records behind the music’s radio and chart presence. Each entry names its publisher and scope. Station-specific and independent charts are not national commercial charts, and figures from different tracking services overlap, so they are never added together.', variant: 'music', crumbs: [['/recognition/', 'Recognition']] })}
${section('', 'charts', `${head('Charts', 'Chart Entries', 'charts-title')}
<section class="table-wrap" tabindex="0" aria-label="Chart entries (scrollable table)"><table class="archive"><thead><tr><th scope="col">Chart (publisher, scope)</th><th scope="col">Track</th><th scope="col">Position</th><th scope="col">Date</th><th scope="col">Record</th></tr></thead><tbody>
${tableRows(rec.charts, [r => esc(r.chart), r => tm(esc(r.track)), r => esc(r.position), r => esc(r.date), r => `${src(r)}<br>${verify(r.verified)}`])}
</tbody></table></section>
${rec.charts.filter(c => c.record).map(c => `<article class="chart-record" id="${c.record.id}" data-reveal><h3>${tm(esc(c.record.title))}</h3><p>${tm(esc(c.record.text))}</p><p><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.record.cta)}${EXT}</a></p><figure class="chart-record__shot"><img src="/assets/img/${c.record.img}" width="${c.record.w}" height="${c.record.h}" alt="${esc(c.record.alt)}" loading="lazy" decoding="async"><figcaption><em>${esc(c.record.caption)}</em></figcaption></figure></article>`).join('')}`, 'charts-title')}
${section('section--slate', 'stations', `${head('Radio', 'Station Records', 'st-title', 'Airplay documented in Mediabase and NACC (Planetary Group) reports from April 2025, and in public station pages. The most prominent are listed first. Stations without a record are shown as artist-reported.')}
<div class="prominent">${rec.stations.filter(st => st.prominent).map(st => `<article class="metric" data-reveal><b>${esc(st.station)}</b><span>${esc(st.country)} · ${tm(esc(st.track))}</span><small>${esc(st.source)}</small></article>`).join('')}</div>
<section class="table-wrap" tabindex="0" aria-label="Station records (scrollable table)"><table class="archive"><thead><tr><th scope="col">Station</th><th scope="col">Country</th><th scope="col">Track</th><th scope="col">Record</th></tr></thead><tbody>
${tableRows(rec.stations, [r => esc(r.station), r => esc(r.country), r => tm(esc(r.track || '—')), r => `${src(r)}<br>${verify(r.verified, !!r.url)}`])}
</tbody></table></section>`, 'st-title')}
${section('', 'metrics', `${head('Figures', 'Radio Monitoring', 'm-title', 'Each figure comes from one report and covers its own period. They are not added together.')}
<div class="metric-row">${rec.metrics.map(m => `<div class="metric" data-reveal><b>${m.value}</b><span>${m.label}</span><small>${m.source}</small></div>`).join('')}</div>
<p class="note" data-mt="30"><strong>How to read these numbers.</strong> Mediabase tracks spins on monitored U.S. commercial stations; NACC reports cover college and community radio; WARM monitors international broadcasts. The reports behind the first three figures are held by the artist and can be shared on request. None of them is a national commercial chart position.</p>`, 'm-title')}
`);

const press = page({ path: '/recognition/press/', title: 'Press & Media | CR Srikanth', desc: 'Music journalism, interviews, podcasts and literary publications about and by CR Srikanth, with outlet, date and original links.', og: 'og-home.jpg' }, `
${phero({ kicker: 'Archive', title: 'Press &amp; <em>Media</em>.', lead: 'Music journalism, interviews, podcasts and literary publications. Each entry shows its outlet, type and date, with a link to the original.', variant: 'all', crumbs: [['/recognition/', 'Recognition']] })}
${rec.pressGroups.map((g, i) => section(i % 2 ? 'section--slate' : '', g.id, `${head(g.kicker, g.title, g.id + '-title', g.lead || '')}<div class="press">${g.items.map(p => `<article class="press__item" data-reveal><p class="press__outlet">${esc(p.outlet)}</p><div><h3 class="press__title">${tm(esc(p.title))}</h3><p class="press__meta">${esc([p.type, p.date].filter(Boolean).join(' · '))}</p></div><div class="press__go">${p.url ? arrow(p.url, /Podcast/.test(p.type || '') ? 'Listen' : 'Read', true) : '<span class="press__meta">Link to come</span>'}${(p.more || []).length ? `<div class="press__more">${p.more.map(l => chip(l.url, l.label)).join('')}</div>` : ''}</div></article>`).join('')}</div>`, g.id + '-title')).join('\n')}
`);

// ---------------- ABOUT ----------------
const about = page({ path: '/about/', title: 'About CR Srikanth | Composer, Author, Innovator', desc: 'Biography of CR Srikanth (Ravi Chandra Srikanth Cherukupalli): composer, recording artist, author of literary fiction and builder of music technology.', og: 'og-home.jpg' }, `
${phero({ kicker: 'About', title: 'One Creative Mind. <em>Many Forms</em> of Expression.', lead: 'Composer, recording artist, published author and music-technology innovator.', variant: 'all' })}
${section('', 'bio', `<div class="intro"><div data-reveal>${kicker('Biography')}<p class="statement" data-mt="26">Music, stories and technology as <em>one practice</em>, not three careers.</p></div><div class="prose" data-reveal>${rec.bio.map(p => `<p>${p}</p>`).join('')}</div></div>`)}
${section('section--slate', 'dimensions', `${head('Four dimensions', 'The Work, in Four Parts.', 'dim-title')}<div class="dimensions">${rec.dimensions.map((d, i) => `<article class="dimension" data-reveal><span class="dimension__n">0${i + 1}</span><h3>${d.title}</h3><p>${d.text}</p><p data-mt="18">${arrow(d.href, d.cta)}</p></article>`).join('')}</div>`, 'dim-title')}
${finale('Collaborate, Commission, Correspond.', 'Music collaborations, literary correspondence, technology conversations and media requests.', `<a class="btn btn--gold" href="/contact/">Get in touch</a>`)}
`);

// ---------------- SHOP ----------------
const isBuy = l => /Amazon|Books2Read/.test(l.label);
const shopBook = b => `<article class="shop-book" data-reveal>
  ${bookCover(b)}
  <div>
    <h3>${tm(b.title)}</h3>
    <p class="book__meta">${[b.form, b.formats].filter(Boolean).join(' · ')}</p>
    ${(b.links || []).some(isBuy) ? `<div class="btn-row shop-book__buy">${b.links.filter(isBuy).map(l => `<a class="btn btn--ink" href="${l.url}" target="_blank" rel="noopener">${l.label}${EXT}</a>`).join('')}</div>` : ''}
    <div class="links">${(b.links || []).filter(l => !isBuy(l)).map(l => chip(l.url, l.label)).join('')}</div>
  </div>
</article>`;
const shopRelease = r => `<article class="shop-rel" data-reveal><img src="/assets/art/${r.art}" alt="${esc(r.storeTitle || r.title)} artwork" loading="lazy" width="160" height="160"><div><h3>${tm(r.title)}</h3><p class="book__meta">${r.meta || [r.type, r.year].filter(Boolean).join(' · ')}</p><div class="links">${r.links.map(l => chip(l.url, l.label)).join('')}</div></div></article>`;
const shop = page({ path: '/shop/', title: 'Shop | Books, Music and CuTTI Beta | CR Srikanth', desc: 'Buy the books of CR Srikanth in ebook and paperback, stream the recordings, download the scores, and request early access to CuTTI Studio and CuTTI Score at the beta price.', og: 'og-shop.jpg' }, `
${phero({ kicker: 'Shop', title: 'Books, Music and <em>Studio Tools</em>.', lead: 'Everything of mine you can buy, stream or join: the books in ebook and paperback, the recordings on the major services, free scores, and early access to the CuTTI studio tools at a special beta price.', variant: 'all', buttons: `<a class="btn btn--gold" href="#books">Books</a><a class="btn btn--ghost" href="#music">Music</a><a class="btn btn--ghost" href="#cutti">CuTTI beta</a>` })}

${section('section--paper', 'books', `${head('Books', 'Buy the <em>Books</em>.', 'shop-books-title', 'Ebooks through Books2Read, Apple Books, Kobo and Booktopia; paperbacks through Booktopia and AbeBooks. Each book lists only the stores where it has been confirmed.')}
<div class="shop-books">${lit.books.map(shopBook).join('')}</div>
<div class="note note--paper" data-mt="40"><strong>How buying works.</strong> Books and music are sold by the stores linked here, at their own prices and in their own currencies; nothing is sold directly on this site, and no payment details are collected here. Availability differs from country to country.</div>`, 'shop-books-title')}

${section('section--ink', 'music', `${head('Music', 'Listen, Follow, <em>Download</em>.', 'shop-music-title', 'The recordings are on every major streaming service. The classical scores are free.')}
<div class="btn-row" data-reveal>${music.platforms.map(l => `<a class="btn ${l.label === 'Spotify' ? 'btn--gold' : 'btn--ghost'}" href="${l.url}" target="_blank" rel="noopener">${l.label}${EXT}</a>`).join('')}</div>
<div class="shop-rels" data-mt="40">${music.latest.map(shopRelease).join('')}${music.releases.filter(r => r.featured && !music.latest.some(l => l.title === r.title)).slice(0, 2).map(shopRelease).join('')}</div>
<div class="shop-scores" data-mt="40" data-reveal>${kicker('Scores')}<h3 data-mt="12">46 Scores, Free on IMSLP.</h3><p class="lead" data-mt="10">${music.imslpNote}</p><div class="btn-row" data-mt="18"><a class="btn btn--ghost" href="https://imslp.org/wiki/Category:CR,_Srikanth" target="_blank" rel="noopener">Download on IMSLP${EXT}</a><a class="btn btn--ghost" href="/music/compositions/">The works list</a></div></div>`, 'shop-music-title')}

${section('tech', 'cutti', `${head(inn.beta.kicker, inn.beta.title, 'shop-cutti-title', inn.beta.lead)}
<div class="grid grid--2">
  <article class="feature" data-reveal><h3>CuTTI Studio</h3><p>${inn.studio.lead}</p><span class="feature__tag">Private beta · special price</span></article>
  <article class="feature" data-reveal><h3>CuTTI Score</h3><p>${inn.score.lead}</p><span class="feature__tag">Private beta · special price</span></article>
</div>
<div class="beta" data-mt="40">
  <div data-reveal>${kicker('How it works')}<ol class="principles" data-mt="18">${inn.beta.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>
  <div data-reveal>${kicker('The beta price')}<p class="lead" data-mt="18">${inn.beta.price}</p><div class="btn-row" data-mt="24"><a class="btn btn--violet" href="/contact/?topic=cutti-beta">${inn.beta.cta}</a><a class="btn btn--ghost" href="/innovations/">About the tools</a></div><p class="small muted" data-mt="22">${inn.beta.note}</p></div>
</div>
${tmNote}`, 'shop-cutti-title')}

${finale('Questions Before You Buy?', 'About an edition, a store in your country, a score, or the CuTTI beta.', `<a class="btn btn--gold" href="/contact/">Ask</a>`)}
`);

// ---------------- CONTACT ----------------
const contact = page({ path: '/contact/', title: 'Contact | CR Srikanth', desc: 'Contact CR Srikanth for music collaborations and commissions, literary correspondence, technology conversations and media requests.', og: 'og-home.jpg' }, `
${phero({ kicker: 'Contact', title: 'Let’s <em>Talk</em>.', lead: 'For professional enquiries, music collaborations, literary correspondence, technology conversations and media requests. Every message is read personally.', variant: 'all' })}
${section('', 'write', `<div class="contact">
  <div data-reveal>${kicker('Reasons to write')}<ul class="reasons" data-mt="22">
    <li><b>Music</b><span>Commissions, collaborations, licensing and performances.</span></li>
    <li><b>Literature</b><span>Editors, publishers, translators and readers.</span></li>
    <li><b>Technology</b><span>Conversations about CuTTI and creative music technology.</span></li>
    <li><b>CuTTI beta</b><span>Early access to CuTTI Studio and CuTTI Score at the beta price. <a class="link" href="/shop/#cutti">How it works</a>.</span></li>
    <li><b>Media</b><span>Interviews, features and press requests.</span></li>
  </ul><p data-mt="28" class="muted">Or email <a class="link" href="mailto:crs.07@crsrikanth.com">crs.07@crsrikanth.com</a></p></div>
  <form class="form" data-form method="POST" action="/wp-admin/admin-post.php" data-reveal>
    <input type="hidden" name="action" value="crs_form">
    <div class="hp" aria-hidden="true"><label for="f-website">Leave empty</label><input type="text" id="f-website" name="_gotcha" tabindex="-1" autocomplete="off"></div>
    <div class="form__row">
      <div class="field"><label for="f-name">Name</label><input type="text" class="input" id="f-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="f-email">Email</label><input class="input" id="f-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="field"><label for="f-topic">Topic</label><select class="input" id="f-topic" name="topic"><option value="music">Music collaboration or commission</option><option value="literary">Literary correspondence</option><option value="technology">Technology enquiry</option><option value="cutti-beta">CuTTI beta access (special price)</option><option value="media">Media or interview request</option><option value="other">Something else</option></select></div>
    <div class="field"><label for="f-msg">Message</label><textarea class="input" id="f-msg" name="message" required></textarea></div>
    <button class="btn btn--gold" type="submit">Send message</button>
    <p class="form__msg" role="status" aria-live="polite"></p>
    <p class="form__fine">Your details are used only to reply to you. See the <a class="link" href="/privacy-policy/">privacy policy</a>.</p>
  </form>
</div>`)}
`);

const privacy = page({ path: '/privacy-policy/', title: 'Privacy Policy | CR Srikanth', desc: 'How crsrikanth.com handles personal information.', og: 'og-home.jpg' }, `
${phero({ kicker: 'Privacy', title: 'Privacy Policy', lead: 'Short, plain and complete.', variant: 'words' })}
${section('', 'policy', `<div class="prose">${rec.privacy.map(p => `<p>${p}</p>`).join('')}</div>`)}
`);

const notFound = page({ path: '/404.html', title: 'Page Not Found | CR Srikanth', desc: 'The page you asked for does not exist.', og: 'og-home.jpg' }, `
${phero({ kicker: '404', title: 'A Rest, Not the <em>End</em>.', lead: 'This page does not exist, or it has moved. The music, the books and the innovations are all still here.', variant: 'all', buttons: `<a class="btn btn--gold" href="/">Home</a><a class="btn btn--ghost" href="/music/">Music</a><a class="btn btn--ghost" href="/books/">Books &amp; Stories</a>` })}
`);


// ---------------- ONE PAGE PER BOOK ----------------
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = d => { const [y, m, day] = d.split('-').map(Number); return `${day} ${MONTHS[m - 1]} ${y}`; };
const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const isUniversal = l => /Books2Read/i.test(l.label);
function bookPage(b) {
  const url = `${L.SITE}/books/${b.slug}/`;
  const name = plain(b.title);
  const form = (b.form || 'Fiction').replace(/ · earlier edition/i, '');
  const long = `${name} | A ${form.toLowerCase()} by CR Srikanth`;
  const title = long.length <= 70 ? long : `${name} | CR Srikanth`;
  const tail = ` ${form.charAt(0).toUpperCase() + form.slice(1)} by CR Srikanth.`;
  const body = plain(b.synopsis);
  const desc = body.length + tail.length <= 158 ? body + tail : body.slice(0, 155 - tail.length).replace(/[\s,;:]+\S*$/, '') + '…' + tail;
  const links = b.links || [];
  const main = links.find(isUniversal) || links[0];
  const mainLabel = main ? (isUniversal(main) ? 'Get the ebook' : `Buy on ${main.label}`) : '';
  const cover = b.cover ? `${L.SITE}/assets/covers/${b.cover}` : '';
  const editions = (b.isbns || []).map(i => { const [isbn] = i.split(' '); return { '@type': 'Book', isbn, bookFormat: /paperback/i.test(i) ? 'https://schema.org/Paperback' : 'https://schema.org/EBook' }; });
  const ld = [
    { '@type': 'Book', '@id': url + '#book', name, url, author: { '@id': L.SITE + '/#person' }, inLanguage: 'en', genre: form, description: plain(b.synopsis), datePublished: b.date,
      ...(cover ? { image: cover } : {}), ...(editions.length === 1 ? { isbn: editions[0].isbn, bookFormat: editions[0].bookFormat } : {}), ...(editions.length > 1 ? { workExample: editions } : {}),
      ...(links.length ? { sameAs: links.map(l => l.url) } : {}) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: L.SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Books & Stories', item: L.SITE + '/books/' },
      { '@type': 'ListItem', position: 3, name, item: url }] }
  ];
  const others = lit.books.filter(o => o.slug !== b.slug && !o.earlier).slice(0, 6);
  const related = b.slug === 'tales-from-bellavere-and-lindenfeld' ? lit.books.find(o => o.slug === 'ten-tales-from-bellavere-and-lindelfeld')
    : b.slug === 'ten-tales-from-bellavere-and-lindelfeld' ? lit.books.find(o => o.slug === 'tales-from-bellavere-and-lindenfeld') : null;
  return page({ path: `/books/${b.slug}/`, title, desc, og: 'og-books.jpg', ogImage: cover, ogType: 'book', ld }, `
${phero({ kicker: esc(b.form || 'Fiction'), title: tm(b.title), lead: b.synopsis, variant: 'words', cls: 'phero--paper', crumbs: [['/books/', 'Books &amp; Stories']],
  buttons: `${main ? `<a class="btn btn--gold" href="${esc(main.url)}" target="_blank" rel="noopener">${mainLabel}${EXT}</a>` : ''}<a class="btn btn--ghost" href="#buy">All stores and formats</a>` })}

${section('section--paper', 'buy', `<div class="book-detail">
  <div class="book-detail__cover" data-reveal>${bookCover(b)}</div>
  <div data-reveal>${kicker('The book')}<h2 id="buy-title" data-mt="18">${tm(b.title)}</h2>
    <dl class="book-detail__facts">
      <dt>Author</dt><dd>CR Srikanth</dd>
      <dt>Form</dt><dd>${esc(b.form || 'Fiction')}</dd>
      ${b.date ? `<dt>Published</dt><dd>${longDate(b.date)}</dd>` : ''}
      ${b.formats ? `<dt>Formats</dt><dd>${b.formats}</dd>` : ''}
      ${(b.isbns || []).map(i => `<dt>ISBN</dt><dd>${i}</dd>`).join('')}
      ${b.edition ? `<dt>Edition</dt><dd>${b.edition}</dd>` : ''}
      ${b.note ? `<dt>Note</dt><dd>${b.note}</dd>` : ''}
    </dl>
    ${links.length ? `<h3 data-mt="30">Where to buy</h3><div class="btn-row" data-mt="14">${links.map(l => `<a class="btn ${l === main ? 'btn--ink' : 'btn--ghost btn--ghost-paper'}" href="${esc(l.url)}" target="_blank" rel="noopener">${l.label}${EXT}</a>`).join('')}</div>
    <p class="small" data-mt="16">Availability differs from country to country; each book lists only the stores where it has been confirmed.</p>` : ''}
  </div>
</div>`, 'buy-title')}

${related ? section('section--paper', 'edition', `<div class="note note--paper"><strong>${related.earlier ? 'The earlier edition.' : 'The expanded edition.'}</strong> ${related.earlier ? `The collection first appeared in May 2026 as a ten-story paperback, <a class="link" href="/books/${related.slug}/">${tm(related.title)}</a>.` : `In October 2026 these stories were expanded into <a class="link" href="/books/${related.slug}/">${tm(related.title)}</a>.`}</div>`) : ''}

${section('section--paper', 'more', `${head('More from CR Srikanth', 'Other Books', 'more-title', 'Several of the books share towns and families, so they can be read as one connected world.')}
<div class="shelf">${others.map(o => `<a class="shelf__item" href="/books/${o.slug}/" data-reveal>${bookCover(o)}<span class="shelf__title">${tm(o.title)}</span><span class="shelf__meta">${esc(o.form || '')}</span></a>`).join('')}</div>`, 'more-title')}

${finale('Literary Correspondence.', 'For editors, publishers, translators, readers and literary events.', `<a class="btn btn--gold" href="/contact/?topic=literary">Write to the author</a><a class="btn btn--ghost" href="/books/">All books and stories</a>`)}
`);
}
const bookPages = Object.fromEntries(lit.books.filter(b => b.slug).map(b => [`books/${b.slug}/index.html`, bookPage(b)]));

// ---------------- ONE PAGE PER SONG ----------------
const norm = t => plain(t).toLowerCase().replace(/\(vs pop™?\)/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const sameSong = (a, b) => { const x = norm(a), y = norm(b); return !!x && !!y && (x === y || ` ${x} `.includes(` ${y} `) || ` ${y} `.includes(` ${x} `)); };
const spotifyEmbed = r => { const l = (r.links || []).find(k => k.label === 'Spotify'); const m = l && l.url.match(/open\.spotify\.com\/(album|track|playlist)\/([A-Za-z0-9]+)/); return m ? `${m[1]}/${m[2]}` : ''; };
const songs = [...music.classicalReleases, ...music.releases].filter(r => r.slug);
function songFacts(r) {
  const facts = [];
  for (const c of rec.charts || []) if (c.verified !== false && c.url && sameSong(c.track, r.title)) facts.push({ text: `${c.position}, ${c.chart.split(' · ')[1] || c.chart}`, sub: c.date, url: c.url });
  for (const st of rec.stations || []) if ((st.verified || st.url) && String(st.track || '').split(/,| and /).some(t => sameSong(t, r.title))) facts.push({ text: `Radio: ${st.station}`, sub: [st.country, st.source].filter(Boolean).join(' · '), url: st.url || '' });
  for (const g of rec.pressGroups || []) for (const it of g.items || []) if (it.url && sameSong(it.title.replace(/^.*?[“‘]/, '').replace(/[”’].*$/, '').replace(/ [–-] VS Pop™/, ''), r.title)) facts.push({ text: `${it.outlet}: ${plain(it.title)}`, sub: [it.type, it.date].filter(Boolean).join(' · '), url: it.url });
  return facts;
}
function songPage(r) {
  const url = `${L.SITE}/music/${r.slug}/`;
  const name = plain(r.title);
  const isPop = r.kind === 'vspop';
  const kind = isPop ? 'VS Pop™ single' : 'Neo-classical single';
  const title = `${name} | ${kind} by CR Srikanth`.length <= 70 ? `${name} | ${kind} by CR Srikanth` : `${name} | CR Srikanth`;
  const when = r.date ? longDate(r.date) : r.year;
  const platforms = (r.links || []).map(l => l.label).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const desc = isPop
    ? `“${name}” is a VS Pop™ (Very Smooth Pop) single by CR Srikanth, released ${when}. Listen on ${platforms}.`
    : (() => { const b = plain((r.about || [])[0] || ''); const t = ` Listen on ${platforms}.`; return (b.length + t.length <= 158 ? b : b.slice(0, 150 - t.length).replace(/[\s,;:]+\S*$/, '') + '…') + t; })();
  const latest = (music.latest || []).find(x => x.slug === r.slug);
  const embed = (latest && latest.embed) || spotifyEmbed(r);
  const spotify = (r.links || []).find(l => l.label === 'Spotify');
  const vid = vids.find(v => sameSong(v.title, r.title));
  const facts = songFacts(r);
  const about = r.about || [music.vspop];
  const songFactsList = r.facts || { Type: kind, Released: when, 'Store title': plain(r.storeTitle || r.title), 'Listen on': platforms };
  const image = r.art ? `${L.SITE}/assets/art/${r.art}` : '';
  const ld = [
    { '@type': 'MusicRecording', '@id': url + '#recording', name, url, byArtist: { '@id': L.SITE + '/#person' }, ...(r.date ? { datePublished: r.date } : {}), genre: isPop ? 'Pop' : 'Neoclassical',
      description: plain(about.join(' ')), ...(image ? { image } : {}), sameAs: (r.links || []).map(l => l.url) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: L.SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Music', item: L.SITE + '/music/' },
      { '@type': 'ListItem', position: 3, name, item: url }] }
  ];
  const others = songs.filter(o => o.slug !== r.slug).slice(0, 6);
  return page({ path: `/music/${r.slug}/`, title, desc, og: 'og-music.jpg', ogImage: image, ogType: 'music.song', ld }, `
${phero({ kicker: kind, title: tm(r.title), lead: esc(r.lead || desc.replace(/ Listen on .*$/, '')), variant: 'music', crumbs: [['/music/', 'Music']],
  buttons: `${spotify ? `<a class="btn btn--gold" href="${esc(spotify.url)}" target="_blank" rel="noopener">Listen on Spotify${EXT}</a>` : ''}<a class="btn btn--ghost" href="#listen">Play here</a>` })}

${section('', 'listen', `<h2 class="visually-hidden" id="listen-title">Listen to ${tm(r.title)}</h2>${spotlight({ label: kind, title: r.title, credit: r.credit || 'CR Srikanth', meta: [r.type, when].filter(Boolean).join(' · '), art: r.art, embed, links: r.links, slug: r.slug, noPageLink: true })}`, 'listen-title')}

${section('section--slate', 'about', `<div class="grid grid--2"><div data-reveal>${kicker('About the song')}<h2 id="about-title" data-mt="18">${tm(r.title)}</h2></div><div class="prose" data-reveal>${about.map(p => `<p>${p}</p>`).join('')}
<dl class="book-detail__facts song-facts">${Object.entries(songFactsList).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div></div>`, 'about-title')}

${facts.length ? section('', 'recognition', `${head('Recognition', 'On Charts, Radio and in Print', 'rec-title', 'Each item links to its source.')}<ul class="song-rec">${facts.map(f => `<li data-reveal><b>${esc(f.text)}</b>${f.sub ? `<span>${esc(f.sub)}</span>` : ''}${f.url ? arrow(f.url, 'Source', true) : ''}</li>`).join('')}</ul>`, 'rec-title') : ''}

${vid ? section('section--ink', 'video', `${head('Video', 'Watch on YouTube', 'video-title')}<div class="videos videos--one">${video(vid)}</div>`, 'video-title') : ''}

${section('', 'more', `${head('More music', 'Other Releases', 'more-title')}<div class="shelf shelf--music">${others.map(o => `<a class="shelf__item" href="/music/${o.slug}/" data-reveal><img src="/assets/art/${o.art}" alt="Cover artwork for ${esc(o.storeTitle || o.title)}" loading="lazy" width="300" height="300"><span class="shelf__title">${tm(o.title)}</span><span class="shelf__meta">${esc(o.type || '')}</span></a>`).join('')}</div>
<p data-mt="30">${arrow('/music/', 'All music')}</p>`, 'more-title')}

${finale('Commission, License or Collaborate.', 'For film, games, concert works, sync licensing and recordings.', `<a class="btn btn--gold" href="/contact/?topic=music">Music enquiries</a>`)}
`);
}
const songPages = Object.fromEntries(songs.map(r => [`music/${r.slug}/index.html`, songPage(r)]));

module.exports = { 'index.html': home, 'music/index.html': musicPage, 'music/compositions/index.html': compositions, 'books/index.html': books, 'innovations/index.html': innovations, 'innovations/cutti-studio/index.html': studio, 'innovations/cutti-score/index.html': score, 'innovations/cutti-wave/index.html': wave, 'recognition/index.html': recognition, 'recognition/radio-charts/index.html': radio, 'recognition/press/index.html': press, 'shop/index.html': shop, 'about/index.html': about, 'contact/index.html': contact, 'privacy-policy/index.html': privacy, '404.html': notFound , ...bookPages, ...songPages };
