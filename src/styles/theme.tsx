import { type ReactNode } from 'react'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles'

let theme = createTheme({
  breakpoints: {
    values: {
      xs: 0, //ignore
      sm: 320, //ignore
      md: 700,
      lg: 1400,
      xl: 3960, //ignore
    },
  },
});

theme = createTheme(theme, {
  palette: {
    mode: 'light',
    background: {
      default: '#FAF9F1',
      paper: '#FAF9F1',
    },
    text: {
      primary: '#2a2a2a',
      secondary: 'rgb(110, 123, 147)',
    },
  },
  typography: {
    fontFamily: ["Archivo Normal", "sans-serif"].join(','),
    hdn: {
      fontFamily:["Archivo Black", "sans-serif"].join(','),
      fontSize: "100pt",
      lineHeight: "104pt",
      [theme.breakpoints.down('lg')]: {
        fontSize: '50pt',
        lineHeight: "54pt",
      },
      [theme.breakpoints.down('md')]: {
        fontSize: '26pt',
        lineHeight: "29pt",
      },
    },
    hdm: {
      fontFamily:["Archivo Black", "sans-serif"].join(','),
      fontSize: "20pt",
      lineHeight: "24pt",
      [theme.breakpoints.down('lg')]: {
        fontSize: '17pt',
        lineHeight: "21pt",
      },
      [theme.breakpoints.down('md')]: {
        fontSize: '20pt',
        lineHeight: "23pt",
      },

    },
    lh1: {
      fontFamily:["Archivo Black", "sans-serif"].join(','),
      fontSize: "26pt",
      lineHeight: "28pt",
      [theme.breakpoints.down('lg')]: {
        fontSize: '19pt',
        lineHeight: "22pt",
      },
      [theme.breakpoints.down('md')]: {
        fontSize: '18pt',
        lineHeight: "21pt",
      },
    },
    lsh: {
      fontFamily:["Archivo Medium", "sans-serif"].join(','),
      fontSize: "20pt",
      lineHeight: "24pt",
      letterSpacing: "0.5pt",
      [theme.breakpoints.down('lg')]: {
        fontSize: '17pt',
        lineHeight: "20pt",
      },
      [theme.breakpoints.down('md')]: {
        fontSize: '14pt',
        lineHeight: "17pt",
      },
    },
    bi: {
      fontFamily:["Archivo Normal", "sans-serif"].join(','),
      fontSize: "30pt",
      lineHeight: "39pt",
      letterSpacing: "0.1pt",
    },
    h1: {
      fontFamily:["Archivo Black", "sans-serif"].join(','),
      fontSize: "48pt",
      lineHeight: "52pt",
      marginBottom: "32pt",
    },
    h2: {
      fontFamily:["Archivo Bold", "sans-serif"].join(','),
      fontSize: "24pt",
      lineHeight: "30pt",
      letterSpacing: "0.1pt",
      marginBottom: "16pt",
    },
    body1: {
      fontFamily:["Archivo", "sans-serif"].join(','),
      fontWeight: 500,
      fontSize: '24pt',
      lineHeight: "30pt",
      letterSpacing: "0.1pt",
      marginBottom: "16pt",
    },
  },
})

interface ThemeProviderProps {
  children: ReactNode
}

export function AppThemeProvider({ children }: ThemeProviderProps) {
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  )
}

export default theme
