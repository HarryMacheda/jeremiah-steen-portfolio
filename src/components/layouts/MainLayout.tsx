
import { Outlet } from 'react-router-dom';
import { useMediaQuery, useTheme, Box } from '@mui/material';

import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';
import { PAGE_MARGIN, PAGE_MARGIN_MOBILE } from '../../styles/constants';

export function MainLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <>
      {isMobile ? <MobileNavigation /> : <DesktopNavigation />}

      <Box component="main" sx={{
        margin: (isMobile ? PAGE_MARGIN_MOBILE : PAGE_MARGIN)
      }}>
        <Outlet />
      </Box>
    </>
  );
}
