<template>
    <div class="lms-container">
        <!-- Header -->
        <header class="lms-header">
            <div class="header-content">
                <h1>Campus Virtual</h1>
                <p class="subtitle">Tu plataforma de aprendizaje</p>
            </div>
            <div class="user-stats">
                <div class="stat-item">
                    <span class="stat-value">{{ userPoints }}</span>
                    <span class="stat-label">Puntos</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">#{{ userRank }}</span>
                    <span class="stat-label">Ranking</span>
                </div>
            </div>
        </header>

        <!-- Navegación -->
        <nav class="lms-nav">
            <button 
                v-for="tab in tabs" 
                :key="tab" 
                @click="activeTab = tab"
                :class="{ active: activeTab === tab }"
            >
                {{ tab }}
            </button>
        </nav>

        <!-- Cursos por Nivel -->
        <section v-if="activeTab === 'Cursos'" class="courses-section">
            <div v-for="nivel in niveles" :key="nivel" class="nivel-group">
                <h2>{{ nivel }}</h2>
                <div class="courses-grid">
                    <div 
                        v-for="curso in getCursosByNivel(nivel)" 
                        :key="curso.id"
                        class="course-card"
                        @click="selectCurso(curso)"
                    >
                        <div class="course-icon">📚</div>
                        <h3>{{ curso.nombre }}</h3>
                        <p>{{ curso.descripcion }}</p>
                        <div class="progress-bar">
                            <div class="progress-fill" :style="{ width: curso.progreso + '%' }"></div>
                        </div>
                        <div class="course-meta">
                            <span>{{ curso.progreso }}%</span>
                            <span>{{ curso.modulos.length }} módulos</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Módulos y Lecciones -->
        <section v-if="activeTab === 'Mi Aprendizaje' && cursoSeleccionado" class="learning-section">
            <button @click="cursoSeleccionado = null" class="btn-back">← Volver</button>
            <h2>{{ cursoSeleccionado.nombre }}</h2>
            
            <div class="modulos-container">
                <div 
                    v-for="modulo in cursoSeleccionado.modulos" 
                    :key="modulo.id"
                    class="modulo-card"
                >
                    <h3>{{ modulo.nombre }}</h3>
                    <div class="lecciones">
                        <div 
                            v-for="leccion in modulo.lecciones" 
                            :key="leccion.id"
                            class="leccion-item"
                            :class="{ completada: leccion.completada }"
                            @click="selectLeccion(leccion)"
                        >
                            <span class="icon">{{ leccion.tipo === 'video' ? '🎥' : '📄' }}</span>
                            <span class="leccion-nombre">{{ leccion.nombre }}</span>
                            <span v-if="leccion.completada" class="check">✓</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Visor de Lección -->
            <div v-if="leccionSeleccionada" class="leccion-viewer">
                <h3>{{ leccionSeleccionada.nombre }}</h3>
                <div v-if="leccionSeleccionada.tipo === 'video'" class="video-player">
                    <p>[Video Player: {{ leccionSeleccionada.url }}]</p>
                </div>
                <div v-else class="pdf-viewer">
                    <p>[PDF Viewer: {{ leccionSeleccionada.url }}]</p>
                </div>
                <button v-if="!leccionSeleccionada.completada" @click="completarLeccion" class="btn-primary">Marcar como completada</button>
            </div>
        </section>

        <!-- Evaluaciones -->
        <section v-if="activeTab === 'Evaluaciones'" class="evaluations-section">
            <div class="section-header">
                <h2>Evaluaciones</h2>
            </div>
            <div class="cards-grid">
                <div v-for="evaluacion in evaluaciones" :key="evaluacion.id" class="card">
                    <div class="card-header">
                        <h3>{{ evaluacion.nombre }}</h3>
                        <span v-if="evaluacion.completada" class="badge-success">Completada</span>
                    </div>
                    <p>{{ evaluacion.descripcion }}</p>
                    <p v-if="evaluacion.completada" class="score">
                        Puntuación: {{ evaluacion.puntuacion }}/100
                    </p>
                    <button 
                        @click="iniciarEvaluacion(evaluacion)"
                        class="btn-primary"
                    >
                        {{ evaluacion.completada ? 'Ver Resultados' : 'Iniciar' }}
                    </button>
                </div>
            </div>
        </section>

        <!-- Tests Especiales -->
        <section v-if="activeTab === 'Tests'" class="tests-section">
            <div class="section-header">
                <h2>Tests</h2>
            </div>
            <div class="cards-grid">
                <div v-for="test in tests" :key="test.id" class="card">
                    <div class="card-header">
                        <h3>{{ test.nombre }}</h3>
                        <span v-if="test.completado" class="badge-success">Realizado</span>
                    </div>
                    <p>{{ test.descripcion }}</p>
                    <p v-if="test.resultado" class="result">
                        📊 {{ test.resultado }}
                    </p>
                    <button @click="iniciarTest(test)" class="btn-primary">
                        {{ test.completado ? 'Repetir' : 'Realizar Test' }}
                    </button>
                </div>
            </div>
        </section>

        <!-- Certificados -->
        <section v-if="activeTab === 'Certificados'" class="certificates-section">
            <div class="section-header">
                <h2>Certificados</h2>
            </div>
            <div class="cards-grid">
                <div v-for="cert in certificados" :key="cert.id" class="card certificate-card">
                    <div class="card-header">
                        <h3>🏆 {{ cert.nombre }}</h3>
                    </div>
                    <p><strong>Curso:</strong> {{ cert.curso }}</p>
                    <p><strong>Fecha:</strong> {{ cert.fecha }}</p>
                    <p class="qualification"><strong>Calificación:</strong> {{ cert.calificacion }}/100</p>
                    <button @click="descargarCertificado(cert)" class="btn-download">
                        Descargar
                    </button>
                </div>
            </div>
        </section>

        <!-- Ranking -->
        <section v-if="activeTab === 'Ranking'" class="ranking-section">
            <div class="section-header">
                <h2>Tabla de Posiciones</h2>
            </div>
            <div class="ranking-table-wrapper">
                <table class="ranking-table">
                    <thead>
                        <tr>
                            <th>Posición</th>
                            <th>Usuario</th>
                            <th>Puntos</th>
                            <th>Cursos</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(usuario, index) in ranking" :key="usuario.id" :class="{ 'is-you': usuario.esYo }">
                            <td><strong>{{ index + 1 }}</strong></td>
                            <td>{{ usuario.nombre }}</td>
                            <td>{{ usuario.puntos }}</td>
                            <td>{{ usuario.cursosCompletados }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>

<script>
export default {
    name: 'CardEmpresarios',
    data() {
        return {
            activeTab: 'Cursos',
            tabs: ['Cursos', 'Mi Aprendizaje', 'Evaluaciones', 'Tests', 'Certificados', 'Ranking'],
            niveles: ['Principiante', 'Intermedio', 'Profesional'],
            userPoints: 1250,
            userRank: 5,
            cursoSeleccionado: null,
            leccionSeleccionada: null,
            
            cursos: [
                {
                    id: 1,
                    nombre: 'Introducción a Negocios',
                    descripcion: 'Conceptos básicos de emprendimiento',
                    nivel: 'Principiante',
                    progreso: 60,
                    modulos: [
                        {
                            id: 1,
                            nombre: 'Módulo 1: Fundamentos',
                            lecciones: [
                                { id: 1, nombre: 'Lección 1: ¿Qué es un negocio?', tipo: 'video', url: 'video1.mp4', completada: true },
                                { id: 2, nombre: 'Lección 2: Tipos de empresas', tipo: 'pdf', url: 'documento1.pdf', completada: true },
                                { id: 3, nombre: 'Lección 3: Estructura organizacional', tipo: 'video', url: 'video2.mp4', completada: false }
                            ]
                        }
                    ]
                },
                {
                    id: 2,
                    nombre: 'Marketing Digital Avanzado',
                    descripcion: 'Estrategias digitales para empresarios',
                    nivel: 'Intermedio',
                    progreso: 45,
                    modulos: [
                        {
                            id: 2,
                            nombre: 'Módulo 1: Redes Sociales',
                            lecciones: [
                                { id: 4, nombre: 'Lección 1: Estrategia en Instagram', tipo: 'video', url: 'video3.mp4', completada: false },
                                { id: 5, nombre: 'Lección 2: LinkedIn para negocios', tipo: 'pdf', url: 'documento2.pdf', completada: false }
                            ]
                        }
                    ]
                },
                {
                    id: 3,
                    nombre: 'Gestión Empresarial Avanzada',
                    descripcion: 'Dirección y control de empresas',
                    nivel: 'Profesional',
                    progreso: 30,
                    modulos: [
                        {
                            id: 3,
                            nombre: 'Módulo 1: Finanzas Corporativas',
                            lecciones: [
                                { id: 6, nombre: 'Lección 1: Estados financieros', tipo: 'pdf', url: 'documento3.pdf', completada: false }
                            ]
                        }
                    ]
                }
            ],

            evaluaciones: [
                { id: 1, nombre: 'Evaluación: Fundamentos', descripcion: 'Test sobre conceptos básicos', completada: true, puntuacion: 85 },
                { id: 2, nombre: 'Evaluación: Marketing', descripcion: 'Análisis de estrategias', completada: false, puntuacion: 0 },
                { id: 3, nombre: 'Evaluación: Gestión', descripcion: 'Caso práctico empresarial', completada: false, puntuacion: 0 }
            ],

            tests: [
                { id: 1, nombre: 'Test de Liderazgo', descripcion: 'Evalúa tu estilo de liderazgo', completado: true, resultado: 'Liderazgo Transformacional' },
                { id: 2, nombre: 'Test de Comunicación', descripcion: 'Mide tus habilidades comunicativas', completado: false, resultado: null },
                { id: 3, nombre: 'Test de Ventas', descripcion: 'Evalúa tu potencial en ventas', completado: false, resultado: null }
            ],

            certificados: [
                { id: 1, nombre: 'Introducción a Negocios', curso: 'Introducción a Negocios', fecha: '2024-01-15', calificacion: 85 },
                { id: 2, nombre: 'Test de Liderazgo', curso: 'Liderazgo', fecha: '2024-01-20', calificacion: 92 }
            ],

            ranking: [
                { id: 1, nombre: 'Juan García', puntos: 2500, cursosCompletados: 5, esYo: false },
                { id: 2, nombre: 'María López', puntos: 2300, cursosCompletados: 4, esYo: false },
                { id: 3, nombre: 'Carlos Ruiz', puntos: 2100, cursosCompletados: 4, esYo: false },
                { id: 4, nombre: 'Ana Martín', puntos: 1800, cursosCompletados: 3, esYo: false },
                { id: 5, nombre: 'Tú', puntos: 1250, cursosCompletados: 2, esYo: true }
            ]
        };
    },

    methods: {
        getCursosByNivel(nivel) {
            return this.cursos.filter(c => c.nivel === nivel);
        },
        selectCurso(curso) {
            this.cursoSeleccionado = curso;
            this.activeTab = 'Mi Aprendizaje';
        },
        selectLeccion(leccion) {
            this.leccionSeleccionada = leccion;
        },
        completarLeccion() {
            if (this.leccionSeleccionada) {
                this.leccionSeleccionada.completada = true;
                this.userPoints += 50;
                alert('¡Lección completada! +50 puntos');
            }
        },
        iniciarEvaluacion(evaluacion) {
            alert(`Iniciando evaluación: ${evaluacion.nombre}`);
        },
        iniciarTest(test) {
            alert(`Iniciando test: ${test.nombre}`);
        },
        descargarCertificado(cert) {
            alert(`Descargando: ${cert.nombre}`);
        }
    }
};
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.lms-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 40px 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f8faf8;
}

