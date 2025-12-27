<template>
    <div class="card-comerciales">
        <h1>Gestor de Guiones y Presentaciones Comerciales</h1>

        <!-- Tabs de navegación -->
        <div class="tabs">
            <button 
                v-for="tab in tabs" 
                :key="tab" 
                @click="activeTab = tab"
                :class="{ active: activeTab === tab }"
            >
                {{ tab }}
            </button>
        </div>

        <!-- Tab: Guiones -->
        <div v-if="activeTab === 'Guiones'" class="tab-content">
            <h2>Biblioteca de Guiones</h2>
            <input 
                v-model="searchGuion" 
                type="text" 
                placeholder="Buscar guión..."
                class="search-input"
            />
            <div class="guiones-list">
                <div 
                    v-for="guion in filteredGuiones" 
                    :key="guion.id" 
                    class="guion-card"
                    @click="selectGuion(guion)"
                >
                    <h3>{{ guion.titulo }}</h3>
                    <p>{{ guion.descripcion }}</p>
                </div>
            </div>
            <div v-if="selectedGuion" class="guion-detail">
                <h3>{{ selectedGuion.titulo }}</h3>
                <p>{{ selectedGuion.contenido }}</p>
            </div>
        </div>

        <!-- Tab: Presentaciones -->
        <div v-if="activeTab === 'Presentaciones'" class="tab-content">
            <h2>Presentaciones Comerciales</h2>
            <div class="presentaciones-list">
                <div 
                    v-for="pres in presentaciones" 
                    :key="pres.id" 
                    class="presentacion-card"
                >
                    <h3>{{ pres.titulo }}</h3>
                    <p>{{ pres.duracion }}</p>
                    <button @click="viewPresentation(pres)">Ver</button>
                </div>
            </div>
            <div v-if="selectedPresentation" class="presentacion-detail">
                <h3>{{ selectedPresentation.titulo }}</h3>
                <div v-html="selectedPresentation.contenido"></div>
            </div>
        </div>

        <!-- Tab: Simulador de Objeciones -->
        <div v-if="activeTab === 'Simulador'" class="tab-content">
            <h2>Simulador de Objeciones</h2>
            <div class="simulador">
                <select v-model="selectedObjecion" class="select-objecion">
                    <option value="">Selecciona una objeción...</option>
                    <option 
                        v-for="obj in objeciones" 
                        :key="obj.id" 
                        :value="obj.id"
                    >
                        {{ obj.objecion }}
                    </option>
                </select>

                <div v-if="selectedObjecion" class="respuesta-objecion">
                    <h3>Objeción:</h3>
                    <p class="objecion-texto">{{ getObjecionTexto(selectedObjecion) }}</p>
                    
                    <h3>Respuesta Recomendada:</h3>
                    <p class="respuesta-texto">{{ getObjecionRespuesta(selectedObjecion) }}</p>
                    
                    <h3>Alternativas:</h3>
                    <ul>
                        <li v-for="(alt, index) in getObjecionAlternativas(selectedObjecion)" :key="index">
                            {{ alt }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'CardComerciales',
    data() {
        return {
            activeTab: 'Guiones',
            tabs: ['Guiones', 'Presentaciones', 'Simulador'],
            searchGuion: '',
            selectedGuion: null,
            selectedPresentation: null,
            selectedObjecion: '',
            
            guiones: [
                {
                    id: 1,
                    titulo: 'Guión de Contacto Inicial',
                    descripcion: 'Presentación profesional para primer contacto',
                    contenido: 'Hola, me llamo... Trabajo con empresas como la suya para... ¿Tienes 2 minutos para hablar?'
                },
                {
                    id: 2,
                    titulo: 'Guión de Cierre',
                    descripcion: 'Técnica para cerrar la venta',
                    contenido: 'Basándome en lo que hemos hablado, lo ideal sería comenzar esta semana. ¿Te parece el martes o miércoles?'
                },
                {
                    id: 3,
                    titulo: 'Guión de Seguimiento',
                    descripcion: 'Contacto post-presentación',
                    contenido: 'Solo quería verificar si recibiste la propuesta y si tienes alguna pregunta al respecto.'
                }
            ],
            
            presentaciones: [
                {
                    id: 1,
                    titulo: 'Presentación Ejecutiva',
                    duracion: '10 minutos',
                    contenido: '<h4>Propuesta de Valor</h4><p>Incrementa ventas un 30%...</p>'
                },
                {
                    id: 2,
                    titulo: 'Demostración Técnica',
                    duracion: '20 minutos',
                    contenido: '<h4>Características del Producto</h4><p>Integración fácil, soporte 24/7...</p>'
                }
            ],
            
            objeciones: [
                {
                    id: 1,
                    objecion: 'Es muy caro',
                    respuesta: 'Entiendo que el precio es importante. Sin embargo, considerando el ROI en 3 meses, la inversión se recupera rápidamente.',
                    alternativas: [
                        'Podemos ofrecer un plan de pagos',
                        'Hay opciones de paquete básico más accesibles',
                        'Comparemos valor con otras soluciones'
                    ]
                },
                {
                    id: 2,
                    objecion: 'No tenemos presupuesto ahora',
                    respuesta: 'Perfecto, entiendo. ¿Cuándo podría revisarse el presupuesto? Podemos programar una revisión para ese momento.',
                    alternativas: [
                        'Podemos esperar al próximo trimestre',
                        'Implementamos en fase piloto sin costo inicial',
                        'Hacemos una prueba gratuita de 30 días'
                    ]
                },
                {
                    id: 3,
                    objecion: 'Necesitamos pensarlo',
                    respuesta: 'Por supuesto, es una decisión importante. ¿Qué aspectos específicos te gustaría analizar?',
                    alternativas: [
                        'Te envío información detallada para revisar',
                        'Agendamos una llamada en 48 horas para aclarar dudas',
                        'Puedo conectarte con un cliente actual que use el servicio'
                    ]
                },
                {
                    id: 4,
                    objecion: 'Ya tenemos proveedor',
                    respuesta: 'Excelente, ¿cómo está siendo su experiencia? Muchas empresas como ustedes logran mejoras adicionales combinando soluciones.',
                    alternativas: [
                        'Podemos ser complementarios a su actual solución',
                        'Ofrecemos migración sin downtime',
                        'Tenemos referencias de cambios exitosos'
                    ]
                }
            ]
        }
    },
    computed: {
        filteredGuiones() {
            return this.guiones.filter(g => 
                g.titulo.toLowerCase().includes(this.searchGuion.toLowerCase()) ||
                g.descripcion.toLowerCase().includes(this.searchGuion.toLowerCase())
            )
        }
    },
    methods: {
        selectGuion(guion) {
            this.selectedGuion = guion
        },
        viewPresentation(pres) {
            this.selectedPresentation = pres
        },
        getObjecionTexto(id) {
            const obj = this.objeciones.find(o => o.id == id)
            return obj ? obj.objecion : ''
        },
        getObjecionRespuesta(id) {
            const obj = this.objeciones.find(o => o.id == id)
            return obj ? obj.respuesta : ''
        },
        getObjecionAlternativas(id) {
            const obj = this.objeciones.find(o => o.id == id)
            return obj ? obj.alternativas : []
        }
    }
}
</script>

