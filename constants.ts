
import { NailOptions, Language, Theme } from './types';

export const NAIL_OPTIONS: NailOptions = {
  shape: ['Oval', 'Almond', 'Square', 'Squoval', 'Stiletto', 'Coffin'],
  length: ['Short', 'Medium', 'Long', 'Extra Long'],
  baseColor: ['Solid', 'Glitter', 'Metallic', 'Holographic', 'Shimmer'],
  design: ['French Tip', 'Ombre', 'Marble', 'Abstract', 'Geometric', 'Minimalist', 'Chrome', 'Animal Print'],
  finish: ['Glossy', 'Matte', 'Velvet', 'Gel 3D'],
  metaOption: ['Manual', 'Best Match', 'Random'],
  quality: ['Full HD', '2K', '4K', '8K'],
  imageCount: [1, 2, 4],
};

export const THEMES: Theme[] = [
  {
    id: 'default',
    name: 'Dusty Rose',
    colors: {
      '--color-primary': '#E6B4B4',
      '--color-secondary': '#2C2C2C',
      '--color-accent': '#F5EFE6',
      '--color-highlight': '#D8A7B1',
      '--color-card-bg': '#3A3A3A',
    }
  },
  {
    id: 'ocean',
    name: 'Ocean Breeze',
    colors: {
      '--color-primary': '#64CCC5',
      '--color-secondary': '#001C30',
      '--color-accent': '#DAFFFB',
      '--color-highlight': '#176B87',
      '--color-card-bg': '#1F2833',
    }
  },
  {
    id: 'forest',
    name: 'Dark Forest',
    colors: {
      '--color-primary': '#9DC08B',
      '--color-secondary': '#1A1C18',
      '--color-accent': '#EDF1D6',
      '--color-highlight': '#609966',
      '--color-card-bg': '#2F3329',
    }
  },
  {
    id: 'lavender',
    name: 'Soft Lavender',
    colors: {
      '--color-primary': '#C8B6FF',
      '--color-secondary': '#2D2430',
      '--color-accent': '#F7F0F9',
      '--color-highlight': '#B8C0FF',
      '--color-card-bg': '#3E3244',
    }
  },
  {
    id: 'luxury',
    name: 'Gold Luxury',
    colors: {
      '--color-primary': '#FFD700',
      '--color-secondary': '#0F0F0F',
      '--color-accent': '#FFFFFF',
      '--color-highlight': '#C0C0C0',
      '--color-card-bg': '#1F1F1F',
    }
  },
  {
    id: 'sunset',
    name: 'Warm Sunset',
    colors: {
      '--color-primary': '#FF9EAA',
      '--color-secondary': '#2D2424',
      '--color-accent': '#FFF5E4',
      '--color-highlight': '#FFC3A0',
      '--color-card-bg': '#403535'
    }
  }
];

