import { SubTabContent } from "@/components/SubTabs";
import { useUpdatePassword } from "@/modules/user/hooks/mutations/useUpdatePassword";

import { UpdatePasswordForm } from "./components/UpdatePasswordForm";
import type { UpdatePasswordFormValues } from "./components/updatePasswordForm.schema";

export default function AccountPasswordTab() {
  const updatePasswordMutation = useUpdatePassword();

  async function handleSubmit(data: UpdatePasswordFormValues): Promise<void> {
    await updatePasswordMutation.mutateAsync({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
  }

  return (
    <SubTabContent>
      <UpdatePasswordForm onSubmit={handleSubmit} />
    </SubTabContent>
  );
}
