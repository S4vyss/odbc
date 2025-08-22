import { IconBrandSpeedtest, IconDeviceDesktop, IconSettings, IconMail } from '@tabler/icons-react';
import { Container, SimpleGrid, Text, UnstyledButton, useMantineTheme } from '@mantine/core';
import classes from './HeroService.module.css';

interface FeatureProps extends React.ComponentPropsWithoutRef<'div'> {
  icon: React.FC<any>;
  title: string;
  description: string;
}

function Feature({ icon: Icon, title, description, className, ...others }: FeatureProps) {
  return (
    <div className={classes.feature} {...others}>
      <div className={classes.overlay} />

      <div className={classes.content}>
        <Icon size={38} className={classes.icon} stroke={1.5} />
        <Text fw={700} fz="lg" mb="xs" mt={5} className={classes.title}>
          {title}
        </Text>
        <Text c="dimmed" fz="sm">
          {description}
        </Text>
      </div>
    </div>
  );
}

export default function HeroService() {
  const theme = useMantineTheme();
    const mockdata = [
    {
      icon: IconDeviceDesktop,
      title: 'Serwis',
      description:
        'Kompleksowa naprawa i konserwacja sprzętu oraz oprogramowania, zapewniająca płynne działanie Twojej infrastruktury IT.',
    },
    {
      icon: IconBrandSpeedtest,
      title: 'Optymalizacja',
      description:
        'Przyspieszenie działania systemów i aplikacji, aby maksymalnie zwiększyć wydajność Twojej firmy.',
    },
    {
      icon: IconSettings,
      title: 'Dopasowanie Usług',
      description:
        'Indywidualne rozwiązania IT dostosowane do Twoich potrzeb, zapewniające optymalne wsparcie biznesowe.',
    },
    {
      icon: IconMail,
      title: 'Błyskawiczne Wsparcie',
      description: (
      <Text size="sm" c="dimmed">
        Usługi informatyczne są dostępne w godzinach od 7:00 do 16:00 w dni robocze. Poza tymi godzinami stawka usługi wynosi dwukrotność{' '}
        <UnstyledButton
          component="a"
          onClick={(e) => {
            e.preventDefault(); // Prevent default anchor behavior
            document.getElementById('card')?.scrollIntoView({
              behavior: 'smooth', // Smooth scrolling
            });
          }}
          style={{
            color: theme.colors.blue[6], // Primary color
            fontWeight: 600,
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          cennika
        </UnstyledButton>
        , natomiast w przypadku weekendów stawka wzrasta czterokrotnie.
      </Text>
    ),
    },
  ];
  // @ts-ignore:
  const items = mockdata.map((item) => <Feature {...item} key={item.title} />);
  return (
    <Container mt={80} mb={80} size="xl">
      <SimpleGrid cols={{ base: 1, sm: 4 }} spacing={50}>
        {items}
      </SimpleGrid>
    </Container>
  );
}