<style scoped>
.card-comerciales {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #ffffff;
}

.tabs {
    display: flex;
    gap: 10px;
    margin: 20px 0;
    border-bottom: 2px solid #e0f2f1;
}

.tabs button {
    padding: 12px 24px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    border-bottom: 3px solid transparent;
    transition: all 0.3s;
    color: #558b2f;
    font-weight: 500;
}

.tabs button.active {
    color: #2e7d32;
    border-bottom-color: #2e7d32;
    font-weight: bold;
}

.tabs button:hover {
    color: #2e7d32;
}

.tab-content {
    margin-top: 20px;
}

.search-input {
    padding: 12px 15px;
    width: 100%;
    border: 2px solid #c8e6c9;
    border-radius: 8px;
    margin-bottom: 15px;
    font-size: 14px;
    transition: border-color 0.3s;
}

.search-input:focus {
    outline: none;
    border-color: #2e7d32;
    box-shadow: 0 0 8px rgba(46, 125, 50, 0.1);
}

.guiones-list, .presentaciones-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 15px;
    margin-bottom: 20px;
}

.guion-card, .presentacion-card {
    padding: 20px;
    border: 1px solid #c8e6c9;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s;
    background: #f1f8f6;
}

.guion-card:hover, .presentacion-card:hover {
    box-shadow: 0 8px 16px rgba(46, 125, 50, 0.15);
    transform: translateY(-4px);
    border-color: #2e7d32;
    background: #ffffff;
}

.guion-card h3, .presentacion-card h3 {
    color: #2e7d32;
    margin-bottom: 10px;
}

.guion-card p, .presentacion-card p {
    color: #666;
}

.guion-detail, .presentacion-detail {
    background: linear-gradient(135deg, #f1f8f6 0%, #e8f5e9 100%);
    padding: 25px;
    border-radius: 12px;
    margin-top: 15px;
    border-left: 5px solid #2e7d32;
}

.simulador {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.select-objecion {
    padding: 12px 15px;
    border: 2px solid #c8e6c9;
    border-radius: 8px;
    font-size: 14px;
    cursor: pointer;
    transition: border-color 0.3s;
    background: white;
    color: #333;
}

.select-objecion:focus {
    outline: none;
    border-color: #2e7d32;
}

.respuesta-objecion {
    background: #f1f8f6;
    padding: 25px;
    border-left: 5px solid #2e7d32;
    border-radius: 12px;
}

.respuesta-objecion h3 {
    color: #2e7d32;
    margin-top: 15px;
    margin-bottom: 10px;
}

.objecion-texto, .respuesta-texto {
    background: white;
    padding: 15px;
    border-radius: 8px;
    margin: 10px 0;
    font-style: italic;
    color: #555;
    border-left: 3px solid #81c784;
}

.respuesta-objecion ul {
    list-style: none;
    padding: 0;
}

.respuesta-objecion li {
    padding: 12px 15px;
    background: white;
    margin-bottom: 10px;
    border-radius: 8px;
    border-left: 3px solid #81c784;
    color: #555;
}

button {
    padding: 10px 20px;
    background: #2e7d32;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    font-weight: 500;
}

button:hover {
    background: #1b5e20;
    box-shadow: 0 4px 12px rgba(46, 125, 50, 0.2);
}

h1 {
    color: #2e7d32;
}

h2, h3 {
    color: #2e7d32;
}
</style>
