export interface Project {
  id: number;
  name: string;
  image: string;
  description: string;
  technologies: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: '项目一',
    image: 'https://via.placeholder.com/400x300',
    description: '这是一个很棒的项目，采用了现代化的技术栈实现。',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 2,
    name: '项目二',
    image: 'https://via.placeholder.com/400x300',
    description: '专注于用户体验的响应式网站项目。',
    technologies: ['Vue', 'Node.js', 'MongoDB'],
    link: '#',
  },
  {
    id: 3,
    name: '项目三',
    image: 'https://via.placeholder.com/400x300',
    description: '移动端优先的跨平台应用。',
    technologies: ['React Native', 'Firebase'],
    link: '#',
  },
  {
    id: 4,
    name: '项目四',
    image: 'https://via.placeholder.com/400x300',
    description: '企业级后台管理系统。',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
    link: '#',
  },
];
