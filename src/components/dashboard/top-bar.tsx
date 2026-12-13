import type { AuthUser } from "@/lib/auth";
import { AiButton } from "./ai-button";
import { Logo } from "./icons";
import { NotificationMenu } from "./notification-menu";
import { ProfileMenu } from "./profile-menu";
import type { Workspace } from "./types";
import { SearchBar, WorkspaceSelect } from "./workspace-select";

export function TopBar({
  user,
  onOpenProfile,
  selectedWorkspace,
  onWorkspaceChange,
  isAiOpen,
  onAiToggle,
}: {
  user: AuthUser;
  onOpenProfile: () => void;
  selectedWorkspace: Workspace;
  onWorkspaceChange: (workspace: Workspace) => void;
  isAiOpen: boolean;
  onAiToggle: () => void;
}) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#393939] bg-[#161616] text-white">
      <div className="flex items-center">
        <Logo />
        <WorkspaceSelect
          selectedWorkspace={selectedWorkspace}
          onWorkspaceChange={onWorkspaceChange}
        />
      </div>
      <SearchBar selectedWorkspace={selectedWorkspace} />
      <div className="flex items-center">
        <NotificationMenu />
        <ProfileMenu user={user} onOpenProfile={onOpenProfile} />
        <AiButton isOpen={isAiOpen} onClick={onAiToggle} />
      </div>
    </header>
  );
}
