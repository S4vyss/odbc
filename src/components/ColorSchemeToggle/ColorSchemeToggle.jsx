import { IconMoon, IconSun } from '@tabler/icons-react';
import { Button, Group, useMantineColorScheme } from '@mantine/core';


function ColorSchemeToggle(props) {
  const { colorScheme, setColorScheme } = useMantineColorScheme();

  // Toggle between light and dark modes
  const toggleColorScheme = () => {
    setColorScheme(colorScheme === 'light' ? 'dark' : 'light');
  };

  return (
    <Group
      justify="center"
      {...(props.visible ? { visibleFrom: "sm" } : {})}
    >
      <Button
        variant="light"
        onClick={toggleColorScheme}
        leftSection={colorScheme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} />}
      >
        {colorScheme === 'light' ? 'Ciemny motyw' : 'Jasny motyw'}
      </Button>
    </Group>
  );
}

export default ColorSchemeToggle;