import { ImageIcon } from "lucide-react";

export const ScreenshotSlot = ({ screenshot }) => {
  const caption =
    screenshot?.caption || "Screenshot placeholder — replace with a real capture.";
  const src = screenshot?.src;

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold">Screenshot / Visual</h3>
      <figure className="rounded-lg border border-dashed border-border overflow-hidden bg-secondary/20">
        {src ? (
          <img
            src={src}
            alt={caption}
            className="w-full max-h-80 object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-16 px-6 text-muted-foreground">
            <ImageIcon className="h-10 w-10 opacity-60" />
            <p className="text-sm text-center max-w-md">
              Drop a screenshot into <code className="text-xs">public/blog/</code>{" "}
              and set <code className="text-xs">screenshot.src</code> on this post.
            </p>
          </div>
        )}
        <figcaption className="px-4 py-3 text-sm text-muted-foreground border-t border-border/60">
          {caption}
        </figcaption>
      </figure>
    </section>
  );
};
