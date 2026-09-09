/**
 * 빙킷 앱의 ProfileAvatar + AnonymousProfile을 웹으로 옮긴 것.
 *
 * users.avatar_url은 세 가지 형태다: 외부 URL / 'default:#RRGGBB' / null.
 * 'default:'는 앱이 DB에 저장하는 값이라 이미지 주소가 아니다. 그대로 <img src>에
 * 넘기면 깨지므로 여기서 색으로 해석해 마스코트를 칠한다.
 */

// users.avatar_url에 저장되는 값이라 절대 바꾸면 안 된다 (앱 FIXED.avatar).
const AVATAR_COLORS = ['#F79A6E', '#54DBED', '#6ADE50', '#EC5858', '#C0B0F5', '#F5E060'];
const NEUTRAL = '#D2D6D6';
const DEFAULT_AVATAR_PREFIX = 'default:';

function colorFromSeed(seed: string): string {
  const hash = seed.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/**
 * 앱 assets/default_profiles/profile_lg.svg.
 * 원본은 <mask>로 원 밖을 잘라내지만, 아바타가 한 화면에 여러 개 뜨면 id가 겹친다.
 * 마스크 대신 래퍼의 overflow-hidden으로 같은 결과를 낸다.
 */
function MascotProfile({ color, size }: { color: string; size: number }) {
  return (
    <span
      className="block rounded-full overflow-hidden shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 101 101" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="99.9996" height="99.9998" rx="49.9998" fill={color} stroke="#D2D6D6" />
        <rect x="13.1224" y="22" width="22.7295" height="54.5509" rx="11.3648" fill="white" />
        <rect x="25.2448" y="88.6719" width="22.7295" height="54.5508" rx="11.3648" transform="rotate(-90 25.2448 88.6719)" fill="white" />
        <path d="M1 32.6074H29.1885C51.2799 32.6074 69.1885 50.516 69.1885 72.6074V100.796H49C22.4904 100.796 1 79.3057 1 52.7961V32.6074Z" fill="white" />
        <rect width="9.09181" height="6.35281" rx="3.17641" transform="matrix(0.707106 0.707107 -0.707106 0.707107 25.1916 52.3057)" fill="#000000" />
        <rect width="9.09181" height="6.35281" rx="3.17641" transform="matrix(0.707106 0.707107 -0.707106 0.707107 45.8093 72.9243)" fill="#000000" />
        <rect x="0.5" y="0.5" width="99.9996" height="99.9998" rx="49.9998" stroke="#D2D6D6" />
      </svg>
    </span>
  );
}

interface AvatarProps {
  avatarUrl?: string | null;
  author: string;
  size?: number;
  /** 익명일 때 색을 정하는 시드. 게시글은 post.id, 댓글은 userId (앱과 동일) */
  seed?: string;
}

export function Avatar({ avatarUrl, author, size = 40, seed }: AvatarProps) {
  // 익명이거나 프로필이 없으면 마스코트. 시드가 없으면 회색 고정.
  if (!avatarUrl) {
    return <MascotProfile color={seed ? colorFromSeed(seed) : NEUTRAL} size={size} />;
  }

  if (avatarUrl.startsWith(DEFAULT_AVATAR_PREFIX)) {
    return <MascotProfile color={avatarUrl.slice(DEFAULT_AVATAR_PREFIX.length)} size={size} />;
  }

  /* 카카오 CDN 등 next.config remotePatterns에 없는 호스트가 올 수 있어
     next/image 대신 <img>를 쓴다. 40px짜리라 최적화 이득도 거의 없다. */
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={avatarUrl}
      alt={author}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className="rounded-full object-cover shrink-0"
      style={{ width: size, height: size }}
    />
  );
}
