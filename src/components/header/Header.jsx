import { useEffect, useState } from 'react';
import { IconChevronDown, IconCode, IconDatabaseCog, IconDevices, IconShieldLock, IconWifi } from '@tabler/icons-react';
import { Affix, Anchor, Box, Burger, Button, Center, Collapse, Divider, Drawer, Group, HoverCard, ScrollArea, SimpleGrid, Text, ThemeIcon, UnstyledButton, useMantineTheme } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import ColorSchemeToggle from '../ColorSchemeToggle/ColorSchemeToggle';
import logo from './logo.png';
import classes from './Header.module.css';


const mockdata = [
  {
    icon: IconDatabaseCog, // Ikona reprezentująca serwery
    title: 'Administracja Serwerami i Siecią',
    description:
      'Kompleksowe zarządzanie serwerami, wdrożenie środowiska domenowego oraz administracja siecią LAN.',
  },
  {
    icon: IconShieldLock, // Ikona reprezentująca bezpieczeństwo
    title: 'Bezpieczeństwo Danych i Audyty',
    description:
      'Zabezpieczenie danych, audyty infrastruktury IT oraz audyty zgodności z RODO/KRI.',
  },
  {
    icon: IconWifi, // Ikona reprezentująca sieci
    title: 'Projektowanie i Budowa Sieci',
    description: 'Projektowanie, budowa i rozbudowa sieci LAN oraz wdrażanie systemów monitoringu.',
  },
  {
    icon: IconDevices, // Ikona reprezentująca sprzęt IT
    title: 'Wynajem i Optymalizacja Sprzętu IT',
    description:
      'Wynajem wysokiej jakości sprzętu IT oraz optymalizacja istniejącej infrastruktury.',
  },
  {
    icon: IconCode, // Ikona reprezentująca strony internetowe
    title: 'Tworzenie Stron Internetowych',
    description: 'Projektowanie i wdrażanie nowoczesnych, responsywnych stron internetowych.',
  },
];

function Header() {
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
  const [linksOpened, { toggle: toggleLinks }] = useDisclosure(false);
  const theme = useMantineTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Combine classes conditionally
  const headerClasses = `${classes.header} ${scrolled ? classes.scrolled : ''}`;

  const links = mockdata.map((item) => (
    <UnstyledButton
      className={classes.subLink}
      key={item.title}
      style={{ cursor: 'default' }}
    >
      <Group wrap="nowrap" align="flex-start">
        <ThemeIcon size={34} variant="default" radius="md">
          <item.icon size={22} color={theme.colors.blue[6]} />
        </ThemeIcon>
        <div>
          <Text size="sm" fw={500}>
            {item.title}
          </Text>
          <Text size="xs" c="dimmed">
            {item.description}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  ));

  return (
    <Affix position={{ top: 0, zIndex: 1000 }} style={{ width: '100%' }}>
      <Box pb={120}>
        <header className={headerClasses}>
          <Group justify="space-between" h="100%">
            <img src={logo} alt="logo" width={100} />

            <Group h="100%" gap={0} visibleFrom="sm">
              <a
                href="#"
                className={classes.link}
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  });
                }}
              >
                Start
              </a>
              <HoverCard width={600} position="bottom" radius="md" shadow="md" withinPortal>
                <HoverCard.Target>
                  <a href="#" className={classes.link}>
                    <Center inline>
                      <Box component="span" mr={5}>
                        Oferta
                      </Box>
                      <IconChevronDown size={16} color={theme.colors.blue[6]} />
                    </Center>
                  </a>
                </HoverCard.Target>

                <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
                  <Group justify="space-between" px="md">
                    <Text fw={500}>Świadczymy usługi w zakresie</Text>
                    <Anchor
                      href="#"
                      fz="xs"
                      onClick={(e) => {
                        e.preventDefault(); // Prevent default anchor behavior
                        const targetElement = document.getElementById('oferta');
                        if (targetElement) {
                          targetElement.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      View all
                    </Anchor>
                  </Group>

                  <Divider my="sm" />

                  <SimpleGrid cols={2} spacing={0}>
                    {links}
                  </SimpleGrid>

                  <div className={classes.dropdownFooter}>
                    <Group justify="space-between">
                      <div>
                        <Text fw={500} fz="sm">
                          Do każdego klienta podchodzimy indywidualnie
                        </Text>
                        <Text size="xs" c="dimmed">
                          Wybierz usługi, którymi jesteś zainteresowany i
                        </Text>
                      </div>
                      <Button
                        variant="default"
                        onClick={(e) => {
                          e.preventDefault(); // Prevent default anchor behavior
                          const targetElement = document.getElementById('kontakt');
                          if (targetElement) {
                            targetElement.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                      >
                        Skontaktuj się
                      </Button>
                    </Group>
                  </div>
                </HoverCard.Dropdown>
              </HoverCard>
              <a
                href="#"
                className={classes.link}
                onClick={(e) => {
                  e.preventDefault(); // Prevent default anchor behavior
                  const targetElement = document.getElementById('kontakt');
                  if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Kontakt
              </a>
              <a
                href="#"
                className={classes.link}
                onClick={(e) => {
                  e.preventDefault(); // Prevent default anchor behavior
                  const targetElement = document.getElementById('card');
                  if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Cennik
              </a>
            </Group>
            <ColorSchemeToggle visible={true} />

            <Burger opened={drawerOpened} onClick={toggleDrawer} hiddenFrom="sm" />
          </Group>
        </header>

        <Drawer
          opened={drawerOpened}
          onClose={closeDrawer}
          size="100%"
          padding="md"
          title={<img src={logo} alt="logo" width={100} />}
          hiddenFrom="sm"
          zIndex={1000000}
        >
          <ScrollArea h="calc(100vh - 100px" mx="-md">
            <Divider my="sm" />
            <a
              href="#"
              className={classes.link}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                });
                toggleDrawer();
              }}
            >
              Start
            </a>
            <UnstyledButton className={classes.link} onClick={toggleLinks}>
              <Center inline>
                <Box component="span" mr={5}>
                  Oferta
                </Box>
                <IconChevronDown size={16} color={theme.colors.blue[6]} />
              </Center>
            </UnstyledButton>
            <Collapse in={linksOpened}>{links}</Collapse>
            <a
              href="#"
              className={classes.link}
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                const targetElement = document.getElementById('kontakt');
                if (targetElement) {
                  targetElement.scrollIntoView({ behavior: 'smooth' });
                }
                toggleDrawer();
              }}
            >
              Kontakt
            </a>
            <a
              href="#"
              className={classes.link}
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                const targetElement = document.getElementById('pricing-table');
                if (targetElement) {
                  targetElement.scrollIntoView({ behavior: 'smooth' });
                }
                toggleDrawer();
              }}
            >
              Cennik
            </a>
            <Divider my="sm" />
            <ColorSchemeToggle visible={false} />
            <Text c="dimmed" size="xs" style={{ bottom: 0, position: 'fixed' }}>
              ©2025 ODBC.pl - Twój Zewnetrzny Informatyk
            </Text>
          </ScrollArea>
        </Drawer>
      </Box>
    </Affix>
  );
}

export default Header;