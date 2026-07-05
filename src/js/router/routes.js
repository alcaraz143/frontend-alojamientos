import { AdminUsuariosPage, mountAdminUsuariosPage } from '../pages/AdminUsuariosPage.js';
import { LoginPage, mountLoginPage } from '../pages/LoginPage.js';
import { PerfilPage, mountPerfilPage } from '../pages/PerfilPage.js';
import { RegistroPage, mountRegistroPage } from '../pages/RegistroPage.js';

export const routes = [
  {
    path: 'login',
    page: LoginPage,
    public: true,
    mount: mountLoginPage,
  },
  {
    path: 'registro',
    page: RegistroPage,
    public: true,
    mount: mountRegistroPage,
  },
  {
    path: 'perfil',
    page: PerfilPage,
    requiresAuth: true,
    mount: mountPerfilPage,
  },
  {
    path: 'admin',
    page: AdminUsuariosPage,
    requiresAuth: true,
    requiresAdmin: true,
    mount: mountAdminUsuariosPage,
  },
  {
    path: 'admin-usuarios',
    aliases: ['admin/usuarios'],
    page: AdminUsuariosPage,
    requiresAuth: true,
    requiresAdmin: true,
    mount: mountAdminUsuariosPage,
  },
];

export function getRoute(path) {
  return routes.find(
    (route) => route.path === path || route.aliases?.includes(path),
  );
}

export function normalizeRouteView(path = 'home') {
  return String(path || 'home')
    .replace(/^#\/?/, '')
    .replace(/^\//, '') || 'home';
}