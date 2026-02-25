import React from 'react';
import {
  createRouter,
  createRoute,
  createRootRoute,
  RouterProvider,
  Outlet,
} from '@tanstack/react-router';
import { Toaster } from '@/components/ui/sonner';
import LayoutWrapper from './components/LayoutWrapper';
import LandingPage from './pages/LandingPage';
import GuardLoginPage from './pages/GuardLoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import PatrolLogPage from './pages/PatrolLogPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import GuardManagementPage from './pages/GuardManagementPage';

// Root route with layout shell
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
});

// Landing / home
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <LayoutWrapper>
      <LandingPage />
    </LayoutWrapper>
  ),
});

// Guard login
const guardLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/guard-login',
  component: GuardLoginPage,
});

// Admin login
const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin-login',
  component: AdminLoginPage,
});

// Patrol log (guard-facing)
const patrolLogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/patrol-log',
  component: PatrolLogPage,
});

// Admin dashboard
const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/dashboard',
  component: AdminDashboardPage,
});

// Guard management
const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/users',
  component: GuardManagementPage,
});

// Build the route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  guardLoginRoute,
  adminLoginRoute,
  patrolLogRoute,
  adminDashboardRoute,
  adminUsersRoute,
]);

// Create the router
const router = createRouter({ routeTree });

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
