import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight, BookOpen, Bookmark, ChevronDown, Compass, Globe2, Heart, Layers3, LibraryBig, Plus, Search, Sparkles, X } from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/space-grotesk';
import { academicLevels, books, createUrl, detailUrl, linearProgramDemoId, subjects } from './data';
import type { AcademicLevel, Book, Subject } from './data';
import { BookArt, HeroArt } from './Art';
import './style.css';

type Page = 'community' | 'library';
type Tab = 'Created' | 'Saved' | 'Published';
type Collection = 'liked' | 'saved' | 'published';
type Collections = Record<Collection, string[]> & { publishedAt: Record<string, number> };

const sortOptions = {
  popular: 'Most liked',
  title: 'Title A–Z',
  published: 'Time published',
} as const;
type Sort = keyof typeof sortOptions;
const tabs: Tab[] = ['Created', 'Saved', 'Published'];
const storageKey = 'learnspace.collections.v2';
const previousStorageKey = 'learnspace.collections.v1';
const initial: Collections = { liked: [], saved: [], published: ['calculus-in-motion', linearProgramDemoId], publishedAt: {} };
function readCollections(): Collections {
  try {
    const current = localStorage.getItem(storageKey);
    const value = JSON.parse(current ?? localStorage.getItem(previousStorageKey) ?? 'null');
    if (!value) return initial;
    const validIds = (key: Collection) => Array.isArray(value[key]) ? value[key].filter((id: unknown) => typeof id === 'string') : initial[key];
    const publishedAt = Object.fromEntries(Object.entries(value.publishedAt ?? {}).filter(
      (entry): entry is [string, number] => typeof entry[1] === 'number' && Number.isFinite(entry[1]),
    ));
    const published = validIds('published');
    if (current === null && !published.includes(linearProgramDemoId)) published.push(linearProgramDemoId);
    return { liked: validIds('liked'), saved: validIds('saved'), published, publishedAt };
  } catch {
    return initial;
  }
}

function Sidebar({ page, home }: { page: Page; home: string }) {
  return <aside className="sidebar">
    <a className="brand" href={home + "#community"}><span className="brand-icon"><BookOpen size={22}/></span>LearnSpace<span className="brand-dot">.</span></a>
    <a className="create hard" href={createUrl}><Plus size={19}/>Create Textbook</a>
    <nav aria-label="Main navigation">
      <a href={home + "#community"} aria-current={page === 'community' ? 'page' : undefined}><Compass size={20}/> Community</a>
      <a href={home + "#library"} aria-current={page === 'library' ? 'page' : undefined}><LibraryBig size={20}/> My Library</a>
    </nav>
    <div className="profile"><span className="avatar">AM</span><span><strong>Alex Morgan</strong><small>Personal workspace</small></span></div>
  </aside>;
}

function Navbar({ page, query, setQuery }: { page: Page; query: string; setQuery: (query: string) => void }) {
  return <header className="topbar">
    <div className="breadcrumb">{page === 'community' ? <Compass size={19}/> : <LibraryBig size={19}/>} {page === 'community' ? 'Community' : 'My Library'}</div>
    {page === 'community' && <form className="search" role="search" onSubmit={event => event.preventDefault()}>
      <Search size={18} aria-hidden="true"/>
      <input aria-label="Search textbooks" placeholder="Search textbooks, topics, authors…" value={query} onChange={event => setQuery(event.target.value)}/>
      {query && <button type="button" className="icon-plain" aria-label="Clear search" onClick={() => setQuery('')}><X size={17}/></button>}
    </form>}
  </header>;
}

function toggleSelection<Option>(selected: Option[], option: Option) {
  return selected.includes(option) ? selected.filter(item => item !== option) : [...selected, option];
}

