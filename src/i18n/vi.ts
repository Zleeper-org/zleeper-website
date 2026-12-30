import type { HomeCopy } from '../home/copy';
import type { SiteCopy } from './en';
import type { TranslationExtra } from './extras';

export const home: HomeCopy = {
  hero: {
    tag: 'Channel manager + quản lý lễ tân',
    s1: 'Đặt phòng từ',
    s2: 'hơn 300 kênh?',
    s3: 'Một lịch duy nhất',
    s4: 'giữ tất cả đồng bộ.',
    sub: 'Zleeper kết nối cơ sở của bạn với Booking.com, Agoda, Airbnb, Expedia, Traveloka và hàng trăm kênh khác. Có đặt phòng trên một kênh, mọi kênh còn lại tự cập nhật chỉ trong vài giây.',
    trial: 'Bắt đầu miễn phí',
    demo: 'Xem demo trực tiếp',
    noCard: 'Không cần thẻ tín dụng · Cài đặt dưới 10 phút',
    hubTitle: 'Lịch Zleeper',
    live: 'Trực tiếp',
    newRes: 'Đặt phòng mới',
    synced: 'Đã gửi tình trạng phòng tới {n} kênh',
    tapHint: 'Bấm vào một kênh để gửi đặt phòng thử',
    rooms: ['Deluxe', 'Superior', 'Gia đình', 'Villa'],
    nights: '{n} đêm',
    night: '1 đêm',
    oneLess: '−1 phòng',
    ok: 'đã đồng bộ',
    proof: ['Hơn 2.500 cơ sở', '4,9/5 trên Capterra & G2', 'Cài đặt & chuyển dữ liệu miễn phí'],
  },
  ticker: 'Đã kết nối với',
  features: {
    k1: 'Việc lễ tân,',
    k2: 'để Zleeper lo.',
    sub: 'Giá phòng, đặt phòng, bán trực tiếp và báo cáo ở cùng một nơi. Hãy thử ngay tại đây.',
    rate: {
      tag: 'Quản lý giá',
      title: 'Đổi giá một lần là xong',
      desc: 'Đặt giá gốc, Zleeper gửi đúng giá tới từng kênh, kèm mức cộng thêm riêng cho mỗi kênh.',
      base: 'Giá gốc',
      direct: 'Website của bạn',
      tonight: 'mỗi đêm',
    },
    cal: {
      tag: 'Lễ tân',
      title: 'Mọi đặt phòng, một lịch',
      desc: 'Khách vãng lai, khách OTA và khách đặt trực tiếp nằm cạnh nhau. Bấm vào đêm trống để thêm khách vãng lai, bấm vào khách để nhận phòng.',
      walkIn: 'Vãng lai',
      inHouse: 'Đang ở',
      arriving: 'Sắp đến',
      days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    },
    direct: {
      tag: 'Booking engine',
      title: 'Giữ lại tiền hoa hồng',
      desc: 'Khách đặt trên website của bạn sẽ trả tiền trực tiếp cho bạn. Không mất 15–20% cho OTA.',
      nights: 'Số đêm',
      rate: 'Giá mỗi đêm',
      viaOta: 'Qua OTA (18%)',
      viaDirect: 'Trên website của bạn',
      keep: 'Bạn giữ thêm {x}',
    },
    reports: {
      tag: 'Báo cáo',
      title: 'Biết kênh nào mang lại nhiều nhất',
      desc: 'Doanh thu, số đêm phòng và giá trung bình của từng kênh, cập nhật liên tục.',
      tabs: ['Doanh thu', 'Đêm phòng', 'Giá TB'],
    },
  },
  night: {
    k1: 'Zleeper trực',
    k2: 'ca đêm thay bạn.',
    sub: 'Đặt phòng không dừng lúc 6 giờ chiều. Khi bạn ngủ, Zleeper nhận đặt phòng, đóng phòng trên mọi kênh khác và chuẩn bị sẵn danh sách khách trước bữa sáng.',
    drag: 'Kéo để đi qua đêm',
    events: [
      { t: '22:40', ch: 'Agoda', text: 'Đặt phòng · Deluxe, 2 đêm', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: 'Hủy phòng · đã mở lại phòng trên 9 kênh', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: 'Đặt phòng · Villa, 4 đêm', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: 'Đổi ngày · chuyển sang thứ Sáu', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: 'Đặt phòng · Superior, 1 đêm', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: 'Đã gửi báo cáo sáng · 3 khách đến, 2 khách đi', kind: 'report' },
    ],
    asleep: 'Bạn: đang ngủ',
    awake: 'Bạn: chào buổi sáng ☀️',
    stats: ['0 đặt phòng trùng', '9 kênh được cập nhật', '0 lần mở extranet'],
  },
  metro: {
    k1: 'Hơn 300 kênh,',
    k2: 'một kết nối.',
    sub: 'OTA, đại lý bán buôn, kênh so sánh giá và GDS, tất cả trên cùng một tuyến. Kết nối một lần, Zleeper giữ mọi kênh luôn cập nhật.',
    lines: {
      ota: 'OTA',
      vr: 'Cho thuê nghỉ dưỡng',
      whole: 'Bán buôn & bedbank',
      meta: 'So sánh giá',
      gds: 'GDS & doanh nghiệp',
    },
    all: 'Tất cả tuyến',
    searchTitle: 'Kênh của bạn đã được kết nối chưa?',
    searchPh: 'Nhập tên kênh, ví dụ Traveloka',
    found: 'Đã kết nối',
    notFound: 'Chưa có trong danh sách? Chúng tôi thêm kết nối mới mỗi tháng. Hãy cho chúng tôi biết bạn cần kênh nào.',
    ask: 'Hỏi về một kênh',
    browse: 'Xem tất cả kênh',
    hide: 'Ẩn danh sách',
    hub: 'Zleeper',
  },
  zleepi: {
    "hi": "Xin chào! Mình là Zleepi 👋",
    "tag": "Trợ lý AI",
    "k1": "Làm quen với Zleepi,",
    "k2": "trợ lý AI của bạn.",
    "sub": "Zleepi có sẵn trong Zleeper CRS. Hỏi bằng lời và ngôn ngữ của bạn: Zleepi chỉ cách làm, làm thay bạn và tìm cách lấp đầy thêm phòng. Zleepi luôn hỏi bạn trước khi thay đổi bất cứ điều gì.",
    "modes": [
      {
        "title": "Chỉ tôi cách làm",
        "text": "Giải đáp rõ ràng về mọi màn hình, từ gói giá đến ánh xạ phòng."
      },
      {
        "title": "Làm giúp tôi",
        "text": "Đặt giá đặc biệt, dừng bán, khóa phòng, thiết lập phòng và giá ngay trong khung chat."
      },
      {
        "title": "Gợi ý cho tôi",
        "text": "Phát hiện những đêm vắng sắp tới và gợi ý cách lấp đầy."
      }
    ],
    "langs": "Trò chuyện bằng 10 ngôn ngữ",
    "chat": {
      "status": "Trực tuyến",
      "you1": "Đặt giá đặc biệt cho đêm Giáng sinh cho phòng Deluxe",
      "z1": "Đây là thay đổi. Tôi lưu nhé?",
      "cardTitle": "Giá tùy chỉnh",
      "cardPlan": "Deluxe · Room Only · 24/12",
      "cardNote": "mỗi đêm",
      "from": "$85",
      "to": "$110",
      "confirm": "Lưu",
      "saved": "Đã lưu. Đã cập nhật trên các kênh đã kết nối.",
      "you2": "Ai đến vào ngày mai?",
      "z2": "Ngày mai có 3 khách đến: Sari (Deluxe, 2 đêm), Tom & Emma (Villa, 4 đêm), Kenji (Superior, 1 đêm)."
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "Để Zleepi vận hành chỗ nghỉ, còn bạn tập trung vào khách.",
      "text": "Bật những việc bạn muốn giao cho Zleepi. Zleepi làm việc suốt ngày đêm trong giới hạn bạn đặt và cho bạn thấy mọi thay đổi.",
      "live": "Đang chạy",
      "soon": "Sắp ra mắt",
      "sp": {
        "name": "Định giá thông minh",
        "text": "Tăng giảm giá phòng theo nhu cầu, tốc độ đặt phòng, công suất và thị trường để mỗi đêm mang lại doanh thu cao nhất."
      },
      "limits": {
        "bottom": "Thấp nhất",
        "base": "Cơ bản",
        "max": "Tối đa"
      },
      "safe": [
        "Không bao giờ thấp hơn giá thấp nhất hay cao hơn giá tối đa của bạn",
        "Kiểm tra ba lần mỗi ngày và mỗi khi có đặt phòng mới",
        "Giữ nguyên giá bạn tự đặt và lệnh dừng bán",
        "Tạm dừng hoặc tắt bất cứ lúc nào"
      ],
      "nextTitle": "Sắp có trên Autopilot",
      "next": [
        {
          "name": "Giao tiếp với khách",
          "text": "Trả lời tin nhắn của khách và gửi thông tin nhận phòng."
        },
        {
          "name": "Trợ lý bán thêm",
          "text": "Đề xuất nâng hạng phòng, nhận phòng sớm và trả phòng muộn."
        },
        {
          "name": "Khôi phục hủy phòng",
          "text": "Bán lại nhanh những đêm bị hủy với giá phù hợp."
        },
        {
          "name": "Tối ưu kênh",
          "text": "Đưa phòng lên kênh mang lại lợi nhuận cao nhất sau hoa hồng."
        }
      ]
    },
    "cta": "Dùng thử Zleepi miễn phí"
  },
  audience: {
    k1: 'Zleeper',
    k2: 'dành cho ai?',
    sub: 'Cùng một hệ thống, được thiết lập theo cách cơ sở của bạn vận hành.',
    items: [
      {
        title: 'Khách sạn',
        desc: 'Loại phòng, gói giá và lịch lễ tân cho 10 đến 500 phòng.',
        perks: ['Giá đoàn & doanh nghiệp', 'Trạng thái buồng phòng', 'Báo cáo kiểm toán đêm'],
      },
      {
        title: 'Nhà nghỉ & homestay',
        desc: 'Quản lý mọi kênh ngay trên điện thoại, không cần người IT.',
        perks: ['Cài đặt trong 10 phút', 'Giao diện hằng ngày đơn giản', 'Thông tin khách sẵn để gửi WhatsApp'],
      },
      {
        title: 'Villa & nhà cho thuê',
        desc: 'Airbnb, Vrbo và OTA luôn đồng bộ, dù bạn có một căn hay năm mươi căn.',
        perks: ['Giá theo từng căn', 'Quy định số đêm tối thiểu', 'Báo cáo cho chủ nhà'],
      },
      {
        title: 'Chuỗi khách sạn',
        desc: 'Mọi cơ sở trong một lần đăng nhập, có báo cáo cho cả chuỗi.',
        perks: ['Xem nhiều cơ sở', 'Phân quyền người dùng', 'Báo cáo toàn chuỗi'],
      },
    ],
    cta: 'Bắt đầu miễn phí',
  },
};

