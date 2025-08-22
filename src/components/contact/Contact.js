import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button, Container, Group, Paper, SimpleGrid, Text, Textarea, TextInput } from '@mantine/core';
import baner from './baner.jpg';
import { ContactIconsList } from './ContactIcon';
import classes from './Contact.module.css';
export default function Contact() {
    return (_jsx(Container, { size: "md", pt: 80, id: 'kontakt', children: _jsx(Paper, { shadow: "md", radius: "md", children: _jsxs("div", { className: classes.wrapper, children: [_jsxs("div", { className: classes.contacts, style: { backgroundImage: `url(${baner})` }, children: [_jsx(Text, { fz: "lg", fw: 700, className: classes.title, c: "#fff", children: "Dane kontaktowe" }), _jsx(ContactIconsList, {})] }), _jsxs("form", { className: classes.form, onSubmit: (event) => event.preventDefault(), children: [_jsx(Text, { fz: "lg", fw: 700, className: classes.title, children: "Napisz do nas!" }), _jsxs("div", { className: classes.fields, children: [_jsxs(SimpleGrid, { cols: { base: 1, sm: 2 }, children: [_jsx(TextInput, { label: "Imie", placeholder: "Imie" }), _jsx(TextInput, { label: "E-Mail", placeholder: "biuro@odbc.pl", required: true })] }), _jsx(TextInput, { mt: "md", label: "Temat", placeholder: "Temat", required: true }), _jsx(Textarea, { mt: "md", label: "Twoja wiadomo\u015B\u0107", placeholder: "Prosz\u0119 zawrze\u0107 wszystkie potrzebne informacje", minRows: 3 }), _jsx(Group, { justify: "flex-end", mt: "md", children: _jsx(Button, { type: "submit", className: classes.control, children: "Wy\u015Blij" }) })] })] })] }) }) }));
}
