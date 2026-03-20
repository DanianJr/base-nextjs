import { toast } from "sonner";

const toastSuccess = (message: string, description?: string) => {
  return toast.success(message, {
    description,
    unstyled: true,
    classNames: {
      toast:
        "bg-success-100 text-light flex items-center gap-3 w-full p-4 rounded-xl shadow-lg border-0",
      title: "text-light font-bold text-sm",
      description: "text-light/90 text-xs",
    },
  });
};

const toastError = (message: string, description?: string) => {
  return toast.error(message, {
    description,
    unstyled: true,
    classNames: {
      toast:
        "bg-error-100 text-light flex items-center gap-3 w-full p-4 rounded-xl shadow-lg border-0",
      title: "text-light font-bold text-sm",
      description: "text-light/90 text-xs",
    },
  });
};

export const useToast = () => {
  const toast = {
    success: toastSuccess,
    error: toastError,
  };

  return toast;
};
