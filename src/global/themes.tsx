const theme = {
  colors: {
    primary: "#878AF6",
    secondary: "#FFFFFF",
    lightGray: "#D7D8D7",
    gray: "#808080",
    bgScreen: "#F1F7FA",
  },
} as const;

export type Theme = typeof theme;
export default theme;
