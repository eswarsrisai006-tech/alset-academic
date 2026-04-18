import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useSupabaseGallery, type GalleryItem } from "@/hooks/use-supabase-gallery";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  Trash2,
  Image as ImageIcon,
  UploadCloud,
  Loader2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Cloud,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  GraduationCap,
  RefreshCcw,
  BookOpen,
  LayoutGrid,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

const SESSION_KEY = "alset-admin-auth";
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD as string;

// ─── Login Screen ─────────────────────────────────────────────────────────
function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      onSuccess();
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center shadow-elegant mb-4">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Alset Admin</h1>
          <p className="text-sm text-muted-foreground mt-1">Gallery Management Portal</p>
        </div>
        <Card className={`shadow-elegant border-border transition-all duration-300 ${shaking ? "animate-shake" : ""}`}>
          <CardHeader className="pb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5 text-primary" />
            </div>
            <CardTitle className="text-lg">Admin Login</CardTitle>
            <CardDescription>Enter your password to access the portal.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Password</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(false); }}
                    className={`pr-10 ${error ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    autoFocus
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Incorrect password. Please try again.
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full shadow-soft">
                <Lock className="w-4 h-4 mr-2" /> Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
        <p className="text-center text-xs text-muted-foreground mt-6">
          <Link to="/" className="hover:text-primary transition-smooth">← Back to website</Link>
        </p>
      </div>
      <style>{`
        @keyframes shake {
          0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}
        }
        .animate-shake{animation:shake 0.5s ease-in-out}
      `}</style>
    </div>
  );
}

// ─── Single Image Upload Zone (Hero / About) ─────────────────────────────
function SingleImageUploader({
  currentImage,
  onUpload,
  uploading,
  label,
  description,
  icon: Icon,
}: {
  currentImage: GalleryItem | null;
  onUpload: (file: File) => Promise<boolean>;
  uploading: boolean;
  label: string;
  description: string;
  icon: React.ElementType;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileSelect = (file: File | null) => {
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    const ok = await onUpload(selectedFile);
    if (ok) {
      setSuccess(true);
      setSelectedFile(null);
      setPreviewUrl(null);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const displayImage = previewUrl ?? currentImage?.url ?? null;

  return (
    <div className="space-y-4">
      {/* Drop zone — shows current or preview image */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative cursor-pointer border-2 border-dashed rounded-2xl overflow-hidden flex flex-col items-center justify-center transition-smooth ${
          isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"
        }`}
        style={{ height: 240 }}
      >
        {displayImage ? (
          <>
            <img src={displayImage} alt={label} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-smooth">
              <p className="text-white text-sm font-semibold">Click to replace</p>
            </div>
            {previewUrl && (
              <div className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                New (unsaved)
              </div>
            )}
          </>
        ) : (
          <>
            <Icon className="w-12 h-12 text-muted-foreground mb-3 opacity-50" />
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
        />
      </div>

      {/* Status */}
      {currentImage && !previewUrl && (
        <div className="flex items-center gap-2 text-xs text-success">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Image set — click the preview above to replace it.</span>
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 text-xs text-success bg-success/10 border border-success/30 rounded-lg px-3 py-2">
          <CheckCircle2 className="w-3.5 h-3.5" /> Uploaded successfully!
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        {selectedFile && (
          <Button onClick={handleUpload} disabled={uploading} className="flex-1 shadow-soft">
            {uploading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</>
            ) : (
              <><UploadCloud className="w-4 h-4 mr-2" /> Save Image</>
            )}
          </Button>
        )}
        {selectedFile && (
          <Button variant="outline" onClick={() => { setSelectedFile(null); setPreviewUrl(null); }}>
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Gallery Multi-Upload ────────────────────────────────────────────────
function GalleryUploader({
  galleryItems,
  uploading,
  onUpload,
  onDelete,
}: {
  galleryItems: GalleryItem[];
  uploading: boolean;
  onUpload: (file: File, label: string) => Promise<boolean>;
  onDelete: (id: string, path?: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [label, setLabel] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleFileSelect = (file: File | null) => {
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleFileSelect(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !label) return;
    const ok = await onUpload(selectedFile, label);
    if (ok) {
      setSuccessMsg(`"${label}" added!`);
      setLabel("");
      setSelectedFile(null);
      setPreviewUrl(null);
      setTimeout(() => setSuccessMsg(null), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Form */}
      <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
        {/* Drop Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative cursor-pointer border-2 border-dashed rounded-xl flex flex-col items-center justify-center h-40 transition-smooth overflow-hidden ${
            isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"
          }`}
        >
          {previewUrl ? (
            <>
              <img src={previewUrl} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute bottom-2 right-2 bg-background/80 rounded px-2 py-0.5 text-xs backdrop-blur-sm">
                {selectedFile?.name}
              </div>
            </>
          ) : (
            <>
              <UploadCloud className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-sm font-medium text-foreground">Drop image here</p>
              <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
            </>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)} />
        </div>

        {/* Label + Submit */}
        <div className="flex flex-col gap-3 justify-center">
          {successMsg && (
            <div className="flex items-center gap-2 text-xs text-success bg-success/10 border border-success/30 rounded-lg px-3 py-2">
              <CheckCircle2 className="w-3.5 h-3.5" /> {successMsg}
            </div>
          )}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-foreground">
              Label <span className="text-destructive">*</span>
            </label>
            <Input placeholder="e.g. Science Lab" value={label} onChange={(e) => setLabel(e.target.value)} required />
          </div>
          <Button type="submit" disabled={uploading || !selectedFile || !label} className="shadow-soft">
            {uploading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</>
              : <><UploadCloud className="w-4 h-4 mr-2" /> Add to Gallery</>}
          </Button>
          {selectedFile && (
            <button type="button" onClick={() => { setSelectedFile(null); setPreviewUrl(null); }}
              className="text-xs text-muted-foreground hover:text-destructive transition-smooth">
              Clear selection
            </button>
          )}
        </div>
      </form>

      {/* Gallery Grid */}
      {galleryItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item) => (
            <div key={item.id} className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br shadow-soft border border-border">
              {item.url ? (
                <img src={item.url} alt={item.label} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${item.tone} flex items-center justify-center`}>
                  <ImageIcon className="w-8 h-8 text-primary-foreground/50" />
                </div>
              )}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-smooth flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <p className="text-white text-xs font-semibold text-center px-2">{item.label}</p>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onDelete(item.id, item.storage_path)}
                  className="text-xs h-7"
                >
                  <Trash2 className="w-3 h-3 mr-1" /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground text-sm border border-dashed border-border rounded-xl">
          No gallery images yet. Upload your first one above!
        </div>
      )}
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────────────────
function Dashboard({ onLogout }: { onLogout: () => void }) {
  const {
    heroImage, aboutImage, galleryItems,
    loading, uploading, error,
    uploadHero, uploadAbout, uploadGallery,
    deleteItem, refetch,
  } = useSupabaseGallery();

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 backdrop-blur-lg bg-background/80 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Website
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Cloud className="w-4 h-4 text-primary" />
            <span>Supabase Storage</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={refetch} disabled={loading} className="gap-2">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="ghost" size="sm" onClick={onLogout} className="gap-2 text-muted-foreground hover:text-destructive">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-1">Gallery Admin Portal</h1>
          <p className="text-muted-foreground">Manage Hero, About, and Gallery images via Supabase.</p>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-3 bg-destructive/10 border border-destructive/30 text-destructive rounded-xl px-4 py-3 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground gap-3">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Loading from Supabase...</span>
          </div>
        ) : (
          <Tabs defaultValue="hero" className="space-y-6">
            <TabsList className="grid grid-cols-3 w-full max-w-md shadow-soft">
              <TabsTrigger value="hero" className="gap-2">
                <GraduationCap className="w-4 h-4" /> Main 1
              </TabsTrigger>
              <TabsTrigger value="about" className="gap-2">
                <BookOpen className="w-4 h-4" /> Main 2
              </TabsTrigger>
              <TabsTrigger value="gallery" className="gap-2">
                <LayoutGrid className="w-4 h-4" /> Gallery
              </TabsTrigger>
            </TabsList>

            {/* ── Main 1 (Hero) ── */}
            <TabsContent value="hero">
              <Card className="shadow-soft border-border">
                <CardHeader>
                  <CardTitle>Main 1 — Hero Image</CardTitle>
                  <CardDescription>
                    This image appears in the top hero section of the website.{" "}
                    <strong>Only 1 image</strong> is displayed — uploading a new one replaces the existing.
                  </CardDescription>
                </CardHeader>
                <CardContent className="max-w-sm">
                  <SingleImageUploader
                    currentImage={heroImage}
                    onUpload={uploadHero}
                    uploading={uploading}
                    label="Hero Image"
                    description="Drop your hero photo here or click to browse"
                    icon={GraduationCap}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ── Main 2 (About) ── */}
            <TabsContent value="about">
              <Card className="shadow-soft border-border">
                <CardHeader>
                  <CardTitle>Main 2 — About Image</CardTitle>
                  <CardDescription>
                    This image appears in the "About Us" section.{" "}
                    <strong>Only 1 image</strong> — uploading a new one replaces the existing.
                  </CardDescription>
                </CardHeader>
                <CardContent className="max-w-sm">
                  <SingleImageUploader
                    currentImage={aboutImage}
                    onUpload={uploadAbout}
                    uploading={uploading}
                    label="About / Classroom Image"
                    description="Drop your classroom photo here or click to browse"
                    icon={BookOpen}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* ── Gallery ── */}
            <TabsContent value="gallery">
              <Card className="shadow-soft border-border">
                <CardHeader>
                  <CardTitle>Gallery Images</CardTitle>
                  <CardDescription>
                    These images appear in the scrolling gallery section.{" "}
                    <strong>Any number of images</strong> can be added. Hover over an image below to delete it.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <GalleryUploader
                    galleryItems={galleryItems}
                    uploading={uploading}
                    onUpload={uploadGallery}
                    onDelete={(id, path) => deleteItem(id, path)}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}

// ─── Route Component ──────────────────────────────────────────────────────
function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "true");
  const handleLogout = () => { sessionStorage.removeItem(SESSION_KEY); setAuthed(false); };

  if (!authed) return <LoginScreen onSuccess={() => setAuthed(true)} />;
  return <Dashboard onLogout={handleLogout} />;
}
