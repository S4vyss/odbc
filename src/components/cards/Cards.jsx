import { IconChevronDown, IconCode, IconDatabaseCog, IconDevices, IconShieldLock, IconWifi } from '@tabler/icons-react';
import { Badge, Card, Container, Group, SimpleGrid, Text, Title, UnstyledButton, useMantineTheme } from '@mantine/core';
import classes from './Cards.module.css';


function Cards() {
  const theme = useMantineTheme();
  const mockdata = [
    {
      icon: IconDatabaseCog, // Ikona reprezentująca serwery
      title: 'Administracja Serwerami i Siecią',
      special: false,
      description:
        'Kompleksowe zarządzanie serwerami, wdrożenie środowiska domenowego oraz administracja siecią LAN.',
    },
    {
      icon: IconCode, // Ikona reprezentująca strony internetowe
      title: 'Pomoc zdalna - DWS',
      special: true,
      description: (
        <Text size="sm">
          Załóżmy, że jesteś gdziekolwiek na świecie i potrzebujesz pomocy jednego z naszych
          specjalistów. Dzięki DWS możesz to zrobić!{' '}
          <UnstyledButton component="a" href="#" className={classes.slideButton}>
            <span className={classes.buttonText}>Pobierz program</span>
          </UnstyledButton>
          w trakcie instalacji wybierz opcję:{' '}
          <Text span fw={700} c={theme.colors.white} size="md">
            "URUCHOM"
          </Text>{' '}
          a następnie podaj naszemu pracownikowi{' '}
          <Text span fw={700} c={theme.colors.white} size="md">
            nr ID
          </Text>{' '}
          i{' '}
          <Text span fw={700} c={theme.colors.white} size="md">
            hasło
          </Text>
          .
        </Text>
      ),
    },
    {
      icon: IconShieldLock, // Ikona reprezentująca bezpieczeństwo
      title: 'Bezpieczeństwo Danych i Audyty',
      special: false,
      description:
        'Zabezpieczenie danych, audyty infrastruktury IT oraz audyty zgodności z RODO/KRI.',
    },
    {
      icon: IconWifi, // Ikona reprezentująca sieci
      title: 'Projektowanie i Budowa Sieci',
      special: false,
      description:
        'Projektowanie, budowa i rozbudowa sieci LAN oraz wdrażanie systemów monitoringu.',
    },
    {
      icon: IconDevices, // Ikona reprezentująca sprzęt IT
      title: 'Wynajem i Optymalizacja Sprzętu IT',
      special: false,
      description:
        'Wynajem wysokiej jakości sprzętu IT oraz optymalizacja istniejącej infrastruktury.',
    },
    {
      icon: IconCode, // Ikona reprezentująca strony internetowe
      title: 'Tworzenie Stron Internetowych',
      special: false,
      description: 'Projektowanie i wdrażanie nowoczesnych, responsywnych stron internetowych.',
    },
  ];
  const features = mockdata.map((feature) => (
    <Card
      key={feature.title}
      shadow="md"
      radius="md"
      className={classes.card}
      padding="xl"
      id="card"
    >
      <feature.icon size={50} stroke={2} color={theme.colors.blue[6]} />
      <Text fz="lg" fw={500} className={classes.cardTitle} mt="md">
        {feature.title}
      </Text>
      {feature.special ? 
        <Text mt="sm">
        {feature.description}
      </Text> : <Text fz="sm" c="dimmed" mt="sm">
        {feature.description}
      </Text>
      }
    </Card>
  ));

  return (
    <Container size="lg" py="xl" id='oferta'>
      <Group justify="center">
        <Badge variant="filled" size="lg">
          ODBC
        </Badge>
      </Group>

      <Title order={2} className={classes.title} ta="center" mt="sm">
        Świadczymy wsparcie w zakresie:
      </Title>

      <Text c="dimmed" className={classes.description} ta="center" mt="md">
        Wybierz usługi, którymi jesteś zainteresowany, a my zajmiemy się resztą. Poniżej znajdziesz cennik.
      </Text>

      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl" mt={50}>
        {features}
      </SimpleGrid>
    </Container>
  );
}

export default Cards;