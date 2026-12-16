"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Dropdown } from "antd";
import type { MenuProps } from "antd";
import { loadScreensForTheater } from "./load-screens";
import type { Screen } from "@/lib/screens";

type MenuState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; screens: Screen[] };

export function ScreensMenu({ theaterId }: { theaterId: number }) {
  const router = useRouter();
  const [state, setState] = useState<MenuState>({ status: "idle" });

  async function onOpenChange(open: boolean) {
    if (!open || state.status === "loading" || state.status === "ready") return;
    setState({ status: "loading" });
    const result = await loadScreensForTheater(theaterId);
    if (!result.ok) {
      setState({ status: "error", message: result.message });
      return;
    }
    setState({ status: "ready", screens: result.screens });
  }

  const items: MenuProps["items"] =
    state.status === "loading" || state.status === "idle"
      ? [{ key: "loading", label: "Loading screens…", disabled: true }]
      : state.status === "error"
        ? [{ key: "error", label: state.message, disabled: true }]
        : [
            ...(state.screens.length === 0
              ? [{ key: "empty", label: "No screens yet", disabled: true }]
              : state.screens.map((screen) => ({
                  key: String(screen.id),
                  label: (
                    <span>
                      {screen.name}
                      <span className="menu-meta">{screen.capacity} seats</span>
                    </span>
                  ),
                }))),
            { type: "divider" as const },
            { key: "all", label: "All screens" },
          ];

  const onClick: MenuProps["onClick"] = ({ key }) => {
    if (key === "all") {
      router.push(`/theaters/${theaterId}/screens`);
      return;
    }
    if (/^\d+$/.test(key)) {
      router.push(`/theaters/${theaterId}/screens/${key}`);
    }
  };

  return (
    <Dropdown
      menu={{ items, onClick }}
      trigger={["click"]}
      onOpenChange={onOpenChange}
      getPopupContainer={() => document.body}
    >
      <Button>
        Screens <span aria-hidden="true">▾</span>
      </Button>
    </Dropdown>
  );
}