export const site: SiteCopy = {
  header: {
    blog: 'Blog & Kiến thức',
    language: 'Ngôn ngữ',
    menu: 'Mở menu',
    guides: '{n} bài hướng dẫn',
  },
  lang: {
    title: 'Chọn ngôn ngữ',
    detected: 'Phát hiện:',
  },
  pricing: {
    perRoom: 'phòng',
    perUnit: 'căn',
    unitOne: '{n} phòng / căn',
    unitMany: '{n} phòng / căn',
  },
  blog: {
    badge: 'Kiến thức & hướng dẫn phân phối phòng',
    lead: 'Làm chủ channel manager',
    pop: '& PMS khách sạn',
    sub: 'Hướng dẫn chi tiết, so sánh công nghệ, cách vận hành và chiến lược doanh thu cho chủ khách sạn ở Úc, Đông Nam Á và khắp thế giới.',
    all: 'Xem tất cả bài hướng dẫn ({n})',
    read: 'Đọc bài',
    minRead: '{n} phút đọc',
    articles: [
      {
        label: '★ Bài mới nhất',
        title: 'Nên đăng phòng ở đâu? Đăng ký 5 OTA hàng đầu ở Đông Nam Á & Úc',
        desc: 'Link đăng ký trực tiếp, số liệu thị phần và mẹo tự động hóa cho Booking.com, Agoda, Airbnb, Traveloka và Tiket.com.',
        chip: 'Hướng dẫn 5 OTA',
      },
      {
        label: 'Công nghệ',
        title: 'Channel manager và PMS khác nhau thế nào?',
        desc: 'PMS lo vận hành bên trong, channel manager lo bán phòng ra bên ngoài. Xem cách Zleeper kết hợp cả hai.',
        chip: 'PMS + Channel Manager',
      },
      {
        label: 'Chiến lược',
        title: 'Lợi ích khi dùng channel manager cho khách sạn',
        desc: '16 lợi ích chính: giảm overbooking, tiết kiệm hơn 60 giờ mỗi tháng, quản lý hơn 300 OTA và tăng doanh thu.',
        chip: '16 lợi ích chính',
      },
      {
        label: 'Cách hoạt động',
        title: 'Channel manager khách sạn hoạt động thế nào?',
        desc: 'Từng bước: channel manager kết nối PMS với OTA, gom tồn phòng về một chỗ và chặn đặt phòng trùng.',
        chip: 'Đồng bộ 2 chiều',
      },
      {
        label: 'Kiến thức nền',
        title: 'Channel manager khách sạn là gì?',
        desc: 'Hiểu sự khác nhau giữa PMS, channel manager và booking engine, cách đồng bộ 2 chiều và những điều cần kiểm tra khi chọn.',
        chip: 'PMS vs CM vs Engine',
      },
    ],
  },
  demo: {
    tag: '👋 Demo 30 phút',
    types: ['Khách sạn boutique', 'Nhà cho thuê', 'Homestay / B&B', 'Khách sạn lớn'],
    openEmail: 'Mở ứng dụng email',
    another: 'Gửi yêu cầu khác',
    phName: 'Nguyễn Văn An',
    phEmail: 'vd: an@khachsan.com',
    phLocation: 'vd: Đà Nẵng, Việt Nam',
    error: 'Chưa gửi được yêu cầu của bạn. Vui lòng thử lại hoặc gửi email đến sales@zleeperglobal.com.',
    errorTooMany: 'Quá nhiều yêu cầu. Vui lòng thử lại sau vài phút.',
  },
  footer: {
    connectivities: 'Kết nối OTA & kênh bán',
    modules: ['Channel Manager', 'Lễ tân (PMS)', 'Phân tích kinh doanh', 'Booking Engine'],
    blogHub: 'Blog & Kiến thức ({n} bài)',
    privacy: 'Chính sách bảo mật',
    terms: "Điều khoản dịch vụ",
    articles: [
      '★ Đăng ký 5 OTA hàng đầu (Đông Nam Á & Úc)',
      'Channel Manager và PMS',
      'Lợi ích của channel manager',
      'Channel manager hoạt động thế nào',
      'Channel manager là gì?',
      '10 lý do chọn Zleeper',
    ],
  },
  join: {
    back: 'Về trang chủ',
    h1a: 'Tạo tài khoản',
    h1b: 'Miễn phí để bắt đầu',
    intro: 'Channel manager và lễ tân trong cùng một nơi. Đăng ký bằng email chưa đến một phút.',
    connecting: 'Đang kết nối kênh: {x}',
    perks: ['Miễn phí để bắt đầu', 'Sẵn sàng trong chưa đến một phút', 'Hỗ trợ thiết lập cơ sở lưu trú miễn phí'],
    koala: 'Xin chào! Tôi sẽ giúp bạn bắt đầu. Chỉ mất một phút thôi.',
    steps: ['Thông tin', 'Xác minh', 'Mật khẩu'],
    emailTitle: 'Tạo tài khoản miễn phí',
    emailSub: 'Cho chúng tôi biết đôi chút về bạn. Email sẽ là tên đăng nhập Zleeper của bạn.',
    firstName: 'Tên',
    lastName: 'Họ',
    optional: 'không bắt buộc',
    phFirst: 'VD: Lan',
    phLast: 'VD: Nguyễn',
    phone: 'Số điện thoại',
    phPhone: '912 345 678',
    searchCountry: 'Tìm quốc gia hoặc mã',
    noCountry: 'Không tìm thấy quốc gia',
    countryLabel: 'Mã quốc gia',
    emailLabel: 'Địa chỉ email',
    phEmail: 'vd. manager@yourhotel.com',
    sendCode: 'Gửi mã xác minh',
    sending: 'Đang gửi mã...',
    codeTitle: 'Kiểm tra email của bạn',
    codeSub: 'Chúng tôi đã gửi mã 6 số đến {e}.',
    codeLabel: 'Mã xác minh',
    verify: 'Xác minh email',
    verifying: 'Đang kiểm tra...',
    resend: 'Gửi lại mã',
    resendIn: 'Gửi lại mã sau {s} giây',
    changeEmail: 'Dùng email khác',
    codeSpam: 'Không thấy? Hãy kiểm tra thư mục spam.',
    pwTitle: 'Tạo mật khẩu',
    pwSub: 'Email đã xác minh: {e}',
    password: 'Mật khẩu',
    password2: 'Nhập lại mật khẩu',
    phPassword: 'Tạo mật khẩu',
    phPassword2: 'Nhập lại mật khẩu của bạn',
    passwordHint: 'Ít nhất 8 ký tự, gồm chữ và số.',
    show: 'Hiện',
    hide: 'Ẩn',
    match: 'Khớp',
    mismatch: 'Không khớp',
    create: 'Tạo tài khoản miễn phí',
    agree: "Khi tạo tài khoản, bạn đồng ý với {terms} và xác nhận đã đọc {privacy} của chúng tôi.",
    creating: 'Đang tạo tài khoản...',
    footer: 'Miễn phí để bắt đầu · Mật khẩu của bạn được mã hóa',
    doneTag: 'Đã tạo tài khoản 🎉',
    doneTitle: 'Xong rồi!',
    doneTitleName: 'Xong rồi, {n}!',
    doneBody: 'Đăng nhập Zleeper CRS bằng {e} và mật khẩu bạn vừa tạo. Chúng tôi cũng đã gửi thông tin vào email của bạn.',
    login: 'Đăng nhập Zleeper CRS',
    backHome: 'Về trang chủ',
    errors: {
      firstName: 'Vui lòng nhập tên của bạn.',
      phone: 'Vui lòng nhập số điện thoại hợp lệ.',
      email: 'Vui lòng nhập địa chỉ email hợp lệ.',
      codeInvalid: 'Mã chưa đúng. Vui lòng kiểm tra và thử lại.',
      codeExpired: 'Mã này đã hết hạn. Vui lòng yêu cầu mã mới.',
      wait: 'Vui lòng chờ một chút trước khi yêu cầu mã mới.',
      tooMany: 'Bạn đã thử quá nhiều lần. Vui lòng thử lại sau vài phút.',
      unavailable: 'Đã xảy ra lỗi. Vui lòng thử lại sau giây lát.',
      send: 'Chưa gửi được mã. Vui lòng kiểm tra địa chỉ email và thử lại.',
      password: 'Vui lòng tạo mật khẩu từ 8 đến 72 ký tự, gồm chữ và số.',
      passwordMatch: 'Hai mật khẩu chưa giống nhau.',
      exists: 'Email này đã có tài khoản. Hãy đăng nhập tại crs.zleeperglobal.com.',
      session: 'Phiên làm việc đã hết hạn. Vui lòng bắt đầu lại.',
      create: 'Chưa tạo được tài khoản. Vui lòng thử lại hoặc gửi email đến sales@zleeperglobal.com.',
    },
  },
  // Only the per-month suffix is still used (Pricing section).
  signup: {
    mo: '/tháng',
  },
};

export const extra: TranslationExtra = {
  testimonials: {
    reviews: [
      { quote: '"Zleeper đã thay đổi việc kinh doanh của chúng tôi. Channel manager chạy rất ổn định, và doanh thu đặt trực tiếp tăng rõ rệt."', tag: '+35% doanh thu trực tiếp • Quản lý khách sạn' },
      { quote: '"Là chủ B&B, tôi cần thứ gì đó đơn giản mà vẫn mạnh. Zleeper có cả hai. Giá tự động giúp tôi tiết kiệm hàng giờ mỗi tuần."', tag: 'Tiết kiệm 12 giờ/tuần • Chủ B&B' },
      { quote: '"Đồng bộ hơn 10 căn trên Airbnb và VRBO từng là cơn ác mộng. Zleeper xử lý xong trong một ngày. Mọi thứ giờ nằm ở một chỗ."', tag: 'Không còn overbooking • Chủ nhà cho thuê' },
    ],
  },
};
