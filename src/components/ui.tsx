import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useRef, type ReactNode, type Ref } from 'react';
import type { Shot } from '../content/features';

export function Button({ href, children, variant = 'primary' }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost' }) {
  const external = href.startsWith('http');
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <a className={`btn ${variant === 'ghost' ? 'btn-ghost' : ''}`} href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}<Icon size={16} aria-hidden="true" />
    </a>
  );
}

export function Section({ index, title, lead, id, children }: { index?: string; title: string; lead?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line py-16 md:py-28">
      <div className="wrap">
        <div className="mb-10 max-w-2xl md:mb-14" data-reveal>
          {index && <span className="mb-4 block text-sm tracking-[0.14em] text-accent tabular-nums">{index}</span>}
          <h2 className="h2">{title}</h2>
          {lead && <p className="mt-4 text-muted">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function PageIntro({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <div className="glow relative overflow-hidden py-16 md:py-24">
      <div className="wrap relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 mt-6">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{lead}</p>
        {children}
      </div>
    </div>
  );
}

/** Скриншот приложения; по клику открывается крупно. */
export function Screenshot({ shot, eager = false, sizes = '(max-width: 768px) 100vw, 600px' }: { shot: Shot; eager?: boolean; sizes?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const full = `/screens/${shot.src}.webp`;
  return (
    <>
      <button type="button" className="shot" onClick={() => dialog.current?.showModal()} aria-label={`Увеличить: ${shot.alt}`}>
        <img
          src={full}
          {...(shot.mobile ? {
            width: 780, height: 1688, srcSet: `/screens/${shot.src}-390.webp 390w, ${full} 780w`, sizes: '(max-width: 768px) 30vw, 180px',
          } : {
            width: 1600, height: 1000, srcSet: `/screens/${shot.src}-800.webp 800w, ${full} 1600w`, sizes,
          })}
          alt={shot.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager && !shot.mobile ? 'high' : undefined}
        />
      </button>
      <Lightbox ref={dialog} shot={shot} />
    </>
  );
}

export function Lightbox({ shot, ref, onClose }: { shot: Shot; ref: Ref<HTMLDialogElement>; onClose?: () => void }) {
  return (
    <dialog
      ref={ref} className="lightbox" aria-label={shot.alt}
      // щелчок мимо видео или по картинке закрывает
      onClick={(e) => { if (!(e.target instanceof HTMLVideoElement)) e.currentTarget.close(); }}
      onClose={(e) => { e.currentTarget.querySelector('video')?.pause(); onClose?.(); }}
    >
      <div className="lightbox-box">
        <button type="button" className="lightbox-close" aria-label="Закрыть"><X size={22} aria-hidden="true" /></button>
        {shot.video
          ? <video key={shot.src} src={`/video/${shot.src}.mp4`} poster={`/video/${shot.src}.webp`} muted loop playsInline controls preload="none" />
          : <img src={`/screens/${shot.src}.webp`} alt={shot.alt} loading="lazy" />}
      </div>
    </dialog>
  );
}
