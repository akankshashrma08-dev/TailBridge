
import {
    useState,
    useEffect,
    useCallback,
    useRef
} from "react";

export default function useDogGallery() {
    const [dogs, setDogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const controllerRef = useRef(null);

    const fetchDogs = useCallback(async () => {
        controllerRef.current?.abort();

        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "https://dog.ceo/api/breeds/image/random/6",
                {
                    signal: controller.signal
                }
            );

            if (!response.ok) {
                throw new Error("Unable to fetch dog images.");
            }

            const result = await response.json();

            if (result.status !== "success") {
                throw new Error("Invalid API response.");
            }

            if (!controller.signal.aborted) {
                setDogs(result.message);
            }
        } catch (err) {
            if (err.name !== "AbortError") {
                setError(err.message);
            }
        } finally {
            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        let cancelled = false;

        queueMicrotask(() => {
            if (!cancelled) {
                fetchDogs();
            }
        });

        return () => {
            cancelled = true;
            controllerRef.current?.abort();
        };
    }, [fetchDogs]);

    return {
        dogs,
        loading,
        error,
        fetchDogs
    };
}
