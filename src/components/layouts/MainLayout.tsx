
import { Outlet } from 'react-router-dom';
import { useMediaQuery, useTheme, Box } from '@mui/material';

import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';

export function MainLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <>
      {isMobile ? <MobileNavigation /> : <DesktopNavigation />}

      <Box component="main">
        <Outlet />
      </Box>
    </>
  );
}
