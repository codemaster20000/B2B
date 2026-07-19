type BrandProps = {
  label?: string;
};

export function Brand({ label = "B2B" }: BrandProps) {
  return (
    <div className="brand">
      <span className="brand-mark" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
