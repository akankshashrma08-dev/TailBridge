
import {
    createContext,
    useContext,
    useReducer,
    useState,
    useEffect,
    useMemo,
    useCallback
} from "react";

const PetContext = createContext(null);

const initialPets = [
    {
        id: 1,
        name: "Buddy",
        type: "Dog",
        age: "2 years",
        gender: "Male",
        location: "Delhi",
        status: "Ready to adopt",
        image: "https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg",
        description: "Friendly and playful."
    },
    {
        id: 2,
        name: "Luna",
        type: "Cat",
        age: "1 year",
        gender: "Female",
        location: "Mumbai",
        status: "Ready to adopt",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900",
        description: "Gentle and curious."
    },
    {
        id: 3,
        name: "Max",
        type: "Dog",
        age: "3 years",
        gender: "Male",
        location: "Bangalore",
        status: "Ready to adopt",
        image: "https://images.dog.ceo/breeds/terrier-norwich/n02094258_341.jpg",
        description: "Loyal and energetic."
    },
    {
        id: 4,
        name: "Milo",
        type: "Cat",
        age: "8 months",
        gender: "Male",
        location: "Pune",
        status: "Ready to adopt",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900",
        description: "Sweet and playful."
    },
    {
        id: 5,
        name: "Daisy",
        type: "Dog",
        age: "2 months",
        gender: "Female",
        location: "Chennai",
        status: "Ready to adopt",
        image: "https://images.dog.ceo/breeds/spaniel-cocker/n02102318_11258.jpg",
        description: "Calm and affectionate."
    },
    {
        id: 6,
        name: "Coco",
        type: "Cat",
        age: "2 years",
        gender: "Female",
        location: "Jaipur",
        status: "Ready to adopt",
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=900",
        description: "Friendly and playful."
    }
];

function readStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

function petReducer(state, action) {
    switch (action.type) {
        case "ADD":
            return [...state, action.payload];

        case "UPDATE":
            return state.map(pet =>
                pet.id === action.payload.id
                    ? action.payload
                    : pet
            );

        case "DELETE":
            return state.filter(pet => pet.id !== action.payload);

        default:
            return state;
    }
}

export function PetProvider({ children }) {
    const [pets, dispatch] = useReducer(
        petReducer,
        null,
        () => readStorage("tailbridge-pets", initialPets)
    );

    const [favourites, setFavourites] = useState(
        () => readStorage("tailbridge-favourites", [])
    );
    const [applications, setApplications] = useState(
        () => readStorage("tailbridge-applications", [])
    );
    const [stories, setStories] = useState(
        () => readStorage("tailbridge-stories", [])
    );

    useEffect(() => {
        localStorage.setItem(
            "tailbridge-pets",
            JSON.stringify(pets)
        );
    }, [pets]);

    useEffect(() => {
        localStorage.setItem(
            "tailbridge-favourites",
            JSON.stringify(favourites)
        );
    }, [favourites]);

    useEffect(() => {
        localStorage.setItem("tailbridge-applications", JSON.stringify(applications));
    }, [applications]);

    useEffect(() => {
        localStorage.setItem("tailbridge-stories", JSON.stringify(stories));
    }, [stories]);

    const addApplication = useCallback(application => {
        const newApplication = {
            ...application,
            id: `TB${Date.now()}`,
            status: "Submitted",
            history: [{ status: "Submitted", date: new Date().toISOString() }],
            createdAt: new Date().toISOString()
        };
        setApplications(current => [newApplication, ...current]);
        return newApplication;
    }, []);

    const updateApplicationStatus = useCallback((id, status) => {
        setApplications(current => current.map(application => {
            if (application.id !== id) return application;
            if (application.status === status) return application;
            return {
                ...application,
                status,
                history: [...application.history, { status, date: new Date().toISOString() }]
            };
        }));
    }, []);

    const addStory = useCallback(story => {
        const newStory = {
            ...story,
            id: `ST${Date.now()}`,
            status: "Pending",
            createdAt: new Date().toISOString()
        };
        setStories(current => [newStory, ...current]);
        return newStory;
    }, []);

    const updateStoryStatus = useCallback((id, status) => {
        setStories(current => current.map(story =>
            story.id === id ? { ...story, status } : story
        ));
    }, []);

    const addPet = useCallback(pet => {
        dispatch({
            type: "ADD",
            payload: {
                ...pet,
                id: Date.now()
            }
        });
    }, []);

    const updatePet = useCallback(pet => {
        dispatch({
            type: "UPDATE",
            payload: pet
        });
    }, []);

    const deletePet = useCallback(id => {
        dispatch({
            type: "DELETE",
            payload: id
        });

        setFavourites(current =>
            current.filter(item => item !== id)
        );
    }, []);

    const toggleFavourite = useCallback(id => {
        setFavourites(current =>
            current.includes(id)
                ? current.filter(item => item !== id)
                : [...current, id]
        );
    }, []);

    const value = useMemo(() => ({
        pets,
        favourites,
        addPet,
        updatePet,
        deletePet,
        toggleFavourite,
        applications,
        addApplication,
        updateApplicationStatus,
        stories,
        addStory,
        updateStoryStatus
    }), [
        pets,
        favourites,
        addPet,
        updatePet,
        deletePet,
        toggleFavourite,
        applications,
        addApplication,
        updateApplicationStatus,
        stories,
        addStory,
        updateStoryStatus
    ]);

    return (
        <PetContext.Provider value={value}>
            {children}
        </PetContext.Provider>
    );
}

// This file intentionally exports a custom hook alongside its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function usePets() {
    const context = useContext(PetContext);

    if (!context) {
        throw new Error(
            "usePets must be used inside PetProvider"
        );
    }

    return context;
}
