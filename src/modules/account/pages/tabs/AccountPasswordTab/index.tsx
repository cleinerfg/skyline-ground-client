import { toast } from "@/components/ui/toast";
import { SubTabContent } from "@/components/SubTabs";
import { useUpdatePassword } from "@/modules/user/hooks/mutations/useUpdatePassword";

import { UpdatePasswordForm } from "./components/UpdatePasswordForm";
import type { UpdatePasswordFormValues } from "./components/updatePasswordForm.schema";
import { useTranslation } from "react-i18next";

export default function AccountPasswordTab() {
  const { t } = useTranslation("app");

  const updatePasswordMutation = useUpdatePassword();

  async function handleSubmit(data: UpdatePasswordFormValues): Promise<void> {
    await updatePasswordMutation.mutateAsync({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });

    toast.add({
      type: "success",
      title: t("account.updatePassword.success.title"),
      description: t("account.updatePassword.success.description"),
    });
  }

  return (
    <SubTabContent>
      <UpdatePasswordForm onSubmit={handleSubmit} />
    </SubTabContent>
  );
}
