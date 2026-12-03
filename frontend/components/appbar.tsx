'use client'

import { AppBar, IconButton, Toolbar, Typography, Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu'
import { useState } from 'react';
import { Close, Folder, Home } from '@mui/icons-material';
import AppBarLogin from './users/appBarLogin';
import Link from 'next/link';

export default function MenuAppBar() {

  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const drawerWidth = 250;

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="static">
          <Toolbar sx={{ marginLeft: `${open ? drawerWidth : 0}px` }}>

            {!open &&

              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>
            
            }

            <Typography variant="h5" color='primary.contrastText'>Enterprice AI Knowledge Assistant</Typography>

            <Box sx={{ marginLeft: 'auto' }}>
              <AppBarLogin />
            </Box>
          </Toolbar>
      </AppBar>

      <Drawer
        anchor='left'
        open={open}
        onClose={toggleDrawer(false)}>
        <Box role="presentation" sx={{ width: drawerWidth }}>
          <Box sx={{ backgroundColor: 'primary.main', height: '64px', display: 'flex' }}>
            <IconButton
              size="large"
              edge="start"
              aria-label="collapse-menu"
              sx={{ marginLeft: 'auto', mr: 1 }}
              onClick={toggleDrawer(false)}
            >
              <Close  sx={{ color: 'primary.contrastText' }} />
            </IconButton>
          </Box>
          <List>
            <ListItem key="Home" disablePadding>
              <ListItemButton component={Link} href='/' onClick={toggleDrawer(false)}>
                <ListItemIcon>
                  <Home />
                </ListItemIcon>
                <ListItemText primary="Inicio" />
              </ListItemButton>
            </ListItem>
            <ListItem key="Documents" disablePadding>
              <ListItemButton component={Link} href='/documents' onClick={toggleDrawer(false)}>
                <ListItemIcon>
                  <Folder />
                </ListItemIcon>
                <ListItemText primary="Documentos" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </Box>
  )
}