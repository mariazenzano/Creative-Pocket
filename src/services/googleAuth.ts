import {
    GoogleAuthProvider,
    getAuth,
    signInWithCredential,
} from "@react-native-firebase/auth";

import { GOOGLE_WEB_CLIENT_ID } from "@/config/google";
import { GoogleSignin } from "@react-native-google-signin/google-signin";

// Configuramos Google Sign-In una sola vez.
GoogleSignin.configure({
  webClientId: GOOGLE_WEB_CLIENT_ID,
});

// Inicia sesión con Google y Firebase.
export async function signInWithGoogle() {
  // Comprobamos que Google Play Services esté disponible.
  await GoogleSignin.hasPlayServices({
    showPlayServicesUpdateDialog: true,
  });

  // Abrimos el selector de cuentas de Google.
  const response = await GoogleSignin.signIn();

  // Si el usuario cancela, no continuamos.
  if (response.type !== "success") {
    return null;
  }

  // Recuperamos el token de autenticación.
  const idToken = response.data.idToken;

  if (!idToken) {
    throw new Error("No se pudo obtener el token de Google.");
  }

  // Creamos la credencial para Firebase.
  const googleCredential = GoogleAuthProvider.credential(idToken);

  // Registramos o autenticamos al usuario en Firebase.
  return signInWithCredential(getAuth(), googleCredential);
}
