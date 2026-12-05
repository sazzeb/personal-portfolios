import { ProjectCollection } from "@/components/portfolio/project-collection";
import { SectionHeading } from "@/components/ui/section-heading";
import styles from "./latest-portfolio.module.scss";

export function LatestPortfolio({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section
      className="section-space"
      id="portfolio"
      aria-label="Selected projects"
    >
      <div className="site-container">
        {showHeading ? (
          <SectionHeading
            eyebrow="Projects & Professional Experience"
            description="Explore my AI projects, software engineering work, and public service as a Correctional Officer IV at the Texas Department of Criminal Justice."
            className={styles.heading}
          >
            Selected Work &amp; Experience
          </SectionHeading>
        ) : null}
        <ProjectCollection />
      </div>
    </section>
  );
}
