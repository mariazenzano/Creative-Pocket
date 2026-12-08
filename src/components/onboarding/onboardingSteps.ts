import { regions } from "@/data/regions";
import type { Region } from "@/types/map";

import type { IoniconName, OnboardingInfo } from "./OnboardingInfoStep";

// Texto que indica cuándo se puede explorar cada isla
function getUnlockText(region: Region): string {
  if (region.unlockRule.type === "open") {
    return "Disponible desde el inicio.";
  }

  const requiredTitles = region.unlockRule.regionIds
    .map((id) => regions.find((item) => item.id === id)?.title)
    .filter((title): title is string => Boolean(title));

  return `Se desbloquea al completar ${requiredTitles.join(" y ")}.`;
}

const xpStep: OnboardingInfo = {
  icon: "star-outline",
  title: "Gana",
  highlight: "XP",
  subtitle:
    "Los puntos de experiencia (XP) muestran todo lo que vas aprendiendo.",
  items: [
    {
      icon: "checkmark-done-outline",
      title: "Completa actividades",
      description: "Cada lección y práctica que terminas te da XP.",
    },
    {
      icon: "ribbon-outline",
      title: "Sube de nivel",
      description: "Acumula XP para subir de nivel y ver tu progreso en tu perfil.",
    },
    {
      icon: "trophy-outline",
      title: "Compite en el ranking",
      description: "Tu XP te ayuda a subir posiciones frente a otros usuarios.",
    },
  ],
};

const challengesStep: OnboardingInfo = {
  icon: "flash-outline",
  title: "Supera",
  highlight: "retos",
  subtitle:
    "En Inicio encontrarás tus retos diarios para practicar lo que aprendes.",
  items: [
    {
      icon: "flash-outline",
      title: "Retos diarios",
      description: "Ejercicios, desafíos y proyectos de tus actividades disponibles.",
    },
    {
      icon: "star",
      title: "Gana puntos",
      description: "Cada reto te indica cuántos puntos obtienes al completarlo.",
      accentColor: "#FFCA3A",
    },
    {
      icon: "refresh-outline",
      title: "Siempre hay uno nuevo",
      description: "Al completar un reto, aparece el siguiente.",
    },
  ],
};

const mapStep: OnboardingInfo = {
  icon: "map-outline",
  title: "Explora el",
  highlight: "mapa",
  subtitle:
    "Abre el mapa desde Cursos y recorre las islas siguiendo su camino de actividades.",
  items: regions.map((region) => ({
    icon: region.iconName as IoniconName,
    title: region.title,
    description: getUnlockText(region),
    accentColor: region.accentColor,
  })),
};

// Pantallas 2, 3 y 4 del onboarding (la 1 es la selección de áreas)
export const onboardingInfoSteps: OnboardingInfo[] = [
  xpStep,
  challengesStep,
  mapStep,
];
