// Edit this file, then run: node scripts/build.mjs
// Bio and awards are provisional content from reference homepage 1, as requested.
export const profile = {
  name: 'Ziqiang Dang',
  chineseName: '党自强',
  email: 'ZiqDangQaO@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=SsN-risAAAAJ&hl=en',
  interests: ['GUI Agent', 'MLLM', '3D Vision', 'Computer Graphics', 'AIGC'],
  biography: [
    `I am pursuing a Ph.D. in my third year at Zhejiang University’s State Key Laboratory of CAD&CG. Within the <a href="https://github.com/zju3dv">ZJU3DV group</a>, my advisor is <a href="https://zhpcui.github.io/">Prof. Zhaopeng Cui</a>. Alongside my doctoral studies, I conduct research at Tencent’s LightSpeed Studios through its Project Up Program, collaborating with <a href="https://chenweikai.github.io/">Dr. Weikai Chen</a>. I completed my undergraduate studies at Southeast University between September 2019 and June 2023.`,
    `My work explores reconstructing 3D environments for simulation, animating physical behavior, and generating content with 3D control. I welcome opportunities to collaborate—please get in touch!`
  ]
};

export const papers = [
  {
    id: 'm2-miner', year: 2026, venue: 'ICLR', ccf: 'A', core: 'A*',
    title: 'M²-Miner: Multi-Agent Enhanced MCTS for Mobile GUI Agent Data Mining',
    authors: 'Rui Lv*, Juncheng Mo*, Tianyi Chu, Chen Rao, Hongyi Jing, Jiajie Teng, Jiafu Chen, Shiqi Zhang, Liangzi Ding, Shuo Fang, Huaizhong Lin, Ziqiang Dang†, Chenguang Ma†, Lei Zhao†',
    image: 'm2-miner.webp', imageAlt: 'M²-Miner framework with collaborative agents and intent recycling',
    keywords: ['GUI Agents', 'Data Production', 'Multi-Agent System'],
    abstract: 'M²-Miner automatically gathers mobile GUI training trajectories using Monte Carlo Tree Search. Three specialized agents guide exploration, prioritize actions, and assess outcomes. Intent recycling increases the diversity of collected tasks, while progressive training improves the mining process and the resulting GUI agents.',
    links: {Project: 'https://larry225.github.io/M2-Miner/', Paper: 'https://proceedings.iclr.cc/paper_files/paper/2026/file/0a6059857ae5c82ea9726ee9282a7145-Paper-Conference.pdf', Code: 'https://github.com/ant-research/M2-Miner'},
    scholarId: 'eQOLeE2rZwMC'
  },
  {
    id: 'semtalk', year: 2025, venue: 'ICCV', ccf: 'A', core: 'A*',
    title: 'SemTalk: Holistic Co-speech Motion Generation with Frame-level Semantic Emphasis',
    authors: 'Xiangyue Zhang*, Jianfang Li*, Jiaxu Zhang, Ziqiang Dang, Jianqiang Ren, Liefeng Bo, Zhigang Tu',
    image: 'semtalk.webp', imageAlt: 'SemTalk examples showing gestures synchronized with speech semantics',
    keywords: ['Co-speech Motion', 'Motion Generation', 'VQ-VAE'],
    abstract: 'SemTalk treats speech rhythm and semantic emphasis as complementary sources of human motion. It learns a steady rhythmic foundation and sparse gestures associated with meaning, then combines them using a frame-level semantic score to produce expressive, coordinated motion.',
    links: {Project: 'https://xiangyue-zhang.github.io/SemTalk/', Paper: 'https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_SemTalk_Holistic_Co-speech_Motion_Generation_with_Frame-level_Semantic_Emphasis_ICCV_2025_paper.html', Code: 'https://github.com/Xiangyue-Zhang/SemTalk'},
    scholarId: 'qjMakFHDy7sC'
  },
  {
    id: 'gaussianupdate', year: 2025, venue: 'ICCV', ccf: 'A', core: 'A*',
    title: 'GaussianUpdate: Continual 3D Gaussian Splatting Update for Changing Environments',
    authors: 'Lin Zeng*, Boming Zhao*, Jiarui Hu, Xujie Shen, Ziqiang Dang, Hujun Bao, Zhaopeng Cui',
    image: 'gaussianupdate.webp', imageAlt: 'GaussianUpdate reconstruction of a scene as objects change over time',
    keywords: ['3D Gaussian Splatting', 'Continual Learning', 'Dynamic Scenes'],
    abstract: 'GaussianUpdate maintains a Gaussian scene representation as its environment changes. A staged update process separates different scene changes, while visibility-aware continual learning and generative replay preserve earlier observations without retaining their original images.',
    links: {Project: 'https://zju3dv.github.io/GaussianUpdate/', Paper: 'https://openaccess.thecvf.com/content/ICCV2025/papers/Zeng_GaussianUpdate_Continual_3D_Gaussian_Splatting_Update_for_Changing_Environments_ICCV_2025_paper.pdf'},
    scholarId: 'zYLM7Y9cAGgC'
  },
  {
    id: 'cdvit', year: 2025, venue: 'WACV', ccf: null, core: 'A',
    title: 'Cascaded Dual Vision Transformer for Accurate Facial Landmark Detection',
    authors: 'Ziqiang Dang*, Jianfang Li*, Lin Liu',
    image: 'cdvit.png', imageAlt: 'Cascaded Dual Vision Transformer architecture with long skip connections and spatial-split and channel-split attention',
    keywords: ['Facial Landmarks', 'Vision Transformers'],
    abstract: 'This facial landmark detector combines spatial attention with channel attention to capture the geometric relationships between facial points. Long skip connections deliver low-level image information to successive prediction blocks, improving localization across the WFLW, COFW, and 300W benchmarks.',
    links: {Paper: 'https://openaccess.thecvf.com/content/WACV2025/html/Dang_Cascaded_Dual_Vision_Transformer_for_Accurate_Facial_Landmark_Detection_WACV_2025_paper.html', Code: 'https://github.com/Human3DAIGC/AccurateFacialLandmarkDetection'},
    scholarId: 'd1gkVwhDpl0C'
  },
  {
    id: 'texpro', year: 2025, venue: 'CVMJ', ccf: 'B', core: null, sci: 'Q1',
    title: 'TexPro: Text-guided PBR Texturing with Procedural Material Modeling',
    authors: 'Ziqiang Dang*, Wenqi Dong*, Zesong Yang, Bangbang Yang, Liang Li, Yuewen Ma, Zhaopeng Cui',
    image: 'texpro.webp', imageAlt: 'TexPro text-guided material generation and relighting examples',
    keywords: ['Text-to-3D', 'PBR Materials', 'Procedural Modeling', 'AIGC'],
    abstract: 'TexPro turns text descriptions into physically based materials for existing 3D meshes. It combines generated reference views, differentiable procedural materials, and material reasoning to create editable texture maps that respond to changes in lighting.',
    links: {Paper: 'https://ieeexplore.ieee.org/document/11145197', arXiv: 'https://arxiv.org/abs/2410.15891'},
    scholarId: '9yKSN-GCB0IC'
  },
  {
    id: 'g2s-indoor', year: 2025, venue: 'PRCV', ccf: 'C', core: null,
    title: 'G²S-Indoor: Towards Generalizable Gaussian Splatting for Indoor Scene Reconstruction',
    authors: 'Ru Zhang, Jiarui Hu, Zesong Yang, Ziqiang Dang, Liyuan Cui, Zhaopeng Cui',
    image: 'g2s-indoor.png', imageAlt: 'G²S-Indoor pipeline with MVS-guided sparse voxel allocation, local feature volumes, a Gaussian decoder, and incremental fusion',
    keywords: ['Indoor Reconstruction', '3D Gaussian Splatting', 'Generalization'],
    abstract: 'G²S-Indoor reconstructs indoor environments using a feed-forward Gaussian representation. A structured feature volume learned across scenes supports rapid reconstruction and novel-view rendering, reducing reliance on optimization for each individual environment.',
    links: {Paper: 'https://link.springer.com/chapter/10.1007/978-981-95-5737-0_28'},
    scholarId: 'YsMSGLbcyi4C'
  },
  {
    id: 'momanifold', year: 2024, venue: 'BMVC', ccf: 'C', core: 'A', thcpl: 'B',
    title: 'MoManifold: Learning to Measure 3D Human Motion via Decoupled Joint Acceleration Manifolds',
    authors: 'Ziqiang Dang*, Tianxing Fan*, Boming Zhao, Xujie Shen, Lei Wang, Guofeng Zhang, Zhaopeng Cui',
    image: 'momanifold.png', imageAlt: 'MoManifold human motion sequence with reconstructed mesh overlays and close-up comparisons of leg poses',
    keywords: ['3D Human Motion', 'Motion Priors', 'Neural Distance Fields'],
    abstract: 'MoManifold learns a continuous measure of human motion plausibility from joint acceleration. Its neural distance fields provide an optimization signal for cleaning motion capture, recovering partially observed movements, reducing jitter, and refining motion transitions.',
    links: {Paper: 'https://bmvc2024.org/proceedings/108/'},
    scholarId: 'UeHWp8X0CEIC'
  }
];

