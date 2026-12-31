// 公開ポートフォリオ用の一覧。非公開リポジトリの URL は掲載しない。
export type Project = {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  site?: string;
  siteLabel?: string;
  repo?: string;
  status?: string;
  featured?: boolean;
  preview?: { file: string; caption?: string };
};

export const projects: Project[] = [
  {
    name: 'Patch Radar',
    category: 'セキュリティ',
    description: '何を、どのバージョンへ更新すべきか。公式情報をもとに脆弱性・影響範囲・修正版を確認できる公開監視サービス。',
    technologies: ['TypeScript', 'React', 'Cloudflare Workers', 'D1', 'GitHub Actions'],
    site: 'https://radar.snow-leaf.com/',
    preview: { file: 'patch-radar.webp' },
    featured: true
  },
  {
    name: 'Rurikara Homepage',
    category: 'Web サイト',
    description: '治療院のホームページ。デザインから開発、運用・保守まで担当。',
    technologies: ['Hono', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
    site: 'https://ruri-kara.com/',
    preview: { file: 'rurikara.webp' },
    repo: 'rurikara-homepage-v2'
  },
  {
    name: 'Meshi Log',
    category: 'ブログ',
    description: 'microCMS を利用した個人のご飯ブログ。現在閲覧している SnowLeaf のサイト。',
    technologies: ['Hono', 'microCMS', 'Cloudflare Workers', 'D1'],
    site: '/',
    preview: { file: 'meshi-log.webp' },
    siteLabel: '飯ログを見る',
    repo: 'microcms-blog-site2'
  },
  {
    name: 'ai-publisher',
    category: '投稿支援ツール',
    description: 'スマートフォンから AI で記事を添削し、microCMS に下書き保存できるエディター。',
    technologies: ['React', 'TypeScript', 'Hono', 'Cloudflare Workers AI', 'microCMS'],
    site: 'https://publisher.snow-leaf.com/',
    preview: { file: 'ai-publisher.webp', caption: 'ローカル開発画面（CMS・AI未接続）' },
    siteLabel: 'サイトを見る',
    repo: 'ai-publisher',
    status: 'アクセス制限あり'
  },
  {
    name: 'Sengoku Nihonshi.NET',
    category: 'オンラインゲーム',
    description: '日本の戦国時代を舞台にした非同期型オンライン戦略ゲーム。',
    technologies: ['Hono', 'HTMX', 'Cloudflare Workers', 'D1', 'WebAuthn'],
    site: 'https://sengoku.snow-leaf.com/',
    preview: { file: 'sengoku.webp' },
    repo: 'sengoku-nihonshi.net',
    status: '開発中'
  },
  {
    name: 'Lawn Care Calculator',
    category: '計算ツール',
    description: '芝生やガーデニングに使う薬剤の希釈計算ができるツール。',
    technologies: ['JavaScript', 'Three.js'],
    site: 'https://garden.snow-leaf.com/',
    preview: { file: 'lawn-care.webp' },
    repo: 'lawn_calc'
  }
];

export const labs: Project[] = [
  {
    name: 'Web Browser Lab',
    category: 'ブラウザ',
    description: 'Rust と QEMU を用いたブラウザの内部構造・仕組みの技術検証。',
    technologies: ['Rust', 'QEMU'],
    repo: 'web-browser-lab',
    status: '開発中'
  },
  {
    name: 'Backend Performance Lab',
    category: 'バックエンド',
    description: 'SQL のパフォーマンス、負荷テスト、最適化の検証。',
    technologies: ['SQL', 'Load testing'],
    repo: 'backend-performance-lab',
    status: '開発中'
  }
];
