<template>
    <div class="biblioteca-digital">
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                <h1>📚 Biblioteca Digital</h1>
                <p>Recursos de Network Marketing y Liderazgo</p>
            </div>
        </header>

        <!-- Filters -->
        <div class="content">
            <div class="filters">
                <select v-model="filtroTipo" class="filter-select">
                    <option value="">Todos los tipos</option>
                    <option value="ebook">E-Books</option>
                    <option value="guia">Guías</option>
                    <option value="plantilla">Plantillas</option>
                    <option value="audio">Audio</option>
                    <option value="video">Videos</option>
                </select>
                <input 
                    v-model="busqueda" 
                    type="text" 
                    placeholder="Buscar recursos..." 
                    class="filter-select"
                />
            </div>

            <!-- Resources Grid -->
            <div class="resource-grid">
                <div v-for="recurso in recursosFiltrados" :key="recurso.id" class="resource-card">
                    <div class="card-icon">{{ recurso.icono }}</div>
                    <h3>{{ recurso.titulo }}</h3>
                    <p class="card-type">{{ recurso.tipo }}</p>
                    <p>{{ recurso.descripcion }}</p>
                    <p class="card-meta">⭐ {{ recurso.descargas }} descargas</p>
                    <button class="btn-primary" @click="descargarRecurso(recurso)">📥 Descargar</button>
                </div>
            </div>

            <div v-if="recursosFiltrados.length === 0" class="no-results">
                No se encontraron recursos
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'CardBiblioteca',
    data() {
        return {
            filtroTipo: '',
            busqueda: '',
            recursos: [
                { id: 1, titulo: 'E-book: Fundamentos MLM', tipo: 'ebook', icono: '📕', descripcion: 'Guía completa de network marketing con estrategias comprobadas', descargas: 245 },
                { id: 2, titulo: 'Guía: Liderazgo Efectivo', tipo: 'guia', icono: '📗', descripcion: 'Desarrollo de habilidades de liderazgo para equipos', descargas: 189 },
                { id: 3, titulo: 'Plantilla: Plan de Negocios', tipo: 'plantilla', icono: '📄', descripcion: 'Template profesional lista para personalizar', descargas: 312 },
                { id: 4, titulo: 'Audio: Motivación Diaria', tipo: 'audio', icono: '🎙️', descripcion: 'Podcast de 15 minutos de motivación', descargas: 567 },
                { id: 5, titulo: 'Video: Técnicas de Ventas', tipo: 'video', icono: '🎬', descripcion: 'Tutorial en video de técnicas de cierre', descargas: 423 },
                { id: 6, titulo: 'Guía: Gestión de Equipos', tipo: 'guia', icono: '📗', descripcion: 'Cómo gestionar y motivar tu equipo de ventas', descargas: 198 }
            ]
        }
    },
    computed: {
        recursosFiltrados() {
            return this.recursos.filter(r => {
                const coincideTipo = !this.filtroTipo || r.tipo === this.filtroTipo;
                const coincideBusqueda = !this.busqueda || 
                    r.titulo.toLowerCase().includes(this.busqueda.toLowerCase()) ||
                    r.descripcion.toLowerCase().includes(this.busqueda.toLowerCase());
                return coincideTipo && coincideBusqueda;
            })
        }
    },
    methods: {
        descargarRecurso(recurso) {
            alert(`✓ Descargando: ${recurso.titulo}`);
        }
    }
}
</script>

<style scoped>
* {
    box-sizing: border-box;
}

.biblioteca-digital {
    min-height: 100vh;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.header {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 40px 20px;
    text-align: center;
}

.header-content h1 {
    margin: 0 0 10px 0;
    font-size: 2.5rem;
}

.header-content p {
    margin: 0;
    font-size: 1.1rem;
    opacity: 0.9;
}

.content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
}

.filters {
    display: flex;
    gap: 12px;
    margin-bottom: 32px;
}

.filter-select {
    padding: 12px 16px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    background: white;
    color: #374151;
    font-size: 14px;
    flex: 1;
    max-width: 300px;
    transition: all 0.3s ease;
}

.filter-select:focus {
    outline: none;
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.resource-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
}

.resource-card {
    background: white;
    padding: 28px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    transition: all 0.3s ease;
    border: 1px solid #e5e7eb;
}

.resource-card:hover {
    box-shadow: 0 8px 16px rgba(16, 185, 129, 0.15);
    transform: translateY(-4px);
}

.card-icon {
    font-size: 48px;
    margin-bottom: 16px;
}

.resource-card h3 {
    margin: 0 0 8px 0;
    color: #1f2937;
    font-size: 1.1rem;
}

.card-type {
    color: #10b981;
    font-size: 12px;
    font-weight: 600;
    margin: 0 0 8px 0;
    text-transform: uppercase;
}

