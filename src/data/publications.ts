export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: string[];
  venue: string;
  kind: "Conference" | "Workshop" | "Preprint";
  description: string;
  thumbnail: string;
  links: { label: string; href: string }[];
  equalContribution?: string[];
}

// One entry per work; preprints are linked from the corresponding conference paper.
// Sources: author/project pages, arXiv, ECVA, PMLR and the KAIST MLAI publication list.
export const publications: Publication[] = [
  {
    id: "float",
    thumbnail: "/assets/publications/float.webp",
    year: 2025,
    title:
      "FLOAT: Generative Motion Latent Flow Matching for Audio-driven Talking Portrait",
    authors: ["Taekyung Ki", "Dongchan Min", "Gyeongsu Chae"],
    venue: "ICCV 2025",
    kind: "Conference",
    description:
      "Audio-driven talking portrait generation with motion latent flow matching.",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2412.01064" },
      {
        label: "Project",
        href: "https://deepbrainai-research.github.io/float/",
      },
      { label: "Code", href: "https://github.com/deepbrainai-research/float" },
    ],
  },
  {
    id: "export3d",
    thumbnail: "/assets/publications/export3d.webp",
    year: 2024,
    title:
      "Learning to Generate Conditional Tri-plane for 3D-aware Expression Controllable Portrait Animation",
    authors: ["Taekyung Ki", "Dongchan Min", "Gyeongsu Chae"],
    venue: "ECCV 2024",
    kind: "Conference",
    description:
      "3D-aware portrait animation with controllable facial expressions and camera views.",
    links: [
      {
        label: "Paper",
        href: "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/00159.pdf",
      },
      { label: "Project", href: "https://export3d.github.io/" },
    ],
  },
  {
    id: "stylelipsync",
    thumbnail: "/assets/publications/stylelipsync.webp",
    year: 2023,
    title: "StyleLipSync: Style-based Personalized Lip-sync Video Generation",
    authors: ["Taekyung Ki", "Dongchan Min"],
    equalContribution: ["Taekyung Ki", "Dongchan Min"],
    venue: "ICCV 2023",
    kind: "Conference",
    description:
      "Personalized lip-sync video generation using a style-based facial prior.",
    links: [
      {
        label: "Paper",
        href: "https://openaccess.thecvf.com/content/ICCV2023/html/Ki_StyleLipSync_Style-based_Personalized_Lip-sync_Video_Generation_ICCV_2023_paper.html",
      },
      { label: "Project", href: "https://stylelipsync.github.io/" },
    ],
  },
  {
    id: "grad-stylespeech",
    thumbnail: "/assets/publications/grad-stylespeech.webp",
    year: 2023,
    title:
      "Grad-StyleSpeech: Any-speaker Adaptive Text-to-Speech Synthesis with Diffusion Models",
    authors: ["Minki Kang", "Dongchan Min", "Sung Ju Hwang"],
    equalContribution: ["Minki Kang", "Dongchan Min"],
    venue: "ICASSP 2023",
    kind: "Conference",
    description:
      "Speaker-adaptive speech synthesis through style-conditioned diffusion models.",
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2211.09383" }],
  },
  {
    id: "portrait-stylization",
    thumbnail: "/assets/publications/portrait-stylization.webp",
    year: 2023,
    title:
      "Context-Preserving Two-Stage Video Domain Translation for Portrait Stylization",
    authors: [
      "Doyeon Kim",
      "Eunji Ko",
      "Hyunsu Kim",
      "Yunji Kim",
      "Junho Kim",
      "Dongchan Min",
      "Junmo Kim",
      "Sung Ju Hwang",
    ],
    venue: "CVPR 2023 · AI for Content Creation Workshop",
    kind: "Workshop",
    description:
      "Temporally consistent portrait video stylization that preserves the source context.",
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2305.19135" }],
  },
  {
    id: "styletalker",
    thumbnail: "/assets/publications/styletalker-framework.webp",
    year: 2022,
    title:
      "StyleTalker: One-shot Style-based Audio-driven Talking Head Video Generation",
    authors: ["Dongchan Min", "Minyoung Song", "Eunji Ko", "Sung Ju Hwang"],
    equalContribution: ["Dongchan Min", "Minyoung Song"],
    venue: "arXiv 2022 · revised 2024",
    kind: "Preprint",
    description:
      "Talking head video generation from a single reference image and speech audio.",
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2208.10922" }],
  },
  {
    id: "distortion-aware",
    thumbnail: "/assets/publications/distortion-aware.webp",
    year: 2022,
    title:
      "Distortion-Aware Network Pruning and Feature Reuse for Real-time Video Segmentation",
    authors: [
      "Hyunsu Rhee",
      "Dongchan Min",
      "Sunil Hwang",
      "Bruno Andreis",
      "Sung Ju Hwang",
    ],
    venue: "NeurIPS 2022 · ML4AD Workshop",
    kind: "Workshop",
    description:
      "Efficient video segmentation through temporal feature reuse and adaptive computation.",
    links: [{ label: "Paper", href: "https://arxiv.org/abs/2206.09604" }],
  },
  {
    id: "meta-stylespeech",
    thumbnail: "/assets/publications/meta-stylespeech.webp",
    year: 2021,
    title: "Meta-StyleSpeech: Multi-Speaker Adaptive Text-to-Speech Generation",
    authors: ["Dongchan Min", "Dong Bok Lee", "Eunho Yang", "Sung Ju Hwang"],
    venue: "ICML 2021",
    kind: "Conference",
    description:
      "Adapting speech synthesis to new speakers from a short reference recording.",
    links: [
      {
        label: "Paper",
        href: "https://proceedings.mlr.press/v139/min21b.html",
      },
      { label: "Project", href: "https://stylespeech.github.io/" },
    ],
  },
  {
    id: "meta-gmvae",
    thumbnail: "/assets/publications/meta-gmvae.webp",
    year: 2021,
    title: "Meta-GMVAE: Mixture of Gaussian VAE for Unsupervised Meta-Learning",
    authors: ["Dong Bok Lee", "Dongchan Min", "Seanie Lee", "Sung Ju Hwang"],
    venue: "ICLR 2021 · Spotlight",
    kind: "Conference",
    description:
      "Learning transferable task structure with a mixture of Gaussian variational autoencoders.",
    links: [
      { label: "Paper", href: "https://openreview.net/forum?id=wS0UFjsNYjn" },
    ],
  },
];
