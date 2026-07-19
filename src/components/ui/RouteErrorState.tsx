"use client";

import { Button } from "./Button";
import { EmptyState } from "./EmptyState";

type RouteErrorStateProps = {
  title?: string;
  reset: () => void;
};

export function RouteErrorState({ title = "We couldn’t load this page", reset }: RouteErrorStateProps) {
  return (
    <EmptyState title={title} action={<Button onClick={reset}>Try again</Button>}>
      Check your connection and try again. If the problem continues, return to the organizations list.
    </EmptyState>
  );
}
