
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import useDebounce from "../hooks/useDebounce";

describe("useDebounce Hook", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("updates value after specified delay", () => {
        vi.useFakeTimers();

        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            { initialProps: { value: "Cat" } }
        );

        rerender({ value: "Dog" });

        expect(result.current).toBe("Cat");

        act(() => {
            vi.advanceTimersByTime(300);
        });

        expect(result.current).toBe("Dog");
    });
});
