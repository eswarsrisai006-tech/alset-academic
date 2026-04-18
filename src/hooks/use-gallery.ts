import { useState, useEffect } from "react";

export interface GalleryItem {
  id: string;
  label: string;
  url?: string;
  tone: string;
}

const INITIAL_GALLERY: GalleryItem[] = [
  { id: "1", label: "Bright Classroom Environment", tone: "from-primary/80 to-primary-glow" },
  { id: "2", label: "Students in Active Learning", tone: "from-accent to-accent/60" },
  { id: "3", label: "Expert Faculty Guidance", tone: "from-primary-glow to-primary" },
  { id: "4", label: "Library & Study Hall", tone: "from-success to-primary-glow" },
  { id: "5", label: "Award Ceremony", tone: "from-accent/80 to-primary" },
  { id: "6", label: "Group Discussion Sessions", tone: "from-primary to-success" },
  { id: "7", label: "Lab & Practical Sessions", tone: "from-primary-glow to-accent" },
];

const STORAGE_KEY = "alset-gallery-items";

export function useGallery() {
  const [items, setItems] = useState<GalleryItem[]>(() => {
    if (typeof window === "undefined") return INITIAL_GALLERY;
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<GalleryItem, "id">) => {
    const newItem = {
      ...item,
      id: crypto.randomUUID(),
    };
    setItems((prev) => [newItem, ...prev]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return { items, addItem, removeItem };
}
