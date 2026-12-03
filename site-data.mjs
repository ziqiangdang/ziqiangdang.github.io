// Edit this file, then run: node scripts/build.mjs
// Biography is provisional content from reference homepage 1, as requested.
// Contact email and awards use the user's own information.
export const profile = {
  name: 'Ziqiang Dang',
  chineseName: '党自强',
  photo: 'assets/profile.jpg',
  email: 'ZiqDangQaQ@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=SsN-risAAAAJ&hl=en',
  interests: ['GUI Agent', 'MLLM', '3D Vision', 'Computer Graphics', 'AIGC'],
  biography: [
    `I am pursuing a Ph.D. in my third year at Zhejiang University’s State Key Laboratory of CAD&CG. Within the <a href="https://github.com/zju3dv">ZJU3DV group</a>, my advisor is <a href="https://zhpcui.github.io/">Prof. Zhaopeng Cui</a>. Alongside my doctoral studies, I conduct research at Tencent’s LightSpeed Studios through its Project Up Program, collaborating with <a href="https://chenweikai.github.io/">Dr. Weikai Chen</a>. I completed my undergraduate studies at Southeast University between September 2019 and June 2023.`,
    `My work explores reconstructing 3D environments for simulation, animating physical behavior, and generating content with 3D control. I welcome opportunities to collaborate—please get in touch!`
  ]
};

