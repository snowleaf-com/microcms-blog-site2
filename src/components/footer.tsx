import type { Tag } from '../types';
import { TagCard } from './tag-card';

type FooterProps = {
  tags: Tag[];
  showTags?: boolean;
};

export function Footer({ tags, showTags = true }: FooterProps) {
  return (
    <footer class="site-footer mt-10 border-t border-(--color-line) bg-(--color-bg)">
      <div class="l-main py-10 md:py-12 grid gap-10 md:gap-12">
        {showTags ? (
          <section>
            <h3 class="footer-section-title">タグ</h3>
            <div class="flex flex-wrap justify-center gap-2">
              <TagCard name="すべて" href="/" />
              {tags.map((tag) => (
                <TagCard key={tag.id} name={tag.name} href={`/tag/${tag.id}`} />
              ))}
            </div>
          </section>
        ) : null}

        <section class="text-center">
          <h3 class="footer-section-title">このサイトについて</h3>
          <p class="m-0 text-(--color-muted) leading-[1.9] text-sm text-pretty">
            SnowLeafは、ご飯の記録や個人開発の制作物を紹介するサイトです。
          </p>
        </section>
      </div>

      <p class="m-0 py-4 text-center text-(--color-muted) text-[13px] border-t border-(--color-line)">
        © 2019– SnowLeaf
      </p>
    </footer>
  );
}
