import { ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { Shot } from '../content/features';
import { Lightbox } from './ui';

/** Сколько секунд держится снимок и ролик. */
const SECONDS = { image: 6, video: 10 };

/** Скриншоты по одному: листаются сами по таймеру-полоске, есть вкладки, стрелки, свайп и клавиатура. */
export function Gallery({ shots, label }: { shots: Shot[]; label: string }) {
  const [active, setActive] = useState(0);
  // картинку загружаем, только когда до неё дошли (и соседнюю — заранее)
  const [seen, setSeen] = useState(() => new Set([0, 1]));
  const tabs = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const many = shots.length > 1;
  const stage = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  // пока на альбом наведена мышь или в нём фокус с клавиатуры, таймер стоит
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const running = playing && visible && !zoomed && !hover && !focused;

  // кому мешает движение, тот запускает видео и пролистывание сам
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false); }, []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);
  // играет только тот ролик, который сейчас на экране
  useEffect(() => {
    stage.current?.querySelectorAll('video').forEach((v) => {
      if (playing && visible && !zoomed && v.dataset.index === String(active)) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, visible, playing, zoomed, seen]);

  const go = (i: number) => {
    const next = (i + shots.length) % shots.length;
    setActive(next);
    setSeen((s) => new Set([...s, next, (next + 1) % shots.length]));
  };

  // «ползунок» переезжает под выбранную вкладку
  useLayoutEffect(() => {
    const row = tabs.current;
    if (!row) return;
    const place = () => {
      const tab = row.querySelectorAll<HTMLElement>('[role="tab"]')[active];
      if (!tab || !pill.current) return;
      pill.current.style.width = `${tab.offsetWidth}px`;
      pill.current.style.transform = `translateX(${tab.offsetLeft}px)`;
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(row);
    return () => observer.disconnect();
  }, [active]);

  const onKey = (e: KeyboardEvent) => {
    if (!many || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + shots.length) % shots.length;
    go(next);
    tabs.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
  const onUp = (e: PointerEvent) => {
    const dx = startX.current === null ? 0 : e.clientX - startX.current;
    startX.current = null;
    swiped.current = many && Math.abs(dx) > 40;
    if (swiped.current) go(active + (dx < 0 ? 1 : -1));
  };

  const current = shots[active];
  return (
    <div
      className="gallery"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <div className="stage-wrap">
        <button
          type="button" className="stage" ref={stage} aria-label={`Увеличить: ${current.alt}`}
          onPointerDown={(e) => { startX.current = e.clientX; swiped.current = false; }}
          onPointerUp={onUp} onPointerCancel={() => { startX.current = null; }}
          onClick={() => {
            if (swiped.current) return;
            setZoomed(true);
            dialog.current?.showModal();
            dialog.current?.querySelector('video')?.play().catch(() => {});
          }}
        >
          {shots.map((s, i) => (
            <span key={s.src} className={`slide ${s.mobile ? 'slide-mobile' : ''}`} data-state={i === active ? 'active' : i < active ? 'before' : 'after'} aria-hidden={i !== active}>
              {seen.has(i) && s.video && (
                <video data-index={i} src={`/video/${s.src}.mp4`} poster={`/video/${s.src}.webp`} muted loop playsInline preload="none" aria-label={s.alt} />
              )}
              {seen.has(i) && !s.video && (
                <img
                  src={`/screens/${s.src}.webp`} alt={s.alt} loading="lazy" decoding="async" draggable={false}
                  {...(s.mobile ? {} : { srcSet: `/screens/${s.src}-800.webp 800w, /screens/${s.src}.webp 1600w`, sizes: '(max-width: 1024px) 100vw, 700px' })}
                />
              )}
            </span>
          ))}
          <span className="stage-zoom" aria-hidden="true"><Expand size={16} /></span>
        </button>
        {(many || current.video) && (
          <button type="button" className="play-toggle" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Остановить показ' : 'Запустить показ'}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
        {many && (
          <>
            <button type="button" className="arrow arrow-prev" onClick={() => go(active - 1)} aria-label="Предыдущий снимок"><ChevronLeft size={20} /></button>
            <button type="button" className="arrow arrow-next" onClick={() => go(active + 1)} aria-label="Следующий снимок"><ChevronRight size={20} /></button>
          </>
        )}
      </div>
      {many && (
        // полоска заполняется и по окончании переключает снимок; key запускает её заново
        <div className="timer" aria-hidden="true">
          <span
            key={active} onAnimationEnd={() => go(active + 1)}
            style={{ animationDuration: `${current.video ? SECONDS.video : SECONDS.image}s`, animationPlayState: running ? 'running' : 'paused' }}
          />
        </div>
      )}
      {many && (
        <div className="tabs" ref={tabs} role="tablist" aria-label={label} onKeyDown={onKey}>
          <span className="tab-pill" ref={pill} aria-hidden="true" />
          {shots.map((s, i) => (
            <button key={s.src} type="button" role="tab" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => go(i)}>{s.caption}</button>
          ))}
        </div>
      )}
      <Lightbox ref={dialog} shot={current} onClose={() => setZoomed(false)} />
    </div>
  );
}