// Titles, author order and contribution markers audited against the published
// papers on 2026-12-03. Abstracts are concise paraphrases of the original
// abstracts, with project-page and release announcements omitted.
export const papers = [
  {
    id: 'm2-miner', year: 2026, venue: 'ICLR', ccf: 'A', core: 'A*',
    title: 'M²-Miner: Multi-Agent Enhanced MCTS for Mobile GUI Agent Data Mining',
    authors: 'Rui Lv*, Juncheng Mo*, Tianyi Chu, Chen Rao, Hongyi Jing, Jiajie Teng, Jiafu Chen, Shiqi Zhang, Liangzi Ding, Shuo Fang, Huaizhong Lin, Ziqiang Dang†, Chenguang Ma†, Lei Zhao†',
    image: 'm2-miner.png', imageAlt: 'M²-Miner MCTS framework with InferAgent, OrchestraAgent, JudgeAgent, and intent recycling',
    keywords: ['GUI Agents', 'Data Production', 'Multi-Agent System'],
    abstract: 'M²-Miner addresses the cost, quality, and limited diversity of mobile GUI training data through automated Monte Carlo Tree Search. InferAgent, OrchestraAgent, and JudgeAgent coordinate exploration, action prioritization, and outcome assessment. An intent-recycling strategy extracts additional tasks from collected trajectories, while progressive model-in-the-loop training improves mining success. Evaluations show that GUI agents trained on the resulting data achieve leading performance across several mobile GUI benchmarks.',
    links: {Project: 'https://larry225.github.io/M2-Miner/', Paper: 'https://proceedings.iclr.cc/paper_files/paper/2026/file/0a6059857ae5c82ea9726ee9282a7145-Paper-Conference.pdf', Code: 'https://github.com/ant-research/M2-Miner'},
    scholarId: 'eQOLeE2rZwMC'
  },
  {
    id: 'semtalk', year: 2025, venue: 'ICCV', ccf: 'A', core: 'A*',
    title: 'SemTalk: Holistic Co-speech Motion Generation with Frame-level Semantic Emphasis',
    authors: 'Xiangyue Zhang*, Jianfang Li*, Jiaxu Zhang, Ziqiang Dang, Jianqiang Ren, Liefeng Bo, Zhigang Tu†',
    image: 'semtalk.webp', imageAlt: 'SemTalk examples showing gestures synchronized with speech semantics',
    keywords: ['Co-speech Motion', 'Motion Generation', 'VQ-VAE'],
    abstract: 'SemTalk generates speech-associated body motion by separately learning frequent rhythmic movements and sparse gestures that express meaning. Coarse-to-fine cross-attention and a rhythmic consistency objective establish the base motion. Semantic emphasis learning captures infrequent, meaningful gestures, and a learned score at each frame adaptively combines the two motion components. Comparisons on two public datasets show improved motion quality and semantic expressiveness while retaining rhythmic coherence.',
    links: {Project: 'https://xiangyue-zhang.github.io/SemTalk/', Paper: 'https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_SemTalk_Holistic_Co-speech_Motion_Generation_with_Frame-level_Semantic_Emphasis_ICCV_2025_paper.html', Code: 'https://github.com/Xiangyue-Zhang/SemTalk'},
    scholarId: 'qjMakFHDy7sC'
  },
  {
    id: 'gaussianupdate', year: 2025, venue: 'ICCV', ccf: 'A', core: 'A*',
    title: 'GaussianUpdate: Continual 3D Gaussian Splatting Update for Changing Environments',
    authors: 'Lin Zeng*, Boming Zhao*, Jiarui Hu, Xujie Shen, Ziqiang Dang, Hujun Bao, Zhaopeng Cui†',
    image: 'gaussianupdate.webp', imageAlt: 'GaussianUpdate reconstruction of a scene as objects change over time',
    keywords: ['3D Gaussian Splatting', 'Continual Learning', 'Dynamic Scenes'],
    abstract: 'GaussianUpdate combines Gaussian scene representations with continual learning to incorporate new observations while retaining earlier scene information. A staged update process distinguishes lighting variations, object removal, and object addition. Visibility-aware learning uses generated replay views to preserve previous states without storing their original images. Benchmark results demonstrate high-quality, real-time rendering of different scene states and visualization of the changes between them.',
    links: {Project: 'https://zju3dv.github.io/GaussianUpdate/', Paper: 'https://openaccess.thecvf.com/content/ICCV2025/papers/Zeng_GaussianUpdate_Continual_3D_Gaussian_Splatting_Update_for_Changing_Environments_ICCV_2025_paper.pdf'},
    scholarId: 'zYLM7Y9cAGgC'
  },
  {
    id: 'cdvit', year: 2025, venue: 'WACV', ccf: null, core: 'A',
    title: 'Cascaded Dual Vision Transformer for Accurate Facial Landmark Detection',
    authors: 'Ziqiang Dang*, Jianfang Li*†, Lin Liu',
    image: 'cdvit.png', imageAlt: 'Cascaded Dual Vision Transformer architecture with long skip connections and spatial-split and channel-split attention',
    keywords: ['Facial Landmarks', 'Vision Transformers'],
    abstract: 'This facial landmark detector introduces Dual Vision Transformer prediction blocks and long skip connections. Channel-split attention learns relationships between feature channels, treated as basis functions for landmark heatmaps, and complements conventional spatial-split attention. Long skip connections supply low-level image information to every prediction block, limiting information loss from intermediate supervision. Experiments on WFLW, COFW, and 300W show improvements over previous state-of-the-art detectors on all three benchmarks.',
    links: {Paper: 'https://openaccess.thecvf.com/content/WACV2025/html/Dang_Cascaded_Dual_Vision_Transformer_for_Accurate_Facial_Landmark_Detection_WACV_2025_paper.html', Code: 'https://github.com/Human3DAIGC/AccurateFacialLandmarkDetection'},
    scholarId: 'd1gkVwhDpl0C'
  },
  {
    id: 'texpro', year: 2025, venue: 'CVMJ', ccf: 'B', core: null, sci: 'Q1',
    title: 'TexPro: Text-guided PBR texturing with procedural material modeling',
    authors: 'Ziqiang Dang*, Wenqi Dong*, Zesong Yang, Bangbang Yang, Liang Li, Yuewen Ma, Zhaopeng Cui†',
    image: 'texpro.webp', imageAlt: 'TexPro text-guided material generation and relighting examples',
    keywords: ['Text-to-3D', 'PBR Materials', 'Procedural Modeling', 'AIGC'],
    abstract: 'TexPro generates physically based materials for a supplied 3D mesh from a text description. It first synthesizes reference views, then optimizes differentiable procedural materials through rendering. Alignment techniques address inconsistencies between the generated views and mesh geometry, while a material agent uses part-level understanding and object-aware reasoning to classify and match materials. The resulting texture maps support relighting and retain the editability of procedural materials; experiments demonstrate improved texturing quality over earlier methods.',
    links: {Paper: 'https://ieeexplore.ieee.org/document/11145197', arXiv: 'https://arxiv.org/abs/2410.15891'},
    scholarId: '9yKSN-GCB0IC'
  },
  {
    id: 'g2s-indoor', year: 2025, venue: 'PRCV', ccf: 'C', core: null,
    title: 'G²S-Indoor: Towards Generalizable Gaussian Splatting for Indoor Scene Reconstruction',
    authors: 'Ru Zhang, Jiarui Hu, Zesong Yang, Ziqiang Dang, Liyuan Cui, Zhaopeng Cui†',
    image: 'g2s-indoor.png', imageAlt: 'G²S-Indoor pipeline with MVS-guided sparse voxel allocation, local feature volumes, a Gaussian decoder, and incremental fusion',
    keywords: ['Indoor Reconstruction', '3D Gaussian Splatting', 'Generalization'],
    abstract: 'G²S-Indoor reconstructs large indoor environments by predicting Gaussian properties from learned local feature volumes. An error-driven voxel subdivision strategy adds detail where the initial grid resolution is insufficient. Recurrent fusion of local volumes builds a global scene incrementally, enabling rapid reconstruction and photorealistic rendering without per-scene optimization. Experiments on ScanNet show strong rendering quality, and zero-shot evaluations on Replica and ScanNet++ demonstrate generalization across datasets.',
    links: {Paper: 'https://link.springer.com/chapter/10.1007/978-981-95-5737-0_28'},
    scholarId: 'YsMSGLbcyi4C'
  },
  {
    id: 'momanifold', year: 2024, venue: 'BMVC', ccf: 'C', core: 'A', thcpl: 'B',
    title: 'MoManifold: Learning to Measure 3D Human Motion via Decoupled Joint Acceleration Manifolds',
    authors: 'Ziqiang Dang*, Tianxing Fan*, Boming Zhao, Xujie Shen, Lei Wang, Guofeng Zhang, Zhaopeng Cui†',
    image: 'momanifold.png', imageAlt: 'MoManifold human motion sequence with reconstructed mesh overlays and close-up comparisons of leg poses',
    keywords: ['3D Human Motion', 'Motion Priors', 'Neural Distance Fields'],
    abstract: 'MoManifold is a human motion prior that represents plausible movement through neural distance fields over decoupled joint acceleration manifolds. The learned distance provides an explicit measure of motion plausibility and guides optimization for downstream tasks. Experiments show improvements in cleaning captured motion, reconstructing motion from partial 3D observations, reducing jitter in SMPL-based pose estimates, and refining motion in-betweening results.',
    links: {Paper: 'https://bmvc2024.org/proceedings/108/'},
    scholarId: 'UeHWp8X0CEIC'
  }
];

