
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Adopt from "../Adopt";
import { PetProvider } from "../context/PetContext";

function renderAdopt() {
    return render(
        <MemoryRouter>
            <PetProvider>
                <Adopt />
            </PetProvider>
        </MemoryRouter>
    );
}

describe("TailBridge Adoption Page", () => {
    it("displays the pet catalogue", async () => {
        renderAdopt();

        expect(
            await screen.findByRole("heading", { name: "Buddy" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("heading", { name: "Luna" })
        ).toBeInTheDocument();
    });

    it("filters pets by animal type", async () => {
        renderAdopt();

        fireEvent.change(screen.getByLabelText("Animal type"), {
            target: { value: "Dog" }
        });

        expect(
            await screen.findByRole("heading", { name: "Buddy" })
        ).toBeInTheDocument();

        await waitFor(() => {
            expect(
                screen.queryByRole("heading", { name: "Luna" })
            ).not.toBeInTheDocument();
        });
    });

    it("searches pets by location", async () => {
        renderAdopt();

        fireEvent.change(screen.getByLabelText("Search pets"), {
            target: { value: "Mumbai" }
        });

        await waitFor(() => {
            expect(
                screen.getByRole("heading", { name: "Luna" })
            ).toBeInTheDocument();

            expect(
                screen.queryByRole("heading", { name: "Buddy" })
            ).not.toBeInTheDocument();
        });
    });

    it("allows users to save favourites", async () => {
        renderAdopt();

        await screen.findByRole("heading", { name: "Buddy" });

        const saveButtons = screen.getAllByRole("button", {
            name: "♡ Save"
        });

        fireEvent.click(saveButtons[0]);

        expect(
            screen.getByRole("button", { name: "♥ Saved" })
        ).toBeInTheDocument();
    });

    it("displays the empty state for an unmatched search", async () => {
        renderAdopt();

        fireEvent.change(screen.getByLabelText("Search pets"), {
            target: { value: "Atlantis" }
        });

        expect(
            await screen.findByRole("heading", {
                name: "No animals found"
            })
        ).toBeInTheDocument();
    });
});
