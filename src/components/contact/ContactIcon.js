import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IconAt, IconSun } from '@tabler/icons-react';
import { Box, Stack, Text } from '@mantine/core';
import classes from './ContactIcons.module.css';
function ContactIcon({ icon: Icon, title, description, ...others }) {
    return (_jsxs("div", { className: classes.wrapper, ...others, children: [_jsx(Box, { mr: "md", children: _jsx(Icon, { size: 24 }) }), _jsxs("div", { children: [_jsx(Text, { size: "xs", className: classes.title, children: title }), _jsx(Text, { className: classes.description, children: description })] })] }));
}
const MOCKDATA = [
    { title: 'Email', description: 'biuro@odbc.pl', icon: IconAt },
    { title: 'W dni robocze', description: '7:00 – 16:00', icon: IconSun },
];
export function ContactIconsList() {
    const items = MOCKDATA.map((item, index) => _jsx(ContactIcon, { ...item }, index));
    return _jsx(Stack, { children: items });
}