export const experiences = [
  {organization:'Ant Group',role:'Algorithm Engineer',date:'Jul. 2025 – Present',logo:'ant.png',logoClass:'ant',current:true},
  {organization:'Qilin Investment',role:'Quantitative Researcher',date:'Mar. 2025 – Jun. 2025',logo:'qilin.jpg',logoClass:'qilin'},
  {organization:'Tongyi Lab, Alibaba Group',role:'Research Intern',advisor:'Jianfang Li',date:'Aug. 2024 – Feb. 2025',logo:'tongyi.png',logoClass:'tongyi'},
  {organization:'Baidu',role:'Algorithm Engineer',date:'Apr. 2024 – Jul. 2024',logo:'baidu.png',logoClass:'baidu'},
  {organization:'OPPO',role:'Research Intern',advisor:'Lei Wang',date:'May 2023 – Aug. 2023',logo:'oppo.svg',logoClass:'oppo'},
  {organization:'Zhejiang University',role:'Master’s Student · State Key Laboratory of CAD&CG',advisor:'Prof. Zhaopeng Cui',advisorUrl:'https://zhpcui.github.io/',date:'Sep. 2022 – Jun. 2025',logo:'zju.jpg',logoClass:'university university--zju'},
  {organization:'Wuhan University',role:'Undergraduate Student · School of Computer Science',date:'Aug. 2018 – Jun. 2022',logo:'whu.jpg',logoClass:'university university--whu'}
];

export const awards = [
  {name:'Chiang Chen Scholarship, Zhejiang University',year:'2023, 2024'},
  {name:'AEON Scholarship, Wuhan University',year:'2020'},
  {name:'National Scholarship, Wuhan University',year:'2019'}
];
