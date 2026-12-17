import { Menu } from "lucide-react";

export default function MenuIconButton() {
  return (
    <button
      className="menu-icon-button"
      type="button"
      disabled
      aria-label="Menu — nội dung sẽ được bổ sung"
      title="Menu — sẽ được bổ sung"
    >
      <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
