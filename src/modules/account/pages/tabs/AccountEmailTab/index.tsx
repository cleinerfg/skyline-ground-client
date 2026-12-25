import { ErrorNotice } from "@/components/ErrorNotice";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useUpdateEmail } from "@/modules/user/hooks/mutations/useUpdateEmail";
import { useCurrentUser } from "@/modules/user/hooks/queries/useCurrentUser";

import { SubTabContent } from "@/components/SubTabs";
import { UpdateEmailForm } from "./components/UpdateEmailForm";
import type { UpdateEmailFormValues } from "./components/updateEmailForm.schema";

export default function AccountEmailTab() {
  const { data: user, isPending, isError } = useCurrentUser();
  const updateEmailMutation = useUpdateEmail();

  async function handleSubmit(data: UpdateEmailFormValues): Promise<void> {
    await updateEmailMutation.mutateAsync(data);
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
