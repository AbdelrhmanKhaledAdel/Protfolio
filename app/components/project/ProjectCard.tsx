import Image from "next/image";
import Link from "next/link";
import { LuExternalLink, LuGithub } from "react-icons/lu";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  LiveURL: string;
  githubURL: string;
}

function ProjectCard({
  title,
  description,
  image,
  tags,
  LiveURL,
  githubURL,
}: ProjectCardProps) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl 
    bg-surface border border-border transition-all duration-300
    hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative h-60 md:h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="w-full h-full
            object-cover transition duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-background/50 opacity-0 
            group-hover:opacity-100 transition"
        />
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        <h2
          className="text-xl font-semibold text-text
            group-hover:text-primary transition"
        >
          {title}
        </h2>

        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              className="text-xs px-2.5 py-1 rounded-md bg-primary/10
                    text-primary border border-border"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-3">
          {LiveURL && (
            <Link
              href={LiveURL}
              target="_blank"
              className="flex
                items-center gap-1 text-sm text-text-muted transition
                hover:text-primary"
            >
              <LuExternalLink className="w-4 h-4" />
              Live
            </Link>
          )}
          {githubURL && (
            <Link
              href={githubURL}
              target="_blank"
              className="flex
                items-center gap-1 text-sm text-text-muted transition
                hover:text-primary"
            >
              <LuGithub className="w-4 h-4" />
              Github
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
