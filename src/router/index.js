import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Tables from "../views/Tables.vue";
import Billing from "../views/Billing.vue";
import VirtualReality from "../views/VirtualReality.vue";
import RTL from "../views/Rtl.vue";
import Profile from "../views/Profile.vue";
import Signup from "../views/Signup.vue";
import Signin from "../views/Signin.vue";
import Formularios from "@/views/formularios.vue";
import Comerciales from "@/views/comerciales.vue";
import Rutventas from "@/views/Rutventas.vue";
import PlanAccion from "@/views/PlanAccion.vue";
import MetasIniciales from "@/views/MetasIniciales.vue";
import Productos from "@/views/Productos.vue";
import CardEmpresarios from "@/views/components/CardEmpresarios.vue";
import Cardbiblioteca from "@/views/components/Cardbiblioteca.vue";
import CardDiscuciones from "@/views/components/CardDiscuciones.vue";
import CardCampanas from "@/views/components/CardCampanas.vue";

const routes = [
  {
    path: "/",
    name: "/",
    redirect: "/signup",
  },
  {
    path: "/dashboard-default",
    name: "Dashboard",
    component: Dashboard,
  },
  {
    path: "/tables",
    name: "Tables",
    component: Tables,
  },
  {
    path: "/formularios",
    name: "Formularios",
    component: Formularios,
  },
  {
    path: "/comerciales",
    name: "Comerciales",
    component: Comerciales,
  },
  {
    path: "/productos",
    name: "Productos",
    component: Productos,
  },
   {
    path: "/cardempresarios",
    name: "CardEmpresarios",
    component: CardEmpresarios,
  },
     {
    path: "/carddiscuciones",
    name: "CardDiscuciones",
    component: CardDiscuciones,
  },
   {
    path: "/cardcampanas",
    name: "CardCampanas",
    component: CardCampanas,
  },
  {
    path: "/cardbiblioteca",
    name: "Cardbiblioteca",
    component: Cardbiblioteca,
  },
   {
    path: "/rutventas",
    name: "Rutventas",
    component: Rutventas,
  },
   {
    path: "/planaccion",
    name: "PlanAccion",
    component: PlanAccion,
  },
  {
    path: "/metasiniciales",
    name: "MetasIniciales",
    component: MetasIniciales,
  },
  {
    path: "/billing",
    name: "Billing",
    component: Billing,
  },
  {
    path: "/virtual-reality",
    name: "Virtual Reality",
    component: VirtualReality,
  },
  {
    path: "/rtl-page",
    name: "RTL",
    component: RTL,
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
  },
  {
    path: "/signin",
    name: "Signin",
    component: Signin,
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  linkActiveClass: "active",
});

export default router;
