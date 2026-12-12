import type { Project } from "../types/project";

interface ProjectCardProps {
    project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '12px', marginBottom: '8px' }}>
            <h3>{project.name}</h3>
            <p>وضعیت: {project.status}</p>
            <p>زمان پاسخ‌گویی: {project.responseTime} ms</p>
        </div>
    )
}