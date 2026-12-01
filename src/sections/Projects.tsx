import ProjectRow from '../components/ProjectRow';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Projects() {
  return (
    <section className="border-t border-outline-variant py-28 md:py-40" id="projects">
      <div className="wrap">
        <SectionHeading>Proyek Pilihan</SectionHeading>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-32">
          {portfolioData.projects.map((project, i) => (
            <ProjectRow key={project.title} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
