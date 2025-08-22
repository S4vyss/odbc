import { Button, Container, Group, Paper, SimpleGrid, Text, Textarea, TextInput } from '@mantine/core';
import baner from './baner.jpg';
import { ContactIconsList } from './ContactIcon';
import classes from './Contact.module.css';

export default function Contact() {
  return (
    <Container size="md" pt={80} id='kontakt'>
        <Paper shadow="md" radius="md">
      <div className={classes.wrapper}>
        <div className={classes.contacts} style={{ backgroundImage: `url(${baner})`  }}>
          <Text fz="lg" fw={700} className={classes.title} c="#fff">
            Dane kontaktowe
          </Text>

          <ContactIconsList />
        </div>

        <form className={classes.form} onSubmit={(event) => event.preventDefault()}>
          <Text fz="lg" fw={700} className={classes.title}>
            Napisz do nas!
          </Text>

          <div className={classes.fields}>
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <TextInput label="Imie" placeholder="Imie" />
              <TextInput label="E-Mail" placeholder="biuro@odbc.pl" required />
            </SimpleGrid>

            <TextInput mt="md" label="Temat" placeholder="Temat" required />

            <Textarea
              mt="md"
              label="Twoja wiadomość"
              placeholder="Proszę zawrzeć wszystkie potrzebne informacje"
              minRows={3}
            />

            <Group justify="flex-end" mt="md">
              <Button type="submit" className={classes.control}>
                Wyślij
              </Button>
            </Group>
          </div>
        </form>
      </div>
    </Paper>
    </Container>
  );
}