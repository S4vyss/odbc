import { jsx as _jsx } from "react/jsx-runtime";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// @ts-ignore:
import HomePage from './pages/Home.page';
const router = createBrowserRouter([
    {
        path: '/',
        element: _jsx(HomePage, {}),
    },
]);
export function Router() {
    return _jsx(RouterProvider, { router: router });
}
