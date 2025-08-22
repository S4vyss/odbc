import { createElement as _createElement } from "react";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { IconBrandSpeedtest, IconDeviceDesktop, IconSettings, IconMail } from '@tabler/icons-react';
import { Container, SimpleGrid, Text, UnstyledButton, useMantineTheme } from '@mantine/core';
import classes from './HeroService.module.css';
function Feature({ icon: Icon, title, description, className, ...others }) {
    return (_jsxs("div", { className: classes.feature, ...others, children: [_jsx("div", { className: classes.overlay }), _jsxs("div", { className: classes.content, children: [_jsx(Icon, { size: 38, className: classes.icon, stroke: 1.5 }), _jsx(Text, { fw: 700, fz: "lg", mb: "xs", mt: 5, className: classes.title, children: title }), _jsx(Text, { c: "dimmed", fz: "sm", children: description })] })] }));
}
export default function HeroService() {
    const theme = useMantineTheme();
    const mockdata = [
        {
            icon: IconDeviceDesktop,
            title: 'Serwis',
            description: 'Kompleksowa naprawa i konserwacja sprzętu oraz oprogramowania, zapewniająca płynne działanie Twojej infrastruktury IT.',
        },
        {
            icon: IconBrandSpeedtest,
            title: 'Optymalizacja',
            description: 'Przyspieszenie działania systemów i aplikacji, aby maksymalnie zwiększyć wydajność Twojej firmy.',
        },
        {
            icon: IconSettings,
            title: 'Dopasowanie Usług',
            description: 'Indywidualne rozwiązania IT dostosowane do Twoich potrzeb, zapewniające optymalne wsparcie biznesowe.',
        },
        {
            icon: IconMail,
            title: 'Błyskawiczne Wsparcie',
            description: (_jsxs(Text, { size: "sm", c: "dimmed", children: ["Us\u0142ugi informatyczne s\u0105 dost\u0119pne w godzinach od 7:00 do 16:00 w dni robocze. Poza tymi godzinami stawka us\u0142ugi wynosi dwukrotno\u015B\u0107", ' ', _jsx(UnstyledButton, { component: "a", onClick: (e) => {
                            e.preventDefault(); // Prevent default anchor behavior
                            document.getElementById('card')?.scrollIntoView({
                                behavior: 'smooth', // Smooth scrolling
                            });
                        }, style: {
                            color: theme.colors.blue[6], // Primary color
                            fontWeight: 600,
                            textDecoration: 'underline',
                            cursor: 'pointer',
                        }, children: "cennika" }), ", natomiast w przypadku weekend\u00F3w stawka wzrasta czterokrotnie."] })),
        },
    ];
    // @ts-ignore:
    const items = mockdata.map((item) => _createElement(Feature, { ...item, key: item.title }));
    return (_jsx(Container, { mt: 80, mb: 80, size: "xl", children: _jsx(SimpleGrid, { cols: { base: 1, sm: 4 }, spacing: 50, children: items }) }));
}
