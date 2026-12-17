import { formatPrice } from "@/lib/utils";
import { BookOpenIcon, StarIcon, UsersIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail: string | null;
    price: number | string;
    difficulty: string;
    instructor?: {
      name: string;
      image: string | null;
    };
    category?: {
      name: string;
    } | null;
    _count?: {
      lessons: number;
      enrollments: number;
    };
  };
}

const difficultyColors: Record<string, string> = {
  BEGINNER:
    "border-sky-400/35 bg-sky-500/20 text-sky-800 dark:border-sky-300/35 dark:bg-sky-400/18 dark:text-sky-100",
  INTERMEDIATE:
    "border-amber-400/35 bg-amber-500/20 text-amber-800 dark:border-amber-300/35 dark:bg-amber-400/18 dark:text-amber-100",
  ADVANCED:
    "border-rose-400/35 bg-rose-500/20 text-rose-800 dark:border-rose-300/35 dark:bg-rose-400/18 dark:text-rose-100",
};

export function CourseCard({ course }: CourseCardProps) {
  const price = Number(course.price);

  return (
    <Link href={`/courses/${course.slug}`} className="group">
      <div
        data-testid="course-card"
        className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
      >
        <div className="relative aspect-video overflow-hidden">
          {course.thumbnail ? (
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
              <BookOpenIcon className="size-12 text-primary" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute left-3 top-3 z-10">
            <span
              className={`inline-flex min-h-9 max-w-[10rem] items-center rounded-full border px-4 py-1 text-xs font-semibold shadow-md backdrop-blur-md ${difficultyColors[course.difficulty] || "border-border/70 bg-background/85 text-foreground"}`}
            >
              {course.difficulty.charAt(0) + course.difficulty.slice(1).toLowerCase()}
            </span>
          </div>

          <div className="absolute right-3 top-3 z-10">
            <span
              className={
                price === 0
                  ? "inline-flex min-h-9 items-center rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground shadow-md"
                  : "inline-flex min-h-9 items-center rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground shadow-md"
              }
            >
              {price === 0 ? "Free" : formatPrice(price)}
            </span>
          </div>

          {course.category && (
            <div className="absolute bottom-3 left-3 z-10 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="inline-flex min-h-11 items-center rounded-2xl border border-border/70 bg-background/88 px-4 py-2 text-sm font-medium text-foreground shadow-md backdrop-blur-md">
                {course.category.name}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold leading-tight transition-colors group-hover:text-primary">
            {course.title}
          </h3>

          <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
            {course.description}
          </p>

          {course.instructor && (
            <div className="mb-4 flex items-center gap-3">
              <div className="relative size-8 overflow-hidden rounded-full bg-muted">
                {course.instructor.image ? (
                  <Image
                    src={course.instructor.image}
                    alt={course.instructor.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary to-accent text-xs font-bold text-white">
                    {course.instructor.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {course.instructor.name}
              </span>
            </div>
          )}

          <div className="mt-auto flex items-center justify-between border-t pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <BookOpenIcon className="size-4" />
                {course._count?.lessons ?? 0} lessons
              </span>
              <span className="flex items-center gap-1">
                <UsersIcon className="size-4" />
                {(course._count?.enrollments ?? 0).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1 text-yellow-500">
              <StarIcon className="size-4 fill-current" />
              <span className="font-medium">4.8</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
