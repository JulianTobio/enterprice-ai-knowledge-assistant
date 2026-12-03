'use client'

import { Box, Button, CircularProgress, Container, Link as MUILink, Paper, TextField, Typography } from "@mui/material";
import { SubmitEvent, useEffect } from 'react';
import { useLoginUser } from '@/hooks/accountsHook';
import { useAuth } from "@/context/authContext";
import { redirect } from 'next/navigation'
import Link from "next/link";

export default function LoginPage() {

  const { login: loginUser, isLoading: isLogging, data: token, error: loginError } = useLoginUser();
  const { login } = useAuth();

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await loginUser(formData);
  };

  useEffect(() => {
    if (token) {
      login(token);
      redirect("/");
    }
  }, [token]);

  useEffect(() => {
    if (loginError) {
      console.log(loginError);
    }
  }, [loginError]);

  const loading = isLogging;
  
  return (
    <Container maxWidth='sm'>

      { loading ?

        <Box sx={{ mt: 6, display: 'flex' }}>
          <CircularProgress size="3rem" sx={{ margin: 'auto' }} />
        </Box>

        :
      
        <Paper elevation={3} sx={{ p: 4, mt: 6, borderRadius: 2 }}>

          <Typography variant="h5" component="h1" align="center" gutterBottom>
            Iniciar sesion
          </Typography>
          
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            
            <TextField
              id="login-username"
              label="Mail"
              name="username"
              variant="outlined"
              fullWidth
              margin="normal"
              autoComplete="email"
              autoFocus
            />
            
            <TextField
              id="login-password"
              label="Password"
              name="password"
              variant="outlined"
              fullWidth  
              type="password"
              autoComplete="current-password"
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 2, mb: 2 }}
            >
              Iniciar Sesion
            </Button>
          </Box>

          <Box sx={{ display: 'flex', marginTop: 2 }}>
            <Typography variant="body2">No tenes una cuenta,</Typography>
            <MUILink href="/register" variant="body2" component={Link} sx={{ marginLeft: .5 }}>
              registrate
            </MUILink>
          </Box>

        </Paper>

      }
      
    </Container>
  )
}