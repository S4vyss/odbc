import { jsx as _jsx } from "react/jsx-runtime";
import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';
import { Router } from './Router';
import { theme } from './theme';
export default function App() {
    return (_jsx(MantineProvider, { theme: theme, children: _jsx(Router, {}) }));
}
