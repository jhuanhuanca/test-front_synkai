<template>
    <div class="formulario-crm">
        <div class="container">
            <div class="header">
                <h1>Gestión de Prospectos</h1>
                <p class="subtitle">Manage your leads efficiently</p>
            </div>
            
            <div class="content-wrapper">
                <!-- TABLA A LA IZQUIERDA -->
                <div class="tabla-section">
                    <div v-if="prospectos.length > 0" class="tabla-prospectos">
                        <h2>📋 Prospectos Registrados</h2>
                        <div class="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Email</th>
                                        <th>Empresa</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="prospecto in prospectos" :key="prospecto.id" class="table-row">
                                        <td>{{ prospecto.nombre }}</td>
                                        <td>{{ prospecto.email }}</td>
                                        <td>{{ prospecto.empresa }}</td>
                                        <td><span :class="`estado-${prospecto.estado}`">{{ prospecto.estado }}</span></td>
                                        <td class="acciones">
                                            <button @click="editarProspecto(prospecto)" class="btn-editar" title="Editar">✏️</button>
                                            <button @click="eliminarProspecto(prospecto.id)" class="btn-eliminar" title="Eliminar">🗑️</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div v-else class="empty-state">
                        <p>📭 No hay prospectos registrados. ¡Crea uno nuevo!</p>
                    </div>
                </div>

                <!-- FORMULARIO A LA DERECHA -->
                <div class="form-section">
                    <form @submit.prevent="guardarProspecto" class="form-prospecto">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="nombre">Nombre <span class="required">*</span></label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="formulario.nombre" 
                                        type="text" 
                                        id="nombre" 
                                        required 
                                        placeholder="Nombre completo"
                                        class="form-input"
                                    >
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="email">Email <span class="required">*</span></label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="formulario.email" 
                                        type="email" 
                                        id="email" 
                                        required 
                                        placeholder="correo@ejemplo.com"
                                        class="form-input"
                                    >
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="telefono">Teléfono</label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="formulario.telefono" 
                                        type="tel" 
                                        id="telefono" 
                                        placeholder="+34 600 000 000"
                                        class="form-input"
                                    >
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="empresa">Empresa <span class="required">*</span></label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="formulario.empresa" 
                                        type="text" 
                                        id="empresa" 
                                        required 
                                        placeholder="Nombre empresa"
                                        class="form-input"
                                    >
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="estado">Estado <span class="required">*</span></label>
                                <div class="input-wrapper">
                                    <select v-model="formulario.estado" id="estado" required class="form-input">
                                        <option value="">Seleccionar estado</option>
                                        <option value="nuevo">Nuevo</option>
                                        <option value="contactado">Contactado</option>
                                        <option value="propuesta">Propuesta</option>
                                        <option value="ganado">Ganado</option>
                                        <option value="perdido">Perdido</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-group full-width">
                                <label for="notas">Notas</label>
                                <div class="input-wrapper">
                                    <textarea 
                                        v-model="formulario.notas" 
                                        id="notas" 
                                        placeholder="Observaciones adicionales"
                                        rows="3"
                                        class="form-input"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        <button type="submit" class="btn-submit">
                            <span>{{ editandoId ? '✏️ Actualizar' : '➕ Guardar Prospecto' }}</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'FormularioCRM',
    data() {
        return {
            formulario: {
                nombre: '',
                email: '',
                telefono: '',
                empresa: '',
                estado: '',
                notas: ''
            },
            prospectos: [],
            editandoId: null,
            error: '',
            success: ''
        }
    },
    created() {
        this.cargarProspectos(); // Cargar prospectos al iniciar
    },
    methods: {
        // Obtener todos los prospectos desde la DB
        async cargarProspectos() {
            try {
                const response = await axios.get('http://localhost:8000/api/prospectos');
                this.prospectos = response.data;
            } catch (err) {
                console.error(err);
                this.error = 'Error al cargar prospectos';
            }
        },

        // Guardar o actualizar prospecto
        async guardarProspecto() {
            this.error = '';
            this.success = '';

            try {
                if (this.editandoId) {
                    // Actualizar prospecto existente
                    await axios.put(`http://localhost:8000/api/prospectos/${this.editandoId}`, this.formulario);
                    this.success = 'Prospecto actualizado correctamente';
                } else {
                    // Crear nuevo prospecto
                    await axios.post('http://localhost:8000/api/prospectos', this.formulario);
                    this.success = 'Prospecto guardado correctamente';
                }

                // Recargar lista de prospectos
                await this.cargarProspectos();
                this.resetFormulario();
                this.editandoId = null;

            } catch (err) {
                console.error(err);
                this.error = 'Error al guardar prospecto';
            }
        },

        editarProspecto(prospecto) {
            this.formulario = { ...prospecto };
            this.editandoId = prospecto.id;
        },

        async eliminarProspecto(id) {
            if (!confirm('¿Seguro quieres eliminar este prospecto?')) return;
            try {
                await axios.delete(`http://localhost:8000/api/prospectos/${id}`);
                this.success = 'Prospecto eliminado correctamente';
                this.cargarProspectos();
            } catch (err) {
                console.error(err);
                this.error = 'Error al eliminar prospecto';
            }
        },

        resetFormulario() {
            this.formulario = {
                nombre: '',
                email: '',
                telefono: '',
                empresa: '',
                estado: '',
                notas: ''
            };
            this.editandoId = null;
        }
    }
}
</script>


