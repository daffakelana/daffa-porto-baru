// app/work/[slug]/loading.tsx
import { Skeleton } from "@/components/Skeleton";

// Perkiraan bentuk konten — cukup mewakili, tidak perlu presisi.
const SECTIONS = [3, 2, 2];

export default function Loading() {
  return (
    <main
      role="status"
      aria-busy="true"
      className="min-h-screen w-full bg-(--background-color-white) pt-12"
    >
      <span className="sr-only">Loading project…</span>

      <div className="flex w-full flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 md:w-[195px] md:border-r border-(--divider-color) bg-(--background-color-default)">
          <div className="fixed w-full border-y border-(--divider-color) bg-(--background-color-default) px-3 py-2 md:sticky md:top-[48px] md:border-b-0 md:pt-3 md:pb-8">
            {/* Mobile toolbar */}
            <div className="flex md:hidden items-center justify-between gap-2">
              <Skeleton className="size-[30px] rounded-sm" />
              <Skeleton className="h-[30px] w-[38px] rounded-sm" />
            </div>

            {/* Desktop rail */}
            <div className="hidden md:flex w-full flex-col gap-4">
              <Skeleton className="h-[30px] w-full rounded-sm" />
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-3 w-14" />
                  <Skeleton className="size-6 rounded-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  {SECTIONS.map((count, s) => (
                    <div key={s} className="flex flex-col gap-1">
                      <Skeleton className="h-6 w-full rounded-sm" />
                      <div className="flex flex-col gap-1.5 pl-4 pt-0.5">
                        {Array.from({ length: count }).map((_, i) => (
                          <Skeleton key={i} className="h-3 w-2/3" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="w-full pt-[93px] md:pt-[56px] py-8">
          <div className="container mx-auto flex max-w-[595px] flex-col gap-12 px-4 md:px-0">
            {/* Header */}
            <header className="flex w-full flex-col gap-8">
              <div className="flex flex-col gap-3">
                <Skeleton className="h-9 w-full" />
                <Skeleton className="h-9 w-3/5" />
              </div>
                  <Skeleton className="h-7 w-24 shrink-0 rounded-md" />
              <div
                className="overflow-hidden rounded-lg border"
                style={{ borderColor: "var(--divider-color)" }}
              >
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 px-4 py-3 bg-(--background-color-default)"
                    style={
                      i > 0
                        ? {
                            borderTopWidth: 1,
                            borderColor: "var(--divider-color)",
                          }
                        : undefined
                    }
                  >
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                ))}
              </div>
            </header>

            <div className="h-px w-full bg-(--divider-color)" />

            {/* Sections */}
            <div className="flex flex-col gap-12">
              {SECTIONS.map((count, s) => (
                <div key={s} className="flex flex-col gap-12">
                  {s > 0 && (
                    <div className="flex items-center justify-center gap-4 opacity-40">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="size-[3px] rounded-full bg-[var(--text-color-tertiary)]"
                        />
                      ))}
                    </div>
                  )}

                  <section className="flex flex-col gap-8">
                    <Skeleton className="h-4 w-32" />
                    <div className="flex flex-col gap-8">
                      {Array.from({ length: count }).map((_, i) => (
                        <article key={i} className="flex flex-col gap-6">
                          <Skeleton className="h-6 w-1/2" />
                          <div className="flex flex-col gap-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                          </div>
                          {i === 0 && (
                            <Skeleton className="h-[280px] w-full rounded-2xl" />
                          )}
                        </article>
                      ))}
                    </div>
                  </section>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}