.resource-card p {
    color: #6b7280;
    margin: 0 0 12px 0;
    line-height: 1.5;
    font-size: 0.95rem;
}

.card-meta {
    color: #9ca3af;
    font-size: 13px;
    margin-bottom: 16px !important;
}

.btn-primary {
    background: #10b981;
    color: white;
    border: none;
    padding: 10px 16px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    width: 100%;
}

.btn-primary:hover {
    background: #059669;
}

.no-results {
    text-align: center;
    color: #6b7280;
    padding: 40px 20px;
    font-size: 1.1rem;
}

@media (max-width: 768px) {
    .header-content h1 {
        font-size: 2rem;
    }

    .filters {
        flex-direction: column;
    }

    .filter-select {
        max-width: 100%;
    }

    .resource-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<style scoped>
* {
    box-sizing: border-box;
}

.biblioteca-digital {
    min-height: 100vh;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    padding: 0;
}

.header {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 40px 20px;
    text-align: center;
}

.header-content h1 {
    margin: 0 0 10px 0;
    font-size: 2.5rem;
}

.header-content p {
    margin: 0;
    font-size: 1.1rem;
    opacity: 0.9;
}

.content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
}

.tabs {
    display: flex;
    gap: 0;
    max-width: 1200px;
    margin: 0 auto;
    border-bottom: 2px solid #e5e7eb;
    background: white;
    padding: 0 20px;
}

.tabs button {
    padding: 16px 24px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    font-weight: 500;
    color: #6b7280;
    border-bottom: 3px solid transparent;
    transition: all 0.3s ease;
    position: relative;
    top: 2px;
}

.tabs button:hover {
    color: #10b981;
}

.tabs button.active {
    color: #10b981;
    border-bottom-color: #10b981;
}

.resource-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
}

.resource-card {
    background: white;
    padding: 28px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    transition: all 0.3s ease;
    border: 1px solid #e5e7eb;
}

.resource-card:hover {
    box-shadow: 0 8px 16px rgba(16, 185, 129, 0.15);
    transform: translateY(-4px);
}

.card-icon {
    font-size: 48px;
    margin-bottom: 16px;
}

.resource-card h3 {
    margin: 0 0 12px 0;
    color: #1f2937;
    font-size: 1.1rem;
}

.resource-card p {
    color: #6b7280;
    margin: 0 0 16px 0;
    line-height: 1.5;
}

.btn-primary, .btn-secondary, .btn-success {
    border: none;
    padding: 10px 16px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
}

.btn-primary {
    background: #10b981;
    color: white;
}

.btn-primary:hover {
    background: #059669;
}

.btn-secondary {
    background: #f0f9ff;
    color: #10b981;
    border: 1px solid #10b981;
}

.btn-secondary:hover {
    background: #10b981;
    color: white;
}

.btn-success {
    background: #10b981;
    color: white;
    width: 100%;
    padding: 12px;
}

.btn-success:hover {
    background: #059669;
}

.filters {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
}

.filter-select {
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    background: white;
    color: #374151;
    font-size: 14px;
    flex: 1;
    max-width: 300px;
}

.discussion-threads {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.thread {
    background: white;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    border-left: 4px solid #10b981;
}

.thread-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.thread-header h4 {
    margin: 0;
    color: #1f2937;
}

.badge {
    font-size: 12px;
    padding: 4px 12px;
    border-radius: 20px;
    font-weight: 500;
}

.badge.basico {
    background: #dbeafe;
    color: #1e40af;
}

.badge.intermedio {
    background: #fef3c7;
    color: #92400e;
}

.badge.avanzado {
    background: #fecaca;
    color: #991b1b;
}

.meta {
    font-size: 13px;
    color: #9ca3af;
    margin: 0 0 12px 0;
}

.contenido {
    color: #374151;
    line-height: 1.6;
    margin: 0 0 16px 0;
}

.form-container {
    background: white;
    padding: 32px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    max-width: 700px;
    margin: 0 auto;
}

.form-container h2 {
    margin: 0 0 24px 0;
    color: #1f2937;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    color: #374151;
    font-weight: 500;
    font-size: 14px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}

input, select, textarea {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 14px;
    font-family: inherit;
    transition: all 0.3s ease;
}

input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

textarea {
    resize: vertical;
    min-height: 120px;
}

@media (max-width: 768px) {
    .header-content h1 {
        font-size: 2rem;
    }

    .tabs {
        overflow-x: auto;
        padding: 0 10px;
    }

    .resource-grid {
        grid-template-columns: 1fr;
    }

    .filters {
        flex-direction: column;
    }

    .form-row {
        grid-template-columns: 1fr;
    }
}
</style>