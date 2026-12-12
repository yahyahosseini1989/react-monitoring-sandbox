export interface Project {
    id: number;
    name: string;
    status: 'online' | 'offline' | 'warning'; // فقط این سه مقدار مجاز هستند
    responseTime: number; // برحسب میلی‌ثانیه
}