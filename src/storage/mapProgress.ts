import AsyncStorage from "@react-native-async-storage/async-storage";

const COMPLETED_NODES_KEY = "@creative-pocket/completed-nodes";
const COMPLETION_DATES_KEY = "@creative-pocket/completion-dates";
const PRACTICE_DATES_KEY = "@creative-pocket/practice-dates";

// Obtener la fecha actual en formato local
function getLocalDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Obtener las fechas de finalización
async function getCompletionDates(): Promise<Record<string, string>> {
  try {
    const storedDates = await AsyncStorage.getItem(COMPLETION_DATES_KEY);

    if (!storedDates) {
      return {};
    }

    const parsedDates: unknown = JSON.parse(storedDates);

    if (
      typeof parsedDates === "object" &&
      parsedDates !== null &&
      !Array.isArray(parsedDates)
    ) {
      return parsedDates as Record<string, string>;
    }

    return {};
  } catch (error) {
    console.error("Error al obtener las fechas de finalización:", error);
    return {};
  }
}

// Obtener todos los días de práctica
export async function getPracticeDates(): Promise<string[]> {
  try {
    const storedDates = await AsyncStorage.getItem(PRACTICE_DATES_KEY);
    const completionDates = await getCompletionDates();

    let savedDates: string[] = [];

    if (storedDates) {
      const parsedDates: unknown = JSON.parse(storedDates);

      if (Array.isArray(parsedDates)) {
        savedDates = parsedDates.filter(
          (date): date is string =>
            typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date),
        );
      }
    }

    // Conservar las fechas del sistema de progreso anterior
    const previousDates = Object.values(completionDates).filter(
      (date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date),
    );

    const uniqueDates = [...new Set([...savedDates, ...previousDates])].sort();

    // Guardar las fechas migradas
    if (uniqueDates.length !== savedDates.length || !storedDates) {
      await AsyncStorage.setItem(
        PRACTICE_DATES_KEY,
        JSON.stringify(uniqueDates),
      );
    }

    return uniqueDates;
  } catch (error) {
    console.error("Error al obtener los días de práctica:", error);
    return [];
  }
}

// Obtener la racha actual de práctica
export async function getPracticeStreak(): Promise<{
  practiceDates: string[];
  streakDays: number;
}> {
  const practiceDates = await getPracticeDates();
  const dateSet = new Set(practiceDates);

  const today = new Date();
  let currentDate = getLocalDate(today);

  // Si no hubo práctica hoy, comprobar si la racha continúa desde ayer
  if (!dateSet.has(currentDate)) {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    currentDate = getLocalDate(yesterday);

    if (!dateSet.has(currentDate)) {
      return { practiceDates, streakDays: 0 };
    }
  }

  let streakDays = 0;

  // Contar los días consecutivos de práctica
  while (dateSet.has(currentDate)) {
    streakDays++;

    const [year, month, day] = currentDate.split("-").map(Number);
    const previousDay = new Date(year, month - 1, day - 1);

    currentDate = getLocalDate(previousDay);
  }

  return { practiceDates, streakDays };
}

// Obtener las actividades completadas
export async function getCompletedNodeIds(): Promise<string[]> {
  try {
    const storedNodes = await AsyncStorage.getItem(COMPLETED_NODES_KEY);

    if (!storedNodes) {
      return [];
    }

    const parsedNodes: unknown = JSON.parse(storedNodes);

    if (
      Array.isArray(parsedNodes) &&
      parsedNodes.every((id) => typeof id === "string")
    ) {
      return parsedNodes;
    }

    return [];
  } catch (error) {
    console.error("Error al obtener el progreso:", error);
    return [];
  }
}

// Guardar las actividades completadas
export async function saveCompletedNodeIds(nodeIds: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(COMPLETED_NODES_KEY, JSON.stringify(nodeIds));
  } catch (error) {
    console.error("Error al guardar el progreso:", error);
    throw error;
  }
}

// Obtener la cantidad de actividades completadas hoy
export async function getDailyCompletedNodeCount(): Promise<number> {
  const [completedNodes, completionDates] = await Promise.all([
    getCompletedNodeIds(),
    getCompletionDates(),
  ]);

  const today = getLocalDate();

  return completedNodes.filter((nodeId) => completionDates[nodeId] === today)
    .length;
}

// Marcar una actividad como completada
export async function completeNode(nodeId: string): Promise<string[]> {
  try {
    const [completedNodes, completionDates, practiceDates] = await Promise.all([
      getCompletedNodeIds(),
      getCompletionDates(),
      getPracticeDates(),
    ]);

    const today = getLocalDate();

    // Registrar la práctica 
    if (!practiceDates.includes(today)) {
      practiceDates.push(today);
    }

    // Actualizar la última fecha
    completionDates[nodeId] = today;

    await AsyncStorage.setItem(
      PRACTICE_DATES_KEY,
      JSON.stringify(practiceDates),
    );

    await AsyncStorage.setItem(
      COMPLETION_DATES_KEY,
      JSON.stringify(completionDates),
    );

    // Evitar duplicar 
    if (completedNodes.includes(nodeId)) {
      return completedNodes;
    }

    const updatedNodes = [...completedNodes, nodeId];

    await saveCompletedNodeIds(updatedNodes);

    return updatedNodes;
  } catch (error) {
    console.error("Error al completar la actividad:", error);
    throw error;
  }
}
