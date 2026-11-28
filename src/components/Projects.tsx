import { projects } from "@/content/projects";
import { fill } from "@/i18n/format";
import type { Dictionary } from "@/i18n/types";
import DeviceScreen from "./DeviceScreen";
import GalleryTrigger from "./GalleryTrigger";

interface ProjectsProps {
  dict: Dictionary["projects"];
  gallery: Dictionary["gallery"];
}

export default function Projects({ dict, gallery }: ProjectsProps) {
  return (
    <section className="my-16">
      <h2 className="mb-2 text-2xl font-bold text-white">{dict.title}</h2>
      <p className="mb-8 text-sm text-gray-500">{dict.subtitle}</p>

      <div className="space-y-6">
        {projects.map((project) => {
          const copy = dict.items[project.id];
          const { frame } = project;
          const galleryProps =
            frame && project.images.length > 0
              ? {
                  title: copy.title,
                  images: project.images,
                  frame,
                  screenClassName: project.screenClassName,
                  insetTop: project.insetTop,
                  labels: gallery,
                }
              : null;

          return (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-gray-700/40 bg-gray-800/30 transition-colors duration-200 hover:border-gray-600/60 md:grid md:grid-cols-5"
            >
              {galleryProps && (
                <GalleryTrigger
                  {...galleryProps}
                  ariaLabel={fill(dict.coverLabel, { title: copy.title })}
                  className={`group relative flex h-64 w-full justify-center overflow-hidden bg-linear-to-br from-blue-500/15 via-gray-900 to-cyan-500/10 md:col-span-2 md:h-auto md:min-h-64 ${
                    frame === "phone" ? "items-start pt-6" : "items-center p-6"
                  }`}
                >
                  <div
                    className={`w-full transition-transform duration-300 ${
                      frame === "phone" ? "flex justify-center group-hover:-translate-y-2" : "group-hover:scale-[1.03]"
                    }`}
                  >
                    <DeviceScreen
                      image={project.images[project.cover ?? 0]}
                      alt=""
                      variant="cover"
                      frame={frame!}
                      screenClassName={project.screenClassName}
                      insetTop={project.insetTop}
                    />
                  </div>
                </GalleryTrigger>
              )}

              <div className={`flex flex-col p-6 ${galleryProps ? "md:col-span-3" : "md:col-span-5"}`}>
                <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold leading-snug text-gray-100">{copy.title}</h3>
                  <span className="whitespace-nowrap font-mono text-xs text-gray-500">{copy.date}</span>
                </div>
                <p className="text-sm leading-relaxed text-gray-400">{copy.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label={dict.stackLabel}>
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-gray-700/50 bg-gray-900/60 px-2 py-0.5 font-mono text-[11px] text-gray-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {galleryProps && (
                  <GalleryTrigger
                    {...galleryProps}
                    className="mt-5 w-fit text-xs font-medium text-blue-400 underline underline-offset-2 transition-colors hover:text-blue-300"
                  >
                    {dict.openGallery} →
                  </GalleryTrigger>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
