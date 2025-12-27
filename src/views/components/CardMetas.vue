<template>
    <div class="card-metas">
        <div class="header">
            <h1>Metas Iniciales</h1>
            <button @click="showForm = !showForm" class="btn-add">
                <span class="plus-icon">+</span> Nueva Meta
            </button>
        </div>

        <div v-if="showForm" class="form-overlay">
            <div class="form-modal">
                <div class="modal-header">
                    <h2>Crear Nueva Meta</h2>
                    <button @click="showForm = false" class="btn-close">&times;</button>
                </div>
                <form @submit.prevent="addMeta">
                    <div class="form-group">
                        <label>Tipo de Meta</label>
                        <select v-model="newMeta.type" required>
                            <option value="sales">Ventas</option>
                            <option value="recruitment">Reclutamiento</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Descripción</label>
                        <input v-model="newMeta.description" type="text" placeholder="Describe tu meta" required />
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>Meta Objetivo</label>
                            <input v-model.number="newMeta.target" type="number" placeholder="0" required />
                        </div>
                        <div class="form-group">
                            <label>Progreso Actual</label>
                            <input v-model.number="newMeta.current" type="number" placeholder="0" required />
                        </div>
                    </div>

                    <div class="form-actions">
                        <button type="submit" class="btn-save">Guardar Meta</button>
                        <button type="button" @click="showForm = false" class="btn-cancel">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>

        <div class="metas-grid">
            <div v-for="meta in metas" :key="meta.id" class="meta-card">
                <div class="meta-header">
                    <h3>{{ meta.description }}</h3>
                    <span :class="['badge', meta.type]">{{ meta.type === 'sales' ? 'Ventas' : 'Reclutamiento' }}</span>
                </div>

                <div class="progress-section">
                    <div class="progress-info">
                        <span class="progress-text">{{ meta.current }} / {{ meta.target }}</span>
                        <span class="percentage">{{ getPercentage(meta) }}%</span>
                    </div>
                    <div class="progress-bar">
                        <div
                            class="progress-fill"
                            :style="{ width: getPercentage(meta) + '%' }"
                            :class="{ completed: getPercentage(meta) >= 100 }"
                        ></div>
                    </div>
                </div>

                <div class="meta-stats">
                    <div class="stat-item">
                        <span class="stat-label">Faltante:</span>
                        <span class="stat-value">{{ Math.max(0, meta.target - meta.current) }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Estado:</span>
                        <span :class="['stat-value', getPercentage(meta) >= 100 ? 'completed' : '']">
                            {{ getPercentage(meta) >= 100 ? "✓ Completada" : "En Progreso" }}
                        </span>
                    </div>
                </div>

                <button @click="deleteMeta(meta.id)" class="btn-delete">
                    🗑️ Eliminar
                </button>
            </div>
        </div>

        <div v-if="metas.length === 0" class="empty-state">
            <p>📋 No hay metas registradas. ¡Crea una nueva!</p>
        </div>
    </div>
</template>

<script>
export default {
    name: "CardMetas",
    data() {
        return {
            showForm: false,
            metas: [],
            newMeta: {
                type: "sales",
                description: "",
                target: 0,
                current: 0,
            },
        };
    },
    methods: {
        addMeta() {
            if (this.newMeta.target > 0) {
                this.metas.push({
                    id: Date.now(),
                    ...this.newMeta,
                });
                this.newMeta = {
                    type: "sales",
                    description: "",
                    target: 0,
                    current: 0,
                };
                this.showForm = false;
            }
        },
        deleteMeta(id) {
            this.metas = this.metas.filter((m) => m.id !== id);
        },
        getPercentage(meta) {
            return Math.min(Math.round((meta.current / meta.target) * 100), 100);
        },
    },
};
</script>

<style scoped>
* {
    box-sizing: border-box;
}

.card-metas {
    padding: 30px;
    background: white;
    border-radius: 12px;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.header h1 {
    margin: 0;
    color: #1a5d3a;
    font-size: 28px;
}

.btn-add {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
}

.btn-add:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
}

.plus-icon {
    font-size: 18px;
}

.form-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.form-modal {
    background: white;
    padding: 40px;
    border-radius: 12px;
    max-width: 500px;
    width: 90%;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.modal-header h2 {
    margin: 0;
    color: #1a5d3a;
    font-size: 22px;
}

.btn-close {
    background: none;
    border: none;
    font-size: 32px;
    color: #999;
    cursor: pointer;
    padding: 0;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-close:hover {
    color: #333;
}

.form-group {
    margin-bottom: 20px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #1a5d3a;
    font-size: 14px;
}

.form-group input,
.form-group select {
    width: 100%;
    padding: 12px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 14px;
    transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: #10b981;
}

.form-actions {
    display: flex;
    gap: 12px;
    margin-top: 30px;
}

.btn-save {
    flex: 1;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    transition: all 0.3s ease;
}

.btn-save:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
}

.btn-cancel {
    flex: 1;
    background: #f3f4f6;
    color: #6b7280;
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    transition: all 0.3s ease;
}

.btn-cancel:hover {
    background: #e5e7eb;
}

.metas-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;
}

.meta-card {
    background: white;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    border: 1px solid #f0f0f0;
    transition: all 0.3s ease;
}

.meta-card:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    border-color: #10b981;
}

.meta-header {
    display: flex;
    justify-content: space-between;
    align-items: start;
    margin-bottom: 20px;
    gap: 12px;
}

.meta-header h3 {
    margin: 0;
    color: #1f2937;
    font-size: 16px;
    flex: 1;
}

.badge {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
}

.badge.sales {
    background: #d1fae5;
    color: #065f46;
}

.badge.recruitment {
    background: #dbeafe;
    color: #0c2d6d;
}

.progress-section {
    margin-bottom: 20px;
}

.progress-info {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 13px;
}

.progress-text {
    color: #6b7280;
}

.percentage {
    font-weight: 700;
    color: #10b981;
}

.progress-bar {
    background: #f0f0f0;
    height: 8px;
    border-radius: 10px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #10b981 0%, #059669 100%);
    transition: width 0.3s ease;
    border-radius: 10px;
}

.progress-fill.completed {
    background: linear-gradient(90deg, #10b981 0%, #059669 100%);
}

.meta-stats {
    margin-bottom: 20px;
    padding: 12px;
    background: #f9fafb;
    border-radius: 8px;
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0;
    font-size: 13px;
}

.stat-label {
    color: #6b7280;
    font-weight: 500;
}

.stat-value {
    color: #1f2937;
    font-weight: 600;
}

.stat-value.completed {
    color: #10b981;
}

.btn-delete {
    width: 100%;
    background: #fee2e2;
    color: #991b1b;
    padding: 10px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 13px;
    transition: all 0.3s ease;
}

.btn-delete:hover {
    background: #fecaca;
    transform: translateY(-1px);
}

.empty-state {
    text-align: center;
    padding: 60px 40px;
    color: #9ca3af;
    font-size: 16px;
}
</style>