/* Header */
.lms-header {
    background: white;
    padding: 40px;
    border-radius: 12px;
    margin-bottom: 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    border-left: 5px solid #10b981;
}

.header-content h1 {
    font-size: 32px;
    color: #1f2937;
    margin-bottom: 4px;
    font-weight: 700;
}

.subtitle {
    color: #6b7280;
    font-size: 14px;
}

.user-stats {
    display: flex;
    gap: 40px;
}

.stat-item {
    text-align: center;
}

.stat-value {
    display: block;
    font-size: 28px;
    font-weight: 700;
    color: #10b981;
}

.stat-label {
    display: block;
    font-size: 12px;
    color: #6b7280;
    margin-top: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Navegación */
.lms-nav {
    display: flex;
    gap: 12px;
    margin-bottom: 40px;
    flex-wrap: wrap;
}

.lms-nav button {
    padding: 12px 24px;
    border: none;
    background: white;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    font-size: 14px;
    color: #6b7280;
    transition: all 0.3s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.lms-nav button:hover {
    color: #10b981;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.lms-nav button.active {
    background: #10b981;
    color: white;
}

/* Cursos */
.courses-section {
    margin-bottom: 40px;
}

.nivel-group h2 {
    font-size: 20px;
    color: #1f2937;
    margin-bottom: 24px;
    font-weight: 600;
}

.courses-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
    margin-bottom: 40px;
}

.course-card {
    background: white;
    padding: 24px;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    border: 1px solid #e5e7eb;
}

.course-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    border-color: #10b981;
}

