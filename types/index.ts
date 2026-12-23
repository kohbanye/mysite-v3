export type NavigationItem = {
  title: string;
  href: string;
};

export type Note = {
  slug: string;
  title: string;
  ogTitle?: string;
  date: string;
  description: string;
  tags: string[];
  content: string;
};
