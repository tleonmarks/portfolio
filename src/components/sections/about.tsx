import Image from "next/image";

// Put a photo at public/profile.jpg, then set this to "/profile.jpg"
const profileImage: string | undefined = undefined;

const about = {
  name: "Tinashe Leon",
  initials: "TL",
  paragraphs: [
    "I am a technology professional working across software development, data analytics and IT systems. I build Power BI dashboards, design data models and develop applications that help teams make better decisions.",
    "My work combines business understanding with technical delivery, from cleaning and modelling data in SQL Server and Power Query to building reports and applications in C# and ASP.NET Core.",
  ],
  highlights: [
    { label: "Focus", value: "Business Intelligence" },
    { label: "Languages", value: "C#, DAX, SQL, TypeScript" },
    { label: "Tools", value: "Power BI, SQL Server" },
  ],
};

export function AboutSection() {
  return (
    <section id="about" className="container-main section-spacing">
      <div className="grid items-center gap-12 md:grid-cols-[280px_1fr]">
        <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-2xl border border-border bg-(--surface-secondary) md:w-full">
          {profileImage ? (
            <Image
              src={profileImage}
              alt={`Portrait of ${about.name}`}
              fill
              sizes="(min-width: 768px) 280px, 224px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl font-bold tracking-tight text-muted-foreground">
              {about.initials}
            </div>
          )}
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            About me
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Data, software and the people who use them.
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
            {about.highlights.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}