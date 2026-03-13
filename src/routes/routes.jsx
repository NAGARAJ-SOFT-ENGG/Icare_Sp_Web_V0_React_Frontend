import { lazy } from 'react';
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "@components";
import { Roles } from "@constants";


const Dashboard = lazy(() =>
  import('@pages').then(module => ({ default: module.Dashboard }))
);

const NewOrdersPage = lazy(() =>
  import('@pages').then(module => ({ default: module.NewOrdersPage }))
);

const OrdersPage = lazy(() =>
  import('@pages').then(module => ({ default: module.OrdersPage }))
);

const EmployeesPage = lazy(() =>
  import('@pages').then(module => ({ default: module.EmployeesPage }))
);

const InvoicePage = lazy(() =>
  import('@pages').then(module => ({ default: module.InvoicePage }))
);

const PackagesPage = lazy(() =>
  import('@pages').then(module => ({ default: module.PackagesPage }))
);

const SignInPage = lazy(() =>
  import('@pages').then(module => ({ default: module.SignInPage }))
);

const SignUpPage = lazy(() =>
  import('@pages').then(module => ({ default: module.SignUpPage }))
);

const SetProfilePage = lazy(() =>
  import('@pages').then(module => ({ default: module.SetProfilePage }))
);

const ServicesPage = lazy(() =>
  import('@pages').then(module => ({ default: module.ServicesPage }))
);

const DCEmployeesPage = lazy(() =>
  import('@pages').then(module => ({ default: module.DCEmployeesPage }))
);

const DcPackagesPage = lazy(() =>
  import('@pages').then(module => ({ default: module.DcPackagesPage }))
);

const DCSlotsPage = lazy(() =>
  import('@pages').then(module => ({ default: module.DCSlotsPage }))
);
const routeConfig = [
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/',
    element: <SignInPage />,
  },
  {
    path: '/signup',
    element: <SignUpPage />,
  },
  {
    path: '/neworders',
    element: <NewOrdersPage />,
  },
  {
    path: '/orders',
    element:  <ProtectedRoute allowedRoles={[Roles.THERAPY, Roles.NURSING_CARE]} element={<OrdersPage />} />,
  },
  {
    path: '/employees',
    element: <EmployeesPage />,
  },
  {
    path: '/invoices',
    element: <InvoicePage />,
  },
  {
    path: '/packages',
    element: <PackagesPage />,
  },
  {
    path: '/setprofile',
    element: <SetProfilePage />,
  },
  {
    path: '/services',
    element: <ServicesPage />,
  },
  {
    path: '/dcemployees',
    element: <DCEmployeesPage />,
  },
  {
    path: '/dcpackages',
    element: <DcPackagesPage />,
  },
  {
    path: '/dcslots',
    element: <DCSlotsPage />,
  },
];

export const routes = routeConfig;