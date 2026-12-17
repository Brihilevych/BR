import { useEffect, useState } from 'react'
import './App.css'

const photos = [
  {
    src: `${import.meta.env.BASE_URL}memories-1.svg`,
    title: 'Твій найкращий день',
    text: 'Пам’ятаймо всі моменти, коли світ навколо здавався трохи теплішим.',
  },
  {
    src: `${import.meta.env.BASE_URL}memories-2.svg`,
    title: 'Ми',
    text: 'Маленькі пригоди, довгі розмови та щастя просто поруч.',
  },
  {
    src: `${import.meta.env.BASE_URL}memories-3.svg`,
    title: 'Разом',
    text: 'Нехай у майбутньому буде ще більше таких кадрів.',
  },
]

const memories = [
  ['Перша зустріч', 'Наш історія почалася саме з цього моменту.'],
  ['Наші пригоди', 'Ти перетворюєш звичайні дні на маленькі свята.'],
  ['Наше завтра', 'Попереду стільки всього прекрасного — і ми разом.'],
]

function App() {
  const [opened, setOpened] = useState(false)
  const [wish, setWish] = useState('')
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const items = Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 7}s`,
      duration: `${7 + Math.random() * 6}s`,
      size: `${10 + Math.random() * 16}px`,
    }))
    setHearts(items)
  }, [])

  const celebrate = () => {
    setOpened(true)
    setWish('З днем народження, моя найдорога! Нехай кожна мрія знаходить тебе, а кожен день дарує причину для посмішки.')
  }

  return (
    <main>
      <div className="hearts" aria-hidden="true">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            style={{
              left: heart.left,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              width: heart.size,
              height: heart.size,
            }}
          />
        ))}
      </div>

      <section className="hero">
        <div className="hero-glow" />
        <p className="eyebrow">для моєї найулюбленішої</p>
        <h1><span>З Днем</span><br />народження!</h1>
        <p className="hero-copy">Сьогодні день, коли я особливо хочу нагадати тобі, наскільки ти чудова.</p>
        <button className="open-button" type="button" onClick={celebrate}>
          <span>{opened ? 'Люблю тебе ♡' : 'Відкрити лист'}</span>
        </button>
      </section>

      <section className={`letter ${opened ? 'letter-open' : ''}`} aria-live="polite">
        <div className="letter-card">
          <div className="seal">♡</div>
          <p>{wish || 'У цьому листі сховано маленьке побажання для тебе...'}</p>
        </div>
      </section>

      <section className="memories">
        <div className="section-heading">
          <p className="eyebrow">наші кадри</p>
          <h2>Моменти, що я<br />беріг би завжди</h2>
        </div>
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <article className={`photo-card photo-${index + 1}`} key={photo.title}>
              <img src={photo.src} alt={photo.title} />
              <div className="photo-label">
                <span>0{index + 1}</span>
                <h3>{photo.title}</h3>
                <p>{photo.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="timeline">
        <div className="section-heading">
          <p className="eyebrow">маленькі історії</p>
          <h2>Що важливе<br />для нас</h2>
        </div>
        <div className="timeline-list">
          {memories.map(([title, text], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="final">
        <div className="final-heart">♡</div>
        <p className="eyebrow">і ще раз</p>
        <h2>Ти — моя<br /><em>найкраща подія.</em></h2>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Прочитати знову
        </button>
      </section>
    </main>
  )
}

export default App
