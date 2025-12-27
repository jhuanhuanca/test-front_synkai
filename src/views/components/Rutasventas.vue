<template>
    <div class="training-container">
        <header class="header">
            <h1>Entrenamiento de Ventas</h1>
            <p>Rutas de aprendizaje interactivas</p>
        </header>

        <div class="content">
            <!-- Rutas de Aprendizaje -->
            <section class="learning-paths">
                <h2>Rutas de Aprendizaje</h2>
                <div class="paths-grid">
                    <div v-for="path in learningPaths" :key="path.id" class="path-card">
                        <div class="card-header">
                            <h3>{{ path.title }}</h3>
                        </div>
                        <p class="card-description">{{ path.description }}</p>
                        <div class="progress">
                            <div class="progress-bar" :style="{ width: path.progress + '%' }"></div>
                        </div>
                        <p class="progress-text">{{ path.progress }}% completado</p>
                        <button @click="selectPath(path.id)" class="btn-primary">
                            {{ path.progress > 0 ? 'Continuar' : 'Comenzar' }}
                        </button>
                    </div>
                </div>
            </section>

            <!-- Módulo Actual -->
            <section v-if="selectedPath" class="module-section">
                <h2>{{ currentModule.title }}</h2>
                <div class="module-content">
                    <p>{{ currentModule.content }}</p>
                    <div class="module-resources">
                        <a v-for="resource in currentModule.resources" :key="resource.id" 
                             :href="resource.url" target="_blank" class="resource-link">
                            {{ resource.name }}
                        </a>
                    </div>
                </div>
                <button @click="completeModule" class="btn-success">Marcar como completado</button>
            </section>

            <!-- Formulario de Contacto -->
            <section class="contact-section">
                <h2>¿Necesitas Ayuda?</h2>
                <form @submit.prevent="handleContact" class="contact-form">
                    <input v-model="form.name" type="text" placeholder="Tu nombre" required>
                    <input v-model="form.email" type="email" placeholder="Tu email" required>
                    <textarea v-model="form.message" placeholder="Tu mensaje" rows="4" required></textarea>
                    
                    <div class="contact-methods">
                        <button type="button" @click="sendViaWhatsApp" class="btn-whatsapp">
                            📱 WhatsApp
                        </button>
                        <button type="button" @click="sendViaEmail" class="btn-email">
                            ✉️ Email
                        </button>
                        <button type="submit" class="btn-submit">Enviar</button>
                    </div>
                </form>
            </section>
        </div>
    </div>
</template>

