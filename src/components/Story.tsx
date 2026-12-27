import { useEffect, useRef, useState } from 'react';
import type { Shot } from '../content/features';
import { Gallery } from './Gallery';

type Step = { title: string; text: string; shot: Shot };

/**
 * Рассказ при прокрутке: на широком экране снимок закреплён и меняется вместе с текстом,
 * на узком — обычный просмотрщик по одному.
 */
export function Story({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
    }, { rootMargin: '-48% 0px -48% 0px' });
    list.current?.querySelectorAll('[data-step]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="hidden gap-12 lg:grid lg:grid-cols-[1fr_1.7fr]">
        <ol ref={list}>
          {steps.map((s, i) => (
            <li key={s.title} data-step={i} className="story-step" data-active={i === active}>
              <h3 className="text-3xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-4 text-lg text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="story-pin">
          <div className="story-screen">
            {steps.map((s, i) => (
              <img key={s.shot.src} src={`/screens/${s.shot.src}.webp`} srcSet={`/screens/${s.shot.src}-800.webp 800w, /screens/${s.shot.src}.webp 1600w`} sizes="700px" alt={s.shot.alt} width={1600} height={1000} loading="lazy" data-active={i === active} aria-hidden={i !== active} />
            ))}
          </div>
        </div>
      </div>
      <div className="lg:hidden" data-reveal>
        <Gallery label="Возможности урока" shots={steps.map((s) => ({ ...s.shot, caption: s.title }))} />
        <dl className="mt-8 space-y-5">
          {steps.map((s) => <div key={s.title}><dt className="font-semibold">{s.title}</dt><dd className="text-muted">{s.text}</dd></div>)}
        </dl>
      </div>
    </>
  );
}
