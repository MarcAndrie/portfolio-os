export interface Project {
  id: string;
  title: string;
  tech: string;
  description: string;
  features: string[];
  status: "completed" | "in-progress" | "planned";
}

export const projects: Project[] = [
  {
    id: "leave-management",
    title: "Leave Management System",
    tech: "ASP.NET Core MVC + SQL Server",
    description:
      "A comprehensive leave management system designed to streamline employee leave requests and approvals. The system includes role-based access control, workflow automation, and detailed tracking of leave balances and history.",
    features: [
      "Approval workflow with multi-level authorization",
      "Employee leave tracking and balance management",
      "Role-based access control (Admin, Manager, Employee)",
      "Leave history and reporting",
      "Email notifications for approvals",
    ],
    status: "completed",
  },
  {
    id: "room-scheduling",
    title: "Room Scheduling System",
    tech: "Thesis Project with Scheduling Engine",
    description:
      "A thesis project focused on optimizing room scheduling and resource allocation. The system detects conflicts, manages faculty and room availability, and generates optimized schedules to maximize resource utilization.",
    features: [
      "Conflict detection algorithm",
      "Faculty and room management",
      "Optimized schedule generation",
      "Real-time availability checking",
      "Schedule export and reporting",
    ],
    status: "completed",
  },
  {
    id: "portfolio-os",
    title: "Portfolio OS",
    tech: "Next.js 15 + TypeScript + Tailwind + Framer Motion",
    description:
      "A personal developer portfolio designed as an operating system. This project showcases a unique approach to portfolio presentation with card-based navigation, smooth animations, and a technical, dark aesthetic.",
    features: [
      "Developer portfolio as an OS interface",
      "Card-based navigation system",
      "Dark, technical presentation style",
      "Responsive design with Tailwind CSS",
      "Smooth animations with Framer Motion",
    ],
    status: "in-progress",
  },
  {
    id: "job-tracker",
    title: "Job Application Tracker",
    tech: "TBD",
    description:
      "An upcoming project focused on managing job applications, tracking deadlines, and organizing interview rounds. This tool will help streamline the job search process and keep track of all applications in one place.",
    features: [
      "Application management dashboard",
      "Deadline tracking and reminders",
      "Interview round scheduling",
      "Status tracking and notes",
      "Export and analytics",
    ],
    status: "planned",
  },
];
