import phongPortraitImg from '../assets/images/phong_portrait_1797046782150.jpg';
import tuTienConceptImg from '../assets/images/tu_tien_25d_concept_1797046784665.jpg';

const publicAsset = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export type ProjectCategory = 'all' | 'game' | 'photography';

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  metaTags: string[];
  year: string;
  featured?: boolean;
  linkUrl: string;
  linkLabel: string;
  secondaryLinkUrl?: string;
  secondaryLinkLabel?: string;
  iconSrc: string;
  screenshots: ProjectScreenshot[];
  shortDescription: string;
  storyContext: string;
  designPhilosophy: string;
  highlights: string[];
  stackNote: string;
}

export interface CorePillar {
  index: string;
  title: string;
  description: string;
}

export interface CraftStep {
  id: string;
  stepNumber: string;
  shortTitle: string;
  headline: string;
  summary: string;
  principle: string;
  handwrittenNote: string;
  tools: string[];
}

export interface IncubatingProject {
  id: string;
  title: string;
  stage: string;
  summary: string;
  studioNotes: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface ChannelLink {
  id: string;
  platform: string;
  handle: string;
  description: string;
  href: string;
  isEmail?: boolean;
}

export const HERO_PORTRAIT = {
  src: phongPortraitImg,
  alt: 'Chân dung Nguyễn Thanh Phong tại bàn làm việc tràn ngập ánh sáng tự nhiên cùng máy ảnh phim và tách cà phê buổi sáng',
};

export const CORE_PILLARS: CorePillar[] = [
  {
    index: '01',
    title: 'Không quảng cáo, không làm phiền',
    description:
      'Giữ không gian trải nghiệm liền mạch, yên tĩnh và tôn trọng trọn vẹn sự tập trung của người dùng.',
  },
  {
    index: '02',
    title: 'Riêng tư ngay trên thiết bị',
    description:
      'Mọi thao tác xử lý ảnh và dữ liệu cá nhân đều chạy cục bộ trên iPhone — không theo dõi, không thu thập.',
  },
  {
    index: '03',
    title: 'Chế tác độc lập, giàu cảm xúc',
    description:
      'Tự tay chăm chút từ mỹ thuật, ánh sáng đến từng vi tương tác để mỗi sản phẩm mang một chất riêng khó lẫn.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'goc-pho-viet',
    indexLabel: '01',
    title: 'Góc Phố Việt',
    subtitle: 'Game mô phỏng xe cà phê đường phố',
    category: 'game',
    metaTags: ['iOS Game', 'Cozy Sim'],
    year: '2025',
    linkUrl: 'https://apps.apple.com/app/id6819031562',
    linkLabel: 'Tải trên App Store',
    iconSrc: publicAsset('assets/appstore/gocphoviet_icon.jpg'),
    screenshots: [
      {
        src: publicAsset('assets/appstore/gocphoviet_1.jpg'),
        caption: 'Phố Hiên Nhà rộn ràng nắng sáng bên xe cà phê góc phố',
      },
      {
        src: publicAsset('assets/appstore/gocphoviet_2.jpg'),
        caption: 'Tự tay pha chế cà phê phin, bạc xỉu và trà trái cây thuần Việt',
      },
      {
        src: publicAsset('assets/appstore/gocphoviet_3.jpg'),
        caption: 'Nhịp phố dịu êm chuyển sắc theo thời tiết và thời gian ngày đêm',
      },
    ],
    shortDescription:
      'Bắt đầu từ chiếc xe cà phê nhỏ trên đường Hiên Nhà: tự tay pha từng ly cà phê sữa, bạc xỉu, trò chuyện cùng hàng xóm và chậm rãi vun vén góc quán ấm áp của riêng bạn.',
    storyContext:
      'Bắt nguồn từ mong muốn lưu giữ cảm giác thân quen của những buổi sáng vỉa hè Việt Nam, Góc Phố Việt mang đến nhịp sống chậm rãi giữa phố xá có nắng, có mưa và những câu chuyện đời thường gần gũi.',
    designPhilosophy:
      'Lối chơi một tay nhẹ nhàng, hoàn toàn không quảng cáo, không mua hàng trong ứng dụng và không thu thập dữ liệu cá nhân — chỉ đơn giản là một góc nhỏ để bạn nghỉ ngơi sau giờ làm.',
    highlights: [
      'Tự tay pha chế cà phê sữa, bạc xỉu, trà tắc, trà đào cùng hệ thống nâng cấp & trang trí quán',
      'Hiệu ứng thời tiết, chu kỳ ngày đêm và tương tác cốt truyện cùng cư dân phố Hiên Nhà',
      'Không quảng cáo, không IAP, không cần tài khoản — hỗ trợ Tiếng Việt & Tiếng Anh',
    ],
    stackNote: 'iOS App Store · Cozy Simulation · 100% Ad-Free',
  },
  {
    id: 'vibe-camera',
    indexLabel: '02',
    title: 'Vibe Camera',
    subtitle: 'Ứng dụng nhiếp ảnh màu phim hoài niệm',
    category: 'photography',
    metaTags: ['iOS App', 'Film Emulation'],
    year: '2025—2026',
    featured: true,
    linkUrl: 'https://ngthanhphonglife-dotcom.github.io/vibe-camera-site',
    linkLabel: 'Trang giới thiệu Vibe Camera',
    secondaryLinkUrl: 'https://apps.apple.com/app/id6838788968',
    secondaryLinkLabel: 'Xem trên App Store',
    iconSrc: publicAsset('assets/appstore/vibecamera_icon.jpg'),
    screenshots: [
      {
        src: publicAsset('assets/appstore/vibecamera_1.jpg'),
        caption: 'Chọn chiếc máy ảnh phim yêu thích và nhận chất màu đặc trưng của riêng máy đó',
      },
      {
        src: publicAsset('assets/appstore/vibecamera_2.jpg'),
        caption: 'Tinh chỉnh màu phim, hạt film grain, ánh sáng và khung ảnh ngay trên iPhone',
      },
      {
        src: publicAsset('assets/appstore/vibecamera_3.jpg'),
        caption: 'Điều khiển thủ công mượt mà với màn trập, khẩu iris và hỗ trợ nhập .cube LUT',
      },
    ],
    shortDescription:
      'Biến iPhone thành chiếc máy ảnh phim cơ tinh gọn: hơn 20 máy ảnh phim ảo với bảng màu riêng, tiếng màn trập & khẩu iris chân thực cùng bộ chỉnh ảnh tinh tế chạy hoàn toàn trên máy.',
    storyContext:
      'Thay vì làm người chụp rối mắt bởi hàng chục bộ lọc phức tạp, Vibe Camera trả lại cảm giác chọn một cuộn phim đúng tâm trạng, nhấn màn trập và nhìn bức ảnh dần hiện màu tự nhiên.',
    designPhilosophy:
      'Tập trung vào chiều sâu ánh sáng, chuyển sắc vùng sáng dịu mắt và sự riêng tư tuyệt đối: không tải ảnh lên máy chủ, không quảng cáo và không theo dõi người dùng.',
    highlights: [
      'Hơn 20 máy ảnh phim ảo, điều khiển thủ công phơi sáng, màn trập, lấy nét và cân bằng trắng',
      'Hỗ trợ nhập .cube LUT cá nhân, chèn dấu ngày tháng, chữ và khung ảnh chuẩn chất phim',
      'Xử lý 100% trên iPhone, không quảng cáo, không thuê bao định kỳ',
    ],
    stackNote: 'SwiftUI · Metal Shaders · On-Device Film Pipeline',
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    id: 'observe',
    stepNumber: '01',
    shortTitle: 'Lắng nghe đời sống',
    headline: 'Bắt đầu từ những điều nhỏ bé nhưng thật gần gũi',
    summary:
      'Ý tưởng hiếm khi đến từ phòng họp. Chúng thường xuất hiện bên ly cà phê phin buổi sáng, trong ánh nắng cuối chiều qua khung cửa hay từ những khoảnh khắc đời thường dễ chạm cảm xúc.',
    principle: 'Chọn giải quyết một cảm xúc hoặc nhu cầu thật, thay vì chạy theo xu hướng ồn ào.',
    handwrittenNote: '“Sản phẩm tốt bắt đầu từ sự đồng cảm.”',
    tools: ['Ghi chép thực địa', 'Quan sát hành vi', 'Cảm hứng văn hóa Việt'],
  },
  {
    id: 'simplify',
    stepNumber: '02',
    shortTitle: 'Giữ sự tinh gọn',
    headline: 'Cắt bớt phần thừa để trải nghiệm được thở',
    summary:
      'Trước khi viết dòng code đầu tiên, tôi dành thời gian sắp xếp lại luồng tương tác sao cho tự nhiên nhất. Mở ứng dụng lên là hiểu ngay cần làm gì, không cần hướng dẫn dài dòng.',
    principle: 'Mỗi nút bấm, mỗi khoảng trắng đều phải có lý do rõ ràng để tồn tại.',
    handwrittenNote: '“Ít chi tiết hơn, nhưng từng chi tiết đều có ý nghĩa.”',
    tools: ['Thiết kế giao diện', 'Luồng tương tác iOS', 'Thử nghiệm nguyên mẫu'],
  },
  {
    id: 'craft',
    stepNumber: '03',
    shortTitle: 'Chăm chút cảm giác',
    headline: 'Tinh chỉnh ánh sáng, chuyển động và nhịp chạm',
    summary:
      'Từ độ chuyển màu dịu mắt của cuộn phim 35mm trong Vibe Camera đến nhịp pha chế chậm rãi trong Góc Phố Việt — mọi chi tiết nhỏ đều được kiểm tra trực tiếp trên thiết bị thật mỗi ngày.',
    principle: 'Sự khác biệt giữa một ứng dụng “dùng được” và “muốn mở lại” nằm ở cảm giác khi chạm.',
    handwrittenNote: '“Chậm một chút để mọi khung hình đều dễ chịu.”',
    tools: ['SwiftUI & Metal', 'Mỹ thuật 2.5D', 'Cân chỉnh màu phim'],
  },
  {
    id: 'share',
    stepNumber: '04',
    shortTitle: 'Đồng hành cùng người dùng',
    headline: 'Phát hành, lắng nghe và lớn lên qua từng bản cập nhật',
    summary:
      'Khi sản phẩm lên App Store cũng là lúc hành trình mới bắt đầu. Tôi đọc kỹ từng lời góp ý từ người chơi và người chụp ảnh để tiếp tục tinh chỉnh sản phẩm ngày một chỉn chu hơn.',
    principle: 'Lắng nghe phản hồi chân thành để mỗi phiên bản mới đều ấm áp và dễ dùng hơn.',
    handwrittenNote: '“Làm độc lập, nhưng luôn đồng hành cùng người dùng.”',
    tools: ['App Store Release', 'Phản hồi trực tiếp', 'Cập nhật bền bỉ'],
  },
];

export const INCUBATING_PROJECTS: IncubatingProject[] = [
  {
    id: 'game-25d-tu-tien',
    title: 'Dự án Game 2.5D Văn hóa & Tu tiên',
    stage: 'Đang dựng thế giới & nguyên mẫu lối chơi',
    summary:
      'Kết hợp kiến trúc cổ truyền, cảnh sắc núi non Việt Nam và nhịp tu luyện an nhiên trong không gian 2.5D giàu chiều sâu mỹ thuật.',
    studioNotes: [
      'Thiết kế bối cảnh theo bảng màu thủy mặc pha ánh vàng ấm, tạo cảm giác thư thái khi chơi lâu.',
      'Tập trung vào hành trình khám phá, chế tác và tương tác nhân vật mang chiều sâu kể chuyện.',
      'Kế thừa tinh thần độc lập từ Góc Phố Việt: gọn gàng, tôn trọng thời gian của người chơi.',
    ],
    imageSrc: tuTienConceptImg,
    imageAlt: 'Bản phác thảo bối cảnh sơn thủy cổ truyền của dự án Game 2.5D Văn hóa và Tu tiên',
  },
];

export const CHANNELS: ChannelLink[] = [
  {
    id: 'email',
    platform: 'Email',
    handle: 'ngthanhphong.life@gmail.com',
    description: 'Trao đổi hợp tác, góp ý sản phẩm hoặc đơn giản là gửi lời chào',
    href: 'mailto:ngthanhphong.life@gmail.com',
    isEmail: true,
  },
];

export const CONTACT_EMAIL = 'ngthanhphong.life@gmail.com';