export const experiences = [
  {organization:'Ant Group',role:'Algorithm Engineer',date:'Jul. 2025 – Present',logo:'ant.png',logoClass:'ant',current:true},
  {organization:'Qilin Investment',role:'Quantitative Researcher',date:'Mar. 2025 – Jun. 2025',wordmark:'启林投资',logoClass:'qilin'},
  {organization:'Tongyi Lab, Alibaba Group',role:'Research Intern',advisor:'Jianfang Li',date:'Aug. 2024 – Feb. 2025',logo:'alibaba.svg',logoClass:'alibaba'},
  {organization:'Baidu',role:'Algorithm Engineer',date:'Apr. 2024 – Jul. 2024',logo:'baidu.png',logoClass:'baidu'},
  {organization:'OPPO',role:'Research Intern',advisor:'Lei Wang',date:'May 2023 – Aug. 2023',logo:'oppo.svg',logoClass:'oppo'},
  {organization:'Zhejiang University',role:'Master’s Student · State Key Laboratory of CAD&CG',advisor:'Prof. Zhaopeng Cui',advisorUrl:'https://zhpcui.github.io/',date:'Sep. 2022 – Jun. 2025',logo:'zju.png',logoClass:'university'},
  {organization:'Wuhan University',role:'Undergraduate Student · School of Computer Science',date:'Aug. 2018 – Jun. 2022',logo:'whu.png',logoClass:'whu'}
];

export const awards = [
  {name:'Best Graduation Thesis, Southeast University',year:'2023'},
  {name:'National Scholarship, Southeast University',year:'2021'}
];
