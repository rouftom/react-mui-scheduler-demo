import { createTheme } from '@mui/material/styles'

/**
 * Thème de la démo : clair et sombre partagent la même forme, seuls les
 * contrastes changent. `dense` est posé globalement pour les contrôles.
 */
export function buildTheme(mode) {
  return createTheme({
    palette: {
      mode,
      primary: { main: mode === 'dark' ? '#60a5fa' : '#2563eb' },
      secondary: { main: mode === 'dark' ? '#c4b5fd' : '#7c3aed' },
      background:
        mode === 'dark'
          ? { default: '#0b1120', paper: '#111827' }
          : { default: '#f1f5f9', paper: '#ffffff' }
    },
    shape: { borderRadius: 8 },
    components: {
      MuiButton: { defaultProps: { disableElevation: true } },
      MuiPaper: { defaultProps: { elevation: 0 } },
      MuiToolbar: { defaultProps: { variant: 'dense' } },
      MuiList: { defaultProps: { dense: true } },
      MuiTextField: { defaultProps: { size: 'small' } },
      MuiFormControl: { defaultProps: { size: 'small', margin: 'dense' } },
      MuiMenuItem: { defaultProps: { dense: true } }
    }
  })
}