function SubjectFilter({ selected, onChange, levels, onLevelsChange, onFeatured }: {
  selected: Subject[];
  onChange: (subjects: Subject[]) => void;
  levels: AcademicLevel[];
  onLevelsChange: (levels: AcademicLevel[]) => void;
  onFeatured: () => void;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLFieldSetElement>(null);
  const [menuOffset, setMenuOffset] = useState<number | null>(null);
  const expanded = menuOffset !== null;

  useEffect(() => {
    if (!expanded) return;

    function dismissOutside(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && !trigger.current?.contains(target) && !menu.current?.contains(target)) {
        setMenuOffset(null);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOffset(null);
        trigger.current?.focus();
      }
    }

    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [expanded]);

  function toggleLevels(button: HTMLButtonElement, keyboard: boolean) {
    if (expanded) {
      setMenuOffset(null);
      return;
    }

    const left = button.getBoundingClientRect().left - (bar.current?.getBoundingClientRect().left ?? 0);
    setMenuOffset(Math.max(0, left));
    if (keyboard) requestAnimationFrame(() => menu.current?.querySelector('input')?.focus());
  }

  return <div className="community-filter-bar" ref={bar}>
    <div className="filters community-filter-scroll" role="group" aria-label="Textbook filters" onScroll={() => setMenuOffset(null)}>
      <button type="button" aria-pressed={selected.length === 0} onClick={onFeatured}>Featured</button>
      <button type="button" ref={trigger} className="academic-trigger" aria-expanded={expanded}
        aria-controls="academic-level-filters"
        onClick={event => toggleLevels(event.currentTarget, event.detail === 0)}>
        Academic Level
        {levels.length > 0 && <span className="level-count">{levels.length}</span>}
        <ChevronDown size={15} aria-hidden="true"/>
      </button>
      {subjects.map(subject => <button key={subject} type="button" aria-pressed={selected.includes(subject)}
        onClick={() => onChange(toggleSelection(selected, subject))}>{subject}</button>)}
    </div>
    <fieldset id="academic-level-filters" ref={menu} hidden={!expanded} className="academic-options hard"
      style={{ left: 'min(' + (menuOffset ?? 0) + 'px, max(0px, 100% - 224px))' }}>
      <legend className="sr-only">Academic Level</legend>
      {academicLevels.map(level => <label key={level}>
        <input type="checkbox" checked={levels.includes(level)} onChange={() => onLevelsChange(toggleSelection(levels, level))}/>
        {level}
      </label>)}
    </fieldset>
  </div>;
}

function LibraryTabs({ current, counts, onChange }: { current: Tab; counts: Record<Tab, number>; onChange: (tab: Tab) => void }) {
  return <div className="filters library-tabs" role="group" aria-label="Library collections">
    {tabs.map(tab => <button key={tab} aria-pressed={tab === current} onClick={() => onChange(tab)}>{tab}<span>{counts[tab]}</span></button>)}
  </div>;
}

const subjectClass: Record<Subject, string> = { Mathematics: 'math', Physics: 'physics', 'Computer Science': 'computing', Biology: 'biology', Economics: 'economics' };
const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function TextbookCard({ book, liked, saved, publication, publishedAt, onToggle }: {
  book: Book; liked: boolean; saved: boolean; publication?: boolean; publishedAt?: number; onToggle: (key: Collection) => void;
}) {
  const publicationDate = publishedAt === undefined ? undefined : new Date(publishedAt);
  return <article className="card hard">
    <a className="cover-link" href={detailUrl(book.id)} aria-label={`Open ${book.title}`}><BookArt kind={book.art}/><span className="open-icon"><ArrowUpRight size={18}/></span></a>
    <div className="card-body">
      <span className={`subject-tag ${subjectClass[book.subject]}`}>{book.subject}</span>
      <h3><a href={detailUrl(book.id)}>{book.title}</a></h3>
      <p className="author">
        by {book.author}{publicationDate && <> · <time dateTime={publicationDate.toISOString()}>{publicationDateFormatter.format(publicationDate)}</time></>}
      </p>
      <div className="card-footer">
        <span className="modules"><Layers3 size={16}/> {book.modules} modules</span>
        <div className="card-actions">
          <button className="like" aria-label={`${liked ? 'Unlike' : 'Like'} ${book.title}`} aria-pressed={liked} onClick={() => onToggle('liked')}><Heart size={17}/>{book.likes + Number(liked)}</button>
          <button className="save" aria-label={`${saved ? 'Remove bookmark for' : 'Bookmark'} ${book.title}`} aria-pressed={saved} onClick={() => onToggle('saved')}><Bookmark size={18}/></button>
        </div>
      </div>
      {publication !== undefined && <div className="publication">
        <span><Globe2 size={15}/> {publication ? 'Published' : 'Draft'}</span>
        <button onClick={() => onToggle('published')}>{publication ? 'Unpublish' : 'Publish'}</button>
      </div>}
    </div>
  </article>;
}

function EmptyState({ icon, title, message, action }: { icon: ReactNode; title: string; message: string; action: ReactNode }) {
  return <div className="empty hard"><span className="empty-icon">{icon}</span><h3>{title}</h3><p>{message}</p>{action}</div>;
}

function App() {
  const [hash, setHash] = useState(location.hash);
  const page: Page = hash === '#library' ? 'library' : 'community';
  const [tab, setTab] = useState<Tab>('Created');
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<AcademicLevel[]>([]);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('popular');
  const [reversed, setReversed] = useState(false);
  const [collections, setCollections] = useState(readCollections);
  useEffect(() => {
    const update = () => { setHash(location.hash); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => { document.title = `LearnSpace — ${page === 'community' ? 'Community' : 'My Library'}`; }, [page]);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(collections)); } catch { /* In-memory state remains available. */ }
  }, [collections]);

  function toggle(key: Collection, id: string) {
    const now = Date.now();
    setCollections(previous => {
      const active = previous[key].includes(id);
      const updated = active ? previous[key].filter(item => item !== id) : [...previous[key], id];
      if (key !== 'published') return { ...previous, [key]: updated };

      const publishedAt = { ...previous.publishedAt };
      if (active) delete publishedAt[id];
      else publishedAt[id] = now;
      return { ...previous, published: updated, publishedAt };
    });
  }

  const isPublished = (book: Book) => collections.published.includes(book.id);
  const library = {
    Created: books.filter(book => book.owned),
    Saved: books.filter(book => collections.saved.includes(book.id)),
    Published: books.filter(book => book.owned && isPublished(book)),
  };
  const matching = books.filter(book => (!book.owned || isPublished(book)) &&
    (selectedSubjects.length === 0 || selectedSubjects.includes(book.subject)) &&
    (selectedLevels.length === 0 || selectedLevels.includes(book.academicLevel)) &&
    `${book.title} ${book.author} ${book.subject}`.toLowerCase().includes(query.trim().toLowerCase()));
  const likeCount = (book: Book) => book.likes + Number(collections.liked.includes(book.id));
  const publicationTime = (book: Book) => collections.publishedAt[book.id] ??
    (book.publishedAt ? Date.parse(book.publishedAt) : undefined);
  const compare: Record<Sort, (a: Book, b: Book) => number> = {
    popular: (a, b) => likeCount(b) - likeCount(a),
    title: (a, b) => a.title.localeCompare(b.title),
    published: (a, b) => (publicationTime(b) ?? 0) - (publicationTime(a) ?? 0),
  };
  matching.sort((a, b) => compare[sort](a, b) * (reversed ? -1 : 1));
  const ascending = (sort === 'title') !== reversed;
  const visible = page === 'community' ? matching : library[tab];
  const detail = location.pathname.startsWith('/textbooks/') ? books.find(book => detailUrl(book.id) === location.pathname) : undefined;
  const integration = location.pathname === '/create' && createUrl === '/create';

  return <>
    <Sidebar page={page} home={detail || integration ? "/" : ""}/>
    <div className="workspace">
      <Navbar page={page} query={query} setQuery={setQuery}/>
      <main className="content">
        {detail || integration ? <EmptyState icon={<BookOpen/>} title={detail?.title ?? 'Create Textbook'} message={detail ? `${detail.subject} · by ${detail.author} · ${detail.modules} modules` : 'Textbook creation opens your team’s generation page once connected.'} action={<a className="secondary" href="/#community"><ArrowLeft size={16}/> Back to Community</a>}/> : <>
          {page === 'community' ? <>
            <section className="hero hard">
              <div className="hero-copy"><span className="eyebrow"><Sparkles size={15}/> THE LEARNING COMMONS</span><h1>Knowledge is<br/>better shared<span>.</span></h1><p>Explore interactive textbooks made by curious minds like you.</p></div>
              <HeroArt/>
            </section>
            <section className="shelf-header" aria-labelledby="discover-title">
              <h2 id="discover-title">Explore textbooks</h2>
              <SubjectFilter selected={selectedSubjects} onChange={setSelectedSubjects} levels={selectedLevels} onLevelsChange={setSelectedLevels}
                onFeatured={() => { setSelectedSubjects([]); setSort('popular'); setReversed(false); }}/>
            </section>
            <div className="results-bar">
              <span aria-live="polite">{visible.length} {visible.length === 1 ? 'textbook' : 'textbooks'}</span>
              <div className="sort">
                <label htmlFor="community-sort">Sort By</label>
                <div className="sort-select">
                  <select id="community-sort" value={sort} onChange={event => {
                    setSort(event.target.value as Sort);
                    setReversed(false);
                  }}>
                    {Object.entries(sortOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                  <ChevronDown size={15} aria-hidden="true"/>
                </div>
                <button type="button" className="sort-direction" aria-label={ascending ? 'Sort descending' : 'Sort ascending'} title={ascending ? 'Ascending · click to reverse' : 'Descending · click to reverse'} onClick={() => setReversed(value => !value)}>
                  {ascending ? <ArrowUp size={16} aria-hidden="true"/> : <ArrowDown size={16} aria-hidden="true"/>}
                </button>
              </div>
            </div>
          </> : <>
            <section className="hero library-hero hard"><div className="hero-copy"><h1>My Library<span>.</span></h1><p>All the textbooks you’ve created, saved, and shared.</p></div><LibraryBig className="library-art" strokeWidth={1.35} aria-hidden="true"/></section>
            <LibraryTabs current={tab} counts={{ Created: library.Created.length, Saved: library.Saved.length, Published: library.Published.length }} onChange={setTab}/>
          </>}
          {visible.length ? <div className="book-grid">{visible.map(book => <TextbookCard key={book.id} book={book} publishedAt={!book.owned || isPublished(book) ? publicationTime(book) : undefined} liked={collections.liked.includes(book.id)} saved={collections.saved.includes(book.id)} publication={page === 'library' && book.owned && tab !== 'Saved' ? isPublished(book) : undefined} onToggle={key => toggle(key, book.id)}/>)}</div> :
            page === 'community' ? <EmptyState icon={<Search/>} title="No textbooks found" message="Try a different search, subject, or academic level." action={<button className="secondary" onClick={() => { setQuery(''); setSelectedSubjects([]); setSelectedLevels([]); }}>Clear filters</button>}/> :
            tab === 'Saved' ? <EmptyState icon={<Bookmark/>} title="No saved textbooks yet" message="Bookmark a textbook in Community to keep it handy here." action={<a className="secondary" href="#community">Explore Community</a>}/> :
            tab === 'Published' ? <EmptyState icon={<Globe2/>} title="No published textbooks yet" message="Publish a textbook from Created to share it with the community." action={<button className="secondary" onClick={() => setTab('Created')}>View created textbooks</button>}/> :
            <EmptyState icon={<BookOpen/>} title="No created textbooks yet" message="Create a textbook to start building your library." action={<a className="secondary" href={createUrl}>Create Textbook</a>}/>}
        </>}
      </main>
    </div>
  </>;
}

createRoot(document.getElementById('root')!).render(<App/>);


