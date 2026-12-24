import { ErrorNotice } from "@/components/ErrorNotice";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { SubTabContent } from "@/components/SubTabs";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import { useCurrentUser } from "@/modules/user/hooks/queries/useCurrentUser";

import { ProfileCard } from "./components/ProfileCard";

export default function AccountProfileTab() {
  const { data: user, isLoading, isError } = useCurrentUser();
  const handleLogout = useLogout();

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }

    if (isError || !user) {
      return <ErrorNotice />;
    }

    return (
      <ProfileCard
        name={user.name}
        email={user.email}
        createdAt={user.createdAt}
        onLogout={handleLogout}
      />
    );
  };

  return <SubTabContent>{renderContent()}</SubTabContent>;
}
