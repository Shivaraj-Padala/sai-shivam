import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { categoryLabel, type Project } from '../../data/projects'
import { Picture } from '../ui/Picture'
import { PlaceholderTag } from '../ui/PlaceholderTag'

export function ProjectCard({ project, aspect = 'aspect-[4/3]', sizes, index }: { project: Project; aspect?: string; sizes?: string; index?: number }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group block" aria-label={`${project.title} — ${categoryLabel(project.category)}`}>
      <div className={`relative overflow-hidden bg-paper ${aspect}`}>
        <Picture
          src={project.cover.src}
          alt={project.cover.alt}
          sizes={sizes}
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-(--ease-out-soft) group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="label rounded-full border border-white/40 bg-ivory/75 px-3 py-1.5 !text-[0.6rem] text-char backdrop-blur-md">
            {categoryLabel(project.category)}
          </span>
          {project.sample && <PlaceholderTag label="Sample" tone="light" />}
        </div>
        <span
          aria-hidden
          className="absolute right-4 bottom-4 grid size-14 scale-0 place-items-center rounded-full bg-ivory text-char transition-transform duration-700 ease-(--ease-arch) group-hover:scale-100"
        >
          <ArrowUpRight className="size-5" strokeWidth={1.5} />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-[1.75rem] leading-tight tracking-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-stone">{project.summary}</p>
        </div>
        {index !== undefined && <span className="label shrink-0 pt-2 text-stone">{String(index + 1).padStart(2, '0')}</span>}
      </div>
    </Link>
  )
}
