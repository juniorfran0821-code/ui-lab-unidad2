import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppStateProvider, useAppState } from "../context/AppStateContext.jsx";
import { puntuacionStore } from "../lib/observableStore.js";

function Disparador() {
  const { completadas, completarActividad } = useAppState();
  return (
    <>
      <button
        type="button"
        onClick={() => completarActividad("act-x", "Actividad X")}
      >
        Completar X
      </button>
      <output>Completadas: {completadas.length}</output>
    </>
  );
}

describe("Puntuación del observable", () => {
  beforeEach(() => {
    puntuacionStore.reiniciar();
  });

  it("no duplica la puntuación al completar dos veces la misma actividad", async () => {
    const user = userEvent.setup();
    render(
      <AppStateProvider>
        <Disparador />
      </AppStateProvider>,
    );

    const boton = screen.getByRole("button", { name: "Completar X" });
    await user.click(boton);
    await user.click(boton);

    expect(screen.getByText("Completadas: 1")).toBeInTheDocument();
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);
  });
});
