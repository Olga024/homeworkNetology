
const ProjectList = ({ projects }) => {
    return (
        <section className="projects-list">
            {projects.length > 0 ? (
                projects.map((project) => (
                    <article key={project.id}>
                        <img src={project.img} />
                        <p>{project.name}</p>
                    </article>
                ))
            ) : (
                <p>No projects found.</p>
            )}
        </section>
    );
};

export default ProjectList;