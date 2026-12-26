import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { Shot } from '../content/features';
import { Lightbox } from './ui';

/** Скриншоты по одному: вкладки, стрелки, свайп, клавиатура. */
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
    <div className="gallery">
      <div className="stage-wrap">
        <button
          type="button" className="stage" aria-label={`Увеличить: ${current.alt}`}
          onPointerDown={(e) => { startX.current = e.clientX; swiped.current = false; }}
          onPointerUp={onUp} onPointerCancel={() => { startX.current = null; }}
          onClick={() => { if (!swiped.current) dialog.current?.showModal(); }}
        >
          {shots.map((s, i) => (
            <span key={s.src} className={`slide ${s.mobile ? 'slide-mobile' : ''}`} data-state={i === active ? 'active' : i < active ? 'before' : 'after'} aria-hidden={i !== active}>
              {seen.has(i) && (
                <img
                  src={`/screens/${s.src}.webp`} alt={s.alt} loading="lazy" decoding="async" draggable={false}
                  {...(s.mobile ? {} : { srcSet: `/screens/${s.src}-800.webp 800w, /screens/${s.src}.webp 1600w`, sizes: '(max-width: 1100px) 100vw, 1000px' })}
                />
              )}
            </span>
          ))}
          <span className="stage-zoom" aria-hidden="true"><Expand size={16} /></span>
        </button>
        {many && (
          <>
            <button type="button" className="arrow arrow-prev" onClick={() => go(active - 1)} aria-label="Предыдущий снимок"><ChevronLeft size={20} /></button>
            <button type="button" className="arrow arrow-next" onClick={() => go(active + 1)} aria-label="Следующий снимок"><ChevronRight size={20} /></button>
          </>
        )}
      </div>
      {many && (
        <div className="tabs" ref={tabs} role="tablist" aria-label={label} onKeyDown={onKey}>
          <span className="tab-pill" ref={pill} aria-hidden="true" />
          {shots.map((s, i) => (
            <button key={s.src} type="button" role="tab" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => go(i)}>{s.caption}</button>
          ))}
        </div>
      )}
      <Lightbox ref={dialog} shot={current} />
    </div>
  );
}
