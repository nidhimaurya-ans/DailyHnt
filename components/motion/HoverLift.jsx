// HoverLift (hover animation removed)
// This component is intentionally kept as a wrapper to avoid breaking imports/usages.

import React from "react";

/**
 * Shared hover/tap micro-interaction for cards/links.
 * Hover/tap motion has been removed to disable the lift animation everywhere.
 */
export default function HoverLift({
  children,
  as: Tag = "div",
  className,
  borderClassName,
  ...props
}) {
  return (
    <Tag className={className} {...props}>
      {children}
      {borderClassName ? <div className={borderClassName} aria-hidden="true" /> : null}
    </Tag>
  );
}


