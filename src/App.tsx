import { useState } from "react";
import type { Project } from "./types/project";
import { ProjectCard } from "./components/ProjectCard";

// داده‌های آزمایشی اولیه
const INITIAL_PROJECTS: Project[] = [
  { id: 1, name: 'سرویس احراز هویت', status: 'online', responseTime: 120 },
  { id: 2, name: 'درگاه پرداخت', status: 'offline', responseTime: 0 },
  { id: 3, name: 'سرویس نوتیفیکیشن', status: 'warning', responseTime: 850 },
];

export function App () {
  const [projects] = useState<Project[]>(INITIAL_PROJECTS)
  const [showOnlyOffline, setShowOnlyOffline] = useState<boolean>(false)

  const filteredProjects = showOnlyOffline
    ? projects.filter((project) => project.status === 'offline')
    : projects

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h3>پنل مانیتورینگ پروژه‌ها</h3>

      <button
        onClick={() => setShowOnlyOffline(!showOnlyOffline)}
        style={{ marginBottom: '16px', padding: '8px 16px' }}
      >
        {showOnlyOffline ? 'نمایش همه پروژه‌ها' : 'فقط پروژه‌های آفلاین'}
      </button>

      <div>
        {filteredProjects.map((item) => (
          <ProjectCard key={item.id} project={item} />
        ))}
      </div>
    </div>
  )
}

export default App;