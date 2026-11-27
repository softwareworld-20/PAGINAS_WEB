import { useState, useRef, useMemo } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts'

export default function AdminPanel({
  activeTab = 'dashboard',
  onSelectTab,
  products = [],
  onAddProduct,
  onDeleteProduct,
  onToggleProductStatus,
  orders = [],
  users = [],
}) {
  // Estados para el formulario de nuevo producto
  const [category, setCategory] = useState('Telefono')
  const [title, setTitle] = useState('')
  const [descriptionHtml, setDescriptionHtml] = useState('')
  const [stock, setStock] = useState(0)
  const [price, setPrice] = useState('')
  const [status, setStatus] = useState('en_venta') // 'en_venta' | 'almacenar'
  const [image, setImage] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [feedback, setFeedback] = useState('')

  const editorRef = useRef(null)
  const fileInputRef = useRef(null)

  // Ejecutar comando de formato para el editor tipo Google Docs / WYSIWYG
  const executeCommand = (command, value = null) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      setDescriptionHtml(editorRef.current.innerHTML)
    }
  }

  // Manejo de carga de imagen local (Drag and Drop / File Input)
  const handleFileProcess = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setFeedback('Por favor selecciona un archivo de imagen válido.')
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      setImage(e.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0])
    }
  }

  const handleCreateProduct = (e) => {
    e.preventDefault()
    if (!title.trim() || !price.trim()) {
      setFeedback('El nombre/modelo y el precio son obligatorios.')
      return
    }

    const currentDescription = editorRef.current ? editorRef.current.innerHTML : descriptionHtml

    const newProduct = {
      id: Date.now().toString(),
      category: category || 'General',
      title: title.trim(),
      description: currentDescription || '',
      stock: parseInt(stock, 10) || 0,
      price: price.trim().startsWith('$') ? price.trim() : `$${price.trim()}`,
      status: status, // 'en_venta' o 'almacenar'
      image: image.trim() || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60',
      alt: title.trim(),
    }

    onAddProduct(newProduct)

    // Resetear formulario
    setTitle('')
    setCategory('Telefono')
    setPrice('')
    setStock(0)
    setStatus('en_venta')
    setImage('')
    setDescriptionHtml('')
    if (editorRef.current) {
      editorRef.current.innerHTML = ''
    }

    setFeedback(
      status === 'en_venta'
        ? '¡Producto guardado y puesto en venta! Ya es visible en /articulos.'
        : '¡Producto guardado en almacenamiento! No será visible en la tienda pública.'
    )
    setTimeout(() => setFeedback(''), 5000)
  }

  const activeProductsCount = products.filter((p) => p.status === 'en_venta').length
  const storedProductsCount = products.filter((p) => p.status === 'almacenar').length

  // Métricas y datos para los gráficos Tremor-like
  const categoryData = useMemo(() => {
    const counts = {}
    products.forEach((p) => {
      const cat = p.category || 'General'
      counts[cat] = (counts[cat] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [products])

  const stockBarData = useMemo(() => {
    return products.slice(0, 7).map((p) => ({
      name: p.title.length > 14 ? `${p.title.slice(0, 12)}...` : p.title,
      stock: p.stock ?? 0,
      fullName: p.title,
    }))
  }, [products])

  const ordersTimelineData = useMemo(() => {
    if (orders.length === 0) {
      return [
        { date: 'Semana 1', pedidos: 0, volumen: 0 },
        { date: 'Semana 2', pedidos: 0, volumen: 0 },
        { date: 'Semana 3', pedidos: 0, volumen: 0 },
        { date: 'Semana 4', pedidos: 0, volumen: 0 },
      ]
    }
    return orders.map((o, idx) => ({
      date: o.date || `Orden #${idx + 1}`,
      pedidos: idx + 1,
      volumen: parseFloat(o.price?.replace(/[^0-9.]/g, '') || 0),
    }))
  }, [orders])

  const TREMOR_COLORS = ['#38bdf8', '#818cf8', '#34d399', '#f472b6', '#fbbf24', '#a78bfa', '#fb7185']

  return (
    <div className="admin-panel-container">
      {/* Pestañas de administración */}
      <div className="admin-tabs-nav" role="tablist">
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => onSelectTab('dashboard')}
        >
          <i className="fa fa-tachometer" /> Dashboard
        </button>
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'usuarios' ? 'active' : ''}`}
          onClick={() => onSelectTab('usuarios')}
        >
          <i className="fa fa-users" /> Lista de Usuarios ({users.length})
        </button>
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'productos' ? 'active' : ''}`}
          onClick={() => onSelectTab('productos')}
        >
          <i className="fa fa-mobile" /> Productos ({products.length})
        </button>
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'pedidos' ? 'active' : ''}`}
          onClick={() => onSelectTab('pedidos')}
        >
          <i className="fa fa-shopping-bag" /> Lista de pedidos ({orders.length})
        </button>
      </div>

      {/* 1. DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="admin-view-content">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span className="stat-label">Total Productos</span>
              <span className="stat-value">{products.length}</span>
              <span className="stat-sub">{activeProductsCount} en venta / {storedProductsCount} almacenados</span>
            </div>
            <div className="admin-stat-card">
              <span className="stat-label">Usuarios Registrados</span>
              <span className="stat-value">{users.length}</span>
              <span className="stat-sub">Cuentas en el sistema</span>
            </div>
            <div className="admin-stat-card">
              <span className="stat-label">Pedidos Realizados</span>
              <span className="stat-value">{orders.length}</span>
              <span className="stat-sub">Órdenes registradas</span>
            </div>
            <div className="admin-stat-card">
              <span className="stat-label">Estado del Servidor</span>
              <span className="stat-value live-badge">ONLINE</span>
              <span className="stat-sub">AURA Engine v2.5</span>
            </div>
          </div>

          {/* Tremor-like Charts Section */}
          <div className="tremor-charts-grid">
            {/* Gráfico 1: Distribución por Categoría (Donut Chart) */}
            <div className="tremor-card">
              <div className="tremor-card-header">
                <div>
                  <h4 className="tremor-title">Distribución por Categoría</h4>
                  <p className="tremor-subtitle">Proporción de inventario actual</p>
                </div>
                <span className="tremor-badge">{categoryData.length} Categorías</span>
              </div>

              {categoryData.length === 0 ? (
                <div className="tremor-empty-chart">
                  <i className="fa fa-pie-chart fa-2x" />
                  <p>Sin datos de categorías (0 productos)</p>
                </div>
              ) : (
                <div className="tremor-chart-wrapper">
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={TREMOR_COLORS[index % TREMOR_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1f1f1f',
                          borderColor: 'rgba(255,255,255,0.15)',
                          borderRadius: '8px',
                          color: '#FFFFF0',
                        }}
                      />
                      <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: '#FFFFF0' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Gráfico 2: Nivel de Stock por Producto (Bar Chart) */}
            <div className="tremor-card">
              <div className="tremor-card-header">
                <div>
                  <h4 className="tremor-title">Nivel de Stock por Producto</h4>
                  <p className="tremor-subtitle">Unidades disponibles en almacén</p>
                </div>
                <span className="tremor-badge">Top Modelos</span>
              </div>

              {stockBarData.length === 0 ? (
                <div className="tremor-empty-chart">
                  <i className="fa fa-bar-chart fa-2x" />
                  <p>Sin stock registrado (0 productos)</p>
                </div>
              ) : (
                <div className="tremor-chart-wrapper">
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={stockBarData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="name" stroke="rgba(255,255,240,0.6)" fontSize={12} tickLine={false} />
                      <YAxis stroke="rgba(255,255,240,0.6)" fontSize={12} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1f1f1f',
                          borderColor: 'rgba(255,255,255,0.15)',
                          borderRadius: '8px',
                          color: '#FFFFF0',
                        }}
                        formatter={(val) => [`${val} unidades`, 'Stock']}
                      />
                      <Bar dataKey="stock" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Gráfico 3: Flujo de Pedidos y Actividad (Area Chart Full Width) */}
            <div className="tremor-card tremor-card-full">
              <div className="tremor-card-header">
                <div>
                  <h4 className="tremor-title">Rendimiento y Volumen de Pedidos</h4>
                  <p className="tremor-subtitle">Actividad acumulada y tendencia en el sistema</p>
                </div>
                <span className="tremor-badge green">En tiempo real</span>
              </div>

              <div className="tremor-chart-wrapper">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={ordersTimelineData} margin={{ top: 10, right: 20, left: -15, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPedidos" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#34d399" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="date" stroke="rgba(255,255,240,0.6)" fontSize={12} tickLine={false} />
                    <YAxis stroke="rgba(255,255,240,0.6)" fontSize={12} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1f1f1f',
                        borderColor: 'rgba(255,255,255,0.15)',
                        borderRadius: '8px',
                        color: '#FFFFF0',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="pedidos"
                      name="Pedidos Acumulados"
                      stroke="#34d399"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorPedidos)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="admin-dashboard-quick">
            <h3>Acciones Rápidas</h3>
            <div className="quick-actions-bar">
              <button
                type="button"
                className="pedido-btn primary"
                onClick={() => onSelectTab('productos')}
              >
                + Gestionar o Agregar Productos
              </button>
              <button
                type="button"
                className="pedido-btn secondary"
                onClick={() => onSelectTab('pedidos')}
              >
                Ver Lista de Pedidos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. LISTA DE USUARIOS */}
      {activeTab === 'usuarios' && (
        <div className="admin-view-content">
          <div className="admin-header-row">
            <h2>Usuarios del Sistema</h2>
            <span className="counter-pill">{users.length} Registrados</span>
          </div>

          {users.length === 0 ? (
            <div className="admin-card-box">
              <p className="empty-state">No hay usuarios registrados en el sistema (0).</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id || u.email}>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td><span className={`role-badge ${u.role === 'Admin' ? 'admin' : 'client'}`}>{u.role || 'Cliente'}</span></td>
                      <td><span className="status-dot online">Activo</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3. PRODUCTOS */}
      {activeTab === 'productos' && (
        <div className="admin-view-content">
          <div className="admin-products-layout">
            {/* Formulario nuevo producto */}
            <div className="admin-card-box">
              <h3>Nuevo Producto</h3>
              <p className="admin-subtitle">Configura los detalles del producto, descripción enriquecida y estado de publicación.</p>

              {feedback && <div className="admin-alert success">{feedback}</div>}

              <form onSubmit={handleCreateProduct} className="admin-form-grid">
                {/* Categoría */}
                <label className="auth-field">
                  <span>Categoría del Producto *</span>
                  <select
                    className="admin-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="Telefono">Teléfono / Smartphone</option>
                    <option value="Laptop">Laptop / Computadora</option>
                    <option value="Tablet">Tablet</option>
                    <option value="Smartwatch">Smartwatch / Wearable</option>
                    <option value="Audio">Audio / Auriculares</option>
                    <option value="Accesorio">Accesorio</option>
                    <option value="Otro">Otro Dispositivo</option>
                  </select>
                </label>

                {/* Nombre / Modelo */}
                <label className="auth-field">
                  <span>Nombre / Modelo del Producto *</span>
                  <input
                    type="text"
                    placeholder="Ej. Aura Book Pro 16 o Aura Horizon Ultra"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </label>

                {/* Stock y Precio */}
                <div className="form-two-cols">
                  <label className="auth-field">
                    <span>Cantidad en Stock *</span>
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      required
                    />
                  </label>

                  <label className="auth-field">
                    <span>Precio *</span>
                    <input
                      type="text"
                      placeholder="Ej. $1,499 USD"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </label>
                </div>

                {/* Switch Poner en venta o Almacenar */}
                <div className="auth-field full-width">
                  <span>Estado de Distribución *</span>
                  <div className="switch-status-group">
                    <button
                      type="button"
                      className={`status-switch-btn ${status === 'en_venta' ? 'active-sale' : ''}`}
                      onClick={() => setStatus('en_venta')}
                    >
                      <i className="fa fa-check-circle" /> Poner en venta
                      <small>Visible en /articulos</small>
                    </button>
                    <button
                      type="button"
                      className={`status-switch-btn ${status === 'almacenar' ? 'active-store' : ''}`}
                      onClick={() => setStatus('almacenar')}
                    >
                      <i className="fa fa-archive" /> Almacenar
                      <small>Oculto en /articulos</small>
                    </button>
                  </div>
                </div>

                {/* Editor Enriquecido estilo Google Docs */}
                <div className="auth-field full-width">
                  <span>Descripción Detallada (Editor Enriquecido)</span>
                  <div className="wysiwyg-container">
                    <div className="wysiwyg-toolbar">
                      <button
                        type="button"
                        title="Negrita (Bold)"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('bold')}
                      >
                        <strong>B</strong>
                      </button>
                      <button
                        type="button"
                        title="Cursiva (Italic)"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('italic')}
                      >
                        <em>I</em>
                      </button>
                      <button
                        type="button"
                        title="Subrayado (Underline)"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('underline')}
                      >
                        <u>U</u>
                      </button>
                      <button
                        type="button"
                        title="Encabezado H1"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('formatBlock', '<h1>')}
                      >
                        H1
                      </button>
                      <button
                        type="button"
                        title="Encabezado H2"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('formatBlock', '<h2>')}
                      >
                        H2
                      </button>
                      <button
                        type="button"
                        title="Párrafo normal"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('formatBlock', '<p>')}
                      >
                        P
                      </button>
                      <button
                        type="button"
                        title="Lista de viñetas"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('insertUnorderedList')}
                      >
                        • Lista
                      </button>
                      <button
                        type="button"
                        title="Limpiar formato"
                        className="wysiwyg-btn"
                        onClick={() => executeCommand('removeFormat')}
                      >
                        Limpiar
                      </button>
                    </div>

                    <div
                      ref={editorRef}
                      className="wysiwyg-editor"
                      contentEditable
                      placeholder="Escribe aquí la descripción con formato libre, encabezados, negrita..."
                      onInput={() => {
                        if (editorRef.current) {
                          setDescriptionHtml(editorRef.current.innerHTML)
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Upload Imagen: Link + Drag & Drop */}
                <div className="auth-field full-width">
                  <span>Imagen del Producto (Enlace o Arrastrar / Subir)</span>
                  <input
                    type="url"
                    placeholder="Pega un enlace web (https://...) o arrastra un archivo abajo"
                    value={image.startsWith('data:') ? '' : image}
                    onChange={(e) => setImage(e.target.value)}
                    style={{ marginBottom: '10px' }}
                  />

                  <div
                    className={`dropzone-container ${dragActive ? 'drag-over' : ''} ${image ? 'has-preview' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFileProcess(e.target.files[0])
                        }
                      }}
                    />
                    {image ? (
                      <div className="dropzone-preview">
                        <img src={image} alt="Previsualización" />
                        <div className="dropzone-overlay">
                          <span>Haz clic o arrastra para cambiar imagen</span>
                        </div>
                      </div>
                    ) : (
                      <div className="dropzone-placeholder">
                        <i className="fa fa-cloud-upload fa-2x" />
                        <p><strong>Arrastra y suelta tu imagen aquí</strong></p>
                        <small>O haz clic para explorar tus archivos</small>
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-actions-row">
                  <button type="submit" className="pedido-btn primary full-width">
                    <i className="fa fa-check-circle" /> Guardar Producto
                  </button>
                </div>
              </form>
            </div>

            {/* Listado de productos existentes */}
            <div className="admin-card-box">
              <div className="admin-header-row">
                <h3>Catálogo en Sistema ({products.length})</h3>
                <span className="counter-pill">{activeProductsCount} Activos en Tienda</span>
              </div>

              {products.length === 0 ? (
                <p className="empty-state">No hay productos en el sistema (0). Completa el formulario para agregar el primero.</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Miniatura</th>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Stock</th>
                        <th>Precio</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <img src={p.image} alt={p.title} className="admin-prod-thumb" />
                          </td>
                          <td>
                            <strong>{p.title}</strong>
                          </td>
                          <td>
                            <span className="category-pill">{p.category || 'General'}</span>
                          </td>
                          <td>
                            <strong>{p.stock ?? 0}</strong> u.
                          </td>
                          <td>{p.price}</td>
                          <td>
                            <button
                              type="button"
                              className={`status-toggle-btn ${p.status === 'en_venta' ? 'on-sale' : 'stored'}`}
                              onClick={() => onToggleProductStatus?.(p.id)}
                              title="Haz clic para alternar entre En Venta y Almacenar"
                            >
                              {p.status === 'en_venta' ? 'En Venta' : 'Almacenado'}
                            </button>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="admin-delete-btn"
                              title="Eliminar producto"
                              onClick={() => {
                                if (window.confirm(`¿Deseas eliminar ${p.title}?`)) {
                                  onDeleteProduct(p.id)
                                }
                              }}
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. LISTA DE PEDIDOS */}
      {activeTab === 'pedidos' && (
        <div className="admin-view-content">
          <div className="admin-header-row">
            <h2>Pedidos de Clientes</h2>
            <span className="counter-pill">{orders.length} Órdenes</span>
          </div>

          {orders.length === 0 ? (
            <div className="admin-card-box">
              <p className="empty-state">Aún no se han recibido pedidos en el sistema (0).</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID Pedido</th>
                    <th>Producto</th>
                    <th>Total</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td><code>#{o.id.slice(-6)}</code></td>
                      <td><strong>{o.productTitle}</strong></td>
                      <td>{o.price}</td>
                      <td>{o.date}</td>
                      <td><span className="status-pill completed">{o.status || 'Completado'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
