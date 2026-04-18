import { useState, useEffect, useCallback } from "react";
import { supabase, GALLERY_BUCKET, GALLERY_TABLE } from "@/lib/supabase";

export type ImageType = "hero" | "about" | "gallery";

export interface GalleryItem {
  id: string;
  label: string;
  url?: string;
  storage_path?: string;
  tone: string;
  image_type: ImageType;
  created_at?: string;
}

const DEFAULT_TONES = [
  "from-primary/80 to-primary-glow",
  "from-accent to-accent/60",
  "from-primary-glow to-primary",
  "from-success to-primary-glow",
  "from-accent/80 to-primary",
  "from-primary to-success",
  "from-primary-glow to-accent",
];

export function useSupabaseGallery() {
  const [allItems, setAllItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── Fetch all items ──────────────────────────────────────────────────────
  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from(GALLERY_TABLE)
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      const formatted: GalleryItem[] = (data ?? []).map((row, i) => ({
        id: row.id,
        label: row.label,
        url: row.public_url ?? undefined,
        storage_path: row.storage_path ?? undefined,
        tone: row.tone ?? DEFAULT_TONES[i % DEFAULT_TONES.length],
        image_type: (row.image_type ?? "gallery") as ImageType,
        created_at: row.created_at,
      }));

      setAllItems(formatted);
    } catch (err: any) {
      const message = err?.message || "Failed to fetch gallery items.";
      setError(message);
      console.error("[useSupabaseGallery] fetchItems error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // ── Derived slices ───────────────────────────────────────────────────────
  const heroImage = allItems.find((i) => i.image_type === "hero") ?? null;
  const aboutImage = allItems.find((i) => i.image_type === "about") ?? null;
  const galleryItems = allItems.filter((i) => i.image_type === "gallery");

  // ── Upload helper ────────────────────────────────────────────────────────
  const _uploadFile = async (
    file: File,
    label: string,
    imageType: ImageType,
    replacingItem?: GalleryItem | null
  ): Promise<boolean> => {
    setUploading(true);
    setError(null);
    try {
      // 1. Delete existing item (for hero/about — only 1 allowed)
      if (replacingItem) {
        if (replacingItem.storage_path) {
          await supabase.storage.from(GALLERY_BUCKET).remove([replacingItem.storage_path]);
        }
        await supabase.from(GALLERY_TABLE).delete().eq("id", replacingItem.id);
      }

      // 2. Upload new file to Storage
      const fileExt = file.name.split(".").pop();
      const fileName = `${imageType}-${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const storagePath = `uploads/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from(GALLERY_BUCKET)
        .upload(storagePath, file, { upsert: false });

      if (uploadError) throw uploadError;

      // 3. Get public URL
      const { data: urlData } = supabase.storage
        .from(GALLERY_BUCKET)
        .getPublicUrl(storagePath);

      const publicUrl = urlData?.publicUrl;
      const tone = DEFAULT_TONES[Math.floor(Math.random() * DEFAULT_TONES.length)];

      // 4. Insert metadata row
      const { error: insertError } = await supabase.from(GALLERY_TABLE).insert([
        { label, storage_path: storagePath, public_url: publicUrl, tone, image_type: imageType },
      ]);

      if (insertError) throw insertError;

      await fetchItems();
      return true;
    } catch (err: any) {
      const message = err?.message || "Upload failed.";
      setError(message);
      console.error("[useSupabaseGallery] upload error:", err);
      return false;
    } finally {
      setUploading(false);
    }
  };

  // ── Public upload methods ────────────────────────────────────────────────

  /** Upload/replace the Hero image (max 1) */
  const uploadHero = (file: File) =>
    _uploadFile(file, "Hero Image", "hero", heroImage);

  /** Upload/replace the About/Main 2 image (max 1) */
  const uploadAbout = (file: File) =>
    _uploadFile(file, "About Image", "about", aboutImage);

  /** Upload a gallery image (unlimited) */
  const uploadGallery = (file: File, label: string) =>
    _uploadFile(file, label, "gallery", null);

  // ── Delete ───────────────────────────────────────────────────────────────
  const deleteItem = async (id: string, storagePath?: string): Promise<boolean> => {
    setError(null);
    try {
      if (storagePath) {
        const { error: storageError } = await supabase.storage
          .from(GALLERY_BUCKET)
          .remove([storagePath]);
        if (storageError) throw storageError;
      }
      const { error: dbError } = await supabase
        .from(GALLERY_TABLE)
        .delete()
        .eq("id", id);
      if (dbError) throw dbError;
      setAllItems((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err: any) {
      const message = err?.message || "Delete failed.";
      setError(message);
      console.error("[useSupabaseGallery] deleteItem error:", err);
      return false;
    }
  };

  return {
    // Derived
    heroImage,
    aboutImage,
    galleryItems,
    allItems,
    // State
    loading,
    uploading,
    error,
    // Actions
    uploadHero,
    uploadAbout,
    uploadGallery,
    deleteItem,
    refetch: fetchItems,
  };
}
