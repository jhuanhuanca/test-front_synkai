<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { useStore } from "vuex";

const store = useStore();
const isRTL = computed(() => store.state.isRTL);

const getRoute = () => {
  const route = useRoute();
  const routeArr = route.path.split("/");
  return routeArr[1];
};

// Inicializamos todos los toggles
const isOpen = ref({
  programaComercial: false,
  arranqueExplosivo: false,
  universidadEmpresarios: false,
  negocioOnline: false,
  sistemaLiderazgo: false
});

function toggle(menu) {
  isOpen.value[menu] = !isOpen.value[menu];
}

</script>

<template>
  <div class="collapse navbar-collapse w-auto h-auto h-100" id="sidenav-collapse-main">
    <ul class="navbar-nav">
      
      <!-- Dashboard -->
      <li class="nav-item">
        <sidenav-item
          to="/dashboard-default"
          :class="getRoute() === 'dashboard-default' ? 'active' : ''"
          :navText="isRTL ? 'لوحة القيادة' : 'Dashboard'"
        >
          <template v-slot:icon>
            <i class="ni ni-tv-2 text-primary text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Programa Comercial -->
      <li class="nav-item">
        <a class="nav-link" href="javascript:void(0)" @click="toggle('programaComercial')">
          <i class="ni ni-chart-bar-32 text-warning me-2"></i>
          <span class="nav-link-text ms-1">Programa Comercial</span>
          <i :class="['ni', isOpen.programaComercial ? 'ni-bold-down' : 'ni-bold-right', 'ms-auto']"></i>
        </a>
        <div class="collapse" :class="{ show: isOpen.programaComercial }">
          <ul class="nav ms-1">
            <li class="nav-item">
              <router-link to="/formularios" class="nav-link">
                <i class="ni ni-single-02 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Gestion de prospectos CRM</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/comerciales" class="nav-link">
                <i class="ni ni-collection text-info"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Contenidos Comerciales</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/rutventas" class="nav-link">
                <i class="ni ni-check-bold text-warning"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Módulo de Formación en Ventas</span>
              </router-link>
            </li>
          </ul>
        </div>
      </li>

      <!-- Arranque Explosivo -->
      <li class="nav-item">
        <a class="nav-link" href="javascript:void(0)" @click="toggle('arranqueExplosivo')">
          <i class="ni ni-calendar-grid-58 text-warning me-2"></i>
          <span class="nav-link-text ms-1">prog. Arranque Explosivo</span>
          <i :class="['ni', isOpen.arranqueExplosivo ? 'ni-bold-down' : 'ni-bold-right', 'ms-auto']"></i>
        </a>
        <div class="collapse" :class="{ show: isOpen.arranqueExplosivo }">
          <ul class="nav ms-1">
            <li class="nav-item">
              <router-link to="/planaccion" class="nav-link">
                <i class="ni ni-bullet-list-67 text-primary"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Planes de Acción</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod2" class="nav-link">
                <i class="ni ni-books text-info"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Guía de Incorporación</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/metasiniciales" class="nav-link">
                <i class="ni ni-target text-warning"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Sistema de Metas</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/productos" class="nav-link">
                <i class="ni ni-cart text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Entrenamiento en Productos</span>
              </router-link>
            </li>
          </ul>
        </div>
      </li>

      <!-- Universidad de Empresarios -->
      <li class="nav-item">
        <a class="nav-link" href="javascript:void(0)" @click="toggle('universidadEmpresarios')">
          <i class="ni ni-hat-3 text-primary me-2"></i>
          <span class="nav-link-text ms-1">Universidad de Empresarios</span>
          <i :class="['ni', isOpen.universidadEmpresarios ? 'ni-bold-down' : 'ni-bold-right', 'ms-auto']"></i>
        </a>
        <div class="collapse" :class="{ show: isOpen.universidadEmpresarios }">
          <ul class="nav ms-1">
            <li class="nav-item">
              <router-link to="/cardEmpresarios" class="nav-link">
                <i class="ni ni-hat-3 text-primary"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Campus Virtual LSM</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/cardbiblioteca" class="nav-link">
                <i class="ni ni-books text-info"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Biblioteca Digital</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/carddiscuciones" class="nav-link">
                <i class="ni ni-chat-round text-warning"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Foros de Discusión Comunidad</span>
              </router-link>
            </li>
          </ul>
        </div>
      </li>

      <!-- Negocio Online -->
      <li class="nav-item">
        <a class="nav-link" href="javascript:void(0)" @click="toggle('negocioOnline')">
          <i class="ni ni-world-2 text-info me-2"></i>
          <span class="nav-link-text ms-1">Negocio Online</span>
          <i :class="['ni', isOpen.negocioOnline ? 'ni-bold-down' : 'ni-bold-right', 'ms-auto']"></i>
        </a>
        <div class="collapse" :class="{ show: isOpen.negocioOnline }">
          <ul class="nav ms-1">
            <li class="nav-item">
              <router-link to="/cardcampanas" class="nav-link">
                <i class="ni ni-bell-55 text-primary"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Campañas Automáticas</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod2" class="nav-link">
                <i class="ni ni-settings-gear-65 text-info"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Automatización de Seguimiento</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod3" class="nav-link">
                <i class="ni ni-chart-bar-32 text-warning"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Panel de análisis y tráfico</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod4" class="nav-link">
                <i class="ni ni-world-2 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Sistema de referidos auto-trackeable</span>
              </router-link>
            </li>
          </ul>
        </div>
      </li>

      <!-- Sistema de Liderazgo -->
      <li class="nav-item">
        <a class="nav-link" href="javascript:void(0)" @click="toggle('sistemaLiderazgo')">
          <i class="ni ni-compass-04 text-primary me-2"></i>
          <span class="nav-link-text ms-1">Sistema de Liderazgo</span>
          <i :class="['ni', isOpen.sistemaLiderazgo ? 'ni-bold-down' : 'ni-bold-right', 'ms-auto']"></i>
        </a>
        <div class="collapse" :class="{ show: isOpen.sistemaLiderazgo }">
          <ul class="nav ms-1">
            <li class="nav-item">
              <router-link to="/submod1" class="nav-link">
                <i class="ni ni-single-02 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Panel de equipos y organización</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod2" class="nav-link">
                <i class="ni ni-chat-round text-info"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Herramientas de mentoría</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod3" class="nav-link">
                <i class="ni ni-check-bold text-warning"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Rutas de formación para líderes</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod4" class="nav-link">
                <i class="ni ni-world-2 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Sistema de referidos auto-trackeable</span>
              </router-link>
            </li>
          </ul>
        </div>
      </li>
   <!-- Sistema de Liderazgo -->
      <li class="nav-item">
        <a class="nav-link" href="javascript:void(0)" @click="toggle('Administracion')">
          <i class="ni ni-compass-04 text-primary me-2"></i>
          <span class="nav-link-text ms-1">Administracion</span>
          <i :class="['ni', isOpen.Administracion ? 'ni-bold-down' : 'ni-bold-right', 'ms-auto']"></i>
        </a>
        <div class="collapse" :class="{ show: isOpen.Administracion }">
          <ul class="nav ms-1">
            <li class="nav-item">
              <router-link to="/profile" class="nav-link">
                <i class="ni ni-single-02 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Perfil</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod2" class="nav-link">
                <i class="ni ni-chat-round text-info"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Contenido de Ventas</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod3" class="nav-link">
                <i class="ni ni-check-bold text-warning"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Giones y presentaciones</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod4" class="nav-link">
                <i class="ni ni-world-2 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Contenido de Accion</span>
              </router-link>
            </li>
             <li class="nav-item">
              <router-link to="/submod4" class="nav-link">
                <i class="ni ni-world-2 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Contenido de Productos</span>
              </router-link>
            </li>
             <li class="nav-item">
              <router-link to="/submod4" class="nav-link">
                <i class="ni ni-world-2 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Contenido de Biblioteca</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/submod4" class="nav-link">
                <i class="ni ni-settings-gear-65 text-success"></i>
                <span class="sidenav-normal ms-2 text-truncate" style="color: #16A34A">Configuracion</span>
              </router-link>
            </li>
          </ul>
        </div>
      </li>
      <!-- Resto de items fijos (billing, profile, signin, signup) -->
      <!-- ... dejan igual ... -->

    </ul>
  </div>
</template>
<style scoped>
/* Ajuste automático de títulos en sidebar */
.nav-link-text,
.sidenav-normal {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.nav-link {
  display: flex;
  align-items: center;
  width: 100%;
}

.nav-link svg.sidenav-mini-icon,
.nav-link i.sidenav-mini-icon {
  flex-shrink: 0;
}

.flex-grow-1 {
  flex-grow: 1;
}
</style>