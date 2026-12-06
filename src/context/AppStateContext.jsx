import { createContext, useContext, useMemo, useState } from "react";
import { emitirNotificacion } from "../lib/eventBus.js";
import { puntuacionStore } from "../lib/observableStore.js";

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]);
  const [completadas, setCompletadas] = useState([]);

  const alternarFavorito = (nombre) => {
    setFavoritos((actuales) =>
      actuales.includes(nombre)
        ? actuales.filter((elemento) => elemento !== nombre)
        : [...actuales, nombre],
    );
  };

  const completarActividad = (id, titulo) => {
    if (completadas.includes(id)) return;
    setCompletadas((actuales) => [...actuales, id]);
    emitirNotificacion(`Actividad completada: ${titulo}`);
    puntuacionStore.sumar();
  };

  const value = useMemo(
    () => ({ favoritos, alternarFavorito, completadas, completarActividad }),
    [favoritos, completadas],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState requiere AppStateProvider");
  return context;
}
