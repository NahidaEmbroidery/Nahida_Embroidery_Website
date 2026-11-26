import { createTheme } from '@mui/material/styles';

export const nahidaTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#091A34',
      dark: '#051022',
      light: '#132B4F',
      contrastText: '#F2EFE9',
    },
    secondary: {
      main: '#D29A3A',
      dark: '#855A14',
      light: '#E2B35B',
      contrastText: '#091A34',
    },
    background: {
      default: '#EAE7E1',
      paper: '#F2EFE9',
    },
    text: {
      primary: '#171D26',
      secondary: '#475263',
    },
    divider: 'rgba(23, 29, 38, 0.08)',
    error: {
      main: '#8C2D2D',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"DM Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
      fontWeight: 400,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
      fontWeight: 400,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
      fontWeight: 400,
      letterSpacing: '-0.012em',
    },
    h4: {
      fontFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
      fontWeight: 500,
    },
    button: {
      fontFamily: '"DM Sans", system-ui, sans-serif',
      fontSize: '0.75rem',
      fontWeight: 600,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
    },
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: false,
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: '12px 22px',
          lineHeight: 1.25,
          textAlign: 'center',
          whiteSpace: 'normal',
          maxWidth: '100%',
          '@media (min-width: 640px)': {
            padding: '12px 26px',
            whiteSpace: 'nowrap',
            lineHeight: 1.2,
          },
          transition:
            'background-color 220ms ease, border-color 220ms ease, color 220ms ease, box-shadow 220ms ease, transform 220ms ease',
        },
        sizeSmall: {
          padding: '9px 16px',
          fontSize: '0.7rem',
          '@media (min-width: 640px)': {
            padding: '9px 18px',
          },
        },
        sizeLarge: {
          padding: '13px 20px',
          fontSize: '0.74rem',
          '@media (min-width: 640px)': {
            padding: '15px 32px',
            fontSize: '0.75rem',
          },
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            backgroundColor: '#091A34',
            color: '#F2EFE9',
            boxShadow: '0 8px 22px -10px rgba(9, 26, 52, 0.45)',
            '&:hover': {
              backgroundColor: '#132B4F',
              boxShadow: '0 12px 28px -10px rgba(9, 26, 52, 0.55)',
            },
          },
        },
        {
          props: { variant: 'contained', color: 'secondary' },
          style: {
            backgroundColor: '#D29A3A',
            color: '#091A34',
            boxShadow: '0 8px 22px -10px rgba(210, 154, 58, 0.5)',
            '&:hover': {
              backgroundColor: '#E2B35B',
            },
          },
        },
        {
          props: { variant: 'outlined', color: 'primary' },
          style: {
            borderColor: 'rgba(9, 26, 52, 0.24)',
            color: '#091A34',
            backgroundColor: 'rgba(242, 239, 233, 0.55)',
            '&:hover': {
              borderColor: '#D29A3A',
              backgroundColor: '#F2EFE9',
              color: '#091A34',
            },
          },
        },
      ],
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: '#F2EFE9',
          border: 'none',
          borderRadius: 14,
          boxShadow: '0 10px 32px -16px rgba(9, 26, 52, 0.13)',
          transition: 'box-shadow 260ms ease, transform 260ms ease',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#EAE7E1',
          borderRadius: 8,
          fontSize: '0.9375rem',
          color: '#171D26',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(23, 29, 38, 0.14)',
            transition: 'border-color 180ms ease',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(9, 26, 52, 0.45)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#091A34',
            borderWidth: '1.5px',
          },
        },
        input: {
          padding: '13px 14px',
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          color: '#475263',
          '&.Mui-focused': {
            color: '#091A34',
            fontWeight: 500,
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: '#F2EFE9',
          boxShadow: '0 22px 48px -16px rgba(5, 16, 34, 0.24)',
          borderRadius: 10,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          color: '#171D26',
          paddingTop: 9,
          paddingBottom: 9,
          borderRadius: 6,
          margin: '2px 6px',
          '&:hover': {
            backgroundColor: '#DFDBD2',
            color: '#091A34',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(9, 26, 52, 0.08)',
            color: '#091A34',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: 'rgba(9, 26, 52, 0.12)',
            },
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: '#D29A3A',
          height: 2,
          borderRadius: 2,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: '"DM Sans", system-ui, sans-serif',
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#475263',
          minHeight: 44,
          paddingLeft: 18,
          paddingRight: 18,
          '&.Mui-selected': {
            color: '#091A34',
          },
        },
      },
    },
    MuiAccordion: {
      defaultProps: {
        elevation: 0,
        disableGutters: true,
      },
      styleOverrides: {
        root: {
          backgroundColor: '#F2EFE9',
          border: 'none',
          borderRadius: 12,
          boxShadow: '0 8px 26px -14px rgba(9, 26, 52, 0.12)',
          '&::before': {
            display: 'none',
          },
          '& + &': {
            marginTop: 14,
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#091A34',
          color: '#F2EFE9',
          fontSize: '0.75rem',
          fontWeight: 500,
          padding: '7px 12px',
          borderRadius: 6,
        },
        arrow: {
          color: '#091A34',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontSize: '0.875rem',
        },
      },
    },
  },
});
