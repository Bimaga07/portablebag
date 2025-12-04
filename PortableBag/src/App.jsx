
import React, { useState } from 'react';
// IMPORTANTE: Importar los iconos
import { ShoppingBag, Bike, ArrowRight, CheckCircle, Menu, X } from 'lucide-react';
// NOTA: He eliminado la importación de App.css para evitar errores, ya que usamos Tailwind.
//importacion de imagenes
import maleta_1 from "../images/maleta_1.jpg";
import maleta_2 from "../images/maleta_2.jpg";
import maleta_3 from "../images/maleta_3.jpg"

export default function App() {
  // CORRECCIÓN 1: Usamos 'currentView' para que coincida con el HTML de abajo
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderData, setOrderData] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Maleta Touring',
      category: 'Viaje Largo',
      price: '$450.000',
      // Usamos imágenes reales de ejemplo
      image: maleta_1,
      description: 'Capacidad máxima para viajes largos. Impermeable y resistente.'
    },
    {
      id: 2,
      name: 'Maleta Sport',
      category: 'Deportivo',
      price: '$320.000',
      image: maleta_2,
      description: 'Aerodinámica y ligera. Perfecta para motos de alto cilindraje.'
    },
    {
      id: 3,
      name: 'Maleta Urbana',
      category: 'Ciudad',
      price: '$180.000',
      image: maleta_3,
      description: 'Compacta y cómoda. Ideal para el día a día y oficina.'
    }
  ];

  const handleCustomize = (product) => {
    setSelectedProduct(product);
    setCurrentView('customize');
  };

  const goHome = () => {
    setCurrentView('home');
    setSelectedProduct(null);
    setOrderData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* --- HEADER --- */}
      <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={goHome}>
            {/* Aquí usamos el icono Bike */}
            <Bike className="h-8 w-8 text-yellow-500" />
            <span className="text-2xl font-bold tracking-tight">Portablebag</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <button onClick={goHome} className="hover:text-yellow-400 transition">Inicio</button>
            <button className="hover:text-yellow-400 transition">Catálogo</button>
          </div>
          <div className="md:hidden">
            <Menu className="h-6 w-6" />
          </div>
        </div>
      </nav>

      {/* --- CONTENIDO --- */}
      <main className="container mx-auto p-4 py-8">
        
        {/* VISTA HOME */}
        {currentView === 'home' && (
          <div className="space-y-12">
            <div className="text-center py-10 bg-white rounded-2xl shadow-sm border border-gray-100">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-4">
                Tu viaje, <span className="text-yellow-500">tu estilo</span>.
              </h1>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Maletas diseñadas por motociclistas para motociclistas.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                <ShoppingBag className="mr-2" /> Modelos Disponibles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {products.map((product) => (
                  // CORRECCIÓN: Llamamos al componente ProductCard definido abajo
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onCustomize={handleCustomize} 
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VISTA PERSONALIZAR */}
        {currentView === 'customize' && selectedProduct && (
          <CustomizationForm 
            product={selectedProduct} 
            onCancel={goHome}
            onSubmit={(data) => {
              setOrderData(data);
              setCurrentView('success');
            }}
          />
        )}

        {/* VISTA ÉXITO */}
        {currentView === 'success' && orderData && (
          <SuccessView 
            order={orderData} 
            onReset={goHome} 
          />
        )}

      </main>

      <footer className="bg-slate-900 text-gray-400 py-8 text-center mt-12">
        <p>© 2024 Portablebag - Proyecto Formativo SENA</p>
      </footer>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* COMPONENTES HIJOS (DEFINIDOS AQUÍ MISMO)                  */
/* -------------------------------------------------------------------------- */

function ProductCard({ product, onCustomize }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col">
      <div className="h-48 overflow-hidden relative">
        {/* Si no hay imagen, mostramos un cuadro gris */}
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">Sin Imagen</div>
        )}
        <div className="absolute top-2 right-2 bg-yellow-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">
          {product.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{product.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-slate-900">{product.price}</span>
          <button 
            onClick={() => onCustomize(product)}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition flex items-center text-sm font-medium"
          >
            Personalizar <ArrowRight className="ml-1 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function CustomizationForm({ product, onCancel, onSubmit }) {
  const [formData, setFormData] = useState({
    color: 'Negro Mate',
    customText: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, product });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Personalizando: {product.name}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-red-500"><X /></button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Color Principal</label>
          <div className="grid grid-cols-2 gap-4">
            {['Negro Mate', 'Gris Urbano', 'Rojo Sport', 'Amarillo Neon'].map((color) => (
              <div 
                key={color}
                onClick={() => setFormData({...formData, color})}
                className={`p-3 border rounded-lg cursor-pointer flex items-center justify-between ${
                  formData.color === color ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200'
                }`}
              >
                <span className="text-sm font-medium">{color}</span>
                {formData.color === color && <CheckCircle className="h-4 w-4 text-yellow-500" />}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Correo de Contacto</label>
          <input 
            type="email" 
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="tu@email.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button type="button" onClick={onCancel} className="w-1/3 py-3 border rounded-lg">Cancelar</button>
          <button type="submit" className="w-2/3 py-3 bg-slate-900 text-white rounded-lg">Confirmar Pedido</button>
        </div>
      </form>
    </div>
  );
}

function SuccessView({ order, onReset }) {
  return (
    <div className="max-w-md mx-auto text-center py-12 px-4">
      <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="h-10 w-10 text-green-600" />
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-2">¡Pedido Recibido!</h2>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-left mb-8 mt-4">
        <p><strong>Producto:</strong> {order.product.name}</p>
        <p><strong>Color:</strong> {order.color}</p>
        <p><strong>Email:</strong> {order.email}</p>
      </div>
      <button onClick={onReset} className="text-slate-900 underline">Volver a la tienda</button>
    </div>
  );
}