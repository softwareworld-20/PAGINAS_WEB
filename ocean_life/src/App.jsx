import ScrollExpand from './components/ScrollExpand.jsx'
import TextAnimation from './components/TextAnimation.jsx'
import { hero, intro, species, gallery, oceanPhoto, reefs, fishing, tips } from './content.js'

const navLinks = [
  { href: '#introduccion', label: 'El océano' },
  { href: '#especies', label: 'Especies' },
  { href: '#galeria', label: 'Galería' },
  { href: '#arrecifes', label: 'Arrecifes' },
  { href: '#pesca', label: 'Pesca' },
  { href: '#acciones', label: 'Ayuda' },
]

function SectionHeading({ eyebrow, title }) {
  return (
    <header className="section__header">
      <p className="section__eyebrow">{eyebrow}</p>
      <h2 className="section__title">
        <TextAnimation divideBy="word">{title}</TextAnimation>
      </h2>
    </header>
  )
}

function Stats({ items, className = '' }) {
  return (
    <div className={`stats-grid ${className}`.trim()}>
      {items.map((item) => (
        <div className="stat" key={item.value}>
          <span className="stat__value">{item.value}</span>
          <span className="stat__label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

function App() {
  return (
    <div className="site">
      <header className="topbar">
        <a className="brand" href="#inicio">
          <span className="brand__mark" aria-hidden="true">✦</span>
          Océano Vivo
        </a>
        <nav className="topnav" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="button button--blue topbar__cta" href="#acciones">
          Cuida el mar
        </a>
      </header>

      <main>
        <section className="hero" id="inicio" aria-label="Portada">
          <ScrollExpand
            src="/images/whale-shark.jpg"
            alt="Tiburón ballena nadando bajo la superficie del mar"
            title={hero.title}
            scrollHint={hero.hint}
            useWindowScroll
            startWidth={38}
            startHeight={56}
            startRadius={26}
            overlayScrim={0.55}
            mediaZoom={1}
          >
            <div className="hero__content">
              <p className="hero__eyebrow">{hero.eyebrow}</p>
              <h2 className="hero__headline">
                <TextAnimation divideBy="word" delay={0.15}>
                  {hero.overlayTitle}
                </TextAnimation>
              </h2>
              <p className="hero__text">{hero.overlayText}</p>
              <a className="button button--light" href="#introduccion">
                {hero.cta}
              </a>
            </div>
          </ScrollExpand>
        </section>

        <section className="section section--intro" id="introduccion">
          <div className="container">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
            <div className="prose">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Stats items={intro.stats} />
          </div>
        </section>

        <section className="section section--species" id="especies">
          <div className="container">
            <SectionHeading
              eyebrow="02 / Animales y especies"
              title="Quienes habitan el océano"
            />
            <div className="species-grid">
              {species.map((item) => (
                <article
                  className={`species-card ${item.image ? '' : 'species-card--text'}`.trim()}
                  key={item.id}
                >
                  {item.image ? (
                    <div className="species-card__media">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    </div>
                  ) : null}
                  <div className="species-card__body">
                    <p className="species-card__tag">{item.tag}</p>
                    <h3>{item.name}</h3>
                    <p className="species-card__science">{item.scientific}</p>
                    <p>{item.description}</p>
                    <ul>
                      {item.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--gallery" id="galeria">
          <div className="container">
            <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} />
            <div className="gallery-grid">
              {gallery.items.map((item) => (
                <figure
                  className={`gallery-card ${item.portrait ? 'gallery-card--portrait' : ''}`.trim()}
                  key={item.src}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <figcaption>
                    <h3>{item.name}</h3>
                    <p>{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="interlude" aria-label="Océano abierto">
          <img
            className="interlude__image"
            src={oceanPhoto.src}
            alt={oceanPhoto.alt}
            loading="lazy"
          />
          <div className="interlude__content">
            <p className="section__eyebrow">Mar abierto</p>
            <blockquote className="interlude__quote">
              <TextAnimation divideBy="word">{oceanPhoto.quote}</TextAnimation>
              <cite>{oceanPhoto.caption}</cite>
            </blockquote>
          </div>
        </section>

        <section className="section section--reefs" id="arrecifes">
          <div className="container">
            <SectionHeading eyebrow={reefs.eyebrow} title={reefs.title} />
            <div className="prose">
              {reefs.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Stats items={reefs.stats} />

            <div className="reef-types">
              {reefs.types.map((type, index) => (
                <article className="reef-type" key={type.name}>
                  <span className="reef-type__index">0{index + 1}</span>
                  <h3>{type.name}</h3>
                  <p>{type.description}</p>
                </article>
              ))}
            </div>

            <div className="reef-layout">
              <div className="panel">
                <h3>{reefs.threatsTitle}</h3>
                <ul className="threat-list">
                  {reefs.threats.map((threat) => (
                    <li key={threat.name}>
                      <strong>{threat.name}</strong>
                      <span>{threat.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="panel panel--actions">
                <h3>{reefs.actionsTitle}</h3>
                <ul className="check-list">
                  {reefs.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--fishing" id="pesca">
          <div className="container">
            <SectionHeading eyebrow={fishing.eyebrow} title={fishing.title} />
            <div className="prose">
              {fishing.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="method-grid">
              {fishing.methods.map((method) => (
                <article className="method" key={method.name}>
                  <h3>{method.name}</h3>
                  <p>{method.description}</p>
                </article>
              ))}
            </div>

            <div className="fishing-split">
              <div>
                <h3 className="block-title">{fishing.challengesTitle}</h3>
                <ul className="challenge-list">
                  {fishing.challenges.map((challenge) => (
                    <li key={challenge.name}>
                      <strong>{challenge.name}</strong>
                      <p>{challenge.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="panel panel--gradient">
                <h3 className="block-title">{fishing.solutionsTitle}</h3>
                <ul className="check-list">
                  {fishing.solutions.map((solution) => (
                    <li key={solution}>{solution}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--tips" id="acciones">
          <div className="container">
            <SectionHeading eyebrow={tips.eyebrow} title={tips.title} />
            <ol className="tips-list">
              {tips.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p className="tips__closing">{tips.closing}</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <strong>Océano Vivo</strong>
            <p>Una guía breve para conocer y cuidar la vida marina.</p>
          </div>
          <p className="footer__sources">
            Contenido divulgativo. Cifras orientativas basadas en FAO, NOAA, UNESCO y FishBase.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
