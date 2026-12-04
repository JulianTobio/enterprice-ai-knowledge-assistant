'use client'

import { Avatar, Box, Button, Menu, MenuItem, Skeleton, Stack, Typography } from "@mui/material"
import { useState } from "react"
import { useAuth } from "@/context/authContext";
import { redirect } from 'next/navigation'
import Link from 'next/link';

export default function AppBarLogin() {

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { usuario: currentUser, logout, isLoading } = useAuth();
  
  const openMenu = Boolean(anchorEl);

  const handleLogout = () => {
    setAnchorEl(null);
    logout();
    redirect('/login')
  };
  
  return(
    <Box>

      {isLoading &&
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Skeleton variant="rectangular" width={40} height={40} />
          <Skeleton variant="rectangular" width={80} height={30} />
        </Stack> 
      }

      {!isLoading && currentUser &&
        <Button
          variant="text"
          startIcon={
            <Avatar variant="square" src={currentUser.image}>{currentUser.name[0]}</Avatar>
          }
          onClick={(event) => setAnchorEl(event.currentTarget)}
          sx={{ color: 'primary.contrastText' }}
        >
          <Typography sx={{ textTransform: 'none', fontSize: '1.2rem' }}>{currentUser.name}</Typography>
        </Button>
      }

      {!isLoading && !currentUser &&
        <Button variant="contained" disableElevation component={Link} href="/login">Iniciar Sesion</Button>
      }

      <Menu
        open={openMenu}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right"
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
        onClose={() => setAnchorEl(null)}
        slotProps={{ paper: { sx: { width: 150, borderRadius: 0 } } }}
      >
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    
    </Box>
  )
}