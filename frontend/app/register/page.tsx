'use client'

import { Box, Button, CircularProgress, Container, Link as MUILink, Paper, TextField, Typography } from "@mui/material";
import { SubmitEvent, useEffect, useState } from 'react';
import { useLoginUser, useRegisterUser } from '@/hooks/accountsHook';
import { useAuth } from "@/context/authContext";
import { redirect } from 'next/navigation'
import { useSnackbar } from "@/context/snackbarContext";
import Link from "next/link";

export default function LoginPage() {

  const { register: registerUser, isLoading: isRegistering, data: user, error: registerError } = useRegisterUser();
  const { login: loginUser, isLoading: isLogging, data: token, error: loginError } = useLoginUser();
  const { login } = useAuth();
  const { showSnackbar: setNotification } = useSnackbar();
  
  const [ password, setPassword ] = useState<string>('');

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const mail = formData.get('mail') as string;
    const name = formData.get('name') as string;
    const lastname = formData.get('lastname') as string;
    const password = formData.get('password') as string;
    const password_confirmation = formData.get('password_confirmation') as string;

    if (password !== password_confirmation) {
      setNotification("Las contraseñas no coinciden", "error");
      return;
    }

    if (!mail || !name || !lastname || !password) {
      setNotification("Todos los campos son obligatorios", "error");
      return;
    }

    setPassword(password);
    await registerUser({ mail, name, lastname, password, image: undefined });
  };

  useEffect(() => {
    if (user && password) {
      const formData = new FormData();
      formData.append('username', user.mail);
      formData.append('password', password);
      loginUser(formData);
    }
  }, [user, password]);

  useEffect(() => {
    if (token) {
      login(token);
      redirect("/");
    }
  }, [token]);

  useEffect(() => {
    if (registerError) {
      setNotification(registerError, "error");
    }
  }, [registerError]);

  useEffect(() => {
    if (loginError) {
      setNotification(loginError, "error");
      redirect("/login");
    }
  }, [loginError]);

  const loading = isLogging || isRegistering;
  
  return (
    <Container maxWidth='sm'>

      { loading ?

        <Box sx={{ mt: 6, display: 'flex' }}>
          <CircularProgress size="3rem" sx={{ margin: 'auto' }} />
        </Box>

        :
      
        <Paper elevation={3} sx={{ p: 4, mt: 6, borderRadius: 2 }}>

          <Typography variant="h5" component="h1" align="center" gutterBottom>
            Registrar Usuario
          </Typography>
          
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            
            <TextField
              id="register-email"
              label="Email"
              name="mail"
              variant="outlined"
              fullWidth
              margin="normal"
              autoComplete="email"
              autoFocus
            />

            <TextField
              id="register-name"
              label="Nombre"
              name="name"
              variant="outlined"
              fullWidth
              margin="normal"
            />

            <TextField
              id="register-lastname"
              label="Apellido"
              name="lastname"
              variant="outlined"
              fullWidth
              margin="normal"
            />
            
            <TextField
              id="register-password"
              label="Password"
              name="password"
              variant="outlined"
              fullWidth
              type="password"
              autoComplete="current-password"
              margin="normal"
            />

            <TextField
              id="register-password-confirmation"
              label="Confirmar Password"
              name="password_confirmation"
              variant="outlined"
              fullWidth
              type="password"
              margin="normal"
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 2, mb: 2 }}
            >
              Registrar
            </Button>
          </Box>

          <Box sx={{ display: 'flex', marginTop: 2 }}>
            <Typography variant="body2">Ya tenes una cuenta,</Typography>
            <MUILink href="/login" variant="body2" component={Link} sx={{ marginLeft: .5 }}>
              ingresa
            </MUILink>
          </Box>

        </Paper>

      }
      
    </Container>
  )
}