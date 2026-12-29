
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export function MobileNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={(theme) => ({
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
        })}
      >
        <Toolbar
          sx={{
            minHeight: '0 !important',
            justifyContent: 'space-between',
            py: 2,
          }}
        >
          <Link
            to="/"
            onClick={closeMenu}
            style={{
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: '24px',
                lineHeight: 1,
              }}
            >
              JEREMIAH STEEN.
            </Typography>
          </Link>

          <IconButton
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            color="inherit"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="top"
        open={menuOpen}
        onClose={closeMenu}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            p: 3,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: '24px',
                lineHeight: 1,
              }}
            >
              JEREMIAH STEEN.
            </Typography>

            <IconButton
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <List
            sx={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <ListItemButton
              component={Link}
              to="/"
              onClick={closeMenu}
            >
              <ListItemText
                sx={{
                  textAlign: 'center',
                }}
                primary="Work"
              />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/about"
              onClick={closeMenu}
            >
              <ListItemText
                sx={{
                  textAlign: 'center',
                }}
                primary="About"
              />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/contact"
              onClick={closeMenu}
            >
              <ListItemText
                sx={{
                  textAlign: 'center',
                }}
                primary="Contact"
              />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
