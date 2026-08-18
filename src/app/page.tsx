import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { Download } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";
import PulsatingButton from "@/components/ui/pulsating-button";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      {/* ── HERO ── */}
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm Jeeva 👋`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY}>
                <PulsatingButton className="mt-2">
                  <a
                    className="flex gap-x-1"
                    href="/Jeeva_S_Resume.pdf"
                    download={"Jeeva_S_Resume.pdf"}
                  >
                    Download Resume <span> <Download className="p-1" /> </span>
                  </a>
                </PulsatingButton>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="flex gap-x-4 my-2">
            {DATA.about?.map((about) => (
              <p key={about.value} className="flex items-center gap-x-1 text-sm font-bold">
                <span>{about.icon}</span> {about.value}
              </p>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>

      {/* ── WORK EXPERIENCE ── */}
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company + work.start}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                key={work.company + work.start}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
                isDefaultExpanded={true}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-col gap-3">
            {Object.entries(DATA.skills).map(([category, skills], catIdx) => (
              <BlurFade key={category} delay={BLUR_FADE_DELAY * 10 + catIdx * 0.1}>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-muted-foreground w-36 shrink-0">
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {(skills as readonly string[]).map((skill: string) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  My Projects
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From Flask backend systems and embedded IoT firmware to
                  hackathon-winning prototypes — here are some highlights.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <ProjectCard
                  href={project.href}
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section id="achievements">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  Recognition
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Achievements
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Hackathon wins and competitive recognitions along the way.
                </p>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
              {DATA.achievements.map((ach, id) => (
                <BlurFade
                  key={ach.title}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <li className="relative flex flex-col py-4 pl-6">
                    <div className="absolute -left-[5px] top-5 h-2.5 w-2.5 rounded-full bg-foreground" />
                    <div className="font-semibold text-sm">{ach.title}</div>
                    <div className="text-xs text-muted-foreground">{ach.org}</div>
                    <div className="text-xs text-blue-500 font-medium mt-0.5">{ach.year}</div>
                  </li>
                </BlurFade>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications">
        <div className="space-y-8 w-full pb-12">
          <BlurFade delay={BLUR_FADE_DELAY * 15}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  Learning
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Certifications
                </h2>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.certifications.map((cert, id) => (
              <BlurFade key={cert.name} delay={BLUR_FADE_DELAY * 16 + id * 0.05}>
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-lg border p-4 hover:bg-accent transition-colors no-underline"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="font-semibold text-sm">{cert.name}</div>
                      <div className="text-xs text-muted-foreground">{cert.by}</div>
                      <Badge variant="secondary" className="w-fit text-xs">
                        {cert.badge}
                      </Badge>
                      <span className="text-xs text-blue-500 font-medium">View Certificate ↗</span>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-3 rounded-lg border p-4 hover:bg-accent transition-colors">
                    <div className="flex flex-col gap-1">
                      <div className="font-semibold text-sm">{cert.name}</div>
                      <div className="text-xs text-muted-foreground">{cert.by}</div>
                      <Badge variant="secondary" className="w-fit text-xs">
                        {cert.badge}
                      </Badge>
                    </div>
                  </div>
                )}
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── WRITINGS ── */}
      <section id="blogs">
        <div className="space-y-8 w-full pb-12">
          <BlurFade delay={BLUR_FADE_DELAY * 17}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  Writings
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  My Blog
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Sharing experiences and lessons from my journey in tech.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.blogs.map((blog, id) => (
              <BlurFade
                key={blog.title}
                delay={BLUR_FADE_DELAY * 18 + id * 0.05}
              >
                <ProjectCard
                  href={blog.href}
                  key={blog.title}
                  title={blog.title}
                  description={blog.description}
                  dates={blog.dates}
                  tags={blog.technologies}
                  image={blog.image}
                  video={blog.video}
                  links={blog.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 17}>
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                Contact
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Want to collaborate or just say hello? Shoot me a mail at{" "}
                <Link
                  href="mailto:jeevasiva2k6@gmail.com"
                  className="text-blue-500 hover:underline"
                >
                  jeevasiva2k6@gmail.com
                </Link>{" "}
                and I&apos;ll respond 😊.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
