"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { usePageTransition } from "@/components/layout/Providers";

type Props = ComponentProps<typeof Link>;

/** Internal link that plays the page-transition curtain */
export function TLink({ href, onClick, target, ...rest }: Props) {
  const { navigate } = usePageTransition();
  const hrefStr = typeof href === "string" ? href : href.pathname ?? "/";
  return (
    <Link
      href={href}
      target={target}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || target === "_blank") return;
        e.preventDefault();
        navigate(hrefStr);
      }}
    />
  );
}