<style scoped>
.formulario-crm {
    padding: 20px;
    background: linear-gradient(135deg, #f8faf9 0%, #f0f8f4 100%);
    min-height: 100vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    display: flex;
    justify-content: center;
}

.container {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
}

.header {
    margin-bottom: 30px;
}

h1 {
    color: #1a5f4a;
    font-size: 32px;
    margin: 0 0 8px 0;
    font-weight: 700;
}

.subtitle {
    color: #7a9b8e;
    font-size: 14px;
    font-weight: 500;
}

.content-wrapper {
    display: flex;
    gap: 25px;
    height: calc(100vh - 140px);
}

.tabla-section {
    flex: 1.5;
    display: flex;
    flex-direction: column;
}

.tabla-prospectos h2 {
    color: #2a6f55;
    margin-bottom: 15px;
    font-size: 18px;
    font-weight: 600;
}

.form-section {
    flex: 1;
    background: white;
    padding: 30px;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(26, 95, 74, 0.08);
    overflow-y: auto;
    border: 1px solid rgba(26, 95, 74, 0.1);
}

.form-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 22px;
}

.form-group label {
    font-size: 13px;
    font-weight: 600;
    color: #2a6f55;
    margin-bottom: 8px;
    display: block;
}

.required {
    color: #27ae60;
}

.form-input {
    width: 100%;
    padding: 12px 0;
    border: none;
    border-bottom: 2px solid #e0ede8;
    background: transparent;
    font-size: 15px;
    color: #333;
    transition: 0.3s ease;
}

.form-input:focus {
    outline: none;
    border-bottom-color: #27ae60;
}

.form-input::placeholder {
    color: #b0c4ba;
}

.btn-submit {
    width: 100%;
    background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
    color: white;
    padding: 14px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-weight: 600;
    font-size: 15px;
    margin-top: 15px;
    transition: 0.3s ease;
    box-shadow: 0 4px 12px rgba(39, 174, 96, 0.3);
}

.btn-submit:hover {
    background: linear-gradient(135deg, #229954 0%, #1e8449 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(39, 174, 96, 0.4);
}

.table-wrapper {
    overflow: auto;
    flex-grow: 1;
    border-radius: 12px;
    border: 1px solid #e0ede8;
    background: white;
    box-shadow: 0 4px 12px rgba(26, 95, 74, 0.06);
}

table {
    width: 100%;
    border-collapse: collapse;
}

th {
    background: linear-gradient(135deg, #f0f8f4 0%, #e8f4f0 100%);
    padding: 16px;
    text-align: left;
    font-size: 13px;
    font-weight: 600;
    border-bottom: 2px solid #d4e8e0;
    color: #2a6f55;
}

td {
    padding: 16px;
    border-bottom: 1px solid #f0f8f4;
    color: #444;
}

.table-row:hover {
    background: #f8faf9;
}

.btn-editar,
.btn-eliminar {
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: 0.3s ease;
    font-size: 14px;
}

.btn-editar {
    background: #e8f5e9;
    color: #27ae60;
    margin-right: 6px;
}

.btn-editar:hover {
    background: #c8e6c9;
}

.btn-eliminar {
    background: #ffebee;
    color: #e74c3c;
}

.btn-eliminar:hover {
    background: #ffcdd2;
}

.empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 300px;
    color: #7a9b8e;
    font-size: 16px;
}

@media (max-width: 1024px) {
    .content-wrapper {
        flex-direction: column;
        height: auto;
    }
}
</style>