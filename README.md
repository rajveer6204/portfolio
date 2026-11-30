# 🚀 Rajveer Singh — Modern Developer Portfolio

A modern, high-performance developer portfolio website engineered with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**, featuring real-time PostgreSQL backend storage powered by **Supabase**.

![Portfolio Preview](public/projects/amazon-hero.jpg)

---

## 🌟 Key Features

- **⚡ Blazing Fast Architecture**: Built with Vite and React 19 for instant HMR and sub-second builds.
- **🎨 Modern Design System**: Clean light theme with organic electric-lime accents (`#D6F56A`), soft glassmorphism, and responsive card layouts.
- **💻 Interactive 3D Visuals**: Custom CSS & SVG 3D-styled laptop mockup with glowing `</>` IDE and floating tech badges.
- **📱 Smooth Navigation**: Precision scroll offsets and zero-lag section tracking powered by native `IntersectionObserver`.
- **📬 Production-Ready Contact Form**:
  - Validated input fields (Name, Email, Phone, Subject, Message).
  - Built-in honeypot spam protection.
  - Connected directly to **Supabase PostgreSQL** (`inquiries` table).
- **📱 100% Responsive**: Tailored for fluid display across mobile phones, tablets, laptops, and ultra-wide screens.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, JavaScript (ES6+), HTML5 Semantic
- **Styling**: Tailwind CSS v4, Modern CSS Variables
- **Animations**: Framer Motion
- **Icons**: Lucide React & Custom SVG Vector Icons
- **Backend / Database**: Supabase (PostgreSQL with Row Level Security)
- **Tooling**: Vite 8, PostCSS, Oxlint

---

## 📁 Projects Featured

1. **NearNest**: Community-based Android app connecting people in nearby residential communities, hostels, and campuses for essentials and sharing *(Kotlin, Jetpack Compose, Firebase)*.
2. **Sky Vault**: A secure mini cloud file storage and management system *(React, Firebase, Supabase)*.
3. **Amazon Clone**: Full-featured e-commerce storefront replica *(HTML, CSS, JavaScript)*.
4. **Developer Portfolio**: This responsive portfolio showcasing engineering growth and real projects.

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/rajveer6204/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy the example environment file:
```bash
cp .env.example .env
```
Add your Supabase project credentials (from your Supabase Dashboard -> Project Settings -> API):
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Start development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for production
```bash
npm run build
```

---

## 👤 Author

**Rajveer Singh**
- **GitHub**: [@rajveer6204](https://github.com/rajveer6204)
- **LinkedIn**: [Rajveer Singh](https://www.linkedin.com/in/rajveer-singh-a0194930b/)
- **Email**: [singhveerraj2302@gmail.com](mailto:singhveerraj2302@gmail.com)

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
