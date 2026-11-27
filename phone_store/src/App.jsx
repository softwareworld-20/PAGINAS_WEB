import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import data from './data.json'

const { news } = data
import SplitText from './components/SplitText'
import TextAnimation from './components/TextAnimation'
import StaggeredMenu from './components/StaggeredMenu'
import FluidMorphBg from './components/FluidMorphBg'
import AdminPanel from './components/AdminPanel'

const DEFAULT_PRODUCTS = []

const DEFAULT_USERS = []

const DEFAULT_ORDERS = []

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

function ProductCard({ product, onBuy }) {
  return (
    <div className="product-item">
      <div className="card shadow">
        <img src={product.image} alt={product.alt || product.title} className="product-img" />
      </div>
      <div className="product-info">
        <span className="product-category-tag">{product.category || 'Dispositivo'}</span>
        <h2>{product.title}</h2>
        {product.description ? (
          <div
            className="product-rich-desc"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        ) : (
          <p className="product-no-desc">Sin descripción adicional.</p>
        )}
        <div className="price-action">
          <div>
            <p className="price">Precio: {product.price}</p>
            <p className="stock-info">Stock: {product.stock ?? 0} disponibles</p>
          </div>
          <button
            type="button"
            className="buy-btn"
            disabled={product.stock <= 0}
            onClick={() => onBuy(product)}
          >
            {product.stock <= 0 ? 'AGOTADO' : (
              <>COMPRAR <i className="fa fa-credit-card" aria-hidden="true" /></>
            )}
          </button>
        </div>
      </div>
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

function OrderSection({ product, visible, onConfirmOrder }) {
  const [ordered, setOrdered] = useState(false)

  const handleOrder = () => {
    if (!product) return
    onConfirmOrder(product)
    setOrdered(true)
    setTimeout(() => setOrdered(false), 3500)
  }

  return (
    <div className="pedido-container" id="pedido-section" style={{ display: visible ? 'block' : 'none' }}>
      <div className="pedido-layout">
        <div className="pedido-image-box">
          <img
            id="pedido-img"
            src={product?.image ?? ''}
            alt={product?.title ?? ''}
            className="pedido-img"
            style={{ display: product ? 'block' : 'none' }}
          />
          <div
            id="pedido-placeholder"
            className="pedido-placeholder"
            style={{ display: product ? 'none' : 'flex' }}
          >
            <svg className="placeholder-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
            </svg>
            <p>Selecciona un producto</p>
          </div>
        </div>

        <div className="pedido-info">
          <h1 id="pedido-title" className="pedido-title">
            {product ? product.title : 'Selecciona un producto'}
          </h1>

          <div className="pedido-meta">
            <p id="pedido-price" className="pedido-price">{product ? product.price : '—'}</p>
            <div className="pedido-rating">
              <div className="stars">
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
                <i className="fa fa-star" />
              </div>
              <span>(5.0)</span>
              <a href="#">128 Reseñas</a>
            </div>
          </div>

          <div className="pedido-actions">
            <button type="button" className="pedido-btn secondary">
              <i className="fa fa-heart" /> Añadir a favoritos
            </button>
            <button
              type="button"
              className="pedido-btn primary"
              disabled={!product}
              onClick={handleOrder}
            >
              <i className="fa fa-shopping-cart" /> {ordered ? '¡Pedido Confirmado!' : 'Añadir al carrito'}
            </button>
          </div>

          <hr className="pedido-divider" />

          <div id="pedido-features" className="pedido-features">
            {product ? (
              <>
                <p><strong>Categoría:</strong> {product.category || 'General'}</p>
                <p><strong>Stock disponible:</strong> {product.stock ?? 0} unidades</p>
                {product.description && (
                  <div
                    className="pedido-desc-content"
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                )}
                <p style={{ marginTop: '18px', opacity: 0.8 }}>
                  Producto de alta gama seleccionado desde AURA. Envío prioritario y garantía oficial incluida.
                </p>
              </>
            ) : (
              <p>
                Haz clic en el botón <strong>COMPRAR</strong> de cualquier producto en ARTÍCULOS para ver aquí el detalle de tu pedido.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LoginSection({ visible, onNavigate, onLogin }) {
  if (!visible) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    onLogin?.({ name: email.split('@')[0], email, role: 'Cliente' })
    onNavigate('perfil')
  }

  return (
    <section className="auth-container" aria-label="Iniciar sesión">
      <form className="auth-card" onSubmit={handleSubmit}>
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

function RegisterSection({ visible, onNavigate, onRegister }) {
  if (!visible) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    onRegister?.({ name, email, role: 'Cliente' })
    onNavigate('perfil')
  }

  return (
    <section className="auth-container" aria-label="Registrar">
      <form className="auth-card" onSubmit={handleSubmit}>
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

function ProfileSection({ visible, currentUser, onNavigate }) {
  if (!visible) return null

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
          <p><strong>Miembro:</strong> {currentUser?.role || 'AURA'}</p>
        </div>
        <div style={{ marginTop: '20px' }}>
          <button
            type="button"
            className="pedido-btn secondary"
            onClick={() => onNavigate('administracion')}
          >
            Ir a Administración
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

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_current_user')
      return saved ? JSON.parse(saved) : { name: 'Admin AURA', email: 'admin@aura.com', role: 'Admin' }
    } catch {
      return { name: 'Admin AURA', email: 'admin@aura.com', role: 'Admin' }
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

  const buy = (product) => {
    setSelectedProduct(product)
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

  const handleConfirmOrder = (product) => {
    const newOrder = {
      id: `ord-${Date.now()}`,
      productTitle: product.title,
      price: product.price,
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Confirmado',
    }
    setOrders((prev) => [newOrder, ...prev])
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
            aria-label="Abrir perfil o administración"
            onClick={() => navigate(isAdminView ? 'home' : 'login')}
            title={isAdminView ? 'Ir a Tienda' : 'Iniciar Sesión'}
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
        <div
          className="product-container"
          id="product-section"
          style={{ display: view === 'articulos' ? 'flex' : 'none' }}
        >
          {filteredProducts.length === 0 ? (
            <p className="empty-state">
              {searchQuery ? 'No se encontraron artículos que coincidan con tu búsqueda.' : 'Aún no hay artículos disponibles.'}
            </p>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onBuy={buy} />
            ))
          )}
        </div>

        <NewsSection visible={view === 'ultimate'} />

        <OrderSection
          product={selectedProduct}
          visible={view === 'pedido'}
          onConfirmOrder={handleConfirmOrder}
        />

        <LoginSection
          visible={view === 'login'}
          onNavigate={navigate}
          onLogin={setCurrentUser}
        />

        <RegisterSection
          visible={view === 'registrar'}
          onNavigate={navigate}
          onRegister={handleRegisterUser}
        />

        <ProfileSection
          visible={view === 'perfil'}
          currentUser={currentUser}
          onNavigate={navigate}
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

