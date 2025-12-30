export const profile = {
  name: "Nguyễn Minh Hùng",
  title: " Web Developer",
  email: "minhhung8112004@gmail.com",
  facebook: "https://www.facebook.com/miinh.hung.481350",
  zaloPhone: "0826831724",
  zaloLink: "https://zalo.me/0826831724",
  github: "https://github.com/MiinhHung",

  bio: [
    "Mình là Nguyễn Minh Hùng — Web Developer tập trung vào xây dựng giao diện gọn gàng, dễ đọc và trải nghiệm tốt trên mobile.",
    "Mục tiêu: làm sản phẩm chỉn chu, tối ưu hiệu năng, SEO và UI/UX."
  ],
about: {
  headline: "Freelance Web Developer",
  summary: [
    "Mình là Nguyễn Minh Hùng — Freelance Web Developer, nhận thiết kế & xây dựng website/landing page/blog/portfolio.",
    "Mình ưu tiên giao diện gọn gàng, chạy mượt trên điện thoại, tối ưu SEO cơ bản và tốc độ tải.",
    "Có thể triển khai bằng Next.js/React, deploy Vercel, bàn giao source + hướng dẫn sử dụng."
  ],
  services: [
    "Landing page giới thiệu cá nhân/doanh nghiệp",
    "Blog / Portfolio",
    "Website sản phẩm/dịch vụ + form liên hệ"
  ],
  workflow: [
    "Nhận yêu cầu + mẫu tham khảo",
    "Dựng UI preview → chỉnh feedback",
    "Code + tối ưu mobile/SEO → deploy → bàn giao"
  ],
},
  skills: {
  frontend: [
    { name: "JavaScript", percent: 85 },
    { name: "React", percent: 75 },
    { name: "TypeScript", percent: 80 },
    { name: "HTML/CSS", percent: 80 },
  ],
  backend: [
    { name: "Node.js", percent: 75 },
    { name: "Spring Boot", percent: 70 },
    { name: "REST API", percent: 55 },
    { name: "Database (basic)", percent: 50 },
  ],
  tools: [
    { name: "Git/GitHub", percent: 70 },
    { name: "VS Code", percent: 80 },
    { name: "Postman", percent: 55 },
  ],
},
projects: [
  {
    id: "htwatches",
    name: "HTHwatches",
    desc: "Website giới thiệu/bán đồng hồ (hoàn thiện). Tập trung UI gọn gàng, responsive và trải nghiệm người dùng.",
    tags: ["Frontend", "Responsive UI", "HTML/CSS", "JavaScript"],
    source: "https://github.com/MiinhHung/HTHwatches",
    demoVideo: "https://www.youtube.com/watch?v=JF96Eorq4tM",
    status: "Completed",
  },
  {
    id: "finance-tracker",
    name: "FinanceTracker",
    desc: "Ứng dụng quản lý thu/chi cá nhân (đang phát triển). Mục tiêu: CRUD giao dịch, thống kê và lưu dữ liệu.",
    tags: ["App", "CRUD", "In progress"],
    source: "https://github.com/MiinhHung/FinanceTracker",
    
    status: "In progress",
  },
],
miniProjectsNote: {
  title: "Mini Projects sắp bổ sung",
  desc: "Mình sẽ thêm 2–4 mini project để portfolio “đầy” hơn: Todo/Notes, Weather API, Product filter/sort, Form validation...",
  chips: ["JS", "API", "UI"],
  linkText: "Xem tất cả repo",
  link: "https://github.com/MiinhHung",
},
  certificates: [
    {
      id: "cert-1",
      title: "JavaScript Essentials 1",
      org: "Credly / Cisco",
      image: "/cert-1.jpg",
      link: "https://www.credly.com/earner/earned/badge/a1517a35-ef52-4e4e-8071-36a3397a3078",
    },
    {
      id: "cert-2",
      title: "JavaScript Essentials 2",
      org: "Credly / Cisco",
      image: "/cert-2.jpg",
      link: "https://www.credly.com/earner/earned/badge/59b861e7-685c-4cd3-bbd6-a6e7ae8f185d",
    },
    {
      id: "cert-3",
      title: "Networking Basics",
      org: "Credly / Cisco",
      image: "/cert-3.jpg",
      link: "https://www.credly.com/earner/earned/badge/24754da4-fa0f-42ab-afb1-35a3fd0ddb58",
    },
  ],
};