import { useCallback, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { projects, categories, type CategoryFilter, type Project } from "@/data/projects"
import { ProjectCard } from "@/components/project-card"
import { ProjectModal } from "@/components/project-modal"
import { SectionLabel } from "@/components/motion"

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const trackRef = useRef<HTMLDivElement>(null)
  const isPointerDownRef = useRef(false)
  const didDragRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragScrollLeftRef = useRef(0)

  const [isDragging, setIsDragging] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  const updateScrollState = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(maxScroll - el.scrollLeft > 4)
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    el.scrollTo({ left: 0, behavior: "auto" })
    const raf = requestAnimationFrame(updateScrollState)
    return () => cancelAnimationFrame(raf)
  }, [activeCategory, updateScrollState])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateScrollState()
    const observer = new ResizeObserver(updateScrollState)
    observer.observe(el)
    window.addEventListener("resize", updateScrollState)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", updateScrollState)
    }
  }, [updateScrollState])

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.firstElementChild as HTMLElement | null
    const cardStep = firstCard ? firstCard.offsetWidth + 24 : Math.max(320, el.clientWidth * 0.75)
    el.scrollBy({ left: direction * cardStep, behavior: "smooth" })
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    isPointerDownRef.current = true
    didDragRef.current = false
    dragStartXRef.current = e.clientX
    dragScrollLeftRef.current = el.scrollLeft
    setIsDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return
    const el = trackRef.current
    if (!el) return
    const deltaX = e.clientX - dragStartXRef.current
    if (Math.abs(deltaX) > 6) {
      didDragRef.current = true
    }
    el.scrollLeft = dragScrollLeftRef.current - deltaX
  }

  const endDrag = () => {
    isPointerDownRef.current = false
    setIsDragging(false)
  }

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      e.preventDefault()
      e.stopPropagation()
      didDragRef.current = false
    }
  }

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  return (
    <section id="work" className="py-20 md:py-28 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel index="02">PRODUCTION WORKSPACE</SectionLabel>

        {/* Section Header */}
        <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Selected Projects & Systems
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl">
              Real application architectures, dual-sided e-commerce platforms, real-time logistics portals, and machine learning research built under pranataa-labs.
            </p>
          </div>

          <div className="font-mono text-xs text-muted-foreground">
            <span>SHOWING {filteredProjects.length} OF {projects.length} REPOSITORIES</span>
          </div>
        </div>

        {/* Category Filter Pills & Horizontal Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6">
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto scrollbar-none">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length

              const isActive = activeCategory === cat

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-mono text-xs px-3.5 py-2 rounded-full border transition-all cursor-pointer flex items-center gap-2 min-h-[44px] ${
                    isActive
                      ? "bg-foreground text-background border-foreground font-semibold shadow-xs"
                      : "bg-secondary/40 text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"
                  }`}
                  data-cursor="hover"
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? "bg-background/20 text-background" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-border bg-secondary/40 text-foreground transition-all cursor-pointer hover:border-foreground/40 hover:bg-secondary disabled:opacity-35 disabled:cursor-not-allowed"
              data-cursor="hover"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-border bg-secondary/40 text-foreground transition-all cursor-pointer hover:border-foreground/40 hover:bg-secondary disabled:opacity-35 disabled:cursor-not-allowed"
              data-cursor="hover"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Projects Carousel Track */}
        <div className="relative">
          <motion.div
            ref={trackRef}
            layout
            onScroll={updateScrollState}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            onClickCapture={handleClickCapture}
            className={`flex flex-row items-stretch gap-6 overflow-x-auto overscroll-x-contain scrollbar-none pt-2 pb-4 ${
              isDragging ? "snap-none cursor-grabbing" : "snap-x snap-mandatory scroll-smooth cursor-grab"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  onSelect={handleOpenProject}
                  className="shrink-0 w-[85vw] sm:w-[360px] md:w-[380px] lg:w-[376px] snap-start h-auto"
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Horizontal Scroll Progress Bar & Hint */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="h-1 flex-1 rounded-full bg-border/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-foreground transition-[width] duration-150 ease-out"
                style={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground shrink-0">
              SLIDE / DRAG HORIZONTALLY
            </span>
          </div>
        </div>

        {/* Project Detailed Modal */}
        <ProjectModal
          project={selectedProject}
          open={modalOpen}
          onOpenChange={setModalOpen}
        />
      </div>
    </section>
  )
}
