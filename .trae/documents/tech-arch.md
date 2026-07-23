# 信职学生·教师成长数据查询平台 · 技术架构

## 1. 架构设计
```mermaid
flowchart LR
    subgraph 前端
      V[React 18 + Vite + TS]
      V --> R[React Router]
      V --> S[Zustand 角色状态]
      V --> T[Tailwind CSS]
      V --> L[lucide-react 图标]
    end
    subgraph 数据
      M[前端 Mock 数据 src/mock]
    end
    V <---> M
```

## 2. 技术说明
- 前端:React@18 + TypeScript + Vite + Tailwind CSS@3 + react-router-dom@6 + zustand + lucide-react
- 后端:无(纯前端展示,使用 Mock 数据)
- 包管理:npm

## 3. 路由定义
| 路径 | 用途 |
|------|------|
| `/` | 入口/角色切换页 |
| `/student/home` | 学生工作台 |
| `/student/learning` | 我的学习列表 |
| `/student/campus` | 校园生活列表 |
| `/student/portrait` | 我的画像 |
| `/student/qa` | 智能问答 |
| `/student/growth` | 成长分析 |
| `/student/learning-analysis` | 学习分析 |
| `/student/safety-analysis` | 安全分析 |
| `/teacher/home` | 教师工作台 |
| `/teacher/teaching` | 我的教学列表 |
| `/teacher/campus` | 校园生活列表 |
| `/teacher/portrait` | 教师画像 |
| `/teacher/qa` | 教师智能问答 |
| `/mine` | 我的(通用) |

## 4. 状态管理
- `useRoleStore`: 当前角色(student/teacher),用于顶部 Tab 切换

## 5. 数据模型(前端 Mock)
```ts
type Student = {
  name: string;
  major: string;
  grade: string;
  className: string;
  growthScore: number;
  growthDelta: number;
  rankText: string;
};
type Dimension = { key: string; label: string; score: number };
type CourseRank = { name: string; score: number; rank: number };
type Todo = { id: string; title: string; meta: string; status: 'todo'|'audit'|'pass'|'reject' };
type ChatMsg = { role: 'user'|'ai'; content: string; chips?: string[] };
```

## 6. 组件结构
```
src/
  App.tsx              // 路由
  main.tsx
  index.css
  components/
    PhoneShell.tsx     // 手机壳 + 状态栏 + Tabbar
    TopBar.tsx
    GrowthHeader.tsx   // 顶部成长指数卡
    EntryGrid.tsx      // 4 列入口宫格
    TodoCard.tsx       // 待办卡
    Radar.tsx          // 雷达图 SVG
    BarList.tsx        // 条形数据
    ChatBubble.tsx
    TabBar.tsx
    Section.tsx
  pages/
    student/
      StudentHome.tsx
      LearningPage.tsx
      CampusPage.tsx
      PortraitPage.tsx
      QaPage.tsx
      GrowthAnalysisPage.tsx
      LearningAnalysisPage.tsx
      SafetyAnalysisPage.tsx
    teacher/
      TeacherHome.tsx
      TeachingPage.tsx
      CampusPage.tsx
      PortraitPage.tsx
      QaPage.tsx
    Entry.tsx          // 角色选择
    MinePage.tsx
  store/
    role.ts
  mock/
    student.ts
    teacher.ts
```

## 7. 设计令牌 (CSS Variables)
```
--brand: #1F6FEB
--brand-2: #FF7A45
--brand-teacher: #7C3AED
--success: #10B981
--warning: #F59E0B
--danger: #EF4444
--bg: #F5F7FB
--card: #FFFFFF
--ink: #0F172A
--muted: #64748B
--line: #EEF1F6
```

## 8. 不实现的后端能力
- 不接入 SSO、不发请求、不写后端 API
- 不持久化(刷新页面角色保持为最后一次选择)

## 9. 启动
```
npm install
npm run dev
```