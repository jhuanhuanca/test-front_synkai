<template>
    <div class="card-productos-container">
        <!-- Tabs de navegación -->
        <div class="tabs-container">
            <button
                v-for="tab in tabs"
                :key="tab"
                @click="activeTab = tab"
                :class="{ active: activeTab === tab }"
                class="tab-btn"
            >
                {{ tab }}
            </button>
        </div>

        <!-- TAB: Registro de Cliente -->
        <div v-if="activeTab === 'Registro'" class="tab-content">
            <h2>Registro de Cliente</h2>
            <form @submit.prevent="guardarCliente" class="form-registro">
                <div class="form-group">
                    <label>Nombre</label>
                    <input v-model="cliente.nombre" type="text" required />
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input v-model="cliente.email" type="email" required />
                </div>
                <div class="form-group">
                    <label>Teléfono</label>
                    <input v-model="cliente.telefono" type="tel" />
                </div>
                <div class="form-group">
                    <label>Dolencias/Problemas</label>
                    <textarea v-model="cliente.dolencias" rows="4" placeholder="Describa sus dolencias..."></textarea>
                </div>
                <button type="submit" class="btn-primary">Registrar Cliente</button>
            </form>
            <p v-if="mensajeRegistro" class="mensaje-exito">{{ mensajeRegistro }}</p>
        </div>

        <!-- TAB: Productos Recomendados -->
        <div v-if="activeTab === 'Productos'" class="tab-content">
            <h2>Productos Recomendados</h2>
            <div class="productos-grid">
                <div v-for="producto in productosRecomendados" :key="producto.id" class="producto-card">
                    <h3>{{ producto.nombre }}</h3>
                    <p class="descripcion">{{ producto.descripcion }}</p>
                    
                    <div class="videos-section">
                        <div class="video-item">
                            <h4>Video de Recomendación</h4>
                            <iframe 
                                v-if="producto.videoRecomendacion"
                                :src="producto.videoRecomendacion"
                                width="100%" height="200" allowfullscreen
                            ></iframe>
                            <button @click="compartirVideo(producto.id, 'recomendacion')" class="btn-compartir">
                                📤 Compartir
                            </button>
                        </div>
                        <div class="video-item">
                            <h4>Testimonio</h4>
                            <iframe 
                                v-if="producto.videoTestimonio"
                                :src="producto.videoTestimonio"
                                width="100%" height="200" allowfullscreen
                            ></iframe>
                            <button @click="compartirVideo(producto.id, 'testimonio')" class="btn-compartir">
                                📤 Compartir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- TAB: Plantillas de Mensajes -->
        <div v-if="activeTab === 'Mensajes'" class="tab-content">
            <h2>Plantillas de Mensajes</h2>
            
            <div class="plantillas-section">
                <h3>Presentación de Productos</h3>
                <div v-for="(msg, idx) in plantillas.presentacion" :key="'pres-' + idx" class="plantilla-card">
                    <p>{{ msg }}</p>
                    <button @click="copiarPlantilla(msg)" class="btn-copiar">📋 Copiar</button>
                </div>
            </div>

            <div class="plantillas-section">
                <h3>Invitación al Negocio</h3>
                <div v-for="(msg, idx) in plantillas.invitacion" :key="'inv-' + idx" class="plantilla-card">
                    <p>{{ msg }}</p>
                    <button @click="copiarPlantilla(msg)" class="btn-copiar">📋 Copiar</button>
                </div>
            </div>
        </div>

        <!-- TAB: Compensación -->
        <div v-if="activeTab === 'Compensación'" class="tab-content">
            <h2>Plan de Compensación</h2>
            <div class="compensacion-info">
                <h3>Estructura de Comisiones</h3>
                <ul>
                    <li>Venta Directa: 25% de comisión</li>
                    <li>Primer Nivel (Red): 10% de comisión</li>
                    <li>Segundo Nivel: 5% de comisión</li>
                    <li>Bonificación por volumen mensual</li>
                </ul>
                <p class="nota">Consulta el documento de compensación para más detalles.</p>
            </div>
        </div>

        <!-- Notificación -->
        <div v-if="mostrarNotificacion" class="notificacion">
            ✓ {{ mensajeNotificacion }}
        </div>
    </div>
</template>

