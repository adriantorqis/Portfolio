import { Achievements } from "@/components/Achievements";
import { CertificateCard } from "@/components/CertificateCard";
import { CopyEmail } from "@/components/CopyEmail";
import { Experiences } from "@/components/Experiences";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LitText } from "@/components/LitText";
import { Nav, type NavItem } from "@/components/Nav";
import { PhotoStrip } from "@/components/PhotoStrip";
import { Reveal } from "@/components/Reveal";
import { ToolIcon } from "@/components/ToolBadge";
import { AwardCount } from "@/components/AwardCount";
import { Strengths } from "@/components/Strengths";
import { Work } from "@/components/Work";
import {
  getAchievements,
  getCertificates,
  getExperiences,
  getOffTheClockPhotos,
  getProfile,
  getProjects,
  getStrengths,
  getTestimonials,
  getTools,
} from "@/lib/content";

const HEADING = "display text-4xl md:text-6xl";

export default async function HomePage() {
  const [projects, profile, testimonials, photos, achievements, certificates, experiences, tools, strengths] =
    await Promise.all([
      getProjects(),
      getProfile(),
      getTestimonials(),
      getOffTheClockPhotos(),
      getAchievements(),
      getCertificates(),
      getExperiences(),
      getTools(),
      getStrengths(),
    ]);
  const resumeUrl = profile.resume?.file_path ?? null;
  const wins = achievements.filter((a) => /^1st/i.test(a.rank)).length;
  // Rounded down so it can only ever undersell: 13 reads "10+".
  const awards = achievements.length >= 10 ? `${Math.floor(achievements.length / 10) * 10}+` : `${achievements.length}`;
  const hasSkills = certificates.length > 0 || tools.length > 0;

  const nav: NavItem[] = [
    { id: "work", label: "Work" },
    ...(strengths.length ? [{ id: "strengths", label: "Skills" }] : []),
    ...(achievements.length ? [{ id: "achievements", label: "Achievements" }] : []),
    ...(experiences.length ? [{ id: "experience", label: "Experience" }] : []),
    ...(hasSkills && !strengths.length ? [{ id: "skills", label: "Skills" }] : []),
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <Nav name={profile.headline || "Portfolio"} items={nav} resumeUrl={resumeUrl} />

      <main>
        <Hero
          name={profile.headline || "Portfolio"}
          keywords={profile.keywords}
          tagline={profile.tagline}
          portrait={profile.hero_image_path}
          awards={awards}
          wins={wins}
          resumeUrl={resumeUrl}
        />

        <section id="work" aria-label="Work" className="bg-surface">
          <h2 className="sr-only">Projects</h2>
          <Work projects={projects} tools={tools} />
        </section>

        {strengths.length ? (
          <section id="strengths" className="py-24 md:py-36">
            <div className="wrap">
              <Reveal>
                <h2 className={HEADING}>What I&rsquo;m good at</h2>
              </Reveal>
              <Strengths strengths={strengths} />
            </div>
          </section>
        ) : null}

        {achievements.length ? (
          <section id="achievements" className="overflow-hidden bg-gradient-to-b from-[#fbeabb] via-white via-[70rem] to-white py-24 md:py-36">
            <div className="wrap">
              <Reveal>
                <h2 className={HEADING}>Achievements &amp; Competitions</h2>
              </Reveal>
              <AwardCount count={awards} />
              <div className="mt-16 md:mt-24">
                <Achievements achievements={achievements} />
              </div>
            </div>
          </section>
        ) : null}

        {experiences.length ? (
          <section id="experience" className="bg-surface py-24 md:py-36">
            <div className="wrap">
              <Reveal>
                <h2 className={HEADING}>Experience &amp; Education</h2>
              </Reveal>
              <div className="mt-10 md:mt-14">
                <Experiences experiences={experiences} />
              </div>
            </div>
          </section>
        ) : null}

        {hasSkills ? (
          <section id="skills" className="py-24 md:py-36">
            <div className="wrap">
              <Reveal>
                <h2 className={HEADING}>Certifications &amp; Tools</h2>
              </Reveal>
              {certificates.length ? (
                <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-5 lg:grid-cols-3">
                  {certificates.map((cert, i) => (
                    <Reveal as="li" key={cert.url} delay={i * 80}>
                      <CertificateCard cert={cert} />
                    </Reveal>
                  ))}
                </ul>
              ) : null}
              {tools.length ? (
                <Reveal className="mt-4 rounded-[1.75rem] bg-surface px-4 py-10 md:mt-5 md:px-10 md:py-14">
                  <ul className="flex flex-wrap justify-center gap-y-9">
                    {tools.map((tool) => (
                      <li key={tool.name} className="flex w-1/3 flex-col items-center gap-3 px-1 text-center sm:w-1/5 lg:w-[14.28%]">
                        <span className="flex h-16 w-16 items-center justify-center rounded-[1.1rem] bg-white shadow-[0_6px_16px_-8px_rgb(0_0_0/0.18)]">
                          <ToolIcon tool={tool} size={36} />
                        </span>
                        <span className="text-sm leading-tight text-ink/80">{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}
            </div>
          </section>
        ) : null}

        {photos.length ? (
          <section id="activities" className="overflow-hidden bg-surface py-24 md:py-36">
            <Reveal className="wrap">
              <h2 className={HEADING}>Academic &amp; Organizational Activities</h2>
              {profile.story ? (
                <p className="mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-muted">{profile.story}</p>
              ) : null}
            </Reveal>
            <Reveal className="mt-10 md:mt-14">
              <PhotoStrip photos={photos} />
            </Reveal>
          </section>
        ) : null}

        {testimonials.length ? (
          <section className="py-24 md:py-36">
            <ul className="wrap grid gap-12 md:grid-cols-3 md:gap-10">
              {testimonials.map((t, i) => (
                <Reveal as="li" key={`${t.author}-${i}`} delay={i * 80}>
                  <blockquote className="display text-2xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                  <p className="mt-5 text-muted">
                    <span className="text-ink">{t.author}</span>
                    {t.role ? <span className="block">{t.role}</span> : null}
                  </p>
                </Reveal>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="about" className="py-28 md:py-48">
          <div className="wrap">
            <h2 className="sr-only">About</h2>
            <div className="mx-auto max-w-4xl space-y-8">
              {profile.bio
                .split("\n\n")
                .filter(Boolean)
                .map((para) => (
                  <LitText
                    key={para}
                    text={para}
                    className="font-display text-[1.75rem] font-bold leading-[1.25] tracking-[-0.03em] md:text-[2.75rem] md:leading-[1.2]"
                  />
                ))}
              {profile.now_status ? (
                <p className="pt-4 text-lg text-muted md:text-xl">
                  <span className="font-semibold text-ink">Currently</span> {profile.now_status}
                </p>
              ) : null}
              {profile.skills.length ? <p className="text-lg text-muted">{profile.skills.join(", ")}</p> : null}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-surface py-28 md:py-44">
          <Reveal className="wrap text-center">
            <h2 className="display text-5xl md:text-8xl">Let&rsquo;s work together.</h2>
            <div className="mt-10 md:mt-12">{profile.email ? <CopyEmail email={profile.email} /> : null}</div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-lg">
              {resumeUrl ? (
                <a href={resumeUrl} target="_blank" rel="noreferrer" className="link py-1">
                  Access my resume
                </a>
              ) : null}
              {Object.entries(profile.socials).map(([key, url]) => (
                <a key={key} href={url} target="_blank" rel="noreferrer" className="link py-1">
                  {key === "linkedin" ? "LinkedIn" : key}
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </main>
      <Footer name={profile.headline || "Portfolio"} />
    </>
  );
}
