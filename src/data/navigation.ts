export interface NavItem {
  label: string;
  path: string;
  number: string;
}

export const NAV_ITEMS: NavItem[] = [
  { number: '01', label: 'Home', path: '/' },
  { number: '02', label: 'About', path: '/about' },
  { number: '03', label: 'Expertise', path: '/expertise' },
  { number: '04', label: 'Projects', path: '/projects' },
  { number: '05', label: 'Credentials', path: '/achievements' },
  { number: '06', label: 'Contact', path: '/contact' },
];