export const UI_TEXT: Record<Language, any> = {
  VN: {
    title: "App Chuyên Nghiệp Cho Nghành Nail ( móng tay )",
    controls_title: "Bảng Điều Khiển Thiết Kế",
    result_title: "Kết Quả",
    face_image_label: "Ảnh Khuôn Mặt",
    hand_image_label: "Ảnh Bàn Tay",
    upload_prompt: "Nhấn để tải lên",
    meta_option: {
        label: "Tùy Chọn Tổ Hợp",
        manual: "Thủ công",
        best: "Tốt nhất",
        random: "Ngẫu nhiên"
    },
    shape: { label: "Hình Dáng Móng" },
    length: { label: "Độ Dài Móng" },
    baseColor: { label: "Màu Nền" },
    design: { label: "Họa Tiết" },
    finish: { label: "Hoàn Thiện" },
    context_prompt_label: "Prompt Bổ Sung (Bối cảnh)",
    context_prompt_placeholder: "VD: Nhân vật cầm bó hoa, ở trong phòng họp",
    quality_label: "Chất Lượng Ảnh",
    image_count_label: "Số Lượng Ảnh",
    generate_button: "Tạo Thiết Kế",
    generating_button: "Đang xử lý...",
    loading_message: "AI đang sáng tạo... Quá trình này có thể mất một lúc.",
    result_placeholder: "Hình ảnh thiết kế móng tay của bạn sẽ xuất hiện ở đây.",
    download_button_label: "Tải ảnh xuống",
    footer: "App được tạo ra do Nghị Marketing\nZalo: 0819692828 ( dịch vụ tạo app theo yêu cầu )",
    theme_selection_label: "Giao diện App",
    crop: {
      title: "Chỉnh sửa khung ảnh",
      zoom: "Phóng to",
      cancel: "Hủy",
      apply: "Cắt ảnh"
    },
    theme_names: {
      default: 'Hồng Phấn',
      ocean: 'Đại Dương',
      forest: 'Rừng Xanh',
      lavender: 'Tím Oải Hương',
      luxury: 'Vàng Sang Trọng',
      sunset: 'Hoàng Hôn'
    },
    errors: {
        missing_images: "Vui lòng tải lên cả ảnh khuôn mặt và ảnh bàn tay.",
        image_upload: "Lỗi tải ảnh lên. Vui lòng thử lại.",
        generation_failed: "Không thể tạo ảnh. Vui lòng thử lại sau.",
        best_match_failed: "AI không thể chọn được thiết kế tốt nhất. Vui lòng thử lại hoặc chọn thủ công."
    },
    options: {
        shape: { 'Oval': 'Bầu', 'Almond': 'Hạnh Nhân', 'Square': 'Vuông', 'Squoval': 'Vuông Bầu', 'Stiletto': 'Nhọn', 'Coffin': 'Móng Hòm' },
        length: { 'Short': 'Ngắn', 'Medium': 'Vừa', 'Long': 'Dài', 'Extra Long': 'Rất Dài' },
        baseColor: { 'Solid': 'Trơn', 'Glitter': 'Kim Tuyến', 'Metallic': 'Ánh Kim', 'Holographic': 'Holo', 'Shimmer': 'Nhũ' },
        design: { 'French Tip': 'Đầu Móng Pháp', 'Ombre': 'Ombre', 'Marble': 'Vân Đá', 'Abstract': 'Trừu Tượng', 'Geometric': 'Hình Học', 'Minimalist': 'Tối Giản', 'Chrome': 'Chrome', 'Animal Print': 'Họa Tiết Da Thú' },
        finish: { 'Glossy': 'Bóng', 'Matte': 'Lì', 'Velvet': 'Nhung', 'Gel 3D': 'Gel 3D' },
    }
  },
  EN: {
    title: "Professional App for the Nail Industry",
    controls_title: "Design Controls",
    result_title: "Result",
    face_image_label: "Face Image",
    hand_image_label: "Hand Image",
    upload_prompt: "Click to upload",
    meta_option: {
        label: "Meta Options",
        manual: "Manual",
        best: "Best Match",
        random: "Random"
    },
    shape: { label: "Nail Shape" },
    length: { label: "Nail Length" },
    baseColor: { label: "Base Color" },
    design: { label: "Design/Pattern" },
    finish: { label: "Finish" },
    context_prompt_label: "Context Prompt",
    context_prompt_placeholder: "e.g., Character holding a bouquet, in a meeting room...",
    quality_label: "Image Quality",
    image_count_label: "Number of Images",
    generate_button: "Generate Design",
    generating_button: "Generating...",
    loading_message: "The AI is creating your design... This might take a moment.",
    result_placeholder: "Your generated nail design image will appear here.",
    download_button_label: "Download image",
    footer: "App created by Nghi Marketing\nZalo: 0819692828 (custom app development services)",
    theme_selection_label: "App Theme",
    crop: {
      title: "Edit Image Frame",
      zoom: "Zoom",
      cancel: "Cancel",
      apply: "Crop & Save"
    },
    theme_names: {
      default: 'Dusty Rose',
      ocean: 'Ocean Breeze',
      forest: 'Dark Forest',
      lavender: 'Soft Lavender',
      luxury: 'Gold Luxury',
      sunset: 'Warm Sunset'
    },
    errors: {
        missing_images: "Please upload both a face and a hand image.",
        image_upload: "Failed to upload image. Please try again.",
        generation_failed: "Failed to generate image. Please try again later.",
        best_match_failed: "AI failed to find the best match. Please try again or use manual selection."
    },
    options: {
        shape: { 'Oval': 'Oval', 'Almond': 'Almond', 'Square': 'Square', 'Squoval': 'Squoval', 'Stiletto': 'Stiletto', 'Coffin': 'Coffin' },
        length: { 'Short': 'Short', 'Medium': 'Medium', 'Long': 'Long', 'Extra Long': 'Extra Long' },
        baseColor: { 'Solid': 'Solid', 'Glitter': 'Glitter', 'Metallic': 'Metallic', 'Holographic': 'Holographic', 'Shimmer': 'Shimmer' },
        design: { 'French Tip': 'French Tip', 'Ombre': 'Ombre', 'Marble': 'Marble', 'Abstract': 'Abstract', 'Geometric': 'Geometric', 'Minimalist': 'Minimalist', 'Chrome': 'Chrome', 'Animal Print': 'Animal Print' },
        finish: { 'Glossy': 'Glossy', 'Matte': 'Matte', 'Velvet': 'Velvet', 'Gel 3D': 'Gel 3D' },
    }
  },
};
