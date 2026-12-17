import type { PageProps } from 'waku/router';
import { MetaTags } from '../components/MetaTags';
import H from '../components/mdxComponents/Headings';
import styles from '../styles/LinksStyles.module.css';

// Add, remove, or reorder links here. They appear in this order on /links.
const links = [
  { label: 'Home Page', href: '/' },
  { label: '3D Model Anything — Free iPhone App', href: 'https://apps.apple.com/app/3d-model-anything/id6825843398' },
  { label: '3D Model Anything — GitHub', href: 'https://github.com/wesbos/3d-model-anything' },
  { label: 'Thrift Store Video', href: 'https://www.youtube.com/watch?v=orcmbqaDoik' },
  { label: 'Syntax', href: 'https://syntax.fm' },
  { label: 'Try Codex', href: 'https://openai.com/codex/' },
  { label: 'Thrift Store Finder Github Repo', href: 'https://github.com/wesbos/yard-sale' },
];

export default function LinksPage(props: PageProps<'/links'>) {
  return (
    <>
      <MetaTags
        {...props}
        title="Links"
        description="Quick links to Wes Bos's home page, the Syntax podcast, and OpenAI Codex."
      />
      <main className={styles.linksPage}>
        <header>
          <H>Hey, I'm Wes Bos.</H>
        </header>
        <ul className={styles.links}>
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>
                <span>{label}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
