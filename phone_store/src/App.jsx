import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import data from './data.json'

const { news } = data
import SplitText from './components/SplitText'
import TextAnimation from './components/TextAnimation'
import StaggeredMenu from './components/StaggeredMenu'
import FluidMorphBg from './components/FluidMorphBg'
import AdminPanel from './components/AdminPanel'
import PaymentModal from './components/PaymentModal'
import ArticlesSection from './components/ArticlesSection'

const DEFAULT_PRODUCTS = []

const DEFAULT_USERS = []

const DEFAULT_ORDERS = []

// Reset único de los datos persistidos para arrancar QA desde cero.
// Se ejecuta antes de inicializar cualquier estado, por lo que pedidos,
// usuarios, productos y sesión quedan vacíos en la primera carga.
const STORAGE_KEYS = ['aura_products', 'aura_users', 'aura_orders', 'aura_current_user']
const DATA_RESET_KEY = 'aura_data_version'
const DATA_RESET_VERSION = 'qa-clean-1'

function resetPersistedData() {
  if (typeof window === 'undefined') return
  try {
    // ?reset-data=1 permite repetir la limpieza en cualquier momento durante QA.
    const force = new URLSearchParams(window.location.search).has('reset-data')
    if (!force && localStorage.getItem(DATA_RESET_KEY) === DATA_RESET_VERSION) return
    STORAGE_KEYS.forEach((key) => localStorage.removeItem(key))
    localStorage.setItem(DATA_RESET_KEY, DATA_RESET_VERSION)
  } catch {
    // localStorage no disponible: se ignora y se usan los valores por defecto.
  }
}

resetPersistedData()

const VIEWS = {
  home: { bodyClass: 'home-view', title: 'AURA' },
  articulos: { bodyClass: 'bg-articulos', title: 'ARTICULOS' },
  ultimate: { bodyClass: 'bg-ultimate', title: 'ULTIMATE' },
  pedido: { bodyClass: 'bg-pedido', title: 'TUS PEDIDOS' },
  login: { bodyClass: 'bg-auth', title: 'INICIAR SESIÓN' },
  registrar: { bodyClass: 'bg-auth', title: 'REGISTRAR' },
  perfil: { bodyClass: 'bg-auth', title: 'PERFIL' },
  administracion: { bodyClass: 'bg-auth', title: 'ADMINISTRACIÓN' },
}

const BODY_CLASSES = ['home-view', 'bg-articulos', 'bg-ultimate', 'bg-pedido', 'bg-auth']

const VIEW_PATHS = {
  home: '/home',
  articulos: '/articulos',
  ultimate: '/ultimate',
  pedido: '/pedidos',
  login: '/login',
  registrar: '/registrar',
  perfil: '/perfil',
  administracion: '/administracion',
}

const PATH_VIEWS = {
  '/': 'home',
  '/home': 'home',
  '/articulos': 'articulos',
  '/ultimate': 'ultimate',
  '/pedido': 'pedido',
  '/pedidos': 'pedido',
  '/login': 'login',
  '/registrar': 'registrar',
  '/perfil': 'perfil',
  '/administracion': 'administracion',
}

const HOME_TITLE = 'AURA'
const HOME_DESCRIPTION =
  'AURA redefine la tecnología móvil de alta gama. Somos una plataforma exclusiva dedicada a la selección de dispositivos de vanguardia, donde la innovación, el rendimiento y un diseño sofisticado se encuentran para ofrecerte una experiencia digital sin precedentes.'

