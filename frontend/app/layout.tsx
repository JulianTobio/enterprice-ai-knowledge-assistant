import type { Metadata } from "next";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { Roboto } from 'next/font/google';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../src/theme';
import AppBar from "../components/appBar";
import { AuthProvider } from "@/context/authContext";
import { SnackbarProvider } from "@/context/snackbarContext";

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Enterprice AI Knoledge Assistant",
  description: "Assistente de IA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
     <html lang="en" className={roboto.className}>
       <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthProvider>
              <SnackbarProvider>
              <AppBar />
              <main>
                {children}
              </main>
              </SnackbarProvider>
            </AuthProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
       </body>
     </html>
   );
}
