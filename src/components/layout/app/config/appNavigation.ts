import {
  Compass,
  Folder,
  Inbox,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export type AppPageKey = "explore" | "projects" | "solicitations" | "account";

const APP_BASE_PATH = "/app";

export function getAppHref(page: AppPageKey) {
  return `${APP_BASE_PATH}/${page}` as const;
}

function createItem(page: AppPageKey, icon: LucideIcon) {
  return {
    href: getAppHref(page),
    labelKey: `navigation.${page}` as const,
    icon,
  };
}

export const appNavigation = [
  createItem("explore", Compass),
  createItem("projects", Folder),
  createItem("solicitations", Inbox),
  createItem("account", UserRound),
];

export type AppNavigationItem = ReturnType<typeof createItem>;
