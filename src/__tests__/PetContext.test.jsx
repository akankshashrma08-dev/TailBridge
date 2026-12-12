
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PetProvider, usePets } from "../context/PetContext";

function TestComponent() {
    const { pets, favourites } = usePets();

    return (
        <div>
            <p>Pet count: {pets.length}</p>
            <p>Favourite count: {favourites.length}</p>
        </div>
    );
}

describe("Pet Context", () => {
    it("provides pet data to child components", () => {
        render(
            <PetProvider>
                <TestComponent />
            </PetProvider>
        );

        expect(screen.getByText("Pet count: 6")).toBeInTheDocument();
        expect(screen.getByText("Favourite count: 0")).toBeInTheDocument();
    });
});
