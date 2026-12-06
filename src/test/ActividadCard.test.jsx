import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ActividadCard from "../components/ActividadCard.jsx";

describe("ActividadCard", () => {
  it("presenta props y children", () => {
    render(
      <ActividadCard
        titulo="Probar componentes"
        descripcion="Escribir pruebas por rol"
        dificultad="Alta"
        completada={false}
      >
        <button type="button">Acción hija</button>
      </ActividadCard>,
    );

    expect(
      screen.getByRole("heading", { name: "Probar componentes" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Escribir pruebas por rol")).toBeInTheDocument();
    expect(screen.getByText("Alta")).toBeInTheDocument();
    expect(screen.getByText(/pendiente/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Acción hija" }),
    ).toBeInTheDocument();
  });
});