<script>
export default {
    name: 'CardProductos',
    data() {
        return {
            activeTab: 'Registro',
            tabs: ['Registro', 'Productos', 'Mensajes', 'Compensación'],
            
            cliente: {
                nombre: '',
                email: '',
                telefono: '',
                dolencias: ''
            },
            
            mensajeRegistro: '',
            mostrarNotificacion: false,
            mensajeNotificacion: '',
            
            productosRecomendados: [
                {
                    id: 1,
                    nombre: 'Producto Premium Plus',
                    descripcion: 'Fórmula avanzada con ingredientes naturales para dolores articulares y musculares.',
                    videoRecomendacion: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                    videoTestimonio: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                },
                {
                    id: 2,
                    nombre: 'Suplemento Energía Total',
                    descripcion: 'Aumenta energía y vitalidad. Ideal para personas activas.',
                    videoRecomendacion: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                    videoTestimonio: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
                }
            ],
            
            plantillas: {
                presentacion: [
                    '¡Hola! 👋 Te presento nuestro producto Premium. Con ingredientes naturales, ayuda a aliviar dolores y mejorar tu calidad de vida. ¿Te gustaría conocer más?',
                    'Descubrí este producto increíble que está transformando vidas. ¡Mira el video de testimonios! Muchas personas ya sienten los beneficios.',
                    'Nuestros productos están formulados científicamente para resultados reales. ¿Quieres saber cómo pueden ayudarte?'
                ],
                invitacion: [
                    '¡Oportunidad de negocio! Únete a nuestro equipo y gana comisiones atractivas. Somos una empresa con 25+ años en el mercado. ¿Hablamos?',
                    'Estamos buscando personas emprendedoras como vos. Trabajo flexible, ganancias reales y capacitación continua. ¿Te animas?',
                    'Si te encanta emprender y buscas ingresos extras, tenemos la oportunidad perfecta para vos. ¡Conoce nuestro plan de compensación!'
                ]
            }
        };
    },
    
    methods: {
        guardarCliente() {
            this.mensajeRegistro = `✓ Cliente ${this.cliente.nombre} registrado exitosamente`;
            console.log('Cliente guardado:', this.cliente);
            setTimeout(() => {
                this.cliente = { nombre: '', email: '', telefono: '', dolencias: '' };
                this.mensajeRegistro = '';
            }, 3000);
        },
        
        compartirVideo(productoId, tipo) {
            const url = `${window.location.origin}?producto=${productoId}&tipo=${tipo}`;
            navigator.clipboard.writeText(url);
            this.mostrarNotif('Link de video copiado al portapapeles');
        },
        
        copiarPlantilla(texto) {
            navigator.clipboard.writeText(texto);
            this.mostrarNotif('Plantilla copiada al portapapeles');
        },
        
        mostrarNotif(msg) {
            this.mensajeNotificacion = msg;
            this.mostrarNotificacion = true;
            setTimeout(() => {
                this.mostrarNotificacion = false;
            }, 2000);
        }
    }
};
</script>

<style scoped>
.card-productos-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 20px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #ffffff 0%, #f0f9f7 100%);
    border-radius: 12px;
}

.tabs-container {
    display: flex;
    gap: 15px;
    margin-bottom: 30px;
    border-bottom: 2px solid #e0e0e0;
    padding-bottom: 0;
}

.tab-btn {
    padding: 12px 24px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-weight: 600;
    color: #666;
    border-bottom: 3px solid transparent;
    transition: all 0.3s ease;
    font-size: 15px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.tab-btn.active {
    color: #10b981;
    border-bottom-color: #10b981;
}

.tab-btn:hover {
    color: #10b981;
}

.tab-content {
    animation: fadeIn 0.4s ease;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

h2 {
    color: #1f2937;
    margin-bottom: 25px;
    font-size: 28px;
}

.form-registro {
    background: white;
    padding: 30px;
    border-radius: 12px;
    max-width: 500px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08);
    border-left: 5px solid #10b981;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #374151;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 12px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-family: inherit;
    font-size: 14px;
    transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.btn-primary {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 12px 32px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-size: 14px;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(16, 185, 129, 0.3);
}

.mensaje-exito {
    color: #10b981;
    margin-top: 20px;
    font-weight: 600;
    animation: slideIn 0.4s ease;
}

.productos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
    gap: 25px;
}

.producto-card {
    background: white;
    border-radius: 12px;
    padding: 25px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08);
    transition: all 0.3s ease;
    border-top: 4px solid #10b981;
}

.producto-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(16, 185, 129, 0.15);
}

.producto-card h3 {
    color: #10b981;
    margin-bottom: 12px;
    font-size: 18px;
}

.descripcion {
    color: #6b7280;
    margin-bottom: 20px;
    line-height: 1.6;
    font-size: 14px;
}

.videos-section {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.video-item h4 {
    margin-bottom: 10px;
    color: #374151;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.btn-compartir {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 10px;
    transition: all 0.3s ease;
    font-weight: 600;
    font-size: 13px;
}

.btn-compartir:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.plantillas-section {
    margin-bottom: 35px;
}

.plantillas-section h3 {
    color: #374151;
    margin-bottom: 18px;
    font-size: 18px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.plantilla-card {
    background: white;
    padding: 18px;
    border-left: 4px solid #10b981;
    border-radius: 8px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    box-shadow: 0 2px 8px rgba(16, 185, 129, 0.06);
    transition: all 0.3s ease;
}

.plantilla-card:hover {
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.12);
}

.plantilla-card p {
    flex: 1;
    color: #4b5563;
    margin: 0;
    font-size: 14px;
}

.btn-copiar {
    background: #f3f4f6;
    color: #374151;
    padding: 10px 18px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.3s ease;
    font-weight: 600;
    font-size: 13px;
}

.btn-copiar:hover {
    background: #10b981;
    color: white;
    border-color: #10b981;
}

.compensacion-info {
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08);
    border-left: 5px solid #10b981;
}

.compensacion-info h3 {
    color: #374151;
    margin-bottom: 20px;
}

.compensacion-info ul {
    list-style: none;
    padding: 0;
}

.compensacion-info li {
    padding: 15px;
    background: #f9fafb;
    margin-bottom: 12px;
    border-left: 4px solid #10b981;
    border-radius: 6px;
    color: #4b5563;
    font-size: 14px;
}

.nota {
    color: #6b7280;
    font-style: italic;
    margin-top: 20px;
    font-size: 14px;
}

.notificacion {
    position: fixed;
    bottom: 25px;
    right: 25px;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3);
    animation: slideIn 0.4s ease;
    font-weight: 600;
}

@keyframes slideIn {
    from {
        transform: translateX(400px);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}
</style>