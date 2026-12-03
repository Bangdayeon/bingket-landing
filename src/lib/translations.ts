import type { Locale } from './i18n';

const messages = {
  ko: {
    makeBingo: '빙고 만들기', board: '게시판', tryIt: '체험해보기', appStore: '앱스토어 다운로드', playStore: '플레이스토어 다운로드',
    hero: '빙고로 이루는 버킷 리스트, 빙킷', heroDetail: '투두리스트·버킷리스트·자기계발 목표를 빙고로 채워가세요.',
    howTitle: '3단계로 시작하는 빙킷', howDetail: '지금 시작해도 5분이면 충분해요',
    howSteps: [
      ['무료 다운로드', 'App Store 또는 Google Play에서 빙킷을 무료로 설치하세요.'],
      ['나만의 빙고판 만들기', '테마와 크기를 고르고 각 칸에 목표를 적어보세요.'],
      ['채우고 나누기', '완료한 목표를 기록하고 친구와 커뮤니티에 공유하세요.'],
    ],
    communityTitle: '함께 도전하는 사람들을 만나보세요', communityDetail: '비슷한 목표를 향해가는 사람들이 모여 있어요', communityLink: '커뮤니티 둘러보기',
    cta: '같이 즐거운 도전을 시작해볼래요?', faqTitle: '자주 묻는 질문',
    faq: [
      ['빙킷은 어떤 앱인가요?', '목표를 빙고판으로 관리하며 친구와 함께 도전하는 무료 앱입니다.'],
      ['빙킷은 무료인가요?', '네, iOS와 Android에서 무료로 다운로드할 수 있습니다.'],
      ['커뮤니티에서 무엇을 할 수 있나요?', '목표 달성 과정을 글과 이미지로 공유하고 서로 응원할 수 있습니다.'],
      ['빙고판을 몇 개 만들 수 있나요?', '여러 개를 동시에 만들고 관리할 수 있습니다.'],
      ['일반 투두 앱과 어떻게 다른가요?', '빙고 달성, 친구 대결, 커뮤니티와 뱃지로 목표를 즐겁게 이어갑니다.'],
      ['어떻게 로그인하나요?', '구글, 카카오, 애플 또는 이메일로 로그인할 수 있습니다.'],
    ],
    todayBingo: '오늘의 빙고', todayDetail: '오늘 할 일을 담은 빙고를 만들어보세요.', selectCount: '빙고 칸 개수를 선택해주세요', selectTheme: '테마를 선택해주세요', writeTitle: '제목과 내용을 입력해주세요', fixedCount: '빙고 완성 후 칸 개수는 바꿀 수 없어요', editableTheme: '빙고 완성 후에도 수정할 수 있어요',
    loadingThemes: '테마를 불러오는 중...', failedThemes: '테마를 불러오지 못했어요.', create: '빙고 생성', save: '저장', edit: '편집', reset: '새로 만들기', cancel: '취소',
    search: '검색', retry: '다시 시도', back: '뒤로 가기', home: '메인으로', recentSearches: '최근 검색어',
    footerTagline: '빙고로 만드는 버킷리스트', about: '소개 페이지', instagram: '인스타그램', terms: '이용 약관', privacy: '개인정보처리방침', contact: '제휴/문의',
    metadataDescription: '빙고로 목표를 이루는 무료 앱. 빙고판을 만들고 친구와 함께 도전하세요.',
  },
  en: {
    makeBingo: 'Create a bingo', board: 'Community', tryIt: 'Try it', appStore: 'Download on the App Store', playStore: 'Get it on Google Play',
    hero: 'Turn your bucket list into bingo with Bingket', heroDetail: 'Make your to-do list, bucket list, and goals more fun with bingo.',
    howTitle: 'Get started in 3 steps', howDetail: 'It only takes five minutes',
    howSteps: [['Download for free', 'Get Bingket on the App Store or Google Play.'], ['Create your bingo board', 'Choose a theme and size, then add a goal to each square.'], ['Complete and share', 'Track your progress and share it with friends and the community.']],
    communityTitle: 'Meet people working toward their goals', communityDetail: 'Find others working toward similar goals', communityLink: 'Explore the community', cta: 'Ready to start a fun challenge?', faqTitle: 'Frequently asked questions',
    faq: [['What is Bingket?', 'Bingket is a free app for tracking goals with bingo boards and friends.'], ['Is Bingket free?', 'Yes. It is free to download on iOS and Android.'], ['What can I do in the community?', 'Share your progress with posts and photos, and encourage others.'], ['How many boards can I create?', 'You can create and manage multiple boards.'], ['How is this different from a to-do app?', 'Bingo, friend challenges, community, and badges make working toward goals fun.'], ['How can I sign in?', 'Sign in with Google, Kakao, Apple, or email.']],
    todayBingo: "Today's bingo", todayDetail: 'Create a bingo board for what you want to do today.', selectCount: 'Choose a board size', selectTheme: 'Choose a theme', writeTitle: 'Enter a title and goals', fixedCount: 'Board size cannot be changed after creation', editableTheme: 'You can edit this after creation', loadingThemes: 'Loading themes...', failedThemes: 'Could not load themes.', create: 'Create bingo', save: 'Save', edit: 'Edit', reset: 'Create a new board', cancel: 'Cancel', search: 'Search', retry: 'Try again', back: 'Go back', home: 'Home', recentSearches: 'Recent searches',
    footerTagline: 'A bucket list made with bingo', about: 'About', instagram: 'Instagram', terms: 'Terms of use', privacy: 'Privacy policy', contact: 'Partnerships / Contact', metadataDescription: 'A free app for reaching goals with bingo boards and friends.',
  },
  ja: {
    makeBingo: 'ビンゴを作る', board: 'コミュニティ', tryIt: '試してみる', appStore: 'App Storeでダウンロード', playStore: 'Google Playでダウンロード', hero: 'ビンゴで叶えるバケットリスト、Bingket', heroDetail: 'やることリストや目標をビンゴで楽しく達成しましょう。', howTitle: '3ステップで始めよう', howDetail: '5分で始められます', howSteps: [['無料でダウンロード', 'App StoreまたはGoogle Playからインストール。'], ['ビンゴを作る', 'テーマとサイズを選び、各マスに目標を入力。'], ['達成して共有', '進捗を記録し、友達やコミュニティに共有。']], communityTitle: '一緒に挑戦する仲間に出会おう', communityDetail: '同じ目標を持つ人たちが集まっています', communityLink: 'コミュニティを見る', cta: '楽しい挑戦を始めませんか？', faqTitle: 'よくある質問', faq: [['Bingketとは？', 'ビンゴで目標を管理し、友達と挑戦できる無料アプリです。'], ['無料ですか？', 'はい。iOSとAndroidで無料で利用できます。'], ['コミュニティでは何ができますか？', '目標への進捗を投稿して、互いに応援できます。'], ['何枚のビンゴを作れますか？', '複数のビンゴを作成・管理できます。'], ['普通のToDoアプリとの違いは？', 'ビンゴ、友達との対戦、コミュニティ、バッジが楽しさを加えます。'], ['ログイン方法は？', 'Google、Kakao、Apple、メールでログインできます。']], todayBingo: '今日のビンゴ', todayDetail: '今日やることをビンゴにしましょう。', selectCount: 'マスの数を選択', selectTheme: 'テーマを選択', writeTitle: 'タイトルと内容を入力', fixedCount: '完成後はマスの数を変更できません', editableTheme: '完成後も編集できます', loadingThemes: 'テーマを読み込み中...', failedThemes: 'テーマを読み込めませんでした。', create: 'ビンゴを作成', save: '保存', edit: '編集', reset: '新しく作る', cancel: 'キャンセル', search: '検索', retry: '再試行', back: '戻る', home: 'ホーム', recentSearches: '最近の検索', footerTagline: 'ビンゴで作るバケットリスト', about: '紹介', instagram: 'Instagram', terms: '利用規約', privacy: 'プライバシーポリシー', contact: '提携・お問い合わせ', metadataDescription: 'ビンゴで目標を達成する無料アプリ。',
  },
  es: {
    makeBingo: 'Crear bingo', board: 'Comunidad', tryIt: 'Pruébalo', appStore: 'Descargar en App Store', playStore: 'Descargar en Google Play', hero: 'Cumple tus metas con bingo y Bingket', heroDetail: 'Convierte tus tareas, sueños y metas en un bingo divertido.', howTitle: 'Empieza en 3 pasos', howDetail: 'Solo necesitas cinco minutos', howSteps: [['Descarga gratis', 'Instala Bingket desde App Store o Google Play.'], ['Crea tu tablero', 'Elige un tema y tamaño, y escribe una meta en cada casilla.'], ['Completa y comparte', 'Registra tus avances y compártelos con amigos.']], communityTitle: 'Conoce a quienes comparten tus metas', communityDetail: 'Encuentra personas con objetivos similares', communityLink: 'Explorar la comunidad', cta: '¿Empezamos un reto divertido?', faqTitle: 'Preguntas frecuentes', faq: [['¿Qué es Bingket?', 'Una aplicación gratuita para gestionar metas con tableros de bingo.'], ['¿Es gratis?', 'Sí, está disponible gratis para iOS y Android.'], ['¿Qué puedo hacer en la comunidad?', 'Compartir avances y animar a otras personas.'], ['¿Cuántos tableros puedo crear?', 'Puedes crear y gestionar varios tableros.'], ['¿En qué se diferencia de una lista de tareas?', 'El bingo, los retos, la comunidad y las insignias hacen más divertidas tus metas.'], ['¿Cómo inicio sesión?', 'Con Google, Kakao, Apple o correo electrónico.']], todayBingo: 'Bingo de hoy', todayDetail: 'Crea un bingo con las tareas de hoy.', selectCount: 'Elige el tamaño', selectTheme: 'Elige un tema', writeTitle: 'Escribe un título y tus metas', fixedCount: 'No podrás cambiar el tamaño después', editableTheme: 'Podrás editarlo después', loadingThemes: 'Cargando temas...', failedThemes: 'No se pudieron cargar los temas.', create: 'Crear bingo', save: 'Guardar', edit: 'Editar', reset: 'Crear otro', cancel: 'Cancelar', search: 'Buscar', retry: 'Reintentar', back: 'Volver', home: 'Inicio', recentSearches: 'Búsquedas recientes', footerTagline: 'Una lista de sueños en forma de bingo', about: 'Acerca de', instagram: 'Instagram', terms: 'Condiciones de uso', privacy: 'Privacidad', contact: 'Colaboraciones / Contacto', metadataDescription: 'Una app gratuita para alcanzar metas con tableros de bingo.',
  },
  fr: {
    makeBingo: 'Créer un bingo', board: 'Communauté', tryIt: 'Essayer', appStore: "Télécharger sur l’App Store", playStore: 'Télécharger sur Google Play', hero: 'Réalisez vos rêves avec Bingket', heroDetail: 'Transformez vos tâches et vos objectifs en bingo amusant.', howTitle: 'Commencez en 3 étapes', howDetail: 'Cinq minutes suffisent', howSteps: [['Téléchargez gratuitement', "Installez Bingket depuis l’App Store ou Google Play."], ['Créez votre grille', 'Choisissez un thème et une taille, puis ajoutez un objectif par case.'], ['Complétez et partagez', 'Suivez vos progrès et partagez-les avec vos amis.']], communityTitle: 'Rencontrez des personnes motivées', communityDetail: 'Retrouvez des personnes aux objectifs similaires', communityLink: 'Explorer la communauté', cta: 'Prêt à relever un défi amusant ?', faqTitle: 'Questions fréquentes', faq: [['Qu’est-ce que Bingket ?', 'Une application gratuite pour suivre ses objectifs avec des grilles de bingo.'], ['Bingket est-il gratuit ?', 'Oui, sur iOS et Android.'], ['Que faire dans la communauté ?', 'Partager vos progrès et encourager les autres.'], ['Combien de grilles puis-je créer ?', 'Vous pouvez créer et gérer plusieurs grilles.'], ['Quelle différence avec une liste de tâches ?', 'Le bingo, les défis, la communauté et les badges rendent les objectifs plus motivants.'], ['Comment me connecter ?', 'Avec Google, Kakao, Apple ou une adresse e-mail.']], todayBingo: 'Bingo du jour', todayDetail: 'Créez une grille avec vos tâches du jour.', selectCount: 'Choisissez une taille', selectTheme: 'Choisissez un thème', writeTitle: 'Saisissez un titre et vos objectifs', fixedCount: 'La taille ne peut plus être changée après création', editableTheme: 'Vous pourrez modifier ceci après création', loadingThemes: 'Chargement des thèmes...', failedThemes: 'Impossible de charger les thèmes.', create: 'Créer le bingo', save: 'Enregistrer', edit: 'Modifier', reset: 'Créer une nouvelle grille', cancel: 'Annuler', search: 'Rechercher', retry: 'Réessayer', back: 'Retour', home: 'Accueil', recentSearches: 'Recherches récentes', footerTagline: 'Vos rêves sous forme de bingo', about: 'À propos', instagram: 'Instagram', terms: "Conditions d’utilisation", privacy: 'Confidentialité', contact: 'Partenariats / Contact', metadataDescription: 'Une application gratuite pour atteindre vos objectifs avec des grilles de bingo.',
  },
} as const;

export const getMessages = (locale: Locale) => messages[locale];
export type Messages = (typeof messages)[Locale];
