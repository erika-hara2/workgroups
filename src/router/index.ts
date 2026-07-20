import { createRouter, createWebHistory } from "vue-router";
import WorkGroups from "@/pages/components/WorkGroups.vue";

const routes = [
  {
    path: "/",
    name: "Portfolio",
    component:  WorkGroups
  },

  {
  path: '/workgroups',
  component: WorkGroups,
},
  
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