.course-icon {
    font-size: 32px;
    margin-bottom: 12px;
}

.course-card h3 {
    font-size: 18px;
    color: #1f2937;
    margin-bottom: 8px;
    font-weight: 600;
}

.course-card p {
    color: #6b7280;
    font-size: 14px;
    margin-bottom: 16px;
    line-height: 1.5;
}

.progress-bar {
    background: #e5e7eb;
    height: 6px;
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 12px;
}

.progress-fill {
    background: linear-gradient(90deg, #10b981, #059669);
    height: 100%;
    transition: width 0.3s ease;
}

.course-meta {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #6b7280;
}

/* Learning Section */
.learning-section {
    background: white;
    padding: 32px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.btn-back {
    background: #f3f4f6;
    border: none;
    padding: 10px 16px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    color: #6b7280;
    margin-bottom: 24px;
    transition: all 0.3s ease;
}

.btn-back:hover {
    background: #e5e7eb;
    color: #1f2937;
}

.learning-section h2 {
    font-size: 24px;
    color: #1f2937;
    margin-bottom: 32px;
    font-weight: 600;
}

.modulos-container {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 32px;
}

.modulo-card {
    background: #f8faf8;
    padding: 20px;
    border-radius: 12px;
    border-left: 4px solid #10b981;
}

.modulo-card h3 {
    font-size: 16px;
    color: #1f2937;
    margin-bottom: 12px;
    font-weight: 600;
}

.lecciones {
    margin-top: 12px;
}

.leccion-item {
    padding: 12px;
    margin: 8px 0;
    background: white;
    border-radius: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: all 0.3s ease;
    border-left: 3px solid transparent;
}

.leccion-item:hover {
    background: #f0fdf4;
}

.leccion-item.completada {
    background: #f0fdf4;
    border-left-color: #10b981;
}

.leccion-item .icon {
    font-size: 18px;
}

.leccion-nombre {
    flex: 1;
    color: #1f2937;
    font-size: 14px;
    font-weight: 500;
}

.check {
    color: #10b981;
    font-weight: bold;
    font-size: 18px;
}

.leccion-viewer {
    background: #f8faf8;
    padding: 32px;
    border-radius: 12px;
    margin-top: 32px;
}

.leccion-viewer h3 {
    color: #1f2937;
    margin-bottom: 20px;
    font-weight: 600;
}

.video-player,
.pdf-viewer {
    background: white;
    padding: 80px;
    border-radius: 8px;
    text-align: center;
    margin: 24px 0;
    color: #6b7280;
    border: 1px solid #e5e7eb;
}

/* Buttons */
.btn-primary {
    background: #10b981;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    font-size: 14px;
    transition: all 0.3s ease;
}

.btn-primary:hover {
    background: #059669;
    transform: translateY(-2px);
}

.btn-download {
    background: #10b981;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
}

.btn-download:hover {
    background: #059669;
}

/* Sections */
.evaluations-section,
.tests-section,
.certificates-section,
.ranking-section {
    background: white;
    padding: 32px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-header {
    margin-bottom: 32px;
}

.section-header h2 {
    font-size: 24px;
    color: #1f2937;
    font-weight: 600;
}

.cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 24px;
}

.card {
    background: #f8faf8;
    padding: 24px;
    border-radius: 12px;
    border: 1px solid #e5e7eb;
    transition: all 0.3s ease;
}

.card:hover {
    border-color: #10b981;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: start;
    margin-bottom: 12px;
    gap: 12px;
}

.card h3 {
    font-size: 16px;
    color: #1f2937;
    font-weight: 600;
}

.card p {
    color: #6b7280;
    font-size: 14px;
    margin-bottom: 12px;
    line-height: 1.5;
}

.badge-success {
    background: #d1fae5;
    color: #059669;
    padding: 4px 12px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
}

.score,
.result {
    color: #10b981;
    font-weight: 600;
    margin: 12px 0;
}

.qualification {
    color: #ff9500;
    font-weight: 600;
}

.certificate-card {
    background: #fffbf0;
    border: 1px solid #fed7aa;
}

/* Ranking */
.ranking-table-wrapper {
    overflow-x: auto;
}

.ranking-table {
    width: 100%;
    border-collapse: collapse;
}

.ranking-table th {
    background: #f3f4f6;
    color: #1f2937;
    padding: 16px;
    text-align: left;
    font-weight: 600;
    font-size: 14px;
    border-bottom: 2px solid #e5e7eb;
}

.ranking-table td {
    padding: 16px;
    border-bottom: 1px solid #e5e7eb;
    color: #6b7280;
    font-size: 14px;
}

.ranking-table tr:hover {
    background: #f8faf8;
}

.ranking-table tr.is-you {
    background: #f0fdf4;
}

.ranking-table tr.is-you td {
    color: #10b981;
    font-weight: 600;
}

@media (max-width: 768px) {
    .lms-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
    }

    .modulos-container {
        grid-template-columns: 1fr;
    }

    .courses-grid,
    .cards-grid {
        grid-template-columns: 1fr;
    }
}
</style>