import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// @ts-ignore:
import HomePage from './pages/Home.page';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
