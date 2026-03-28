import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Category } from "../backend";
import type { Article } from "../backend";
import {
  useAddArticle,
  useAllArticles,
  useDeleteArticle,
  useUpdateArticle,
} from "../hooks/useQueries";

interface AdminPanelProps {
  open: boolean;
  onClose: () => void;
}

const EMPTY_FORM = {
  title: "",
  excerpt: "",
  author: "",
  imageUrl: "",
  category: Category.Politics as Category,
  isFeatured: false,
  isBreaking: false,
  videoUrl: "",
  videoDuration: "",
};

type FormData = typeof EMPTY_FORM;

export function AdminPanel({ open, onClose }: AdminPanelProps) {
  const { data: articles = [], isLoading } = useAllArticles();
  const addArticle = useAddArticle();
  const updateArticle = useUpdateArticle();
  const deleteArticle = useDeleteArticle();

  const [formOpen, setFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);

  function openCreate() {
    setEditingArticle(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  }

  function openEdit(article: Article) {
    setEditingArticle(article);
    setForm({
      title: article.title,
      excerpt: article.excerpt,
      author: article.author,
      imageUrl: article.imageUrl,
      category: article.category,
      isFeatured: article.isFeatured,
      isBreaking: article.isBreaking,
      videoUrl: article.videoUrl || "",
      videoDuration: article.videoDuration
        ? String(Number(article.videoDuration))
        : "",
    });
    setFormOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const articleData: Article = {
      id: editingArticle?.id ?? BigInt(Date.now()),
      title: form.title,
      excerpt: form.excerpt,
      author: form.author,
      imageUrl:
        form.imageUrl || `https://picsum.photos/seed/${Date.now()}/800/500`,
      category: form.category,
      isFeatured: form.isFeatured,
      isBreaking: form.isBreaking,
      timestamp:
        editingArticle?.timestamp ?? BigInt(Date.now()) * BigInt(1_000_000),
      videoUrl: form.videoUrl || undefined,
      videoDuration: form.videoDuration
        ? BigInt(Number.parseInt(form.videoDuration))
        : undefined,
    };

    try {
      if (editingArticle) {
        await updateArticle.mutateAsync(articleData);
        toast.success("Article updated successfully");
      } else {
        await addArticle.mutateAsync(articleData);
        toast.success("Article published successfully");
      }
      setFormOpen(false);
    } catch {
      toast.error("Failed to save article. Please try again.");
    }
  }

  async function handleDelete() {
    if (deleteId === null) return;
    try {
      await deleteArticle.mutateAsync(deleteId);
      toast.success("Article deleted");
      setDeleteId(null);
    } catch {
      toast.error("Failed to delete article.");
    }
  }

  const isPending = addArticle.isPending || updateArticle.isPending;

  return (
    <>
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent
          className="max-w-4xl max-h-[90vh] overflow-y-auto"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span className="font-black text-lg">
                Admin — Article Management
              </span>
            </DialogTitle>
          </DialogHeader>

          <div className="flex justify-end mb-4">
            <Button
              onClick={openCreate}
              className="bg-[oklch(var(--news-red))] hover:bg-[oklch(0.4_0.195_27)] text-white"
              data-ocid="admin.open_modal_button"
            >
              <Plus size={16} className="mr-2" />
              New Article
            </Button>
          </div>

          {isLoading ? (
            <div
              className="flex justify-center py-12"
              data-ocid="admin.loading_state"
            >
              <Loader2
                className="animate-spin text-muted-foreground"
                size={32}
              />
            </div>
          ) : (
            <div className="space-y-2">
              {articles.map((article, i) => (
                <div
                  key={String(article.id)}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  data-ocid={`admin.item.${i + 1}`}
                >
                  <img
                    src={
                      article.imageUrl ||
                      `https://picsum.photos/seed/${Number(article.id)}/80/60`
                    }
                    alt=""
                    className="w-16 h-12 object-cover rounded flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm line-clamp-1">
                      {article.title}
                    </p>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs bg-[oklch(var(--news-red))]/10 text-[oklch(var(--news-red))] px-1.5 py-0.5 rounded font-medium">
                        {article.category}
                      </span>
                      {article.isBreaking && (
                        <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded font-medium">
                          Breaking
                        </span>
                      )}
                      {article.isFeatured && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => openEdit(article)}
                      data-ocid="admin.edit_button"
                    >
                      <Pencil size={14} />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => setDeleteId(article.id)}
                      data-ocid="admin.delete_button"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Article form dialog */}
      <Dialog open={formOpen} onOpenChange={(v) => !v && setFormOpen(false)}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="admin.modal"
        >
          <DialogHeader>
            <DialogTitle>
              {editingArticle ? "Edit Article" : "New Article"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                required
                placeholder="Article headline"
                data-ocid="admin.input"
              />
            </div>
            <div>
              <Label htmlFor="excerpt">Excerpt *</Label>
              <Textarea
                id="excerpt"
                value={form.excerpt}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                }
                required
                placeholder="Brief description"
                rows={3}
                data-ocid="admin.textarea"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="author">Author *</Label>
                <Input
                  id="author"
                  value={form.author}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, author: e.target.value }))
                  }
                  required
                  placeholder="Reporter name"
                  data-ocid="admin.input"
                />
              </div>
              <div>
                <Label>Category *</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((prev) => ({ ...prev, category: v as Category }))
                  }
                >
                  <SelectTrigger data-ocid="admin.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(Category).map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                value={form.imageUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                }
                placeholder="https://... (leave blank for auto)"
                data-ocid="admin.input"
              />
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Switch
                  id="isFeatured"
                  checked={form.isFeatured}
                  onCheckedChange={(v) =>
                    setForm((prev) => ({ ...prev, isFeatured: v }))
                  }
                  data-ocid="admin.switch"
                />
                <Label htmlFor="isFeatured">Featured</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="isBreaking"
                  checked={form.isBreaking}
                  onCheckedChange={(v) =>
                    setForm((prev) => ({ ...prev, isBreaking: v }))
                  }
                  data-ocid="admin.switch"
                />
                <Label htmlFor="isBreaking">Breaking News</Label>
              </div>
            </div>
            {form.category === Category.Video && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="videoUrl">Video URL</Label>
                  <Input
                    id="videoUrl"
                    value={form.videoUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, videoUrl: e.target.value }))
                    }
                    placeholder="https://video-url"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label htmlFor="videoDuration">Duration (seconds)</Label>
                  <Input
                    id="videoDuration"
                    type="number"
                    value={form.videoDuration}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        videoDuration: e.target.value,
                      }))
                    }
                    placeholder="e.g. 180"
                    data-ocid="admin.input"
                  />
                </div>
              </div>
            )}
            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
                data-ocid="admin.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-[oklch(var(--news-red))] hover:bg-[oklch(0.4_0.195_27)] text-white"
                data-ocid="admin.submit_button"
              >
                {isPending && (
                  <Loader2 size={14} className="mr-2 animate-spin" />
                )}
                {editingArticle ? "Update" : "Publish"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(v) => !v && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="admin.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Article?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The article will be permanently
              removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
