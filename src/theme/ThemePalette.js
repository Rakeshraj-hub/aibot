
export const getThemePalette = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#1976d2", light: "#63a4ff" },
          background: { default: "#ffffff", paper: "#f4f6f8" },
          text: { primary: "#000000" }
        }
      : {
          primary: { main: "#90caf9", light: "#e3f2fd" },
          background: { default: "#121212", paper: "#1e1e1e" },
          text: { primary: "#ffffff" }
        }),
  },
});
export default getThemePalette;
