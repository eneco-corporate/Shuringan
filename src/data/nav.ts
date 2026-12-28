export interface NavItem {
  href: string;
  text: string;
  submenu?: Array<{ href: string; text: string }>;
}

export const navItems: NavItem[] = [
  { href: '/', text: 'ホーム' },
  { href: '/#company', text: '会社概要' },
  { href: '/members', text: '代表者紹介' }, 
  { href: '/news', text: 'お知らせ' },
  { href: '/contact', text: 'お問い合わせ' },
];
