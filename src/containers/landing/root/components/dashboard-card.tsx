import { Card, Text, List, ThemeIcon, Grid } from '@mantine/core';
import Link from 'next/link';
import { IconScreenShare } from '@tabler/icons-react';
import { Fragment } from 'react';

type Screen = {
  _id: string;
  prompt: string;
  createdAt?: string;
};

interface ScreensDashboardCardProps {
  screens: Screen[];
}

const DashboardCard = ({ screens }: ScreensDashboardCardProps) => (
  <Fragment>
    <Grid>
      {screens.map(screen => (
        <Grid.Col key={screen._id} span={{ base: 12, sm: 6, md: 4 }}>
          <Card shadow='sm' padding='lg' radius='md' withBorder>
            <Card.Section
              style={{
                padding: '8px 16px',
              }}
            >
              <List
                mt='md'
                spacing='sm'
                icon={
                  <ThemeIcon color='red' size={20} radius='xl'>
                    <IconScreenShare size={16} />
                  </ThemeIcon>
                }
              >
                <List.Item>
                  <Link
                    href={`/${screen._id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <Text
                      fw={500}
                      lineClamp={2}
                      span
                      style={{
                        transition: 'text-decoration 0.2s',
                      }}
                      onMouseEnter={e =>
                        (e.currentTarget.style.textDecoration = 'underline')
                      }
                      onMouseLeave={e =>
                        (e.currentTarget.style.textDecoration = 'none')
                      }
                    >
                      {screen.prompt}
                    </Text>
                    {screen.createdAt && (
                      <Text size='xs' c='dimmed' span>
                        ({new Date(screen.createdAt).toLocaleDateString()})
                      </Text>
                    )}
                  </Link>
                </List.Item>
              </List>
            </Card.Section>
          </Card>
        </Grid.Col>
      ))}
    </Grid>
  </Fragment>
);

export default DashboardCard;
