import {useEffect, useState} from 'react';

const rounds = 6;
const inhale = 4000;
const exhale = 6000;

/** One minute of slow breathing: the flower opens on the in-breath and closes on the out-breath. */
export const Breath = () => {
  // Even steps breathe in, odd steps breathe out; null means not running.
  const [step, setStep] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (step === null) return;
    const timer = setTimeout(() => {
      const next = step + 1;
      if (next < rounds * 2) return setStep(next);
      setStep(null);
      setDone(true);
    }, step % 2 ? exhale : inhale);
    return () => clearTimeout(timer);
  }, [step]);

  const running = step !== null;
  const open = running && step % 2 === 0;
  const toggle = () => {
    setDone(false);
    setStep(running ? null : 0);
  };

  return (
    <section className="band breath">
      <div data-reveal>
        <h2>Хвилинка спокою</h2>
        <p>
          Подихайте разом із квіткою. Коли вона розкривається, робіть вдих. Коли стуляється,
          повільно видихайте.
        </p>
        <button className="btn light" type="button" onClick={toggle}>
          {running ? 'Зупинити' : done ? 'Ще раз' : 'Почати'}
        </button>
      </div>
      <button
        className={`breath-flower${open ? ' open' : ''}${running ? ' on' : ''}`}
        type="button" onClick={toggle} tabIndex={-1} aria-hidden="true"
      >
        <svg viewBox="-150 -150 300 300">
          {[0, 1].map((ring) => (
            <g key={ring} className={`ring r${ring}`}>
              {Array.from({length: 8}, (_, i) => (
                <g key={i} transform={`rotate(${i * 45 + ring * 22.5})`}>
                  <path d="M0 0C-46-36-40-118 0-138 40-118 46-36 0 0z" fill={ring ? '#e0607a' : '#c8324a'} />
                  <path d="M0-24V-96" stroke={ring ? '#f3a3b3' : '#96182f'} strokeWidth="2.5" strokeLinecap="round" />
                </g>
              ))}
            </g>
          ))}
          <circle r="30" fill="#f7cb45" />
          <circle r="17" fill="#b8730f" />
        </svg>
      </button>
      <p className="breath-word" role="status">
        {running ? (open ? 'Вдих' : 'Видих') : done ? 'Дякую, що знайшли хвилину для себе' : ''}
      </p>
    </section>
  );
};
