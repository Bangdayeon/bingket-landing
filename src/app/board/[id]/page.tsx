import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import BoardHeader from '@/components/BoardHeader';
import { fetchPost, fetchComments, parseBlocks } from '@/lib/community';
import { BingoGrid } from '@/components/board/BingoGrid';
import { Avatar } from '@/components/board/Avatar';
import { LikeButton } from '@/components/board/LikeButton';
import { FavoriteOffIcon, SmsIcon, SubdirectoryIcon } from '@/components/board/icons';
import type { Comment, CommentReply } from '@/types/community';
import { getServerLocale, languageAlternates } from '@/lib/server-locale';
import { localizePath } from '@/lib/i18n';
import { boardText } from '@/lib/board-translations';
import { getMessages } from '@/lib/translations';
import type { Locale } from '@/lib/i18n';
import { formatTimeAgo } from '@/lib/format-time';

const BASE_URL = 'https://bingket-landing.vercel.app';

// ISR: 6시간마다 재생성 — 콘텐츠 신선도 유지하면서 DB 부하 최소화
export const revalidate = 21600;

interface Props {
  params: Promise<{ id: string }>;
}

// 게시글 본문에서 첫 번째 텍스트 추출 (meta description용)
function extractDescription(
  body: string,
  author: string,
  bingo?: { title?: string; cells: string[] },
): string {
  const blocks = parseBlocks(body);
  const textBlock = blocks?.find((b): b is Extract<typeof b, { type: 'text' }> => b.type === 'text' && !!b.value.trim());
  const firstText = textBlock?.value ?? body;
  const clean = firstText.replace(/\n+/g, ' ').trim();

  if (bingo?.cells.length) {
    const base = clean.length > 60 ? `${clean.slice(0, 60)}… ` : clean ? `${clean} ` : '';
    const label = bingo.title ? `빙고판 "${bingo.title}": ` : '빙고판: ';
    const preview = bingo.cells.slice(0, 4).join(' · ') + (bingo.cells.length > 4 ? ' 외' : '');
    const full = `${base}${label}${preview}`;
    return full.length > 160 ? `${full.slice(0, 160)}…` : full;
  }

  const truncated = clean.length > 120 ? `${clean.slice(0, 120)}…` : clean;
  return truncated || `${author}이 빙킷 빙고 구경에 공유한 글입니다.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getServerLocale();
  const { id } = await params;
  const post = await fetchPost(id);
  if (!post) return { title: `${getMessages(locale).board} | Bingket` };

  const description = extractDescription(post.body, post.author, post.bingo);
  const url = `${BASE_URL}${localizePath(`/board/${id}`, locale)}`;
  const ogImage = post.imageUrls?.[0]
    ? { url: post.imageUrls[0], width: 1200, height: 630, alt: post.title }
    : { url: `${BASE_URL}/images/og_default.png`, width: 1200, height: 630, alt: '빙킷 빙고 구경' };

  const keywords = [
    '빙고', '빙킷', '목표달성', '자기계발', '버킷리스트', '투두리스트',
    ...(post.bingo?.title ? [post.bingo.title] : []),
    ...(post.bingo?.cells ?? []),
  ];

  return {
    title: `${post.title} | ${getMessages(locale).board} | Bingket`,
    description,
    keywords,
    alternates: { canonical: url, languages: languageAlternates(`/board/${id}`) },
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      url,
      siteName: '빙킷',
      locale,
      images: [ogImage],
      publishedTime: new Date(post.createdAt).toISOString(),
      authors: [post.isAnonymous ? '익명' : post.author],
      tags: ['빙고', '목표달성', '자기계발', '빙킷'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [ogImage.url],
    },
  };
}

function ReplyItemWeb({ reply, postAuthorId, locale }: { reply: CommentReply; postAuthorId: string; locale: Locale }) {
  const isPostAuthor = reply.userId === postAuthorId;
  return (
    <div className="flex mt-2 mb-3" itemScope itemType="https://schema.org/Comment">
      <SubdirectoryIcon className="text-bk-gray-500 shrink-0 mr-1" />
      <div className="flex-1 rounded-lg px-3 py-2 bg-bk-green-50">
        <div className="flex items-center gap-2">
          <Avatar avatarUrl={reply.avatarUrl} author={reply.author} seed={reply.isAnonymous ? reply.userId : undefined} size={32} />
          <span className="text-sm font-semibold text-bk-gray-900 truncate" itemProp="author">{reply.author}</span>
          {isPostAuthor && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-bk-green-200 text-bk-green-800 shrink-0">{boardText[locale].author}</span>
          )}
          <div className="flex items-center gap-1 ml-auto text-bk-gray-700 shrink-0">
            <FavoriteOffIcon size={20} />
            <span className="text-xs">{reply.likeCount}</span>
          </div>
        </div>
        <p className="text-sm text-bk-gray-900 mt-1 leading-relaxed" itemProp="text">{reply.body}</p>
        <time dateTime={reply.createdAt} itemProp="dateCreated" className="block text-[10px] text-bk-gray-500 mt-1 text-right">{reply.createdAt}</time>
      </div>
    </div>
  );
}

function CommentItemWeb({ comment, postAuthorId, locale }: { comment: Comment; postAuthorId: string; locale: Locale }) {
  const isPostAuthor = comment.userId === postAuthorId;

  if (comment.isDeleted) {
    return (
      <div>
        <p className="text-sm text-bk-gray-400 pb-6 border-b border-bk-gray-200 px-4">{boardText[locale].deleted}</p>
        {comment.replies?.map((r) => (
          <div key={r.id} className="px-4">
            <ReplyItemWeb reply={r} postAuthorId={postAuthorId} locale={locale} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="pb-1 border-b border-bk-gray-200 px-4" itemScope itemType="https://schema.org/Comment">
      <div className="flex items-center gap-2 py-2">
        <Avatar avatarUrl={comment.avatarUrl} author={comment.author} seed={comment.isAnonymous ? comment.userId : undefined} size={32} />
        <span className="text-sm font-semibold text-bk-gray-900 truncate" itemProp="author">{comment.author}</span>
        {isPostAuthor && (
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-bk-green-200 text-bk-green-800 shrink-0">{boardText[locale].author}</span>
        )}
        <div className="flex items-center gap-1 ml-auto text-bk-gray-700 shrink-0">
          <FavoriteOffIcon size={20} />
          <span className="text-xs">{comment.likeCount}</span>
        </div>
      </div>
      <p className="text-sm text-bk-gray-900 leading-relaxed" itemProp="text">{comment.body}</p>
      <time dateTime={comment.createdAt} itemProp="dateCreated" className="block text-[10px] text-bk-gray-500 mt-1 text-right pb-2">{comment.createdAt}</time>
      {comment.replies?.map((r) => (
        <ReplyItemWeb key={r.id} reply={r} postAuthorId={postAuthorId} locale={locale} />
      ))}
    </div>
  );
}

export default async function PostDetailPage({ params }: Props) {
  const locale = await getServerLocale();
  const t = getMessages(locale);
  const b = boardText[locale];
  const { id } = await params;
  const [post, comments] = await Promise.all([fetchPost(id), fetchComments(id)]);

  if (!post) notFound();

  const blocks = parseBlocks(post.body);
  const bingoData = post.bingo;
  const textBlocks = blocks?.filter((b): b is Extract<typeof b, { type: 'text' }> => b.type === 'text') ?? [];
  const mediaBlocks = blocks?.filter((b) => b.type !== 'text') ?? [];
  const description = extractDescription(post.body, post.author, bingoData);
  const postUrl = `${BASE_URL}${localizePath(`/board/${id}`, locale)}`;
  const isoDate = new Date(post.createdAt).toISOString();

  const fullText = [
    description,
    ...(bingoData?.cells.length
      ? [`${bingoData.title ? `"${bingoData.title}" 빙고판` : '빙고판'}: ${bingoData.cells.join(', ')}`]
      : []),
  ].join(' | ');
  const visibleComments = comments.filter((c) => !c.isDeleted && c.body);

  // JSON-LD: SocialMediaPosting + BreadcrumbList
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SocialMediaPosting',
      '@id': postUrl,
      inLanguage: locale,
      headline: post.title,
      text: fullText,
      keywords: [
        '빙고', '빙킷', '목표달성', '자기계발', '버킷리스트', '투두리스트',
        ...(bingoData?.title ? [bingoData.title] : []),
        ...(bingoData?.cells ?? []),
      ].join(', '),
      url: postUrl,
      datePublished: isoDate,
      author: {
        '@type': 'Person',
        name: post.isAnonymous ? '익명' : post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: '빙킷',
        url: BASE_URL,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/images/logo.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
      ...(post.imageUrls?.[0] && {
        image: { '@type': 'ImageObject', url: post.imageUrls[0] },
      }),
      ...(bingoData && {
        about: {
          '@type': 'ItemList',
          name: bingoData.title ?? post.title,
          description: `빙킷 앱의 빙고판 목표 리스트 (${bingoData.grid} 크기, ${bingoData.cells.length}칸)`,
          numberOfItems: bingoData.cells.length,
          itemListElement: bingoData.cells.map((cell, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: cell,
          })),
        },
      }),
      ...(visibleComments.length > 0 && {
        comment: visibleComments.map((c) => ({
          '@type': 'Comment',
          text: c.body,
          author: { '@type': 'Person', name: c.author },
          dateCreated: c.createdAt,
        })),
      }),
      interactionStatistic: [
        {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/LikeAction',
          userInteractionCount: post.likeCount,
        },
        {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/CommentAction',
          userInteractionCount: post.commentCount,
        },
      ],
      sharedContent: {
        '@type': 'WebPage',
        '@id': BASE_URL,
        name: '빙킷 — 빙고로 이루는 버킷리스트·투두리스트 앱',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '빙킷', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: '빙고 구경', item: `${BASE_URL}/board` },
        { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
      ],
    },
  ];

  return (
    <>
      {/* JSON-LD 구조화 데이터 */}
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="w-full flex justify-center">
        <div className="w-full max-w-lg bg-bk-white min-h-screen border-x border-bk-gray-200">

          <BoardHeader />

          {/* 카테고리 뱃지 자리 — 글이 쌓여 분류를 다시 나눌 때 되살린다 (components/board/CategoryBadge.tsx) */}

          {/* 게시글 — <article>로 시맨틱 마크업 */}
          <article itemScope itemType="https://schema.org/SocialMediaPosting">
            <meta itemProp="url" content={postUrl} />
            <meta itemProp="datePublished" content={isoDate} />

            <div className="px-4 pt-4">
              {/* 작성자 */}
              <address className="flex items-center gap-2 not-italic" itemProp="author" itemScope itemType="https://schema.org/Person">
                <Avatar avatarUrl={post.avatarUrl} author={post.author} seed={post.isAnonymous ? post.id : undefined} size={40} />
                <div className="flex items-baseline gap-1 min-w-0">
                  <span className="text-[15px] text-bk-gray-800 truncate" itemProp="name">{post.author}</span>
                  <time dateTime={isoDate} className="text-xs text-bk-gray-600 shrink-0">· {formatTimeAgo(post.createdAt, locale)}</time>
                </div>
              </address>

              {/* 제목 */}
              <h1 className="mt-3 text-xl font-semibold text-bk-gray-900 leading-snug" itemProp="headline">
                {post.title}
              </h1>

              {/* 본문 */}
              <div itemProp="articleBody">
                {blocks ? (
                  <>
                    {textBlocks.map((block, i) =>
                      block.value ? (
                        <p key={i} className="mt-3 text-base text-bk-gray-900 leading-relaxed whitespace-pre-wrap">{block.value}</p>
                      ) : null
                    )}
                    {(() => {
                      let imgCount = 0;
                      return mediaBlocks.map((block, i) => {
                        if (block.type === 'image') {
                          const url = (post.imageUrls ?? [])[block.index];
                          const isFirst = imgCount++ === 0;
                          return url ? (
                            <figure key={i} className="mt-3">
                              <Image
                                src={url}
                                alt={`${post.title} 이미지`}
                                width={600}
                                height={400}
                                preload={isFirst}
                                sizes="(max-width: 512px) calc(100vw - 32px), 480px"
                                className="w-full h-auto rounded-xl"
                              />
                            </figure>
                          ) : null;
                        }
                        if (block.type === 'bingo' && bingoData) {
                          return (
                            <figure key={i} className="mt-3" itemProp="about" itemScope itemType="https://schema.org/ItemList">
                              {bingoData.title && <meta itemProp="name" content={bingoData.title} />}
                              <meta itemProp="numberOfItems" content={String(bingoData.cells.length)} />
                              <BingoGrid cells={bingoData.cells} grid={bingoData.grid} title={bingoData.title} theme={bingoData.theme} />
                            </figure>
                          );
                        }
                        return null;
                      });
                    })()}
                  </>
                ) : (
                  <>
                    <p className="mt-3 text-base text-bk-gray-900 leading-relaxed whitespace-pre-wrap">{post.body}</p>
                    {bingoData && (
                      <figure className="mt-3" itemProp="about" itemScope itemType="https://schema.org/ItemList">
                        {bingoData.title && <meta itemProp="name" content={bingoData.title} />}
                        <meta itemProp="numberOfItems" content={String(bingoData.cells.length)} />
                        <BingoGrid cells={bingoData.cells} grid={bingoData.grid} title={bingoData.title} theme={bingoData.theme} />
                      </figure>
                    )}
                    {post.imageUrls?.map((url, i) => (
                      <figure key={i} className="mt-3">
                        <Image
                          src={url}
                          alt={`${post.title} 이미지`}
                          width={600}
                          height={400}
                          preload={i === 0}
                          sizes="(max-width: 512px) calc(100vw - 32px), 480px"
                          className="w-full h-auto rounded-xl"
                        />
                      </figure>
                    ))}
                  </>
                )}
              </div>

              {/* 좋아요 / 댓글 수 */}
              <div className="flex items-center gap-4 mt-3 pb-4 border-b border-bk-gray-200">
                <LikeButton likeCount={post.likeCount} />
                <div className="flex items-center gap-1 text-bk-gray-700" aria-label={`${b.comments} ${post.commentCount}`}>
                  <SmsIcon />
                  <span className="text-sm">{post.commentCount}</span>
                </div>
              </div>
            </div>

            {/* 댓글 섹션 */}
            <section aria-label={b.comments} className="pt-2 pb-4">
              {comments.length === 0 ? (
                <p className="text-center text-base text-bk-gray-500 py-10">{b.noComments}</p>
              ) : (
                <div>
                  {comments.map((comment) => (
                    <CommentItemWeb key={comment.id} comment={comment} postAuthorId={post.userId} locale={locale} />
                  ))}
                </div>
              )}
            </section>
          </article>

          {/* 앱에서 댓글 달기 CTA */}
          <div className="mx-4 mb-8 p-4 rounded-2xl bg-linear-to-tr from-bk-green-50 to-bk-green-100 border border-bk-green-200">
            <p className="text-sm font-semibold text-bk-gray-900 mb-1">{b.replyInApp}</p>
            <p className="text-xs text-bk-gray-700 mb-3">{b.appPrompt}</p>
            <div className="flex gap-2">
              <a href="https://apps.apple.com/kr/app/%EB%B9%99%ED%82%B7-bingket/id6761634987" target="_blank" rel="noopener noreferrer"
                className="flex-1 h-9 rounded-lg bg-bk-white border border-bk-gray-300 text-bk-gray-800 text-xs font-medium flex items-center justify-center gap-1.5 hover:border-bk-gray-400 transition-colors">
                <img src="/images/apple_logo.png" alt="" width={14} height={14} className="pb-0.5"/>
                {t.appStore}
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.day.bingket.app" target="_blank" rel="noopener noreferrer"
                className="flex-1 h-9 rounded-lg bg-bk-white border border-bk-gray-300 text-bk-gray-800 text-xs font-medium flex items-center justify-center gap-1.5 hover:border-bk-gray-400 transition-colors">
                <img src="/images/google_logo.svg" alt="" width={14} height={14}/>
                {t.playStore}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
