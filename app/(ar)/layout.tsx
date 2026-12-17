import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/home.css';
import '../styles/pages.css';
import { HomeDocument, homeMetadata, homeViewport } from '@/components/home/HomeDocument';

export const metadata = homeMetadata('ar');
export const viewport = homeViewport;

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return <HomeDocument lang="ar">{children}</HomeDocument>;
}
