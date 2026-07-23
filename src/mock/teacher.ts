export const teacherProfile = {
  name: '李老师',
  title: '艺术设计学院 · 副教授 · 教研室主任',
  avatar: '👨‍🏫',
  growthScore: 156.5,
  growthDelta: 28,
  rankText: '全院前 15%',
  updateAt: '数据更新于 11-18',
  teacherId: 'T20080315',
  department: '艺术设计学院 · 视觉传达教研室',
  rank: '副教授',
  doubleTeacher: '是 (广告设计师 / 工艺美术师)',
};

export const teacherDimensions = [
  { key: 'teach', label: '教学', score: 92 },
  { key: 'research', label: '科研', score: 78 },
  { key: 'practice', label: '实践', score: 85 },
  { key: 'develop', label: '发展', score: 70 },
];

export const teacherKpi = [
  { key: 'papers', label: '发表论文', value: 8 },
  { key: 'awards', label: '教学获奖', value: 3 },
  { key: 'corp', label: '企业实践', value: 2 },
  { key: 'visit', label: '进修访学', value: 1 },
];

export const teacherTrend = [
  { year: '2020', value: 80 },
  { year: '2021', value: 95 },
  { year: '2022', value: 108 },
  { year: '2023', value: 120 },
  { year: '2024', value: 142 },
];

export const teacherTodos = [
  {
    id: 't1',
    title: '2025 年度教师业绩考核',
    meta: '含 8 项指标 · 截止 12-15',
    status: 'todo' as const,
    to: '/teacher/learning-analysis',
  },
  {
    id: 't2',
    title: '论文"AI辅助艺术设计"被驳回',
    meta: '科研处反馈:缺少检索证明',
    status: 'reject' as const,
    to: '/teacher/learning-analysis',
  },
  {
    id: 't3',
    title: '2024 年度考核',
    meta: '2 项在审核中 · 1 项已通过',
    status: 'audit' as const,
    to: '/teacher/learning-analysis',
  },
];

export const teacherTeachingList = [
  { icon: 'Briefcase', label: '企业兼职/实践', to: '/teacher/teaching' },
  { icon: 'GraduationCap', label: '学习进修', to: '/teacher/teaching' },
];

export const teacherCampusList = [{ icon: 'Sparkles', label: '校园活动', to: '/teacher/campus' }];

export const teacherAssistantList = [
  { icon: 'UserCircle2', label: '我的画像', to: '/teacher/portrait' },
  { icon: 'MessageCircle', label: '智能问答', to: '/teacher/qa' },
];

export const teacherChatSeed = [
  {
    role: 'ai' as const,
    content:
      '你好李老师!我是你的数据助手,关于教学、科研、画像的任何问题都可以问我。',
  },
];

export const studentChatSeed = [
  {
    role: 'ai' as const,
    content:
      '你好张三风!我是你的数据助手,关于学习、考核、画像的任何问题都可以问我。',
  },
  {
    role: 'user' as const,
    content: '我这学期的学分还差多少能毕业?',
  },
  {
    role: 'ai' as const,
    content:
      '根据培养方案,你需要修满 140 学分。已获得 98.5 学分, 还差 41.5 学分。建议:本学期你还有 4 门课程(共 16 学分)可选,完成后剩余 25.5 学分可在 2.5 年内修完。实习实训 这项分数偏低,建议下学期选 1 门专业实习课。',
  },
  {
    role: 'user' as const,
    content: '就业去向里,像我这种情况的学长都去哪了?',
  },
  {
    role: 'ai' as const,
    content:
      '跟你画像相近(学习成绩 80+, 品德 85+, 艺术设计专业)的近 3 届毕业生共 124 人,主要去向:广告/设计公司 · 38%、互联网公司视觉设计 · 26%、继续深造 · 18%、事业单位宣传岗 · 11%、其他 · 7%。',
  },
];

export const chatQuickPrompts = [
  '我画像哪里最弱',
  '本学期怎么加分',
  '同学历去向',
  '推荐课程',
];