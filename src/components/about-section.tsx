import { useCallback, useEffect, useRef, useState } from "react"
import { SectionLabel } from "@/components/motion"
import { contact, certificates, type Certificate } from "@/data/projects"
import {
  MapPin,
  Terminal,
  Award,
  BookOpen,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { CertificateModal } from "@/components/certificate-modal"

export function AboutSection() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const certTrackRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateCertScroll = useCallback(() => {
    const el = certTrackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(maxScroll - el.scrollLeft > 4)
  }, [])

  useEffect(() => {
    const el = certTrackRef.current
    if (!el) return
    updateCertScroll()
    const observer = new ResizeObserver(updateCertScroll)
    observer.observe(el)
    window.addEventListener("resize", updateCertScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", updateCertScroll)
    }
  }, [updateCertScroll])

  const scrollCerts = (direction: -1 | 1) => {
    const el = certTrackRef.current
    if (!el) return
    const firstCard = el.firstElementChild as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 20 : 360
    el.scrollBy({ left: direction * step, behavior: "smooth" })
  }

  const handleOpenCert = (cert: Certificate) => {
    setSelectedCert(cert)
    setModalOpen(true)
  }

  return (
    <section id="about" className="py-20 md:py-28 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel index="04">ABOUT ME</SectionLabel>

        <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Biography Column */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.1]">
              Still learning how the web and machine learning work together.
            </h2>

            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed font-sans">
              I am <span className="font-semibold text-foreground">Muhammad Aria Sastra</span>, a learner based in Yogyakarta exploring web development and machine learning through <span className="font-mono text-foreground font-semibold">pranataa-labs</span>. I am still early in my journey and build practice projects to understand how real software works.
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              On the web side, I am practicing with Laravel, React, TypeScript, and Tailwind CSS—trying out CRUD dashboards, queue displays, and payment sandbox integrations in practice apps like <span className="text-foreground">FleetPulse</span> and <span className="text-foreground">Clinic Queue Management System</span>.
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              In machine learning and data, I am studying the fundamentals of Python data analysis, SQL databases, AI agents, and introductory image recognition—alongside practice projects like <span className="text-foreground">Indonesia Mutual Fund Analytics</span> and <span className="text-foreground">Steganografi Encryption</span>.
            </p>

            <div className="pt-4 flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5 border border-border px-3 py-1.5 rounded-sm bg-secondary/30">
                <MapPin className="w-3.5 h-3.5 text-foreground" />
                <span>{contact.location}</span>
              </div>
              <div className="flex items-center gap-1.5 border border-border px-3 py-1.5 rounded-sm bg-secondary/30">
                <Terminal className="w-3.5 h-3.5 text-foreground" />
                <span>LEARNING WEB & ML</span>
              </div>
              <div className="flex items-center gap-1.5 border border-border px-3 py-1.5 rounded-sm bg-secondary/30">
                <BookOpen className="w-3.5 h-3.5 text-foreground" />
                <span>OPEN TO FEEDBACK</span>
              </div>
            </div>
          </div>

          {/* Side Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Quick Facts Card */}
            <div className="border border-border bg-card rounded-xl p-6 shadow-xs">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-4">
                PROFILE SUMMARY
              </span>
              <ul className="space-y-3 font-mono text-xs">
                <li className="flex items-center justify-between py-1.5 border-b border-border/50">
                  <span className="text-muted-foreground">LOCATION</span>
                  <span className="text-foreground font-medium">Yogyakarta, ID</span>
                </li>
                <li className="flex items-center justify-between py-1.5 border-b border-border/50">
                  <span className="text-muted-foreground">WORKSPACE</span>
                  <span className="text-foreground font-medium">pranataa-labs</span>
                </li>
                <li className="flex items-center justify-between py-1.5 border-b border-border/50">
                  <span className="text-muted-foreground">SECOND GITHUB</span>
                  <a
                    href="https://github.com/ariasastra-dev"
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground font-medium hover:underline inline-flex items-center gap-1"
                  >
                    ariasastra-dev <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li className="flex items-center justify-between py-1.5 border-b border-border/50">
                  <span className="text-muted-foreground">LEARNING GUIDE</span>
                  <span className="text-foreground font-medium">Workflow Master</span>
                </li>
                <li className="flex items-center justify-between py-1.5">
                  <span className="text-muted-foreground">STATUS</span>
                  <span className="text-foreground font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-foreground animate-pulse" />
                    ACTIVELY LEARNING
                  </span>
                </li>
              </ul>
            </div>

            {/* Guiding Principles */}
            <div className="border border-border bg-secondary/20 rounded-xl p-6">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-3 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-foreground" /> WHAT I FOCUS ON
              </span>
              <div className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground font-mono">01. Learning by Building:</strong> Practicing how frontend views, backend routes, and databases connect in real apps.
                </p>
                <p>
                  <strong className="text-foreground font-mono">02. Simple & Readable UI:</strong> Keeping layouts clean, legible, and usable across both desktop and mobile screens.
                </p>
                <p>
                  <strong className="text-foreground font-mono">03. Good Git Habits:</strong> Writing clear commit messages and checking my changes carefully before pushing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Certifications Carousel */}
        {certificates && certificates.length > 0 && (
          <div className="mt-14 pt-10 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> VERIFIED CERTIFICATIONS
                </span>
                <span className="font-mono text-[10px] uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-medium">
                  {certificates.length} IBM Network
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => scrollCerts(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Scroll certificates left"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-border bg-secondary/40 text-foreground transition-all cursor-pointer hover:border-foreground/40 hover:bg-secondary disabled:opacity-35 disabled:cursor-not-allowed"
                  data-cursor="hover"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCerts(1)}
                  disabled={!canScrollRight}
                  aria-label="Scroll certificates right"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-border bg-secondary/40 text-foreground transition-all cursor-pointer hover:border-foreground/40 hover:bg-secondary disabled:opacity-35 disabled:cursor-not-allowed"
                  data-cursor="hover"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={certTrackRef}
              onScroll={updateCertScroll}
              className="flex flex-row items-stretch gap-5 overflow-x-auto overscroll-x-contain scrollbar-none snap-x snap-mandatory scroll-smooth pb-2"
            >
              {certificates.map((cert) => (
                <article
                  key={cert.id}
                  className="shrink-0 w-[85vw] sm:w-[340px] md:w-[360px] lg:w-[376px] snap-start border border-border bg-card rounded-xl p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-foreground/40 transition-colors"
                >
                  <div className="space-y-3">
                    {/* Interactive Certificate Thumbnail */}
                    <div
                      onClick={() => handleOpenCert(cert)}
                      className="relative aspect-16/10 rounded-lg overflow-hidden border border-border/80 bg-neutral-950/80 cursor-pointer group/thumb"
                    >
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105 opacity-95 group-hover/thumb:opacity-100"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-secondary/30">
                          <span className="font-mono text-lg font-bold tracking-widest text-foreground/70">
                            {cert.courseCode}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground mt-1">
                            {cert.issuer} · IBM Skills Network
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-background/60 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-mono font-medium text-foreground backdrop-blur-xs">
                        <Maximize2 className="w-3.5 h-3.5" /> Expand Certificate
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3
                          onClick={() => handleOpenCert(cert)}
                          className="font-display font-bold text-sm text-foreground cursor-pointer hover:underline underline-offset-4 line-clamp-2"
                        >
                          {cert.title}
                        </h3>
                        <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                          {cert.issueDate.split(",")[1]?.trim() || cert.issueDate}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {cert.issuer} · {cert.organization}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {cert.skills.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="font-mono text-[10px] bg-secondary/70 border border-border/60 px-2 py-0.5 rounded text-foreground/85 font-medium"
                          >
                            {s}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="font-mono text-[10px] px-1.5 py-0.5 text-muted-foreground">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between border-t border-border/60 text-xs">
                    <button
                      type="button"
                      onClick={() => handleOpenCert(cert)}
                      className="font-mono text-xs text-foreground font-medium hover:underline inline-flex items-center gap-1 cursor-pointer min-h-[36px]"
                    >
                      Preview Certificate
                    </button>
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors min-h-[36px]"
                    >
                      Verify Credential <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Lightbox Modal */}
      <CertificateModal
        certificate={selectedCert}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  )
}
