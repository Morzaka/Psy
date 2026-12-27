import {useRef, useState, type FormEvent} from 'react';
import {Breath} from './Breath.tsx';
import {
  about, address, approach, email, facts, faq, fullName, messengers, name, nav, phone,
  principles, questions, services, socials,
} from './content.ts';
import {Flower, FlowerDefs, Patch, Wall, type Kind} from './Flowers.tsx';
import {useCount, useProgress, useReveal} from './motion.ts';

const kinds: Kind[] = ['rose', 'yellow', 'orange', 'blue'];

const telHref = `tel:${phone.e164}`;
const price = (n: number) => `від ${n} грн`;

const Header = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const close = () => setOpen(false);
  useProgress(ref);
  return (
    <header className="top" ref={ref} onKeyDown={(e) => e.key === 'Escape' && close()}>
      <a className="brand" href="#top" onClick={close}>{fullName}</a>
      <button
        className="menu" type="button" aria-expanded={open} aria-controls="nav"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Закрити' : 'Меню'}
      </button>
      <nav id="nav" className={open ? 'open' : undefined} aria-label="Розділи">
        {nav.map((l) => <a key={l.href} href={l.href} onClick={close}>{l.label}</a>)}
      </nav>
      <a className="btn call" href={telHref}>Подзвонити</a>
      <span className="progress" aria-hidden="true"><Flower kind="orange" /></span>
    </header>
  );
};

const Hero = () => (
  <Wall>
    <div className="hero-text">
      <h1>Поговорімо про те, що вас турбує</h1>
      <p>
        Мене звати {name}, я практикуючий психолог з понад 30‑річним досвідом. Допомагаю подолати
        тривогу та вибудувати здорові стосунки з собою та світом.
      </p>
      <div className="actions">
        <a className="btn" href="#contact">Записатись на сеанс</a>
        <a className="btn ghost" href="#services">Послуги та ціни</a>
      </div>
      <p className="where">Пустомити та онлайн</p>
      <p className="tip">Торкніться стіни, і там виросте квітка</p>
    </div>
  </Wall>
);