function SearchInput({ visible, value, onChange }) {
  return (
    <div className={`input-container${visible ? ' show' : ''}`}>
      <input
        type="text"
        name="text"
        className="input"
        placeholder="buscar artículo..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="icon">
        <svg width="19px" height="19px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 5H20" stroke="var(--ivory)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 8H17" stroke="var(--ivory)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 11.5C21 16.75 16.75 21 11.5 21C6.25 21 2 16.75 2 11.5C2 6.25 6.25 2 11.5 2" stroke="var(--ivory)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 22L20 20" stroke="var(--ivory)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  )
}

function NewsSection({ visible }) {
  return (
    <div className="news-container" id="ultimate-section" style={{ display: visible ? 'flex' : 'none' }}>
      {news.map((item) => (
        <article key={item.title} className={`news-card${item.featured ? ' news-featured' : ''}`}>
          <div className="news-badge">{item.badge}</div>
          <h3>{item.title}</h3>
          <p className="news-date">{item.date}</p>
          <p className="news-excerpt">{item.excerpt}</p>
        </article>
      ))}
    </div>
  )
}

function OrderSection({ product, visible, orders = [], onConfirmOrder, currentUser, onNavigate }) {
  const [authRequiredPrompt, setAuthRequiredPrompt] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [success, setSuccess] = useState(false)

  // Al seleccionar un producto nuevo desde ARTÍCULOS, el panel derecho vuelve a mostrarlo.
  useEffect(() => {
    setSelectedOrderId(null)
  }, [product])

  const userOrders = useMemo(() => {
    const list = orders.filter((order) =>
      currentUser
        ? order.customerEmail === currentUser.email || !order.customerEmail
        : true
    )
    return [...list].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
  }, [orders, currentUser])

  const latestOrder = userOrders[0] ?? null
  const showingProduct = Boolean(product) && !selectedOrderId
  const detailOrder = userOrders.find((order) => order.id === selectedOrderId) ?? latestOrder

  const handleOrder = () => {
    if (!product) return
    // El formulario de pago solo se abre si hay sesión iniciada / cuenta registrada.
    if (!currentUser) {
      setAuthRequiredPrompt(true)
      return
    }
    setAuthRequiredPrompt(false)
    setPaymentOpen(true)
  }

  const handleConfirm = (orderedProduct, paymentMethod) => {
    onConfirmOrder(orderedProduct, paymentMethod)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3500)
  }

  return (
    <div className="pedido-container" id="pedido-section" style={{ display: visible ? 'block' : 'none' }}>
      {authRequiredPrompt && !currentUser && (
        <div className="auth-notice-banner">
          <div className="auth-notice-content">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>Debes iniciar sesión o crear una cuenta para confirmar un pedido o compra.</span>
          </div>
          <div className="auth-notice-actions">
            <button type="button" className="pedido-btn primary small" onClick={() => onNavigate('login')}>
              Iniciar sesión
            </button>
            <button type="button" className="pedido-btn secondary small" onClick={() => onNavigate('registrar')}>
              Registrarse
            </button>
          </div>
        </div>
      )}

      {success && (
        <div className="order-success-banner">
          <i className="fa fa-check-circle" aria-hidden="true" /> ¡Pedido confirmado! Ya está en tu historial.
        </div>
      )}

      <div className="orders-layout">
        {/* LATERAL IZQUIERDO: lista de pedidos con fecha y precio */}
        <aside className="orders-list-panel">
          <div className="orders-list-header">
            <h2>Mis pedidos</h2>
            <span className="counter-pill">{userOrders.length} {userOrders.length === 1 ? 'pedido' : 'pedidos'}</span>
          </div>

          {userOrders.length === 0 ? (
            <div className="orders-empty">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 2h12a1 1 0 0 1 1 1v18l-7-4-7 4V3a1 1 0 0 1 1-1Z" />
              </svg>
              <p>Aún no tienes pedidos.</p>
              <small>Elige un artículo en ARTÍCULOS y añádelo al carrito.</small>
            </div>
          ) : (
            <ul className="orders-list">
              {userOrders.map((order, index) => {
                const isActive = !showingProduct && detailOrder?.id === order.id
                return (
                  <li key={order.id}>
                    <button
                      type="button"
                      className={`order-list-item${isActive ? ' active' : ''}${index === 0 ? ' is-latest' : ''}`}
                      onClick={() => setSelectedOrderId(order.id)}
                    >
                      <span className="order-item-top">
                        <span className="order-item-id">#{order.id.slice(-6)}</span>
                        {index === 0 && <span className="order-latest-badge">Más reciente</span>}
                      </span>
                      <span className="order-item-title">{order.productTitle}</span>
                      <span className="order-item-bottom">
                        <span className="order-item-date">
                          <i className="fa fa-calendar-o" aria-hidden="true" /> {order.date}
                        </span>
                        <span className="order-item-price">{order.price}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {product && !showingProduct && (
            <button type="button" className="pedido-btn secondary small orders-back-btn" onClick={() => setSelectedOrderId(null)}>
              <i className="fa fa-arrow-left" aria-hidden="true" /> Volver al nuevo pedido
            </button>
          )}
        </aside>

        {/* LADO DERECHO: producto seleccionado o pedido más reciente */}
        <div className="orders-detail-panel">
          {showingProduct ? (
            <div className="order-detail-card">
              <div className="detail-image-box">
                <img src={product.image} alt={product.title} className="pedido-img" />
              </div>
              <div className="detail-info">
                <span className="detail-eyebrow">NUEVO PEDIDO</span>
                <h2 className="pedido-title">{product.title}</h2>
                <div className="pedido-meta">
                  <p className="pedido-price">{product.price}</p>
                </div>
                <div className="pedido-actions">
                  <button type="button" className="pedido-btn primary" onClick={handleOrder}>
                    <i className="fa fa-shopping-cart" /> Añadir al carrito
                  </button>
                  {latestOrder && (
                    <button type="button" className="pedido-btn secondary" onClick={() => setSelectedOrderId(latestOrder.id)}>
                      Ver último pedido
                    </button>
                  )}
                </div>
                <hr className="pedido-divider" />
                <div className="pedido-features">
                  <p><strong>Categoría:</strong> {product.category || 'General'}</p>
                  <p><strong>Stock disponible:</strong> {product.stock ?? 0} unidades</p>
                  {product.description && (
                    <div className="pedido-desc-content" dangerouslySetInnerHTML={{ __html: product.description }} />
                  )}
                  <p style={{ marginTop: '18px', opacity: 0.8 }}>
                    Producto de alta gama seleccionado desde AURA. Envío prioritario y garantía oficial incluida.
                  </p>
                </div>
              </div>
            </div>
          ) : detailOrder ? (
            <div className="order-detail-card">
              <div className="detail-image-box">
                {detailOrder.image ? (
                  <img src={detailOrder.image} alt={detailOrder.productTitle} className="pedido-img" />
                ) : (
                  <div className="pedido-placeholder">
                    <svg className="placeholder-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                    </svg>
                    <p>Imagen no disponible</p>
                  </div>
                )}
              </div>
              <div className="detail-info">
                <span className="detail-eyebrow">
                  {detailOrder.id === latestOrder?.id ? 'PEDIDO MÁS RECIENTE' : 'DETALLE DEL PEDIDO'}
                </span>
                <h2 className="pedido-title">{detailOrder.productTitle}</h2>
                <div className="pedido-meta">
                  <p className="pedido-price">{detailOrder.price}</p>
                </div>
                <div className="detail-meta">
                  <p><strong>Fecha:</strong> {detailOrder.date}</p>
                  <p><strong>Estado:</strong> <span className="status-pill completed">{detailOrder.status || 'Completado'}</span></p>
                  <p><strong>Pedido:</strong> #{detailOrder.id.slice(-6)}</p>
                  {detailOrder.paymentMethod && (
                    <p><strong>Método de pago:</strong> {detailOrder.paymentMethod}</p>
                  )}
                </div>
                <hr className="pedido-divider" />
                <p style={{ opacity: 0.85, lineHeight: 1.7 }}>
                  Producto de alta gama seleccionado desde AURA. Envío prioritario y garantía oficial incluidos.
                </p>
              </div>
            </div>
          ) : (
            <div className="order-detail-card order-detail-empty">
              <div className="pedido-placeholder">
                <svg className="placeholder-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="72" height="72" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M3 16 8 9l6 6.5m7 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                </svg>
                <h3>Selecciona un pedido</h3>
                <p>Haz clic en el botón <strong>COMPRAR</strong> de cualquier producto en ARTÍCULOS para crear tu primer pedido.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <PaymentModal
        open={paymentOpen}
        product={product}
        currentUser={currentUser}
        onClose={() => setPaymentOpen(false)}
        onConfirm={handleConfirm}
      />
    </div>
  )
}

function LoginSection({ visible, onNavigate, onLogin, users = [] }) {
  const [error, setError] = useState('')
  if (!visible) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')?.toString().trim().toLowerCase()
    const password = formData.get('password')?.toString()

    // Validar si existe el usuario o credenciales básicas
    const foundUser = users.find((u) => u.email?.toLowerCase() === email)
    if (foundUser) {
      if (foundUser.password && foundUser.password !== password) {
        setError('Contraseña incorrecta.')
        return
      }
      onLogin?.(foundUser)
    } else {
      // Si no existe pero es admin por convención o un usuario nuevo
      const newUser = {
        name: email.split('@')[0],
        email,
        password,
        role: email.includes('admin') ? 'Admin' : 'Cliente'
      }
      onLogin?.(newUser)
    }
    onNavigate('perfil')
  }

  return (
    <section className="auth-container" aria-label="Iniciar sesión">
      <form className="auth-card" onSubmit={handleSubmit}>
        {error && <div className="auth-alert error">{error}</div>}
        <label className="auth-field">
          <span>Correo</span>
          <input type="email" name="email" placeholder="tu@correo.com" required />
        </label>
        <label className="auth-field">
          <span>Contraseña</span>
          <input type="password" name="password" placeholder="••••••••" required />
        </label>
        <button type="submit" className="pedido-btn primary auth-submit">Entrar</button>
        <p className="auth-switch">
          ¿No tienes cuenta?{' '}
          <button type="button" className="auth-link" onClick={() => onNavigate('registrar')}>
            Regístrate
          </button>
        </p>
      </form>
    </section>
  )
}

function RegisterSection({ visible, onNavigate, onRegister, users = [] }) {
  const [error, setError] = useState('')
  if (!visible) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim()
    const email = formData.get('email')?.toString().trim().toLowerCase()
    const password = formData.get('password')?.toString()

    if (users.some((u) => u.email?.toLowerCase() === email)) {
      setError('Ya existe una cuenta con este correo electrónico.')
      return
    }

    const newUser = {
      name,
      email,
      password,
      role: email.includes('admin') ? 'Admin' : 'Cliente',
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
    }
    onRegister?.(newUser)
    onNavigate('perfil')
  }

  return (
    <section className="auth-container" aria-label="Registrar">
      <form className="auth-card" onSubmit={handleSubmit}>
        {error && <div className="auth-alert error">{error}</div>}
        <label className="auth-field">
          <span>Nombre</span>
          <input type="text" name="name" placeholder="Tu nombre" required />
        </label>
        <label className="auth-field">
          <span>Correo</span>
          <input type="email" name="email" placeholder="tu@correo.com" required />
        </label>
        <label className="auth-field">
          <span>Contraseña</span>
          <input type="password" name="password" placeholder="••••••••" required />
        </label>
        <button type="submit" className="pedido-btn primary auth-submit">Crear cuenta</button>
        <p className="auth-switch">
          ¿Ya tienes cuenta?{' '}
          <button type="button" className="auth-link" onClick={() => onNavigate('login')}>
            Inicia sesión
          </button>
        </p>
      </form>
    </section>
  )
}

function ProfileSection({ visible, currentUser, onNavigate, onLogout }) {
  if (!visible) return null

  if (!currentUser) {
    return (
      <section className="auth-container" aria-label="Perfil">
        <div className="auth-card profile-card">
          <div className="profile-avatar" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
              <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
              <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
            </svg>
          </div>
          <h2 className="profile-name">No has iniciado sesión</h2>
          <p className="profile-email">Crea tu cuenta o inicia sesión para gestionar tus pedidos y compras.</p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="pedido-btn primary"
              onClick={() => onNavigate('login')}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              className="pedido-btn secondary"
              onClick={() => onNavigate('registrar')}
            >
              Registrarse
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="auth-container" aria-label="Perfil">
      <div className="auth-card profile-card">
        <div className="profile-avatar" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
            <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
          </svg>
        </div>
        <h2 className="profile-name">{currentUser?.name || 'Usuario AURA'}</h2>
        <p className="profile-email">{currentUser?.email || 'usuario@aura.com'}</p>
        <div className="profile-details">
          <p><strong>Estado:</strong> Sesión activa</p>
          <p><strong>Rol:</strong> {currentUser?.role || 'Cliente'}</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {currentUser?.role === 'Admin' && (
            <button
              type="button"
              className="pedido-btn secondary"
              onClick={() => onNavigate('administracion')}
            >
              Ir a Administración
            </button>
          )}
          <button
            type="button"
            className="pedido-btn secondary btn-logout"
            onClick={onLogout}
          >
            <i className="fa fa-sign-out" aria-hidden="true" /> Cerrar sesión
          </button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const location = useLocation()
  const routerNavigate = useNavigate()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [adminTab, setAdminTab] = useState('dashboard')

  // Estado con persistencia local
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_products')
      return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS
    } catch {
      return DEFAULT_PRODUCTS
    }
  })

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_users')
      return saved ? JSON.parse(saved) : DEFAULT_USERS
    } catch {
      return DEFAULT_USERS
    }
  })

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_orders')
      return saved ? JSON.parse(saved) : DEFAULT_ORDERS
    } catch {
      return DEFAULT_ORDERS
    }
  })

  // Por defecto, null para usuarios nuevos / primera visita
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_current_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    localStorage.setItem('aura_products', JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem('aura_users', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem('aura_orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aura_current_user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('aura_current_user')
    }
  }, [currentUser])

  const view = PATH_VIEWS[location.pathname] ?? 'home'
  const { bodyClass, title } = VIEWS[view]

  useEffect(() => {
    if (location.pathname === '/' || !(location.pathname in PATH_VIEWS)) {
      routerNavigate('/home', { replace: true })
    }
  }, [location.pathname, routerNavigate])

  useEffect(() => {
    document.body.classList.remove(...BODY_CLASSES)
    if (bodyClass) document.body.classList.add(bodyClass)
  }, [bodyClass])

  const navigate = (nextView) => {
    const path = VIEW_PATHS[nextView] ?? '/home'
    routerNavigate(path)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    navigate('home')
  }

  const buy = (product) => {
    setSelectedProduct(product)
    if (!currentUser) {
      navigate('pedido')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate('pedido')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev])
  }

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId))
  }

  const handleToggleProductStatus = (productId) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p
        const nextStatus = p.status === 'en_venta' ? 'almacenar' : 'en_venta'
        return { ...p, status: nextStatus }
      })
    )
  }

  const handleConfirmOrder = (product, paymentMethod = 'paypal') => {
    const methodLabels = {
      paypal: 'PayPal',
      'apple-pay': 'Apple Pay',
      'google-pay': 'Google Pay',
    }
    const now = Date.now()
    const newOrder = {
      id: `ord-${now}`,
      productTitle: product.title,
      price: product.price,
      image: product.image ?? '',
      date: new Date(now).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Confirmado',
      paymentMethod: methodLabels[paymentMethod] || 'Tarjeta de crédito',
      customerEmail: currentUser?.email ?? null,
      customerName: currentUser?.name ?? null,
      createdAt: now,
    }
    setOrders((prev) => [newOrder, ...prev])
    setSelectedProduct(null)
  }

  const handleRegisterUser = (newUser) => {
    setUsers((prev) => [...prev, { ...newUser, id: `u-${Date.now()}` }])
    setCurrentUser(newUser)
  }

  // MENÚ DIFERENTE SEGÚN SI ESTÁ EN ADMINISTRACIÓN O EN LA TIENDA
  const isAdminView = view === 'administracion'

  const publicMenuItems = [
    { label: 'HOME', ariaLabel: 'Ir a inicio', onClick: () => navigate('home') },
    { label: 'ARTICULOS', ariaLabel: 'Ir a artículos', onClick: () => navigate('articulos') },
    { label: 'ULTIMATE', ariaLabel: 'Ir a ultimate', onClick: () => navigate('ultimate') },
    { label: 'TUS PEDIDOS', ariaLabel: 'Ir a tus pedidos', onClick: () => navigate('pedido') },
    { label: 'PERFIL', ariaLabel: 'Ir a perfil', onClick: () => navigate('perfil') },
  ]

  const adminMenuItems = [
    {
      label: 'DASHBOARD',
      ariaLabel: 'Ir a Dashboard',
      onClick: () => {
        setAdminTab('dashboard')
        navigate('administracion')
      },
    },
    {
      label: 'LISTA DE USUARIOS',
      ariaLabel: 'Ir a Lista de Usuarios',
      onClick: () => {
        setAdminTab('usuarios')
        navigate('administracion')
      },
    },
    {
      label: 'PRODUCTOS',
      ariaLabel: 'Ir a Gestión de Productos',
      onClick: () => {
        setAdminTab('productos')
        navigate('administracion')
      },
    },
    {
      label: 'LISTA DE PEDIDOS',
      ariaLabel: 'Ir a Lista de Pedidos',
      onClick: () => {
        setAdminTab('pedidos')
        navigate('administracion')
      },
    },
    {
      label: 'VOLVER A TIENDA',
      ariaLabel: 'Volver a la tienda pública',
      onClick: () => navigate('home'),
    },
  ]

  const menuItems = isAdminView ? adminMenuItems : publicMenuItems

  // Filtrado de productos en /articulos:
  // SOLO se muestran los productos que tienen status === 'en_venta'
  const visibleProductsForSale = products.filter((p) => p.status === 'en_venta')

  const filteredProducts = visibleProductsForSale.filter((p) => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      p.title.toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q)
    )
  })

  return (
    <>
      <FluidMorphBg className="app-bg" />
      <StaggeredMenu
        isFixed
        position="right"
        items={menuItems}
        displaySocials={false}
        displayItemNumbering={true}
        menuButtonColor="#FFFFF0"
        openMenuButtonColor="#141414"
        changeMenuColorOnOpen={true}
        colors={['#2a2a2a', '#141414']}
        accentColor="#141414"
        logo={(
          <button
            type="button"
            className="profile-trigger"
            aria-label={currentUser ? `Perfil de ${currentUser.name}` : 'Iniciar sesión'}
            onClick={() => {
              if (isAdminView) {
                navigate('home')
              } else if (currentUser) {
                navigate('perfil')
              } else {
                navigate('login')
              }
            }}
            title={isAdminView ? 'Ir a Tienda' : currentUser ? `Perfil: ${currentUser.name}` : 'Iniciar Sesión'}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
              <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
              <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
            </svg>
          </button>
        )}
      />

      <div className={`hero-content${view === 'home' ? ' home-layout' : ''}${isAdminView ? ' admin-layout' : ''}`}>
        {view === 'home' ? (
          <>
            <section className="home-section home-section-top" aria-label="Título">
              <SplitText
                tag="h1"
                text={HOME_TITLE}
                className="hero-title"
                effect="blur"
                splitType="words"
                delay={160}
                duration={1.6}
                staggerFrom="center"
                trigger="view"
                hoverEffect="none"
                loop
                loopDelay={1.4}
                mask={false}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
              />
            </section>
            <section className="home-section home-section-bottom" aria-label="Descripción">
              <p className="context-text">
                <TextAnimation divideBy="word" delay={0.2}>
                  {HOME_DESCRIPTION}
                </TextAnimation>
              </p>
            </section>
          </>
        ) : (
          <h1 className="hero-title">{title}</h1>
        )}

        {/* Buscador reactivo en /articulos */}
        <SearchInput
          visible={view === 'articulos'}
          value={searchQuery}
          onChange={setSearchQuery}
        />

        {/* Catálogo dinámico de productos en /articulos */}
        <ArticlesSection
          visible={view === 'articulos'}
          products={filteredProducts}
          searchQuery={searchQuery}
          onBuy={buy}
        />

        <NewsSection visible={view === 'ultimate'} />

        <OrderSection
          product={selectedProduct}
          visible={view === 'pedido'}
          orders={orders}
          onConfirmOrder={handleConfirmOrder}
          currentUser={currentUser}
          onNavigate={navigate}
        />

        <LoginSection
          visible={view === 'login'}
          onNavigate={navigate}
          onLogin={setCurrentUser}
          users={users}
        />

        <RegisterSection
          visible={view === 'registrar'}
          onNavigate={navigate}
          onRegister={handleRegisterUser}
          users={users}
        />

        <ProfileSection
          visible={view === 'perfil'}
          currentUser={currentUser}
          onNavigate={navigate}
          onLogout={handleLogout}
        />

        {/* Panel de administración avanzado */}
        {isAdminView && (
          <AdminPanel
            activeTab={adminTab}
            onSelectTab={setAdminTab}
            products={products}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onToggleProductStatus={handleToggleProductStatus}
            orders={orders}
            users={users}
          />
        )}
      </div>
    </>
  )
}

