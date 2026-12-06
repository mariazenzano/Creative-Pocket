export const palette = {
  primary: {
    100: "#BAABFF",
    200: "#7557FF",
    300: "#b44ad4",
    400: "#4a29db",
    500: "#19008E",
  },
  secondary: {
    100: "#AAE7FF",
    200: "#55CEFF",
    300: "#00B6FF",
    400: "#008DC6",
    500: "#00648C",
  },
  neutral: {
    100: "#FFFFFF",
    200: "#E8E8E8",
    300: "#D2D2D2",
    400: "#BBBBBB",
    500: "#A4A4A4",
    600: "#8E8E8E",
    800: "#09070F",
  },
};

export type AppColors = {
  background: string;
  card: string;
  primary: string;
  primarySoft: string;
  secondary: string;
  secondarySoft: string;
  text: string;
  textMuted: string;
  border: string;
  success: string;
  error: string;
  warning: string;
  surfaceElevated: string;
  surfaceMuted: string;
  surfaceCompleted: string;
  highlight: string;
  buttonPrimary: string;
  textOnPrimary: string;
};

export const darkColors: AppColors = {
  background: "#09070F",
  card: "#09070F",
  textOnPrimary: "#FFFFFF",
  buttonPrimary: "#AD43CA",
  primary: "#b44ad4",
  primarySoft: "#7557FF",
  secondary: "#00B6FF",
  secondarySoft: "#55CEFF",
  text: "#FFFFFF",
  textMuted: "#8E8E8E",
  border: "#2D2348",
  success: "#269B69",
  error: "#D9534F",
  warning: "#E6A23C",
  surfaceElevated: "#292929",
  surfaceMuted: "#414141",
  surfaceCompleted: "#3D3D3D",
  highlight: "#6200EE",
};

export const lightColors: AppColors = {
  background: "#F7F5FC",
  textOnPrimary: "#FFFFFF",
  buttonPrimary: "#6546D8",
  card: "#FFFFFF",
  primary: "#9639AD",
  primarySoft: "#6546D8",
  secondary: "#007FAE",
  secondarySoft: "#D7F3FF",
  text: "#21172B",
  textMuted: "#6F6878",
  border: "#E4DDEC",
  success: "#178451",
  error: "#D64555",
  warning: "#A66B00",
  surfaceElevated: "#FFFFFF",
  surfaceMuted: "#EEEAF4",
  surfaceCompleted: "#E4DFEB",
  highlight: "#6546D8",
};