const Questions = ({onAsk}: {onAsk: (question: string) => void}) => (
  <section className="band questions">
    <h2>Запитання, з якими я працюю</h2>
    <ul>
      {questions.map((q, i) => (
        <li key={q} data-reveal>
          <a href="#contact" onClick={() => onAsk(q)}>
            <span className="q">«{q}»</span>
            <span className="ask"><Flower kind={kinds[i % kinds.length]} />Поговорити про це</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

const Services = ({onPick}: {onPick: (title: string) => void}) => (
  <section className="band" id="services">
    <h2>Як я можу вам допомогти</h2>
    <p className="lead">
      Кожен запит унікальний, тому я підбираю методику індивідуально під ваші потреби та цілі.
    </p>
    <ul className="services">
      {services.map((s, i) => (
        <li key={s.title} data-reveal>
          <Flower kind={kinds[i % kinds.length]} />
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
          <strong>{price(s.priceFrom)}</strong>
          <a className="btn ghost" href="#contact" onClick={() => onPick(s.title)}>
            Записатись<span className="sr">: {s.title}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

const Fact = ({value, label}: {value: number; label: string}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useCount(ref, value);
  return <div ref={ref}><dt>{label}</dt><dd>{shown}+</dd></div>;
};

const About = () => (
  <section className="band about" id="about">
    <div>
      <h2>Професійний підхід та емпатія</h2>
      {about.map((p) => <p key={p}>{p}</p>)}
    </div>
    <div className="about-side">
      <Patch />
      <dl>
        {facts.map((f) => <Fact key={f.label} {...f} />)}
      </dl>
    </div>
  </section>
);

const Approach = () => (
  <section className="band approach" id="approach">
    <div>
      <h2>Мій підхід до роботи</h2>
      <p>{approach}</p>
    </div>
    <ul>
      {principles.map((p, i) => <li key={p} data-reveal><Flower kind={kinds[i % kinds.length]} />{p}</li>)}
    </ul>
  </section>
);

const Faq = () => (
  <section className="band faq">
    <h2>Перед першою зустріччю</h2>
    <div>
      {faq.map((f) => (
        <details key={f.q} data-reveal>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  </section>
);

type ContactProps = {
  topic: string;
  onTopic: (title: string) => void;
  note: string;
  onNote: (text: string) => void;
};

const Contact = ({topic, onTopic, note, onNote}: ContactProps) => {
  const [person, setPerson] = useState('');
  const [format, setFormat] = useState('онлайн');
  const [status, setStatus] = useState('');

  const message = [
    'Добрий день! Хочу записатися на консультацію.',
    person.trim() && `Мене звати ${person.trim()}.`,
    `Послуга: ${topic}.`,
    `Формат: ${format}.`,
    note.trim(),
  ].filter(Boolean).join('\n');

  const send = (e: FormEvent) => {
    e.preventDefault();
    window.location.href =
      `mailto:${email}?subject=${encodeURIComponent('Запис на консультацію')}` +
      `&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`;
    setStatus('Відкриваю вашу пошту. Якщо нічого не сталося, скопіюйте текст і надішліть у месенджері.');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Текст скопійовано. Вставте його у Telegram або Viber.');
    } catch {
      setStatus('Не вдалося скопіювати. Напишіть, будь ласка, напряму в месенджер.');
    }
  };

  return (
    <section className="band contact" id="contact">
      <div>
        <h2>Зв’яжіться зі мною</h2>
        <p>Подзвоніть, напишіть у месенджер або підготуйте лист. Я відповім вам протягом кількох годин.</p>
        <a className="phone" href={telHref}>{phone.label}</a>
        <div className="actions">
          {messengers.map((m) => <a className="btn ghost" key={m.label} href={m.href}>{m.label}</a>)}
        </div>
        <dl>
          <dt>Пошта</dt>
          <dd><a href={`mailto:${email}`}>{email}</a></dd>
          <dt>Кабінет</dt>
          <dd>{address.region}, м. {address.city}</dd>
          <dt>Соцмережі</dt>
          <dd>{socials.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}</dd>
        </dl>
      </div>
      <form onSubmit={send}>
        <label htmlFor="person">Як до вас звертатися</label>
        <input id="person" autoComplete="given-name" value={person} onChange={(e) => setPerson(e.target.value)} />
        <label htmlFor="topic">Послуга</label>
        <select id="topic" value={topic} onChange={(e) => onTopic(e.target.value)}>
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
        <fieldset>
          <legend>Формат</legend>
          {['онлайн', 'у кабінеті'].map((f) => (
            <label key={f}>
              <input type="radio" name="format" checked={format === f} onChange={() => setFormat(f)} />
              {f}
            </label>
          ))}
        </fieldset>
        <label htmlFor="note">Що вас турбує (за бажанням)</label>
        <textarea id="note" rows={4} value={note} onChange={(e) => onNote(e.target.value)} />
        <div className="actions">
          <button className="btn" type="submit">Відкрити лист</button>
          <button className="btn ghost" type="button" onClick={copy}>Скопіювати текст</button>
        </div>
        <p className="hint" role="status">
          {status || 'Сайт не зберігає й не надсилає ці дані: готовий лист відкриється у вашій пошті.'}
        </p>
      </form>
    </section>
  );
};

const Footer = () => (
  <footer>
    <p>Якщо існує загроза життю, ваша чи когось поруч, телефонуйте <a href="tel:112">112</a>.</p>
    <p suppressHydrationWarning>© {new Date().getFullYear()} {fullName}</p>
  </footer>
);

export default function App() {
  const [topic, setTopic] = useState(services[0].title);
  const [note, setNote] = useState('');
  useReveal();

  // Never replace what the visitor typed, only an earlier question picked here.
  const ask = (q: string) =>
    setNote((now) => (!now.trim() || questions.includes(now) ? q : now));

  return (
    <div id="top">
      <FlowerDefs />
      <a className="skip" href="#main">До змісту</a>
      <Header />
      <main id="main">
        <Hero />
        <Questions onAsk={ask} />
        <Services onPick={setTopic} />
        <About />
        <Approach />
        <Breath />
        <Faq />
        <Contact topic={topic} onTopic={setTopic} note={note} onNote={setNote} />
      </main>
      <Footer />
    </div>
  );
}
