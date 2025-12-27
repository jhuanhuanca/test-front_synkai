<template>
    <div class="card-discuciones">
        <h1 class="title">Foros de Discusiones de la Comunidad</h1>
        
        <div class="create-discussion">
            <h3>Crear Nueva Discusión</h3>
            <input v-model="newDiscussion.name" placeholder="Nombre del tema" class="input-field">
            <input v-model="newDiscussion.level" placeholder="Nivel (Básico, Intermedio, Avanzado)" class="input-field">
            <button @click="addDiscussion" class="btn-add">Agregar Discusión</button>
        </div>

        <div class="topics">
            <div class="topic" v-for="topic in topics" :key="topic.id">
                <h2>{{ topic.name }}</h2>
                <p>Nivel: {{ topic.level }}</p>
                <button @click="removeDiscussion(topic.id)" class="btn-remove">Eliminar</button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            newDiscussion: { name: '', level: '' },
            topics: [
                { id: 1, name: 'Network Marketing Fundamentos', level: 'Básico' },
                { id: 2, name: 'Estrategias de Ventas MLM', level: 'Intermedio' },
                { id: 3, name: 'Liderazgo en Redes de Distribución', level: 'Avanzado' },
            ]
        };
    },
    methods: {
        addDiscussion() {
            if (this.newDiscussion.name && this.newDiscussion.level) {
                this.topics.push({
                    id: Date.now(),
                    name: this.newDiscussion.name,
                    level: this.newDiscussion.level
                });
                this.newDiscussion = { name: '', level: '' };
            }
        },
        removeDiscussion(id) {
            this.topics = this.topics.filter(topic => topic.id !== id);
        }
    }
};
</script>

<style scoped>
.card-discuciones {
    background-color: white;
    color: #333;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.title {
    color: green;
    text-align: center;
}

.create-discussion {
    margin-bottom: 20px;
    padding: 15px;
    background-color: #f9f9f9;
    border-radius: 5px;
}

.input-field {
    width: 100%;
    padding: 8px;
    margin: 8px 0;
    border: 1px solid #ccc;
    border-radius: 4px;
}

.btn-add {
    background-color: green;
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.btn-remove {
    background-color: #ff6b6b;
    color: white;
    padding: 5px 10px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.topics {
    margin-top: 20px;
}

.topic {
    border: 1px solid green;
    border-radius: 5px;
    padding: 10px;
    margin: 10px 0;
}
</style>

<style scoped>
.card-discuciones {
    background-color: white;
    color: #333;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.title {
    color: green;
    text-align: center;
}

.topics {
    margin-top: 20px;
}

.topic {
    border: 1px solid green;
    border-radius: 5px;
    padding: 10px;
    margin: 10px 0;
}
</style>