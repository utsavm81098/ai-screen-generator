import { MantineProvider } from '@mantine/core';
import { customTheme } from './index';
import { Notifications } from '@mantine/notifications';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <MantineProvider theme={customTheme}>
      <Notifications />
      {children}
    </MantineProvider>
  );
}

export default ThemeProvider;
