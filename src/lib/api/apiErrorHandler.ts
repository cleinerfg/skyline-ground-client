import axios from "axios";

import { toast } from "@/components/ui/toast";
import i18n from "@/i18n";

import { API_ERROR_CODES } from "./apiErrorCodes";
import type { ApiErrorCode } from "./apiErrorCodes";
import type { ApiError } from "./api.types";

function isApiErrorCode(code: string): code is ApiErrorCode {
  return API_ERROR_CODES.includes(code as ApiErrorCode);
}

function isApiError(error: unknown): error is {
  response: { data: ApiError };
} {
  if (!axios.isAxiosError(error)) {
    return false;
  }

  const data: unknown = error.response?.data;

  return (
    typeof data === "object" &&
    data !== null &&
    "title" in data &&
    typeof data.title === "string"
  );
}

function showErrorToast(code: ApiErrorCode | "REQUEST_FAILED"): void {
  toast.add({
    type: "error",
    title: i18n.t(`${code}.title`, { ns: "errors" }),
    description: i18n.t(`${code}.description`, { ns: "errors" }),
    priority: "high",
  });
}

export async function handleApiError(error: unknown): Promise<void> {
  await i18n.loadNamespaces("errors");

  if (!isApiError(error) || !isApiErrorCode(error.response.data.title)) {
    console.error("[API Error Handler] Unrecognized API error:", error);

    showErrorToast("REQUEST_FAILED");
    return;
  }

  showErrorToast(error.response.data.title);
}
