"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { confirmDelete } from "@/lib/swal";
import { deleteCategory } from "@/server/actions/category";
import { Trash2 } from "lucide-react";

interface DeleteCategoryButtonProps {
  categoryId: string;
  onSuccess?: () => void;
}
const DeleteCategoryButton = ({
  categoryId,
  onSuccess,
}: DeleteCategoryButtonProps) => {
  const { toast } = useToast();

  const handleDelete = async () => {
    try {
      const confirmed = await confirmDelete(
        "Delete Category?",
        "Are you sure you want to delete this category?",
      );

      if (!confirmed) return;

      const res = await deleteCategory(categoryId);

      if (res.success) {
        toast({
          title: "Success! 🎉",
          description: res.message,
          className: "bg-green-600 text-white",
        });

        onSuccess?.();
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: res.message,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description:
          error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  };

  return (
    <Button
      title="Delete category"
      aria-label="Delete category"
      onClick={handleDelete}
      variant="destructive"
      size="icon"
    >
      <Trash2 size={20} />
    </Button>
  );
};

export default DeleteCategoryButton;
