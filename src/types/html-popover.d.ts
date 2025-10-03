import "react";

declare module "react" {
  // ⛔️ ESLint ругался — отключаем правило для этой строки
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface HTMLAttributes<T> {
    popover?: "" | "auto" | "manual";
    popovertarget?: string;
    popovertargetaction?: "show" | "hide" | "toggle";
  }
}
