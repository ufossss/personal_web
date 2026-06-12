const themeToggle = document.querySelector(".theme-toggle");
const languageToggle = document.querySelector(".language-toggle");
const storedTheme = localStorage.getItem("theme");
const storedLanguage = localStorage.getItem("language") || "en";
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

const translations = {
  en: {
    documentTitle: "Xuxiang Zhang | Personal Homepage",
    description:
      "Xuxiang Zhang's personal academic homepage: computational imaging, computational photonics, few-shot learning, and physics-ML co-design.",
    brandName: "Xuxiang Zhang",
    navResearch: "Research",
    navPublications: "Publications",
    navProjects: "Projects",
    navExperience: "Experience",
    navContact: "Contact",
    heroEyebrow: "Computational Imaging · Computational Photonics · Physics-ML Co-design",
    heroTitle:
      "Building faster and more accurate computational imaging and photonics systems with physics and machine learning.",
    heroLead:
      "I am a M.Eng. student at ShanghaiTech University working on computational imaging, inverse problems, few-shot learning, and computational photonics. My recent work focuses on high-accuracy eigenmode computation, optical neural networks, and miniature computational spectrometers.",
    viewPublications: "View Publications",
    getInTouch: "Get in Touch",
    profileName: "Xuxiang Zhang",
    nativeName: "张栩翔",
    profileRole: "Master's student, Electronic Information",
    profileSchool: "ShanghaiTech University, Shanghai",
    researchEyebrow: "Research Interests",
    researchTitle: "Research Interests",
    interest1: "Computational Imaging",
    interest2: "Few-shot Learning",
    interest3: "Computational Photonics",
    interest4: "Physics-ML Co-design",
    interest5: "Inverse Problems",
    interest6: "Numerical Optimization",
    educationEyebrow: "Education",
    educationTitle: "Education",
    masterTime: "2023.09 - Present",
    masterSchool: "ShanghaiTech University",
    masterDegree: "M.Eng. in Electronic Information, GPA 3.56/4.0",
    masterCourses:
      "Selected coursework: Deep Learning Engineering Practice, Applied Numerical Computing, AI for Science and Engineering.",
    bachelorTime: "2019.09 - 2023.07",
    bachelorSchool: "South China University of Technology",
    bachelorDegree: "B.Eng. in Intelligent Science and Technology, GPA 3.67/4.0",
    bachelorCourses:
      "Selected coursework: Machine Learning, Optimization Theory and Methods, Robotics, Digital Image Processing.",
    worksEyebrow: "Publications & Patent",
    worksTitle: "Selected Works",
    paper1Meta: "Optics Express · First Author · 2025",
    paper1Title:
      "High-accuracy eigenmode computation in slab waveguides with arbitrary material profiles: a transfer matrix approach",
    paper1Desc:
      "Developed a local high-order transfer-matrix eigenmode solver with PML for arbitrary slab profiles, covering guided, leaky, and Berenger modes.",
    paper1Result: "Matched FDM accuracy with runtime under 5% of FDM in benchmark cases.",
    paperLink: "Paper",
    opticaPage: "Optica Page",
    paper2Meta: "IOPscience · Published · Co-first Author",
    paper2Title: "Nonlinear Uni-Traveling-Hole Photodiode for Optical Neural Network",
    paper2Desc:
      "Modeled UTH photodiode P-I response as a trainable nonlinear activation and integrated it into a hybrid optical neural network pipeline.",
    paper2Result:
      "Achieved 98.4% MNIST and 89.0% Fashion-MNIST accuracy with low-power opto-electronic activation.",
    iopPage: "IOPscience Page",
    patentMeta: "Patent · Substantive Examination · 2025",
    patentTitle: "多层平板波导模式的处理方法、装置、设备、介质及程序",
    patentDesc:
      "Built a TMM + PML boundary + complex-root correction method for multilayer slab waveguide mode extraction.",
    patentResult: "Application No. 202510447455.6.",
    cnipaPage: "CNIPA Page",
    projectsEyebrow: "Research Projects",
    projectsTitle: "Research Projects",
    project1Title: "Miniature Computational Spectrometer",
    project1Desc:
      "Built a PD-array testing and calibration system, constructed the responsivity matrix, and developed an ultra-fast OMP-like solver with metric learning for spectral reconstruction.",
    project1Item1: "VIS & NIR spectral reconstruction",
    project1Item2: "64 x 64 pixel unit real-time reconstruction at over 30 FPS",
    project1Item3: "Manuscript in preparation",
    pendingManuscript: "Public link pending manuscript release",
    project2Title: "Few-shot Learning & Cross-task Transfer",
    project2Desc:
      "Proposed a ViT-based 5-way 1-shot classification method using Brownian distance covariance, then transferred the metric-learning framework to XFEL SPI and geolocation estimation.",
    project2Item1: "Mini-ImageNet +4.28%, CIFAR-10 +4.32%",
    project2Item2: "XFEL SPI 5-shot accuracy 0.892",
    project2Item3: "Geolocation estimation up to 260 FPS",
    pendingLink: "Public link pending",
    experienceEyebrow: "Experience",
    experienceTitle: "Experience & Skills",
    internTime: "2024.07 - Present",
    internTitle: "Algorithm Engineer Intern, Shanghai Max-Optics Co., Ltd.",
    internDesc:
      "Benchmarked 1D-FDE mode solvers and achieved 2.87x speedup in multilayer waveguide mode computation.",
    choirTime: "2020.03 - 2021.12",
    choirTitle: "President, SCUT Choir",
    choirDesc: "Led rehearsal planning, team coordination, performances, and internal operations.",
    skillsTitle: "Skills",
    skillMetric: "Metric Learning",
    skillScientific: "Scientific Computing",
    honorsEyebrow: "Honors",
    honorsTitle: "Honors & Awards",
    honor1: "Excellent Graduation Thesis",
    honor2: "Third-class University Scholarship",
    honor3: "Three Good Students in School",
    honor4: "National College Students' Art Exhibition Performance Finals: First Prize",
    honor5: "School Sports Meeting 200m Champion",
    contactEyebrow: "Contact",
    contactTitle:
      "Open to conversations on computational imaging, photonics simulation, and physics-aware machine learning.",
    contactDesc:
      "I am open to research collaboration, academic discussion, and opportunities related to computational photonics, inverse problems, and AI for science.",
    phoneHidden: "Phone number is intentionally hidden on this public page.",
    footerText: "Xuxiang Zhang. Built as a personal academic homepage.",
    backToTop: "Back to top",
    languageButton: "中文",
    darkButton: "Dark",
    lightButton: "Light",
  },
  zh: {
    documentTitle: "张栩翔 | 个人主页",
    description:
      "张栩翔的个人学术主页：计算成像、计算光子学、少样本学习与物理-机器学习协同设计。",
    brandName: "张栩翔",
    navResearch: "研究方向",
    navPublications: "代表成果",
    navProjects: "项目经历",
    navExperience: "经历技能",
    navContact: "联系我",
    heroEyebrow: "计算成像 · 计算光子学 · 物理-机器学习协同设计",
    heroTitle: "用物理建模和机器学习，构建更快、更准确的计算成像与光子学系统。",
    heroLead:
      "我目前是上海科技大学电子信息专业硕士研究生，研究兴趣包括计算成像、逆问题、少样本学习和计算光子学。近期工作聚焦于高精度波导本征模计算、光神经网络以及微型计算光谱仪。",
    viewPublications: "查看代表成果",
    getInTouch: "联系我",
    profileName: "张栩翔",
    nativeName: "Xuxiang Zhang",
    profileRole: "电子信息专业硕士研究生",
    profileSchool: "上海科技大学，上海",
    researchEyebrow: "研究方向",
    researchTitle: "研究方向",
    interest1: "计算成像",
    interest2: "少样本学习",
    interest3: "计算光子学",
    interest4: "物理-机器学习协同设计",
    interest5: "逆问题",
    interest6: "数值优化",
    educationEyebrow: "教育经历",
    educationTitle: "教育经历",
    masterTime: "2023.09 - 至今",
    masterSchool: "上海科技大学",
    masterDegree: "电子信息专业硕士，GPA 3.56/4.0",
    masterCourses: "代表课程：深度学习工程实践、应用数值计算、科学与工程中的人工智能等。",
    bachelorTime: "2019.09 - 2023.07",
    bachelorSchool: "华南理工大学",
    bachelorDegree: "智能科学与技术专业本科，GPA 3.67/4.0",
    bachelorCourses: "代表课程：机器学习、优化理论与方法、机器人学基础、数字图像处理等。",
    worksEyebrow: "论文与专利",
    worksTitle: "代表成果",
    paper1Meta: "Optics Express · 第一作者 · 2025",
    paper1Title:
      "High-accuracy eigenmode computation in slab waveguides with arbitrary material profiles: a transfer matrix approach",
    paper1Desc:
      "提出带 PML 的局部高阶传输矩阵本征模求解器，可用于任意材料分布的平板波导，并覆盖导模、泄漏模和 Berenger 模。",
    paper1Result: "在基准算例中达到与 FDM 相当的精度，同时运行时间低于 FDM 的 5%。",
    paperLink: "论文",
    opticaPage: "Optica 页面",
    paper2Meta: "IOPscience · 已发表 · 共同第一作者",
    paper2Title: "Nonlinear Uni-Traveling-Hole Photodiode for Optical Neural Network",
    paper2Desc:
      "将 UTH 光电二极管的 P-I 响应建模为可训练非线性激活函数，并集成到混合光神经网络流程中。",
    paper2Result:
      "在低功耗光电激活条件下，MNIST 准确率达到 98.4%，Fashion-MNIST 准确率达到 89.0%。",
    iopPage: "IOPscience 页面",
    patentMeta: "专利 · 实质审查 · 2025",
    patentTitle: "多层平板波导模式的处理方法、装置、设备、介质及程序",
    patentDesc:
      "构建了用于多层平板波导模式提取的 TMM + PML 边界 + 复根修正方法。",
    patentResult: "申请号：202510447455.6。",
    cnipaPage: "国家知识产权局页面",
    projectsEyebrow: "研究项目",
    projectsTitle: "研究项目",
    project1Title: "微型计算光谱仪",
    project1Desc:
      "搭建 PD 阵列测试与标定系统，构建响应矩阵，并结合度量学习开发类 OMP 的超快速光谱重建算法。",
    project1Item1: "可见光与近红外光谱重建",
    project1Item2: "64 x 64 像素单元实时重建速度超过 30 FPS",
    project1Item3: "论文准备中",
    pendingManuscript: "公开链接将在论文发布后补充",
    project2Title: "少样本学习与跨任务迁移",
    project2Desc:
      "提出基于 ViT 和 Brownian distance covariance 度量的 5-way 1-shot 分类方法，并迁移到 XFEL SPI 与地理定位估计任务。",
    project2Item1: "Mini-ImageNet 提升 +4.28%，CIFAR-10 提升 +4.32%",
    project2Item2: "XFEL SPI 5-shot 准确率 0.892",
    project2Item3: "地理定位估计最高达到 260 FPS",
    pendingLink: "公开链接待补充",
    experienceEyebrow: "经历",
    experienceTitle: "经历与技能",
    internTime: "2024.07 - 至今",
    internTitle: "上海曼光信息科技有限公司，算法工程师实习生",
    internDesc:
      "对比 Lumerical 与 MaxOpticsStudio 的 1D-FDE 模式求解器，并在多层波导模式计算中实现 2.87 倍加速。",
    choirTime: "2020.03 - 2021.12",
    choirTitle: "华南理工大学合唱团，团长",
    choirDesc: "负责排练计划、团队协调、演出组织与内部运营。",
    skillsTitle: "技能",
    skillMetric: "度量学习",
    skillScientific: "科学计算",
    honorsEyebrow: "荣誉",
    honorsTitle: "荣誉奖项",
    honor1: "优秀毕业论文",
    honor2: "校级三等奖学金",
    honor3: "校三好学生",
    honor4: "全国大学生艺术展演活动声乐展演一等奖",
    honor5: "校运动会 200 米冠军",
    contactEyebrow: "联系",
    contactTitle: "欢迎交流计算成像、光子学仿真与物理感知机器学习。",
    contactDesc:
      "我欢迎围绕计算光子学、逆问题、AI for Science 等方向的学术交流、研究合作与相关机会。",
    phoneHidden: "公开主页中已隐藏手机号。",
    footerText: "张栩翔。个人学术主页。",
    backToTop: "回到顶部",
    languageButton: "English",
    darkButton: "深色",
    lightButton: "浅色",
  },
};

function setLanguage(language) {
  const dictionary = translations[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = dictionary.documentTitle;
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", dictionary.description);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  languageToggle.textContent = dictionary.languageButton;
  languageToggle.setAttribute(
    "aria-label",
    language === "zh" ? "Switch to English" : "切换到中文"
  );
  localStorage.setItem("language", language);
}

function currentLanguage() {
  return localStorage.getItem("language") || "en";
}

function setTheme(theme) {
  const dictionary = translations[currentLanguage()];
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? dictionary.lightButton : dictionary.darkButton;
  localStorage.setItem("theme", theme);
}

setLanguage(storedLanguage);
setTheme(storedTheme || (prefersDark ? "dark" : "light"));

languageToggle.addEventListener("click", () => {
  const nextLanguage = currentLanguage() === "zh" ? "en" : "zh";
  setLanguage(nextLanguage);
  setTheme(localStorage.getItem("theme") || "light");
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  setTheme(nextTheme);
});

document.querySelector("#year").textContent = new Date().getFullYear();
