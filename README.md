# Tamer Alaa Portfolio Website

A modern, responsive personal portfolio website with an AI-powered chatbot digital twin. Built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components.

![Portfolio Preview](public/profile.jpg)

## 🌟 Features

### Portfolio Sections
- **Hero Section** - Professional introduction with profile photo, title, company, and contact buttons
- **About Me** - Professional summary with key statistics (25+ years experience, 6G Program PMO, MEA coverage, AI Book Author)
- **Experience Timeline** - Interactive timeline showcasing 7 positions at Nokia/Alcatel-Lucent with expandable details
- **Education & Certifications** - MBA (Expected 2030), BSc in Electrical Engineering, Manchester Business School, and 10 professional certifications
- **Skills** - Progress bars for Languages, Programming, Technical, and Leadership skills
- **Special Achievements** - UN Trainer for Gen AI, Author of "The Rise of AI Agents: Transforming Work and Society"

### AI Chatbot (Digital Twin)
- Floating chat widget accessible from any page
- Powered by AI with knowledge of Tamer's professional background
- Loaded with LinkedIn posts and articles content
- Suggested questions for easy interaction
- Real-time conversation capabilities

### Technical Features
- 🌓 Dark/Light mode toggle
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast page loads with Next.js optimization
- 🎨 Beautiful animations with Framer Motion
- 🔍 SEO optimized with meta tags

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **AI SDK:** z-ai-web-dev-sdk

## 📁 Project Structure

```
├── public/
│   ├── profile.jpg          # Profile photo
│   ├── logo.svg             # Favicon
│   └── robots.txt           # SEO robots file
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts     # AI Chatbot API endpoint
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main portfolio page
│   ├── components/
│   │   ├── ChatBot.tsx          # Floating chat widget
│   │   └── ui/                  # shadcn/ui components
│   ├── hooks/
│   │   ├── use-mobile.ts        # Mobile detection hook
│   │   └── use-toast.ts         # Toast notifications hook
│   └── lib/
│       ├── knowledge-base.ts    # AI knowledge context
│       ├── db.ts                # Database utility
│       └── utils.ts             # Utility functions
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/talaa/tameralaaportfolio.git
   cd tameralaaportfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## 🤖 AI Chatbot Configuration

The chatbot is powered by `z-ai-web-dev-sdk` and uses a knowledge base located at `src/lib/knowledge-base.ts`. 

To customize the chatbot's knowledge:
1. Edit `src/lib/knowledge-base.ts`
2. Update the `knowledgeBase` object with your information
3. The changes will be reflected in the chatbot responses

### Knowledge Base Structure

```typescript
{
  personal: {
    name: "Tamer Alaa",
    title: "...",
    specialties: [...]
  },
  book: {
    title: "The Rise of AI Agents: Transforming Work and Society",
    keyTopics: [...]
  },
  posts: [
    { title: "...", summary: "...", keyPoints: [...] }
  ],
  expertise: { ... },
  achievements: { ... }
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import the repository: `talaa/tameralaaportfolio`
5. Click "Deploy"
6. Your site will be live at: `tamer-alaa-portfolio.vercel.app`

### Environment Variables

No environment variables are required for basic functionality. The AI SDK is pre-configured.

## 📝 Customization

### Update Personal Information
Edit `src/app/page.tsx` to update:
- Personal info (name, title, company, location)
- Experience entries
- Education details
- Certifications
- Skills and skill levels

### Update Profile Photo
Replace `public/profile.jpg` with your own photo.

### Update Chatbot Knowledge
Edit `src/lib/knowledge-base.ts` to update what the AI knows about you.

## 📧 Contact

**Tamer Alaa**
- 📧 Email: tamer.alaaeldine@gmail.com
- 💼 LinkedIn: [linkedin.com/in/tamer-alaa-23914619](https://www.linkedin.com/in/tamer-alaa-23914619)
- 📱 Phone: +201022322378

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js and AI
