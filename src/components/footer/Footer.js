import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Anchor, Container, Group } from '@mantine/core';
import logo from '../header/logo.png';
import classes from './Footer.module.css';
const links = [
    { link: '#', label: 'Start', target: 'top' }, // special case for top
    { link: '#', label: 'Oferta', target: 'oferta' }, // these should match your section IDs
    { link: '#', label: 'Kontakt', target: 'kontakt' },
    { link: '#', label: 'Cennik', target: 'card' },
];
export default function Footer() {
    const handleScroll = (target, event) => {
        event.preventDefault();
        if (target === 'top') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }
        const element = document.getElementById(target);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    const items = links.map((link) => (_jsx(Anchor, { c: "dimmed", href: link.link, onClick: (event) => handleScroll(link.target, event), size: "sm", children: link.label }, link.label)));
    return (_jsx("div", { className: classes.footer, children: _jsxs(Container, { className: classes.inner, children: [_jsx("img", { src: logo, alt: "Logo" }), _jsx(Group, { className: classes.links, children: items })] }) }));
}
