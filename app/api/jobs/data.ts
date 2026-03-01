export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  description: string;
}

// in-memory store for placeholder data
export const jobs: Job[] = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "ACME Corp",
    location: "New York, USA",
    category: "Engineering",
    description: "Build and maintain UI components using React.",
  },
  {
    id: "2",
    title: "Backend Engineer",
    company: "Example LLC",
    location: "Remote",
    category: "Engineering",
    description: "Work on RESTful APIs and database design.",
  },
  {
    id: "3",
    title: "Marketing Specialist",
    company: "Acme Marketing",
    location: "San Francisco, USA",
    category: "Marketing",
    description: "Plan and execute marketing campaigns.",
  },
];
