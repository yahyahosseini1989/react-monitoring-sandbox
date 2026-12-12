import { useState } from "react";
import { useProjects } from "./hooks/useProjects";
import { ProjectCard } from "./components/ProjectCard";

export function App () {
  const { projects, isLoading } = useProjects()
  const [showOnlyOffline, setShowOnlyOffline] = useState<boolean>(false)

  const filteredProjects = showOnlyOffline ? projects.filter((project) => project.status === 'offline') : projects
  if (isLoading) {
    return <p style={{ textAlign: 'center', marginTop: '40px' }}>در حال دریافت وضعیت سرویس‌ها...</p>;
  }
  
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>پنل مانیتورینگ پروژه‌ها</h1>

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
  );
}

export default App;