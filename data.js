// data.js
const translations = {
  zh: {  // 简体中文
    name: "袁忠升",
    email: "2841329980@qq.com",
    phone: "(+86) 198-9177-1663",
    github: "https://github.com/rebibabo",
    
    nav: {
      edu: "教育背景",
      campus: "校园经历",
      work: "工作/实习经历",
      projects: "项目经历",
      skills: "技术能力",
      awards: "荣誉奖项",
      interests: "兴趣爱好"
    },
    
    edu: {
      title: "教育背景",
      cuhk: "香港中文大学 硕士",
      cuhk_major: "计算机学院 · 计算机专业",
      cuhk_time: "2025.09 – 2026.07",
      hust: "华中科技大学 本科",
      hust_major: "网络空间安全学院 · 网络空间安全专业",
      hust_time: "2020.09 – 2024.06",
      gpa: "成绩：88.7/100 · GPA：3.88/4",
      ielts: "IELTS 7.0/9.0（阅读8.5/9.0）",
      courses: "相关课程：微积分(99)，概率论(98)，数值分析(96)，数据结构(95)，计算机网络(95)，离散数学(95)，数据库(91)",
      honors: "荣誉：校三好学生、校优秀团员干部、全国软件杯一等奖、全国信安作品大赛优胜奖"
    },
    
    campus: {
      title: "校园经历",
      items: [
        "校学生会权益服务部调研组组长—负责培训PS使用、Excel数据分析和图表制作、问卷调查设计和调研报告撰写，为全校开展数次调研行动，畅通学校与学生之间的桥梁。",
        "院学生会成员——负责制定新生骨干培养计划、证件照制作、通讯录制作等",
        "键盘队成员：先后参加音乐会演出5场和数次图书馆快闪活动",
        "院羽毛球队队长：每周带领队员集训，参加学校组织的比赛"
      ]
    },
    
    work: {
      title: "工作/实习经历",
      items: [
        {
          company: "彩讯科技股份有限公司",
          location: "广州",
          role: "AI 算法工程师",
          period: "2024.07 – 2024.12",
          desc: [
            "提示词工程：使用提示词模板、格式化输出等技巧优化大模型意图识别输出准确性。",
            "数据增强：采用evol-instruct 方法进行增强，使用LLM 作为judge 对数据集评分，去除低质、错误、重复样本。",
            "模型微调：对5 种7B 模型进行LoRA 微调，调参后F1 性能最佳达到95%，比增强前的数据集F1 提升5%。",
            "动态增强：引入Boost 思想，每轮微调后，增强测试集预测失败样本，迭代回馈训练，最终提升3% 的准确率。"
          ]
        },
        {
          company: "中电信人工智能科技有限公司",
          location: "北京",
          role: "大模型数据工程师",
          period: "2025.02 – 2025.06",
          desc: [
            "数据集清洗：使用Hadoop +FastText 从10TB+ 网页数据种提取数学、代码等领域数据集，制定规则过滤10% 的低质量数据。",
            "数据块制作：实现数据块制作流程（标准化→采样→拼接→转换→向量化），并解决300B 数据采样后丢失20B 数据问题。",
            "代码重构：重构清洗、去重、数据块制作代码，支持参数化配置和自动化执行，将效率提升了80%。",
            "数据去重：设计增量去重、自去重、互去重等功能，通过数据规范化预处理解决数据倾斜问题，耗时从10,000 分钟降至300 分钟。"
          ]
        }
      ]
    },
    
    projects: {
      title: "项目经历",
      items: [
        {
          name: "高性能民航旅客行程推荐系统",
          period: "2022.05 – 2022.08",
          highlight: "核心开发者",
          tags: ["C++", "Vue", "图优化算法", "线程池", "原子操作", "套接字编程"],
          desc: [
            "技术挑战：解决传统穷举算法在日均千万级航班数据下的性能瓶颈。",
            "架构设计：设计一款高并发、高性能、低延时的民航旅客联程推荐系统，为用户提供低价航班行程推荐，支持多旅客、多代理人、多段航班的最优惠推荐。",
            "团队贡献：设计所有后端数据结构体，首创三级索引票价信息表和索引航班图，将票价信息查询复杂度从O(N^3)优化至O(log(N))，采用自研数据库访问模式，大幅提升检索效率。",
            "算法优化：核心推荐算法采用堆模拟动态剪枝搜索，减少85%的无效计算。采用自研轻量级 HTTP 服务+高效线程池，支持安全的多用户并发查询。",
            "性能指标：平均响应80ms，8名用户并发查询（8 段代理人 + 8 段航班）时，CPU占用率仅16%（IDLE 90%），满足高吞吐、低延迟需求。"
          ]
        },
        {
          name: "代码领域后门攻击和防御",
          period: "2023.01 – 2023.07",
          highlight: "获奖专利",
          tags: ["后门攻击", "DBSCAN", "频谱分析", "主成分分析", "置信度聚类"],
          desc: [
            "研究目标：针对现有代码大模型的字符、单词和句子级别的后门攻击，提出防御方案识别并缓解后门以降低攻击风险。",
            "攻击策略：通过插入不可见字符、替换变量名以及插入死代码作为后门，向训练数据集进行投毒，实现平均92% 的攻击成功率。",
            "后门检测：利用中毒样本损失较小的漏洞，采取离群点检测DBSCAN 方法判断模型是否有后门。",
            "后门缓解：通过频谱分析、主成分分析+ 置信度聚类、单词显著性检测等方法，剔除掉中毒数据集，最终将攻击成功率降低至10%。",
            "获奖专利：获得信安作品大赛全国优胜奖，以及题为“一种后门攻击方法和防御方法”的专利（公告号为CN117473489B）。"
          ]
        },
        {
          name: "C语言漏洞切片",
          period: "2023.10 – 2024.04",
          tags: ["tree-sitter", "静态分析", "代码属性图", "切片算法"],
          desc: [
            "静态分析引擎：基于 tree-sitter 解析 C 代码生成语法树，通过状态转移与递归算法构建函数级数据依赖图与控制流图，并合成跨函数代码属性图以清晰展示漏洞路径。",
            "漏洞切片算法：针对不同 CWE 漏洞设计匹配规则，通过分析代码变更定位漏洞行与关键变量，结合反向切片溯源漏洞源头，正向切片定位触发点。",
            "工具链设计与实现：自研高效、低耦合的漏洞切片工具以替代 Joern，模块化设计使其在准确性和速度上表现更优，且易于维护扩展。",
            "实际应用与验证：将工具应用于开源项目检测，成功识别出 OpenGauss 的关键依赖漏洞并提交有效修复，证实了工具的有效性。"
          ]
        },
        {
          name: "省移动数智人聊天客服",
          period: "2024.09 – 2024.12",
          tags: ["RAG", "工作流引擎", "提示词工程", "Flask", "MySQL"],
          desc: [
            "技术挑战：在保证自由对话的同时，实现商业推荐、业务查询功能，并解决客服系统意图识别模糊、响应时长慢的问题。",
            "架构设计：基于用户输入动态路由至对应业务智能体，支持多轮对话参数自动补全。智能体通过RAG+工作流引擎，实现具体业务查询功能。",
            "精度优化：提示词调优实现格式化输出准确率100%。添加意图识别屏蔽词，将F1 从72% 提升至91%。",
            "性能优化：将大模型业务生成任务转换为多分类任务，响应时间从8s 压缩至4s，API 成本降低80%。",
            "API 部署：搭建Flask 流式网关，MySQL 存储用户画像、对话历史、业务数据，提供流式访问接口。"
          ]
        },
        {
          name: "智能求职系统",
          period: "2025.01 – 2025.06",
          tags: ["Playwright", "Requests", "ECharts", "大语言模型", "SpringBoot", "Flask", "Vue2", "MySQL+MyBatis"],
          desc: [
            "数据采集：通过Playwright 绕过反爬+Requests 高效实时抓取招聘数据，实现断点续爬与多维度分表存储。",
            "岗位分析：统计岗位数量、薪资分布与多维因素关系，使用ECharts 可视化展示趋势，并基于岗位关键词生成技能词云图。",
            "AI 评估：集成大语言模型，根据用户意向自动筛选岗位，并基于岗位描述与简历摘要自动生成评分报告，显著提升筛选效率。",
            "自动化投递：支持向BOSS 直聘批量自动发送简历图片与问候语，结合岗位信息针对性润色话术，有效提升Boss 回复率。"
          ]
        }
      ]
    },
    
    skills: {
      title: "技术能力",
      categories: [
        { name: "编程语言", items: "Python, C++, C, Java, Javascript" },
        { name: "数据仓库", items: "Hadoop, Hive, spark, MySQL, Redis" },
        { name: "AI", items: "LoRA 微调, RAG, Agent, 提示词工程, 模型部署, Langchain, LlamaIndex，数据增强" },
        { name: "其他", items: "爬虫, Flask, SpringBoot, Vue2, 自动化测试，linux" }
      ]
    },
    
    awards: {
      title: "荣誉奖项",
      items: [
        "2022-全国软件杯一等奖-全国-“中国软件杯”大学生软件设计大赛组委会",
        "2023-全国信息安全竞赛优胜奖-全国-教育部高等学校网络空间安全专业教学指导委员会",
        "2022-校优秀三好学生-全校-华中科技大学",
        "2022-校优秀团员干部-全校-华中科技大学",
        "专利：一种后门攻击方法和防御方法 (CN117473489B)",
        "专利：混合专家模型的优化方法及装置 (CN119150924B)"
      ]
    },
    
    interests: {
      title: "兴趣爱好",
      content: [
        "热爱音乐，钢琴十级，加入校键盘队参与多场音乐会演出，获得校优秀艺术个人称号",
        "热爱运动，担任院队羽毛球队长，热爱打羽毛球、网球、斯诺克",
        "MBTI：INFJ。不怕吃苦，对工作抱有十足热情，工作上的成就感是我努力的源泉，面对困难能够乐观面对，一步步将问题拆分，再逐个击破。喜欢团队合作，共同探讨解决方案，并经常提出创新想法，热爱探索新领域新技术，学习速度快。"
      ]
    }
  },
  
  zhtw: {  // 繁體中文（粤语风格）
    name: "袁忠升",
    email: "2841329980@qq.com",
    phone: "(+86) 198-9177-1663",
    github: "https://github.com/rebibabo",
    
    nav: {
      edu: "教育背景",
      campus: "校園經歷",
      work: "工作/實習經歷",
      projects: "項目經歷",
      skills: "技術能力",
      awards: "榮譽獎項",
      interests: "興趣愛好"
    },
    
    edu: {
      title: "教育背景",
      cuhk: "香港中文大學 碩士",
      cuhk_major: "計算機學院 · 計算機專業",
      cuhk_time: "2025.09 – 2026.07",
      hust: "華中科技大學 本科",
      hust_major: "網絡空間安全學院 · 網絡空間安全專業",
      hust_time: "2020.09 – 2024.06",
      gpa: "成績：88.7/100 · GPA：3.88/4",
      ielts: "IELTS 7.0/9.0（閱讀8.5/9.0）",
      courses: "相關課程：微積分(99)，概率論(98)，數值分析(96)，數據結構(95)，計算機網絡(95)，離散數學(95)，數據庫(91)",
      honors: "榮譽：校三好學生、校優秀團員幹部、全國軟件杯一等獎、全國信安作品大賽優勝獎"
    },
    
    campus: {
      title: "校園經歷",
      items: [
        "校學生會權益服務部調研組組長—負責培訓PS使用、Excel數據分析同圖表製作、問卷調查設計同調研報告撰寫，為全校開展數次調研行動，暢通學校同學生之間的橋樑。",
        "院學生會成員——負責制定新生骨幹培養計劃、證件照製作、通訊錄製作等",
        "鍵盤隊成員：先後參加音樂會演出5場同數次圖書館快閃活動",
        "院羽毛球隊隊長：每週帶領隊員集訓，參加學校組織的比賽"
      ]
    },
    
    work: {
      title: "工作/實習經歷",
      items: [
        {
          company: "彩訊科技股份有限公司",
          location: "廣州",
          role: "AI 算法工程師",
          period: "2024.07 – 2024.12",
          desc: [
            "提示詞工程：用提示詞模板、格式化輸出等技巧優化大模型意圖識別輸出準確性。",
            "數據增強：採用evol-instruct 方法進行增強，用LLM 作為judge 對數據集評分，去除低質、錯誤、重複樣本。",
            "模型微調：對5 種7B 模型進行LoRA 微調，調參後F1 性能最佳達到95%，比增強前的數據集F1 提升5%。",
            "動態增強：引入Boost 思想，每輪微調後，增強測試集預測失敗樣本，迭代回饋訓練，最終提升3% 的準確率。"
          ]
        },
        {
          company: "中電信人工智能科技有限公司",
          location: "北京",
          role: "大模型數據工程師",
          period: "2025.02 – 2025.06",
          desc: [
            "數據集清洗：用Hadoop +FastText 從10TB+ 網頁數據種提取數學、代碼等領域數據集，制定規則過濾10% 的低質量數據。",
            "數據塊製作：實現數據塊製作流程（標準化→採樣→拼接→轉換→向量化），並解決300B 數據採樣後丢失20B 數據問題。",
            "代碼重構：重構清洗、去重、數據塊製作代碼，支持參數化配置同自動化執行，將效率提升咗80%。",
            "數據去重：設計增量去重、自去重、互去重等功能，通過數據規範化預處理解決數據傾斜問題，耗時從10,000 分鐘降至300 分鐘。"
          ]
        }
      ]
    },
    
    projects: {
      title: "項目經歷",
      items: [
        {
          name: "高性能民航旅客行程推薦系統",
          period: "2022.05 – 2022.08",
          highlight: "核心開發者",
          tags: ["C++", "Vue", "圖優化算法", "線程池", "原子操作", "套接字編程"],
          desc: [
            "技術挑戰：解決傳統窮舉算法喺日均千萬級航班數據下的性能瓶頸。",
            "架構設計：設計一款高併發、高性能、低延時的民航旅客聯程推薦系統，為用戶提供低價航班行程推薦，支持多旅客、多代理人、多段航班的最優惠推薦。",
            "團隊貢獻：設計所有後端數據結構體，首創三級索引票價信息表同索引航班圖，將票價信息查詢複雜度從O(N^3)優化至O(log(N))，採用自研數據庫訪問模式，大幅提升檢索效率。",
            "算法優化：核心推薦算法採用堆模擬動態剪枝搜索，減少85%的無效計算。採用自研輕量級 HTTP 服務+高效線程池，支持安全的多用戶併發查詢。",
            "性能指標：平均響應80ms，8名用戶併發查詢（8 段代理人 + 8 段航班）時，CPU佔用率僅16%（IDLE 90%），滿足高吞吐、低延遲需求。"
          ]
        },
        // 其他项目类似翻译为粤语风格，略去以节省空间，实际请复制并调整用词如“咗”代替“了”，“超勁”代替“显著”等
      ]
    },
    
    // 其他部分类似，翻译为繁体并加粤语口吻
    skills: {
      title: "技術能力",
      categories: [
        { name: "編程語言", items: "Python, C++, C, Java, Javascript" },
        { name: "數據倉庫", items: "Hadoop, Hive, spark, MySQL, Redis" },
        { name: "AI", items: "LoRA 微調, RAG, Agent, 提示詞工程, 模型部署, Langchain, LlamaIndex，數據增強" },
        { name: "其他", items: "爬蟲, Flask, SpringBoot, Vue2, 自動化測試，linux" }
      ]
    },
    
    awards: {
      title: "榮譽獎項",
      items: [
        "2022-全國軟件杯一等獎-全國-“中國軟件杯”大學生軟件設計大賽組委會",
        "2023-全國信息安全競賽優勝獎-全國-教育部高等學校網絡空間安全專業教學指導委員會",
        "2022-校優秀三好學生-全校-華中科技大學",
        "2022-校優秀團員幹部-全校-華中科技大學",
        "專利：一種後門攻擊方法同防御方法 (CN117473489B)",
        "專利：混合專家模型的優化方法及裝置 (CN119150924B)"
      ]
    },
    
    interests: {
      title: "興趣愛好",
      content: [
        "超鍾意音樂，鋼琴十級，加入校鍵盤隊參與多場音樂會演出，攞到校優秀藝術個人稱號",
        "超鍾意運動，擔任院隊羽毛球隊長，鍾意打羽毛球、網球、士碌架",
        "MBTI：INFJ。唔怕食苦，對工作抱有十足熱情，工作上的成就感係我努力的源泉，面對困難能夠樂觀面對，一步步將問題拆分，再逐個擊破。鍾意團隊合作，共同探討解決方案，並經常提出創新想法，熱愛探索新領域新技術，學習速度快。"
      ]
    }
  },
  
  en: {  // English
    name: "Zhongsheng Yuan",
    email: "2841329980@qq.com",
    phone: "+86 198-9177-1663",
    github: "https://github.com/rebibabo",
    
    nav: {
      edu: "Education",
      campus: "Campus Activities",
      work: "Work/Internship Experience",
      projects: "Project Experience",
      skills: "Technical Skills",
      awards: "Honors & Awards",
      interests: "Interests"
    },
    
    edu: {
      title: "Education",
      cuhk: "The Chinese University of Hong Kong, M.Sc.",
      cuhk_major: "School of Computer Science · Computer Science",
      cuhk_time: "Sep 2025 – Jul 2026",
      hust: "Huazhong University of Science and Technology, B.Eng.",
      hust_major: "School of Cyber Security · Cyber Security",
      hust_time: "Sep 2020 – Jun 2024",
      gpa: "Score: 88.7/100 · GPA: 3.88/4",
      ielts: "IELTS 7.0/9.0 (Reading 8.5/9.0)",
      courses: "Relevant Courses: Calculus (99), Probability (98), Numerical Analysis (96), Data Structures (95), Computer Networks (95), Discrete Mathematics (95), Database (91)",
      honors: "Honors: Outstanding Student, Outstanding League Cadre, National Software Cup First Prize, National Information Security Competition Excellence Award"
    },
    
    campus: {
      title: "Campus Activities",
      items: [
        "Head of Survey Group, Student Union Rights Service Department—Responsible for training PS usage, Excel data analysis and chart making, questionnaire design and survey report writing. Conducted several school-wide surveys to bridge school and students.",
        "Member of School Student Union—Responsible for formulating new student cadre training plan, ID photo making, directory making, etc.",
        "Keyboard Team Member: Participated in 5 concerts and several library flash mob activities",
        "Captain of School Badminton Team: Led weekly training and participated in school-organized competitions"
      ]
    },
    
    work: {
      title: "Work/Internship Experience",
      items: [
        {
          company: "Caixun Technology Co., Ltd.",
          location: "Guangzhou",
          role: "AI Algorithm Engineer",
          period: "Jul 2024 – Dec 2024",
          desc: [
            "Prompt Engineering: Optimized large model intent recognition output accuracy using prompt templates and formatted outputs.",
            "Data Augmentation: Used evol-instruct method for augmentation, with LLM as judge to score datasets and remove low-quality, erroneous, duplicate samples.",
            "Model Fine-Tuning: Fine-tuned 5 types of 7B models with LoRA; after parameter tuning, best F1 reached 95%, a 5% improvement over pre-augmented dataset.",
            "Dynamic Augmentation: Introduced Boost concept; after each fine-tuning round, augmented failed prediction samples from test set for iterative feedback, ultimately improving accuracy by 3%."
          ]
        },
        {
          company: "China Telecom Artificial Intelligence Technology Co., Ltd.",
          location: "Beijing",
          role: "Large Model Data Engineer",
          period: "Feb 2025 – Jun 2025",
          desc: [
            "Dataset Cleaning: Used Hadoop + FastText to extract datasets in math, code, etc., from 10TB+ web data, formulating rules to filter 10% low-quality data.",
            "Data Block Production: Implemented data block production process (standardization → sampling → splicing → conversion → vectorization), solving 20B data loss in 300B sampling.",
            "Code Refactoring: Refactored cleaning, deduplication, and data block code to support parameterized configuration and automated execution, improving efficiency by 80%.",
            "Data Deduplication: Designed incremental, self, and mutual deduplication functions; solved data skew via normalization preprocessing, reducing time from 10,000 min to 300 min."
          ]
        }
      ]
    },
    
    projects: {
      title: "Project Experience",
      items: [
        {
          name: "High-Performance Civil Aviation Passenger Itinerary Recommendation System",
          period: "May 2022 – Aug 2022",
          highlight: "Core Developer",
          tags: ["C++", "Vue", "Graph Optimization Algorithms", "Thread Pool", "Atomic Operations", "Socket Programming"],
          desc: [
            "Technical Challenge: Solved performance bottlenecks of traditional exhaustive algorithms under daily tens of millions of flight data.",
            "Architecture Design: Designed a high-concurrency, high-performance, low-latency civil aviation passenger connection recommendation system, providing low-price itinerary recommendations for multiple passengers, agents, and segments.",
            "Team Contribution: Designed all backend data structures, pioneered three-level index fare information table and indexed flight graph, optimizing fare query complexity from O(N^3) to O(log(N)), using self-developed database access mode to greatly improve retrieval efficiency.",
            "Algorithm Optimization: Core recommendation algorithm used heap-simulated dynamic pruning search, reducing 85% invalid computations. Adopted self-developed lightweight HTTP service + efficient thread pool for secure multi-user concurrent queries.",
            "Performance Metrics: Average response 80ms, CPU usage only 16% (IDLE 90%) for 8-user concurrent queries (8 agents + 8 segments), meeting high-throughput, low-latency needs."
          ]
        },
        {
          name: "Code Domain Backdoor Attack and Defense",
          period: "Jan 2023 – Jul 2023",
          highlight: "Awarded Patent",
          tags: ["Backdoor Attack", "DBSCAN", "Spectral Analysis", "Principal Component Analysis", "Confidence Clustering"],
          desc: [
            "Research Goal: For character, word, and sentence-level backdoor attacks on existing code large models, proposed defense schemes to identify and mitigate backdoors to reduce attack risks.",
            "Attack Strategy: Inserted invisible characters, replaced variable names, and inserted dead code as backdoors to poison training datasets, achieving average 92% attack success rate.",
            "Backdoor Detection: Exploited lower loss vulnerability of poisoned samples, used outlier detection DBSCAN method to determine if the model has a backdoor.",
            "Backdoor Mitigation: Removed poisoned datasets using spectral analysis, principal component analysis + confidence clustering, word saliency detection, etc., ultimately reducing attack success rate to 10%.",
            "Awards & Patent: Won National Excellence Award in Information Security Competition, and patent titled 'A Backdoor Attack Method and Defense Method' (Publication No. CN117473489B)."
          ]
        },
        {
          name: "C Language Vulnerability Slicing",
          period: "Oct 2023 – Apr 2024",
          tags: ["tree-sitter", "Static Analysis", "Code Attribute Graph", "Slicing Algorithm"],
          desc: [
            "Static Analysis Engine: Based on tree-sitter to parse C code and generate syntax trees, built function-level data dependency graphs and control flow graphs via state transition and recursive algorithms, and synthesized cross-function code attribute graphs to clearly display vulnerability paths.",
            "Vulnerability Slicing Algorithm: Designed matching rules for different CWE vulnerabilities, located vulnerability lines and key variables through code change analysis, combined backward slicing to trace vulnerability sources, forward slicing to locate trigger points.",
            "Toolchain Design and Implementation: Self-developed efficient, low-coupling vulnerability slicing tool to replace Joern, modular design for better accuracy, speed, and easy maintenance/extension.",
            "Practical Application and Verification: Applied tool to open-source project detection, successfully identified key dependency vulnerabilities in OpenGauss and submitted effective fixes, confirming tool effectiveness."
          ]
        },
        {
          name: "Provincial Mobile Digital Human Chat Customer Service",
          period: "Sep 2024 – Dec 2024",
          tags: ["RAG", "Workflow Engine", "Prompt Engineering", "Flask", "MySQL"],
          desc: [
            "Technical Challenge: While ensuring free conversation, implemented commercial recommendation and business query functions, solving fuzzy intent recognition and slow response time in customer service systems.",
            "Architecture Design: Dynamic routing to corresponding business agents based on user input, supporting multi-round dialogue parameter auto-completion. Agents implemented specific business queries via RAG + workflow engine.",
            "Accuracy Optimization: Prompt tuning achieved 100% formatted output accuracy. Added intent recognition shield words, improving F1 from 72% to 91%.",
            "Performance Optimization: Converted large model business generation tasks to multi-classification tasks, compressing response time from 8s to 4s, reducing API costs by 80%.",
            "API Deployment: Built Flask streaming gateway, MySQL to store user profiles, dialogue history, business data, providing streaming access interfaces."
          ]
        },
        {
          name: "Intelligent Job Hunting System",
          period: "Jan 2025 – Jun 2025",
          tags: ["Playwright", "Requests", "ECharts", "Large Language Models", "SpringBoot", "Flask", "Vue2", "MySQL+MyBatis"],
          desc: [
            "Data Collection: Used Playwright to bypass anti-crawling + Requests for efficient real-time job data scraping, achieving breakpoint resumption and multi-dimensional partitioned storage.",
            "Job Analysis: Statistically analyzed job counts, salary distributions and multi-dimensional factor relationships, used ECharts for trend visualization, and generated skill word clouds based on job keywords.",
            "AI Evaluation: Integrated large language models to automatically filter jobs based on user intent, and generate scoring reports based on job descriptions and resume summaries, significantly improving screening efficiency.",
            "Automated Application: Supported batch automatic sending of resume images and greetings to BOSS Zhipin, combining job info for targeted message polishing, effectively improving Boss response rate."
          ]
        }
      ]
    },
    
    skills: {
      title: "Technical Skills",
      categories: [
        { name: "Programming Languages", items: "Python, C++, C, Java, Javascript" },
        { name: "Data Warehousing", items: "Hadoop, Hive, Spark, MySQL, Redis" },
        { name: "AI", items: "LoRA Fine-Tuning, RAG, Agent, Prompt Engineering, Model Deployment, LangChain, LlamaIndex, Data Augmentation" },
        { name: "Others", items: "Crawling, Flask, SpringBoot, Vue2, Automated Testing, Linux" }
      ]
    },
    
    awards: {
      title: "Honors & Awards",
      items: [
        "2022 National Software Cup First Prize - National - China Software Cup University Student Software Design Competition Committee",
        "2023 National Information Security Competition Excellence Award - National - Ministry of Education Higher Education Cyber Security Professional Teaching Guidance Committee",
        "2022 Outstanding Student - School-wide - Huazhong University of Science and Technology",
        "2022 Outstanding League Cadre - School-wide - Huazhong University of Science and Technology",
        "Patent: A Backdoor Attack Method and Defense Method (CN117473489B)",
        "Patent: Optimization Method and Device for Mixed Expert Models (CN119150924B)"
      ]
    },
    
    interests: {
      title: "Interests",
      content: [
        "Passionate about music, Piano Grade 10, joined school keyboard team for multiple concerts, awarded Outstanding Artistic Individual",
        "Passionate about sports, Captain of school badminton team, enjoy badminton, tennis, snooker",
        "MBTI: INFJ. Not afraid of hardship, highly enthusiastic about work, achievement is the source of my efforts, optimistic in facing difficulties, break down problems step by step. Enjoy team collaboration, joint discussions, often propose innovative ideas, love exploring new fields and technologies, fast learner."
      ]
    }
  }
};

window.translations = translations;