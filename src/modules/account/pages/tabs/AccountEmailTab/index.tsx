import { toast } from "@/components/ui/toast";
import { ErrorNotice } from "@/components/ErrorNotice";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useUpdateEmail } from "@/modules/user/hooks/mutations/useUpdateEmail";
import { useCurrentUser } from "@/modules/user/hooks/queries/useCurrentUser";

import { SubTabContent } from "@/components/SubTabs";
import { UpdateEmailForm } from "./components/UpdateEmailForm";
import type { UpdateEmailFormValues } from "./components/updateEmailForm.schema";
import { useTranslation } from "react-i18next";

export default function AccountEmailTab() {
  const { t } = useTranslation("app");

  const { data: user, isPending, isError } = useCurrentUser();
  const updateEmailMutation = useUpdateEmail();

  async function handleSubmit(data: UpdateEmailFormValues): Promise<void> {
    await updateEmailMutation.mutateAsync(data);

    toast.add({
      type: "success",
      title: t("account.updateEmail.success.title"),
      description: t("account.updateEmail.success.description"),
    });
  }

  const renderContent = () => {
    if (isPending) {
      return <LoadingSpinner />;
    }

    if (isError || !user) {
      return <ErrorNotice />;
    }

    return (
      <UpdateEmailForm currentEmail={user.email} onSubmit={handleSubmit} />
    );
  };

  return <SubTabContent>{renderContent()}</SubTabContent>;
}