<script>
export default {
    name: 'RutasVentas',
    data() {
        return {
            selectedPath: null,
            learningPaths: [
                {
                    id: 1,
                    title: 'Técnicas de Prospección',
                    description: 'Aprende a identificar y contactar nuevos clientes',
                    progress: 60,
                    modules: [
                        {
                            id: 1,
                            title: 'Introducción a la Prospección',
                            content: 'Descubre las mejores prácticas para encontrar clientes potenciales...',
                            resources: [
                                { id: 1, name: 'Guía PDF', url: '#' },
                                { id: 2, name: 'Video Tutorial', url: '#' }
                            ]
                        }
                    ]
                },
                {
                    id: 2,
                    title: 'Cierre de Ventas',
                    description: 'Técnicas efectivas para cerrar acuerdos',
                    progress: 30,
                    modules: []
                },
                {
                    id: 3,
                    title: 'Servicio al Cliente',
                    description: 'Manejo de objeciones y satisfacción del cliente',
                    progress: 0,
                    modules: []
                }
            ],
            form: {
                name: '',
                email: '',
                message: ''
            }
        };
    },
    computed: {
        currentModule() {
            const path = this.learningPaths.find(p => p.id === this.selectedPath);
            return path?.modules[0] || { title: 'Módulo', content: '', resources: [] };
        }
    },
    methods: {
        selectPath(pathId) {
            this.selectedPath = pathId;
        },
        completeModule() {
            alert('¡Módulo completado!');
        },
        sendViaWhatsApp() {
            const message = `Hola, soy ${this.form.name}. ${this.form.message}`;
            const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        },
        sendViaEmail() {
            const mailtoLink = `mailto:soporte@ejemplo.com?subject=Consulta de ${this.form.name}&body=${encodeURIComponent(this.form.message)}\n\nEmail: ${this.form.email}`;
            window.location.href = mailtoLink;
        },
        handleContact() {
            alert('Mensaje enviado correctamente');
            this.form = { name: '', email: '', message: '' };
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

.training-container {
    background: #f8f9fa;
    min-height: 100vh;
    padding: 2rem;
}

.header {
    text-align: center;
    color: #1b5e20;
    margin-bottom: 3rem;
    padding: 2rem;
    background: white;
    border-radius: 15px;
    box-shadow: 0 2px 8px rgba(27, 94, 32, 0.08);
}

.header h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    font-weight: 700;
}

.header p {
    font-size: 1.1rem;
    color: #4caf50;
}

.content {
    max-width: 1200px;
    margin: 0 auto;
}

.learning-paths h2,
.module-section h2,
.contact-section h2 {
    color: #1b5e20;
    margin-bottom: 2rem;
    font-size: 1.8rem;
    font-weight: 600;
}

.paths-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.path-card {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 12px rgba(27, 94, 32, 0.1);
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.path-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 20px rgba(27, 94, 32, 0.15);
    border-color: #4caf50;
}

.card-header {
    border-bottom: 3px solid #4caf50;
    padding-bottom: 1rem;
    margin-bottom: 1rem;
}

.path-card h3 {
    color: #1b5e20;
    margin: 0;
    font-size: 1.3rem;
    font-weight: 600;
}

.card-description {
    color: #666;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
    line-height: 1.5;
}

.progress {
    width: 100%;
    height: 10px;
    background: #e8f5e9;
    border-radius: 10px;
    margin-bottom: 0.75rem;
    overflow: hidden;
}

.progress-bar {
    height: 100%;
    background: linear-gradient(90deg, #4caf50, #1b5e20);
    transition: width 0.3s ease;
    border-radius: 10px;
}

.progress-text {
    font-size: 0.85rem;
    color: #4caf50;
    margin-bottom: 1.5rem;
    font-weight: 500;
}

.module-section {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    margin-bottom: 3rem;
    box-shadow: 0 4px 12px rgba(27, 94, 32, 0.1);
}

.module-content {
    background: #f1f8f4;
    padding: 1.5rem;
    border-radius: 10px;
    margin-bottom: 1.5rem;
    border-left: 4px solid #4caf50;
}

.module-resources {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 1rem;
}

.resource-link {
    display: inline-block;
    padding: 0.6rem 1.2rem;
    background: #4caf50;
    color: white;
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.3s;
    font-weight: 500;
    font-size: 0.9rem;
}

.resource-link:hover {
    background: #1b5e20;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(27, 94, 32, 0.2);
}

.contact-section {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 4px 12px rgba(27, 94, 32, 0.1);
}

.contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
}

.contact-form input,
.contact-form textarea {
    padding: 0.9rem;
    border: 2px solid #e8f5e9;
    border-radius: 8px;
    font-family: inherit;
    font-size: 1rem;
    transition: all 0.3s;
}

.contact-form input:focus,
.contact-form textarea:focus {
    outline: none;
    border-color: #4caf50;
    box-shadow: 0 0 8px rgba(76, 175, 80, 0.2);
    background: #f1f8f4;
}

.contact-methods {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

.btn-primary,
.btn-success,
.btn-whatsapp,
.btn-email,
.btn-submit {
    padding: 0.85rem 1.8rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s;
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.btn-primary {
    background: #4caf50;
    color: white;
}

.btn-primary:hover {
    background: #1b5e20;
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(27, 94, 32, 0.3);
}

.btn-success {
    background: #4caf50;
    color: white;
}

.btn-success:hover {
    background: #1b5e20;
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(27, 94, 32, 0.3);
}

.btn-whatsapp {
    background: #25d366;
    color: white;
    flex: 1;
    min-width: 120px;
}

.btn-whatsapp:hover {
    background: #1ebc59;
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(37, 211, 102, 0.3);
}

.btn-email {
    background: #ff6b6b;
    color: white;
    flex: 1;
    min-width: 120px;
}

.btn-email:hover {
    background: #ee5a52;
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(255, 107, 107, 0.3);
}

.btn-submit {
    background: #4caf50;
    color: white;
}

.btn-submit:hover {
    background: #1b5e20;
    transform: translateY(-3px);
    box-shadow: 0 6px 12px rgba(27, 94, 32, 0.3);
}

@media (max-width: 768px) {
    .paths-grid {
        grid-template-columns: 1fr;
    }

    .contact-methods {
        flex-direction: column;
    }

    .btn-primary,
    .btn-whatsapp,
    .btn-email,
    .btn-submit {
        width: 100%;
    }

    .header h1 {
        font-size: 1.8rem;
    }

    .header {
        padding: 1.5rem;
    }
}
</style>