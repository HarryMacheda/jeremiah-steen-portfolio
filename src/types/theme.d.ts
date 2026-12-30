import '@mui/material/styles';
import '@mui/material/Typography';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    lh1: React.CSSProperties;
    lsh: React.CSSProperties;
    bi: React.CSSProperties;
    hdn: React.CSSProperties;
    hdm: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    lh1?: React.CSSProperties;
    lsh?: React.CSSProperties;
    bi?: React.CSSProperties;
    hdn?: React.CSSProperties;
    hdm?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    lh1: true;
    lsh: true;
    bi: true;
    hdn: true;
    hdm: true;
  }
}