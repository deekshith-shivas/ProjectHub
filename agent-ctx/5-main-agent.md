---
Task ID: 5
Agent: Main Agent
Task: Build ProjectHub My Projects page with form modal, view modal, and delete dialog

Work Log:
- Created `/src/components/dashboard/delete-confirm-dialog.tsx` — glassmorphism-styled confirmation dialog with AnimatePresence animations, Cancel + Delete (red gradient) buttons, AlertTriangle icon, customizable title/description props
- Created `/src/components/dashboard/project-form-modal.tsx` — full CRUD form modal with fields for title, description, tech stack (comma-separated with live pill preview), live URL, GitHub URL, tags (comma-separated with live preview), status select (draft/submitted). Pre-fills when editing, form validation (title required), loading spinner on submit, error alert with AnimatePresence, calls POST /api/projects or PUT /api/projects/[id]
- Created `/src/components/dashboard/project-view-modal.tsx` — detail modal that fetches from GET /api/projects/[id], shows full project info with status badge, tech stack pills, clickable live/GitHub links, student author info, view/like/comment stat cards, comments section with input (Enter to submit) and POST /api/comments integration, threaded replies, loading skeleton, empty comments state
- Created `/src/app/dashboard/projects/page.tsx` — main "My Projects" page with: fetch from GET /api/projects on mount, responsive grid (1/2/3 cols) of project cards with title, truncated description, tech stack pills, status badge with colored dot, views/likes/comments stats, action buttons (View/Edit/Delete with icon hover effects), "New Project" gradient button in header, search bar to filter by title, status filter tabs (All/Draft/Submitted/Under Review/Approved/Rejected), animated card entrance/exit with AnimatePresence, loading skeleton grid (6 cards), empty state with contextual messaging, project count footer
- Verified: lint passes cleanly, dev server compiles without errors

Stage Summary:
- 4 new files created for the complete My Projects feature
- Full CRUD operations wired to existing API routes (projects + comments)
- Consistent glassmorphism design system: `bg-white/[0.04]`, `border-white/[0.08]`, `rounded-xl/2xl`, `text-white/40`
- Status badges with semantic colors: draft=gray, submitted=blue, under_review=amber, approved=emerald, rejected=red
- Tech stack/tags rendered as small pills: `bg-violet-500/10 text-violet-300` and `bg-cyan-500/10 text-cyan-300`
- Card hover effects via `glass-card` class (lift + violet glow)
- Framer Motion throughout: AnimatePresence for modals/cards, spring transitions, staggered animations
- All lucide-react icons as specified: Plus, Eye, Pencil, Trash2, ExternalLink, Github, Heart, MessageSquare, Search, Filter, plus supporting icons
