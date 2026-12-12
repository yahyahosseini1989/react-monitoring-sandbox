import { useState, useEffect } from "react";
import type { Project } from "../types/project";

const MOCK_DATA: Project[] = [
    { id: 1, name: 'سرویس احراز هویت', status: 'online', responseTime: 120 },
    { id: 2, name: 'درگاه پرداخت', status: 'offline', responseTime: 0 },
    { id: 3, name: 'سرویس نوتیفیکیشن', status: 'warning', responseTime: 850 },
];

export function useProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const initialTimer = setTimeout(() => {
            setProjects(MOCK_DATA);
            setIsLoading(false);
        }, 1000)

        const interval = setInterval(() => {
            setProjects((prevProjects) =>
                prevProjects.map((proj) =>
                    proj.status !== 'offline'
                        ? { ...proj, responseTime: Math.floor(Math.random() * 500) + 50 } : proj
                )
            )
        }, 3000);

        return () => {
            clearTimeout(initialTimer);
            clearInterval(interval);
        }
    }, [])

    return { projects, isLoading }
}