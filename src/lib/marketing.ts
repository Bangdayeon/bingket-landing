import type { Locale } from './i18n';

type Marketing = { todo: string; dreams: string; promise: string; features: [string, string][]; community: [string, string][] };
export const marketing: Record<Locale, Marketing> = {
  ko: { todo: '매일의 할 일도 빙고로 재미있게', dreams: '버킷리스트도 하나씩 이루어가요', promise: '빙킷과 함께 목표를 즐겁게 이루어보세요', features: [
    ['다양한 테마로 빙고판을 만들고', '제목, 목표 기간, 칸 개수를 정할 수 있어요.'],
    ['친구와 빙고를 공유하고', '서로의 점수를 보며 함께 도전해요.'],
    ['커뮤니티에서 일상을 나누고', '새로운 목표의 영감을 얻어요.'],
    ['친구와 1대1로 대결하고', '더 많은 빙고를 달성한 사람이 이겨요.'],
    ['목표를 달성하며 뱃지를 모으고', '나의 성장을 기록해요.'],
  ], community: [['함께 꿈꾸는 사람들', '다른 사람의 빙고에서 영감을 얻고 서로 응원해요.'], ['무엇부터 시작할지 막막할 때', '커뮤니티에서 새로운 빙고 아이디어를 찾아보세요.']] },
  en: { todo: 'Make everyday tasks more fun with bingo', dreams: 'Make your bucket list a reality', promise: 'Enjoy working toward your goals with Bingket', features: [
    ['Create a board with your favorite theme', 'Choose a title, goal period, and board size.'],
    ['Share your bingo with friends', 'Challenge each other and compare your scores.'],
    ['Share your journey in the community', 'Find inspiration for your next goal.'],
    ['Compete one-on-one with friends', 'The player who completes more bingo lines wins.'],
    ['Collect badges as you progress', 'Keep a record of your growth.'],
  ], community: [['Dream together', 'Find inspiration in other boards and cheer each other on.'], ['Not sure where to start?', 'Discover new bingo ideas in the community.']] },
  ja: { todo: '毎日のタスクもビンゴで楽しく', dreams: '夢を一つずつ叶えよう', promise: 'Bingketと一緒に目標を楽しく達成', features: [
    ['好きなテーマでビンゴを作ろう', 'タイトル、期間、マスの数を設定できます。'],
    ['友達とビンゴを共有', 'スコアを比べながら一緒に挑戦できます。'],
    ['コミュニティで日常を共有', '次の目標のヒントを見つけましょう。'],
    ['友達と1対1で対戦', 'より多くのビンゴを達成した人が勝ち。'],
    ['バッジを集めよう', '自分の成長を記録できます。'],
  ], community: [['一緒に夢を追う仲間', '他の人のビンゴから刺激を受け、応援し合えます。'], ['何から始めるか迷ったら', 'コミュニティでアイデアを探しましょう。']] },
  es: { todo: 'Haz tus tareas más divertidas con bingo', dreams: 'Cumple tus sueños uno a uno', promise: 'Disfruta de tus metas con Bingket', features: [
    ['Crea un tablero a tu gusto', 'Elige un título, un plazo y un tamaño.'],
    ['Comparte tu bingo con amigos', 'Compara resultados y afronta retos juntos.'],
    ['Comparte tu experiencia', 'Encuentra inspiración en la comunidad.'],
    ['Compite uno contra uno', 'Gana quien complete más líneas de bingo.'],
    ['Colecciona insignias', 'Guarda un registro de tu progreso.'],
  ], community: [['Sueña en compañía', 'Inspírate en otros tableros y anima a los demás.'], ['¿No sabes por dónde empezar?', 'Descubre ideas de bingo en la comunidad.']] },
  fr: { todo: 'Rendez vos tâches plus amusantes avec le bingo', dreams: 'Réalisez vos rêves un à un', promise: 'Avancez vers vos objectifs avec Bingket', features: [
    ['Créez une grille à votre image', 'Choisissez un titre, une durée et une taille.'],
    ['Partagez votre bingo avec vos amis', 'Comparez vos scores et relevez des défis ensemble.'],
    ['Partagez votre quotidien', 'Trouvez de nouvelles idées dans la communauté.'],
    ['Défiez vos amis en duel', 'La personne qui complète le plus de lignes gagne.'],
    ['Collectionnez les badges', 'Gardez une trace de vos progrès.'],
  ], community: [['Rêvez ensemble', 'Inspirez-vous des autres grilles et encouragez-vous.'], ['Vous ne savez pas par où commencer ?', 'Découvrez des idées de bingo dans la communauté.']] },
};

export const cardTitles: Record<Locale, { todo: string[]; dreams: string[] }> = {
  ko: { todo: ['공부', '옷장 정리', '자기계발', '운동', '미팅', '만들기'], dreams: ['요리하기', '고래 보기', '사랑하기', '피라미드 보기', '세계 여행'] },
  en: { todo: ['Study', 'Organize clothes', 'Personal growth', 'Exercise', 'Meetings', 'Create'], dreams: ['Cook', 'See whales', 'Find love', 'See the pyramids', 'Travel the world'] },
  ja: { todo: ['勉強', 'クローゼット整理', '自己啓発', '運動', 'ミーティング', 'ものづくり'], dreams: ['料理する', 'クジラを見る', '愛する', 'ピラミッドを見る', '世界を旅する'] },
  es: { todo: ['Estudiar', 'Ordenar el armario', 'Crecer', 'Hacer ejercicio', 'Reuniones', 'Crear'], dreams: ['Cocinar', 'Ver ballenas', 'Amar', 'Ver las pirámides', 'Viajar por el mundo'] },
  fr: { todo: ['Étudier', 'Ranger ses vêtements', 'Évoluer', 'Faire du sport', 'Réunions', 'Créer'], dreams: ['Cuisiner', 'Voir des baleines', 'Aimer', 'Voir les pyramides', 'Voyager'] },
};
