type AssetSlotProps = {
  slug: string;
  width: number;
  height: number;
  className?: string;
};

export function AssetSlot({ slug, width, height, className }: AssetSlotProps) {
  return (
    <div
      data-asset-slot={slug}
      style={{
        width: "100%",
        aspectRatio: `${width} / ${height}`,
        maxWidth: width,
        background: "var(--color-surface)",
      }}
      className={className}
      aria-hidden="true"
    />
  );
}
