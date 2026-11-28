import { useEffect, useState } from 'react'
import './ArticlesSection.css'

/**
 * Vista maestro-detalle de /articulos.
 * Izquierda: lista de artículos con miniatura y nombre (clicable).
 * Derecha: ficha del producto seleccionado con la cuadrícula de 5x6 celdas.
 */
export default function ArticlesSection({ visible, products = [], searchQuery = '', onBuy }) {
  const [selectedId, setSelectedId] = useState(null)

  const selected = products.find((product) => product.id === selectedId) ?? products[0] ?? null

  // Si cambia el filtro de búsqueda y el artículo elegido desaparece, se toma el primero.
  useEffect(() => {
    if (products.length && !products.some((product) => product.id === selectedId)) {
      setSelectedId(products[0].id)
    }
  }, [products, selectedId])

  if (!visible) return null

  const isSoldOut = (selected?.stock ?? 0) <= 0

  return (
    <div className="articles-section" id="product-section">
      <aside className="articles-list">
        <div className="articles-list-header">
          <h2>Artículos</h2>
          <span className="counter-pill">{products.length} disponibles</span>
        </div>

        {products.length === 0 ? (
          <p className="articles-empty">
            {searchQuery.trim()
              ? 'No hay artículos que coincidan con la búsqueda.'
              : 'Aún no hay artículos disponibles.'}
          </p>
        ) : (
          <ul className="articles-items">
            {products.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  className={`article-item${selected?.id === product.id ? ' active' : ''}`}
                  onClick={() => setSelectedId(product.id)}
                  aria-pressed={selected?.id === product.id}
                >
                  <span className="article-thumb">
                    <img src={product.image} alt="" loading="lazy" />
                  </span>
                  <span className="article-item-text">
                    <span className="article-item-title">{product.title}</span>
                    <span className="article-item-category">{product.category || 'Dispositivo'}</span>
                  </span>
                  <span className="article-item-price">{product.price}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {selected ? (
        <div className="articles-detail">
          <div className="parent">
            <div className="div1 article-field">
              <span className="article-label">Artículo</span>
              <strong>{selected.title}</strong>
            </div>
            <div className="div2 article-field">
              <span className="article-label">Categoría</span>
              <strong>{selected.category || 'General'}</strong>
            </div>
            <div className="div3 article-field">
              <span className="article-label">Precio</span>
              <strong className="article-highlight">{selected.price}</strong>
            </div>
            <div className="div7 article-field">
              <span className="article-label">Stock disponible</span>
              <strong>{selected.stock ?? 0} unidades</strong>
            </div>
            <div className="div8 article-field">
              <span className="article-label">Estado</span>
              <strong className={isSoldOut ? 'article-status out' : 'article-status'}>
                {isSoldOut ? 'Agotado' : 'En venta'}
              </strong>
            </div>
            <div className="div9 article-field">
              <span className="article-label">Valoración</span>
              <strong>5.0 · 128 reseñas</strong>
            </div>

            <div className="div10 article-main">
              <div className="article-main-image">
                <img src={selected.image} alt={selected.title} />
              </div>
              <div className="article-main-body">
                <h2>{selected.title}</h2>
                {selected.description ? (
                  <div
                    className="article-main-description"
                    dangerouslySetInnerHTML={{ __html: selected.description }}
                  />
                ) : (
                  <p className="article-main-description muted">Sin descripción adicional.</p>
                )}
                <button
                  type="button"
                  className="buy-btn"
                  disabled={isSoldOut}
                  onClick={() => onBuy(selected)}
                >
                  {isSoldOut ? 'AGOTADO' : (
                    <>COMPRAR <i className="fa fa-credit-card" aria-hidden="true" /></>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="articles-detail articles-detail-empty">
          <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16 8 9l6 6.5m7 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
          </svg>
          <h3>Selecciona un artículo</h3>
          <p>Haz clic en cualquiera de la lista para ver aquí toda la información del producto.</p>
        </div>
      )}
    </div>
  )
}
