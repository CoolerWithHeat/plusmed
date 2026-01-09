import type { ReactNode } from "react";
import { useAuthStore } from "../../../../stores/auth-store";
import ChangePasswordForm from "../account/_patient/change-password";

type ContentSectionProps = {
  title: string;
  desc: string;
  children: ReactNode;
};

export function ContentSection({ title, desc, children }: ContentSectionProps) {
  const {
    auth: { user },
  } = useAuthStore();
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-none space-y-1 flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{desc}</p>
        </div>
        <div>{user?.role === "patient" && <ChangePasswordForm />}</div>
      </div>
      <div className="my-4 flex-none" />
      <div className="faded-bottom h-full w-full overflow-y-auto scroll-smooth pe-4 pb-12">
        <div className="-mx-1 px-1.5 lg:max-w-2xl">{children}</div>
      </div>
    </div>
  );
}
