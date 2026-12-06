import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppStateProvider } from "../context/AppStateContext.jsx";
import RetosPage from "../pages/RetosPage.jsx";
import { puntuacionStore } from "../lib/observableStore.js";

describe("RetosPage", () => {
  beforeEach(() => {
    puntuacionStore.reiniciar();
  });

  it("completa una actividad con teclado y la muestra al filtrar", async () => {
    const user = userEvent.setup();
    render(
      <AppStateProvider>
        <RetosPage />
      </AppStateProvider>,
    );

    const boton = screen.getByRole("button", {
      name: /marcar completada: construir una spa con react/i,
    });
    boton.focus();
    await user.keyboard("{Enter}");

    expect(
      screen.getByRole("button", {
        name: /construir una spa con react: completada/i,
      }),
    ).toBeDisabled();
    expect(
      screen.getByText(/actividad completada: construir una spa con react/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Completadas" }));

    expect(screen.getByRole("button", { name: "Completadas" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });
});
