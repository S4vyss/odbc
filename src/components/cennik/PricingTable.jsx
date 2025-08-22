import { useState } from 'react';
import { IconInfoCircle } from '@tabler/icons-react';
import cx from 'clsx';
import { Container, ScrollArea, Table, Text, ThemeIcon } from '@mantine/core';
import classes from './PricingTable.module.css';


function PricingTable() {
  const [scrolled, setScrolled] = useState(false);

  return (
    <Container size="xl" id='pricing-table'>
      <ScrollArea h={600} onScrollPositionChange={({ y }) => setScrolled(y !== 0)}>
        <Table verticalSpacing="sm" striped highlightOnHover miw={800}>
          <Table.Thead className={cx(classes.header, { [classes.scrolled]: scrolled })}>
            <Table.Tr>
              <Table.Th>Usługa</Table.Th>
              <Table.Th>1-5</Table.Th>
              <Table.Th>6-15</Table.Th>
              <Table.Th>16-30</Table.Th>
              <Table.Th colSpan={2}>&gt;30 komputerów</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {/* Stały nadzór IT */}
            <Table.Tr style={{ pointerEvents: 'none' }}>
              <Table.Td>
                <Text fw={600}>Usługi Informatyczne</Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}></Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>
                <Text fw={600}>Stały nadzór IT (umowa min. 12 miesięcy)</Text>
                <Text size="sm" c="dimmed">
                  – administracja serwerami + VT,
                  <br /> – administracja siecią LAN (switche, routery, firewalle, itp.),
                  <br /> – instalacja i aktualizacja oprogramowania,
                  <br /> – nadzór nad bezpieczeństwem IT (systemy antywirusowe, IDS/IPS, firewalle,
                  backupy),
                  <br /> – nielimitowany HelpDesk dla pracowników,
                  <br /> – konsultacje IT,
                  <br /> – inne.
                </Text>
              </Table.Td>
              <Table.Td>750 zł</Table.Td>
              <Table.Td>1800 zł</Table.Td>
              <Table.Td>3600 zł</Table.Td>
              <Table.Td>od 4500 zł</Table.Td>
              <Table.Td />
            </Table.Tr>

            {/* Konsultacje */}
            <Table.Tr>
              <Table.Td pl={30}>
                Konsultacje informatyczne
                <Text size="sm" c="dimmed">
                  (pomoc, wdrożenia, rozwiązywanie problemu - wszystko na temat IT)
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                300 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            {/* Podusługi pod Konsultacje */}
            <Table.Tr>
              <Table.Td pl={30}>Instalacja serwera Windows z 2 usługami</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 1500 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Pełne wdrożenie infrastruktury serwerowej
                <Text size="sm" c="dimmed">
                  (wirtualizacja + Active Directory z profilami mobilnymi + DHCP superscope + DNS +
                  Backup)
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 4000 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Instalacja stacji roboczej Windows
                <Text size="sm" c="dimmed">
                  (sterowniki, podstawowe oprogramowanie, podłączenie do domeny, max 5 stacji
                  jednocześnie)
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                300 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Konfiguracja serwera plików (QNAP, SYNOLOGY, Zyxel)
                <Text size="sm" c="dimmed">
                  (iSCSI, openVPN, domena, GLPI)
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                200 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>Serwis, naprawy, modernizacja sprzętu serwerowego</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                200 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Naprawa serwerów z systemami MS Windows Server
                <Text size="sm" c="dimmed">
                  (2003 2008 2012 2016 2019) - usuwanie błędów ID, problem z uruchomieniem,
                  restarty, sterowniki, błędy dysków, zawieszanie serwera, niebieski ekran – blue
                  screen, reset, odzyskiwanie systemu po awarii, konfiguracja WSUS i terminali RDP.
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                250 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Administracja serwerami Windows
                <Text size="sm" c="dimmed">
                  (upgrade, konfiguracja, backup, migracja systemu i danych)
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                200 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Administracja Active Directory
                <Text size="sm" c="dimmed">
                  (instalacja, konfiguracja, naprawa)
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                200 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Wirtualizacja – Hyper-V
                <Text size="sm" c="dimmed">
                  (instalacja / konfiguracja / naprawa).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 500 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Kopie zapasowe i archiwizacja danych programów, serwerów, plików i baz danych
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 500 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>Wdrożenie i konfiguracja telefonii VoIP</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 500 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Konfiguracja drukarek sieciowych
                <Text size="sm" c="dimmed">
                  (instalacja w sieci, podłączenie z domeną, foldery do skanowania itd).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                120 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            {/* Serwery */}
            <Table.Tr style={{ pointerEvents: 'none' }}>
              <Table.Td>
                <Text fw={600}>Programy do obsługi firm i bazy danych SQL</Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}></Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Instalacja serwera SQL pod oprogramowanie Symfonia, Insert GT, Płatnik itd.
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                120 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>Naprawa i odtwarzanie baz danych po awarii serwera SQL.</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                350 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>
                Program PŁATNIK ZUS
                <Text size="sm" c="dimmed">
                  (przeniesienie programu lub bazy danych Płatnika na nowy komputer / serwer; kopia
                  zapasowa, naprawa, konwersja i migracja baz danych MS SQL lub Access; instalacja
                  podpisu elektronicznego, odnowienie certyfikatu).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                120 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>

            {/* Cyberbezpieczeństwo */}
            <Table.Tr style={{ pointerEvents: 'none' }}>
              <Table.Td>
                <Text fw={600}>Cyberbezpieczeństwo</Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}></Table.Td>
              <Table.Td />
            </Table.Tr>

            <Table.Tr>
              <Table.Td pl={30}>Wdrożenia programów antywirusowych dla firm.</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                120 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>
                Instalacja wirtualnego firewall-a
                <Text size="sm" c="dimmed">
                  (QoS + openVPN + System wykrywania intruzów + GEO BLOCK).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                240 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr style={{ pointerEvents: 'none' }}>
              <Table.Td>
                <Text fw={600}>Sieci komputerowe</Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}></Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>
                Sieci komputerowe LAN UTP STP kat.5 i 6, sieci światłowodowe
                <Text size="sm" c="dimmed">
                  (okablowanie i pomiary).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                do ustalenia
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>Sieci alarmowe, monitoringu, pożarowe.</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                do ustalenia
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>Konfiguracja routera, switcha CISCO.</Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 150 zł/godz.
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr style={{ pointerEvents: 'none' }}>
              <Table.Td>
                <Text fw={600}>Aplikacje Internetowe</Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}></Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>Zaprojektowanie i wdrożenie strony internetowej. </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                od 5000 zł.
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr style={{ pointerEvents: 'none' }}>
              <Table.Td>
                <Text fw={600}>Szkolenie Informatyczne</Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}></Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>
                Szkolenie dla administratorów systemów informatycznych (ASI)
                <Text size="sm" c="dimmed">
                  (opłata za jedną osobę).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                1900 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>
            <Table.Tr>
              <Table.Td pl={30}>
                Szkolenie dla administratorów domeny
                <Text size="sm" c="dimmed">
                  (Active Directory, DNS).
                </Text>
              </Table.Td>
              <Table.Td colSpan={4} style={{ textAlign: 'center' }}>
                1500 zł
              </Table.Td>
              <Table.Td />
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </ScrollArea>
      <Table>
        <Table.Tr>
          <Table.Td colSpan={6}>
            <ThemeIcon variant="transparent" color="blue" size="sm">
              <IconInfoCircle />
            </ThemeIcon>
            <Text span ml={10}>
              Ceny netto • Godziny obsługi: 7:00-16:00 (poza godzinami x2, weekendy x4)
            </Text>
          </Table.Td>
        </Table.Tr>
      </Table>
    </Container>
  );
}

export default PricingTable;