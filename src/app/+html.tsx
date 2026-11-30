
import { ScrollViewStyleReset } from "expo-router/html";

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <title>Creative Pocket | Aprende y crea</title>

        <meta
          name="description"
          content="Creative Pocket es una plataforma creativa para aprender, desarrollar habilidades y explorar nuevas ideas mediante actividades y proyectos prácticos."
        />

        <meta name="robots" content="index, follow" />

        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
