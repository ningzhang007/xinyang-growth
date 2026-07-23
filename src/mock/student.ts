export const studentProfile = {
  name: '张三风',
  major: '艺术设计',
  grade: '2023级',
  className: '班级 2301',
  avatar: '👩‍🎓',
  growthScore: 87.5,
  growthDelta: 6.2,
  rankText: '班级前 12%',
  updateAt: '数据更新于 11-18',
  studentId: 'B20230010-1',
  duration: '3.5 年',
  hukou: '农村居民户口',
  origin: '北京市东城区',
};

export const studentDimensions = [
  { key: 'study', label: '学习成绩', score: 92 },
  { key: 'moral', label: '品德', score: 88 },
  { key: 'health', label: '体质', score: 75 },
  { key: 'general', label: '通用能力', score: 81 },
  { key: 'practice', label: '实习实训', score: 65 },
  { key: 'habit', label: '行为习惯', score: 78 },
];

export const studentCourseKey = [
  { key: 'preview', label: '课前预习完成', value: 100, suffix: '%' },
  { key: 'usual', label: '平时成绩', value: 89, suffix: '分' },
  { key: 'homework', label: '课堂作业提交', value: 68, suffix: '次' },
  { key: 'interaction', label: '课堂互动', value: 45, suffix: '次' },
];

export const studentCourseRank = [
  { name: '公共基础课成绩', score: 78, rank: 12 },
  { name: '专业基础课成绩', score: 86, rank: 8 },
  { name: '专业核心课成绩', score: 91, rank: 5 },
  { name: '专业拓展课成绩', score: 73, rank: 8 },
];

export const studentTodos = [
  {
    id: 's1',
    title: '2025-2026 秋学期综合素质考核',
    meta: '含 5 项指标 · 截止 11-30',
    status: 'todo' as const,
    to: '/student/learning',
  },
  {
    id: 's2',
    title: '志愿服务"已驳回,请修改后重提',
    meta: '辅导员反馈:缺活动佐证照片',
    status: 'reject' as const,
    to: '/student/learning',
  },
  {
    id: 's3',
    title: '2024-2025 第二学期 学业预警复议',
    meta: '含 1 项指标 · 截止 12-15',
    status: 'audit' as const,
    to: '/student/learning',
  },
];

export const studentGrowthWeak = [
  { label: '成长成才', value: 0.09, delta: 1.94 },
  { label: '情商发展', value: 0.09, delta: 0.36 },
  { label: '学生工作', value: 0.21, delta: 1.93 },
  { label: '专业技能', value: 0.45, delta: 1.05 },
  { label: '创新创业', value: 0.58, delta: 0.62 },
  { label: '学业表现', value: 0.72, delta: 0.24 },
];

export const studentGrowthDetail = [
  {
    title: '成长成才(0.09)↓',
    body: '成长成才得分较低,表明学生在个人成长和成就方面表现不足。这可能与学生本身的自制能力有关,成长缓慢的表现也包括语言和语言表达力不足。',
  },
  {
    title: '情商发展(0.09)↓',
    body: '情商生活的得分较高,说明学生在生活环境中生活体验非常积极,这项也反映了很好的情商管理和和谐的宿舍氛围。',
  },
  {
    title: '学生工作(0.21)↓',
    body: '学生工作的得分较高,可能影响学生在参与学校组织、社团活动等方面的经验不足,或者学生的相关机会相对不足。',
  },
];

export const studentRecommendations = [
  { title: '汽车的基本构造', tag: '课程', job: '装配工程师', progress: 35 },
  { title: '汽车的基本构造', tag: '课程', job: '装配工程师', progress: 12 },
  { title: '汽车的基本构造', tag: '课程', job: '装配工程师', progress: 0 },
];

export const studentLearningAnalysis = {
  semesterGpa: [
    { term: '2023 秋', gpa: 3.2 },
    { term: '2024 春', gpa: 3.4 },
    { term: '2024 秋', gpa: 3.5 },
    { term: '2025 春', gpa: 3.7 },
    { term: '2025 秋', gpa: 3.8 },
  ],
  subjects: [
    { name: '专业核心', score: 91 },
    { name: '专业基础', score: 86 },
    { name: '公共基础', score: 78 },
    { name: '专业拓展', score: 73 },
  ],
  attendance: 96,
  homework: 92,
  interaction: 78,
};

export const studentSafetyAnalysis = {
  lateCount: 2,
  abnormalCount: 1,
  networkRisk: 0,
  score: 92,
  events: [
    { date: '11-15', type: '晚归', level: 'warn', desc: '23:42 进入宿舍,需关注' },
    { date: '11-10', type: '陌生网址访问', level: 'info', desc: '访问未知域名 3 次' },
    { date: '11-02', type: '宿舍异常', level: 'ok', desc: '检测到宿舍烟雾报警,已排除' },
  ],
};

export const studentLearningList = [
  { icon: 'BookOpen', label: '我的课程', to: '/student/learning-analysis', badge: 4 },
  { icon: 'GraduationCap', label: '我的成绩', to: '/student/learning-analysis' },
  { icon: 'CalendarClock', label: '考试安排', to: '/student/learning-analysis' },
  { icon: 'ListChecks', label: '培养方案', to: '/student/learning-analysis' },
  { icon: 'Briefcase', label: '我的实习', to: '/student/learning-analysis' },
  { icon: 'Award', label: '我的证书', to: '/student/learning-analysis' },
];

export const studentCampusList = [{ icon: 'CreditCard', label: '一卡通认证', to: '/student/campus' }];

export const studentGrowthList = [
  { icon: 'UserCircle2', label: '我的画像', to: '/student/portrait' },
  { icon: 'MessageCircle', label: '智能问答', to: '/student/qa' },
  { icon: 'TrendingUp', label: '成长分析', to: '/student/growth' },
];

export const studentAnalysisList = [
  { icon: 'LineChart', label: '学习分析', to: '/student/learning-analysis' },
  { icon: 'ShieldCheck', label: '安全分析', to: '/student/safety-analysis' },
];