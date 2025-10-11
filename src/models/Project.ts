export default interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  fullDescription: string;
  isLive: boolean;
  owner: string;
  isFeatured: boolean;
  livelink?: string;
  image?: string;
  githubrepo: string;
  skillsUsed: string[];
}