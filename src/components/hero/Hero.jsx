import { IconCheck } from '@tabler/icons-react';
import { Button, Container, Group, Image, List, Text, ThemeIcon, Title } from '@mantine/core';
import image from './image.svg';
import classes from './Hero.module.css';


function Hero() {
  return (
    <Container size="md">
      <div className={classes.inner}>
        <div className={classes.content}>
          <Title className={classes.title}>
            <span className={classes.highlight} id='start'>ODBC</span> Specjalistyczne <br /> Usługi
            Informatyczne
          </Title>
          <Text c="dimmed" mt="md">
            Firma ODBC została założona w wyniku pogłębiania pasji do rozwiązań informatycznych.
          </Text>

          <List
            mt={30}
            spacing="sm"
            size="sm"
            icon={
              <ThemeIcon size={20} radius="xl">
                <IconCheck size={12} stroke={1.5} />
              </ThemeIcon>
            }
          >
            <List.Item>
              <b>Naszym priorytetem jest</b> – jest zapewnienie wszystkim klientom bezpieczeństwa i
              stabilnej infrastruktury informatycznej w ramach każdego budżetu
            </List.Item>
            <List.Item>
              <b>Wieloletnie doświadczenie</b> – naszą ofertę kierujemy do wszystkich
              przedsiębiorstw, niezależnie od tego czy posiadają swój pion IT i potrzebują
              dodatkowego wsparcia czy też nie dysponują żadnymi zasobami IT i wymagają zapewnienia
              kompleksowej obsługi, wypełniającej istniejącą lukę.
            </List.Item>
          </List>

          <Group mt={30}>
            <Button
              radius="xl"
              size="md"
              className={classes.control}
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                const targetElement = document.getElementById('oferta');
                if (targetElement) {
                  targetElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Nasza oferta
            </Button>
            <Button
              variant="default"
              radius="xl"
              size="md"
              className={classes.control}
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
        <Image src={image} className={classes.image} />
      </div>
    </Container>
  );
}

export default Hero;