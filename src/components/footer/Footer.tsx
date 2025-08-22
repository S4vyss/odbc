import { Anchor, Container, Group } from '@mantine/core';
import logo  from '../header/logo.png';
import classes from './Footer.module.css';

const links = [
  { link: '#', label: 'Start', target: 'top' },     // special case for top
  { link: '#', label: 'Oferta', target: 'oferta' }, // these should match your section IDs
  { link: '#', label: 'Kontakt', target: 'kontakt' },
  { link: '#', label: 'Cennik', target: 'card' },
];

export default function Footer() {
  const handleScroll = (target: string, event: React.MouseEvent) => {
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

  const items = links.map((link) => (
    <Anchor<'a'>
      c="dimmed"
      key={link.label}
      href={link.link}
      onClick={(event) => handleScroll(link.target, event)}
      size="sm"
    >
      {link.label}
    </Anchor>
  ));

  return (
    <div className={classes.footer}>
      <Container className={classes.inner}>
        <img src={logo} alt="Logo" />
        <Group className={classes.links}>{items}</Group>
      </Container>
    </div>
  );
}