type LoadingStateProps = {
  label: string;
};

export function LoadingState({ label }: LoadingStateProps) {
  return (
    <section aria-busy="true" aria-label={label} className="loading-state">
      <span className="loading-line loading-line-title" />
      <span className="loading-line" />
      <span className="loading-line loading-line-short" />
    </section>
  );
}
