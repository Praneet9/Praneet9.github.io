// Site content: projects, skills, roles. Every line and number comes from resume.tex.
// Layer 1 fields (title, hook, metric, metricLabel) use plain words.
// Detail fields (summary, bullets, flow, stack) carry the technical names, with acronyms spelled out.
const PROJECTS = [
  { id: "track", lead: "Led & owned", caps: ["research", "perception", "perf"], domain: "Multi-camera video", type: "graph", org: "Hudl", year: "2025–now",
    title: "Cross-camera tracking",
    hook: "Tracks every person across many cameras and gives each one a single ID.",
    metric: "2×", metricLabel: "better tracking scores than the old trackers",
    metric2: "−52%", metric2Label: "average position error, down from 2.44 m to 1.16 m",
    summary: "I designed and built a new tracker from scratch. It is a graph neural network (GNN) based on SUSHI, a research paper on hierarchical graph tracking. It links detections from all cameras, so each person keeps one global ID. I also own the multi-sensor video pipeline that the tracker runs in.",
    bullets: [
      "Led the move to production as a stack of 16 pull requests.",
      "Wrote the C++ inference path with LibTorch and TorchScript. TensorRT cannot run dynamic graphs, so it was not an option.",
      "Built offline and online versions. Both double the tracking metrics of the heuristic trackers.",
      "Moved the Higher Order Tracker (HOT) to online processing, and fixed the stalls and memory failures that broke full-length recordings.",
      "Cut duplicated re-identification (ReID) inference from 4× to 1×.",
      "Cut positional mean absolute error (MAE) by 52%, from 2.44 m to 1.16 m, with camera calibration and projection work.",
      "Built GStreamer elements for multi-stream sync and end-of-stream handling, an output element for a third-party data format, a command-line tool for different cameras, end-to-end tests and tracking visualisers.",
      "Upgraded GStreamer to 1.24.12 across the organisation.",
      "Automated prediction and evaluation on GitHub Actions. Ran hyperparameter sweeps on Kubernetes with Argo Workflows.",
      "Now I plan the tracking improvements and the quarterly deliverables for the product."
    ],
    flow: ["Camera feeds", "Stream sync", "Detection + ReID (DeepStream)", "Hierarchical graph (SUSHI)", "GNN links detections", "One global ID per person"],
    stack: ["PyTorch", "GNN", "LibTorch", "C++", "GStreamer", "DeepStream", "Kubernetes", "Argo"] },
  { id: "rt", lead: "Led model design", caps: ["perf", "perception"], domain: "Live video", type: "grid", org: "Deep Learning Analytics", year: "2021–22",
    title: "Live analytics on 12 video streams",
    hook: "Runs five AI models on twelve 4K video streams at once, live.",
    metric: "12×4K", metricLabel: "video streams processed live by 5 models",
    metric2: "90%+", metric2Label: "accuracy score (AUC) when classifying events in the video",
    summary: "An end-to-end, real-time video analytics pipeline. I led the design and integration of its deep learning models. The pipeline streams in C++ and CUDA on Nvidia A100 servers.",
    bullets: [
      "Used DeepStream, Triton and TensorRT, Nvidia's tools for video pipelines, model serving and fast inference.",
      "Wrote LibTorch code and CUDA kernels for instance segmentation post-processing.",
      "Improved the object detection, instance segmentation, classification and pose estimation models on 4K streams.",
      "Built multi-view 3D pose pipelines with multiple-view geometry.",
      "Built data ingestion and feature extraction for event classification, using XGBoost (a gradient-boosted tree model). It reached 90%+ AUC (area under the curve) and automated hours of manual labelling.",
      "Wrote C++ tools for real-time 3D visualisation with OpenGL, Cinder and Unreal Engine. They overlay 3D reconstructions, live tracking, skeletal pose and analytics graphics on UHD video, with the camera movement synced to the video.",
      "Trained autoencoders and conditional GANs (generative adversarial networks) in PyTorch for floor pattern transfer. Used illumination transfer to copy light and shadow, and tested PyVista and Blender for rendering."
    ],
    flow: ["12 × 4K cameras", "CUDA streams", "5 models (Triton, TensorRT)", "CUDA post-processing", "3D pose + events", "3D overlay (OpenGL)"],
    stack: ["C++", "CUDA", "DeepStream", "Triton", "TensorRT", "LibTorch", "OpenGL", "Unreal"] },
  { id: "nav", lead: "Built", caps: ["perf", "perception", "research"], domain: "Robotics", type: "lidar", org: "Blackstraw.ai", year: "2019–21",
    title: "Self-driving mini-truck",
    hook: "Made a robot truck map its surroundings 5× faster, and find its way without GPS.",
    metric: "5×", metricLabel: "faster obstacle mapping (4 → 20 frames per second)",
    summary: "An autonomous navigation system for mini-trucks. It maps obstacles from LiDAR, detects objects and plans a path. All modules talk to each other over ROS (Robot Operating System).",
    bullets: [
      "Sped up occupancy grid generation from LiDAR by 5× (4 fps to 20 fps) with C++ and ROS. An occupancy grid is a map of which cells around the truck are free or blocked.",
      "Integrated all modules with ROS inter-process communication.",
      "Designed real-time detection and instance segmentation with Yolact++.",
      "Tested SLAM (simultaneous localisation and mapping) for path planning.",
      "Designed a new Neural Path Planner. Its branched architecture uses human priors to reach intermediate waypoints without GPS."
    ],
    flow: ["LiDAR points", "Occupancy grid (C++)", "Detection + segmentation (Yolact++)", "Neural Path Planner", "Waypoints"],
    stack: ["C++", "ROS", "LiDAR", "Yolact++", "SLAM"] },
  { id: "sim", lead: "Led AI", caps: ["perception", "research"], domain: "Defence simulation", type: "splat", org: "Hadean", year: "2024–25",
    title: "AI for training simulations",
    hook: "Rebuilds 3D scenes from drone footage and plans training scenarios with language models.",
    metric: "11", metricLabel: "systems packaged and deployed with Docker",
    summary: "Hadean builds simulation software for military training. I was the main AI expert in the team. I led the AI work and shaped the direction of the AI projects.",
    bullets: [
      "Evaluated NeRFs (neural radiance fields) and Gaussian Splatting to re-render 3D scenes from partial ground and drone footage.",
      "Built scenario creation and orchestration with LLMs (large language models): function calling, platoon formations, directional cues and lat-long movement.",
      "Wrote the UI and backend in React and Flask, and demoed them to clients.",
      "Built computer-generated forces (CGF) in C++ with EnTT, an entity-component-system library, and GDAL, a geospatial library. The CGF supports spatial reasoning and dynamic force generation.",
      "Dockerized 11 systems and wrote Git workflows for their builds. Patched them to work with legacy versions, and deployed them with Docker Compose, health checks and failure handling.",
      "Built a RAG (retrieval-augmented generation) system on Gemma 2 to check doctrine, in an air-gapped network (no internet access). It replaced an instruction-based LLM with a 100,000-token context window, and cost 80% less than Gemini 1.5 Pro calls, with no loss in accuracy."
    ],
    flow: ["Ground + drone footage", "NeRF / Gaussian Splatting", "3D scene", "LLM scenario planner", "CGF in C++", "Simulation"],
    stack: ["NeRF", "Gaussian Splatting", "LLMs", "C++", "EnTT", "GDAL", "React", "Flask", "Docker"] },
  { id: "hrms", lead: "Built & deployed", caps: ["perf"], domain: "Video safety", type: "cams", org: "Blackstraw.ai", year: "2020",
    title: "Safety monitoring on 40 cameras",
    hook: "Checks 40 live camera feeds for safety rules, at a fifth of the server cost.",
    metric: "−80%", metricLabel: "server cost",
    summary: "A real-time risk monitoring system for live CCTV. It checks social distancing and face masks.",
    bullets: [
      "Refined YOLOv3 (an object detector) and DeepSORT (a multi-object tracker).",
      "Improved face-mask detection by changing the colour mode of the training data.",
      "Optimised the models with TensorRT for 2× throughput.",
      "Deployed the system on DeepStream 5 for 40 cameras. This cut server cost by 80%.",
      "Built CI/CD with Docker and Jenkins on AWS."
    ],
    flow: ["40 camera feeds", "YOLOv3 (TensorRT)", "DeepSORT tracking", "Risk checks"],
    stack: ["YOLOv3", "DeepSORT", "TensorRT", "DeepStream 5", "AWS"] },
  { id: "docs", lead: "Built", caps: ["perception"], domain: "Documents", type: "table", org: "Blackstraw.ai", year: "2019–21",
    title: "Reading invoices and receipts",
    hook: "Finds the tables in scanned documents and pulls out the right fields.",
    metric: "90%+", metricLabel: "extraction accuracy (up from 70%)",
    summary: "Table, row and column segmentation for invoices and receipts, with rules that pick out each field.",
    bullets: [
      "Segmented rows, columns and tables with Mask R-CNN, an instance segmentation model.",
      "Added spatial and representation rules for entity extraction. Accuracy rose from 70% to over 90%."
    ],
    flow: ["Scanned invoice", "Rows + columns (Mask R-CNN)", "Spatial rules", "Fields"],
    stack: ["Mask R-CNN", "PyTorch"] },
  { id: "mafat", lead: "Competed", caps: ["research"], domain: "Radar", type: "radar", org: "Competition", year: "2020",
    title: "Radar challenge: human or animal?",
    hook: "Tells people from animals using only radar signals. Ranked 23rd in the world.",
    metric: "#23", metricLabel: "global rank on the public leaderboard, among about 300 teams",
    metric2: "0.9028", metric2Label: "ROC AUC (accuracy score)",
    summary: "A data science competition run by the Israeli Ministry of Defense and its Directorate of Defense Research & Development (DDR&D). The task: tell people from animals using signals from ground radars that watch a fixed area. Each sample is a 32 × 128 grid of readings, and only about 500 of the roughly 6,000 samples were people. The result was 23rd place among about 300 teams.",
    bullets: [
      "Built a CRNN (convolutional recurrent neural network) from scratch. The convolutional layers pick out patterns in each signal, and the LSTM (long short-term memory) layers follow how those patterns change over time.",
      "Found that people and animals look very alike in the raw signal, so the model has to read patterns in both space and time.",
      "Handled the imbalance, about 500 human samples against about 5,500 animal ones, with Focal Loss (a loss that gives the rare class more weight) and hyperparameter tuning.",
      "Used an ensemble that picks the better score of two strong models. Also explored transformers to lift the score."
    ],
    flow: ["Radar segment", "CRNN", "Focal Loss", "Ensemble", "Human / animal"],
    stack: ["PyTorch", "CRNN", "LSTM", "Focal Loss"], link: "https://github.com/Praneet9/mafat-radar-challenge-seekers" },
  { id: "segformer", lead: "Built", caps: ["perception"], domain: "Aerial imagery", type: "segment", org: "Deep Learning Analytics", year: "2022",
    title: "Labelling drone photos pixel by pixel",
    hook: "Labels every pixel of an aerial drone photo, and anyone can try it in the browser.",
    metric: "Live", metricLabel: "demo on HuggingFace Spaces, where you can upload your own photo",
    metric2: "121", metric2Label: "claps on the Medium article about how I trained it",
    summary: "SegFormer is a transformer model for semantic segmentation: it gives every pixel in an image a class, such as building, road or tree. At Deep Learning Analytics I trained it on a public dataset of aerial photos taken by drones, then published the model and a live demo on the company's HuggingFace account and wrote up the training on Medium.",
    bullets: [
      "Trained SegFormer, a transformer for semantic segmentation, on aerial drone photos.",
      "Wrote the data preparation, including crop-based data augmentation.",
      "Published the trained model on the HuggingFace Model Hub, with a live demo app on HuggingFace Spaces where you can try it on your own image.",
      "Wrote an article on the training for Geek Culture on Medium. The code is open source, with 22 stars on GitHub."
    ],
    flow: ["Drone photo", "Crops + augmentation", "SegFormer (transformer)", "A class for every pixel", "Live demo"],
    stack: ["PyTorch", "HuggingFace", "SegFormer", "Python"], link: "https://github.com/Praneet9/SegFormer_Segmentation",
    extra: [["Live demo ↗", "https://huggingface.co/spaces/deep-learning-analytics/segformer_semantic_segmentation"], ["Article ↗", "https://medium.com/geekculture/semantic-segmentation-with-segformer-2501543d2be4"]] },
  { id: "relie", lead: "Built", caps: ["research", "perception"], domain: "Documents", type: "relie", org: "Open source", year: "2020",
    title: "Invoice fields from a Google paper (ReLIE)",
    hook: "My open-source version of Google Research's ReLIE paper. It finds the invoice number, date and total on a scanned form.",
    metric: "98", metricLabel: "stars on GitHub, my most-starred repository",
    summary: "ReLIE (Representation Learning for Information Extraction) is a Google Research paper on reading form-like documents. OCR finds every word on the page. Then, for each field, the model scores every word that could be the answer, such as every date, by looking at the words around it, and picks the best one. The paper leaves parts of the method out, so I filled those gaps myself.",
    bullets: [
      "Built the scoring network from the paper from scratch in PyTorch, and filled in the parts the paper leaves out.",
      "Labelled my own invoices (invoice number, date and total) with labelImg, and trained on them together with a public dataset.",
      "Used Tesseract 4 OCR (optical character recognition) with its LSTM model to find the words and their positions.",
      "Used Focal Loss for the imbalance: on each page only a few words are the right answer and most are not.",
      "Released it as open source. It is my most-starred repository, with 98 stars on GitHub."
    ],
    flow: ["Scanned invoice", "Tesseract OCR", "Candidate words", "Neighbour words", "Scoring network", "Number, date, total"],
    stack: ["PyTorch", "Tesseract", "labelImg", "Focal Loss"], link: "https://github.com/Praneet9/Representation-Learning-for-Information-Extraction",
    extra: [["The paper ↗", "https://research.google/pubs/pub49122/"]] }
];

// Capability pillars: layer 1. Each has a proof metric and evidence across companies and domains.
const PILLARS = [
  { id: "perception", n: "01", title: "Computer vision and 3D", short: "Vision & 3D",
    line: "Turns camera and sensor data into where things are, in 3D.",
    metric: "2.4 → 1.2 m", metricLabel: "Multi-camera tracking: average error in each person's position, down from 2.44 m to 1.16 m",
    proof: [["track", "Calibrated cameras and projected people into 3D space"], ["rt", "Built 3D pose from several camera views"],
      ["nav", "Built obstacle maps from LiDAR for a self-driving truck"], ["sim", "Tested 3D scene rebuilding from drone footage"], ["docs", "Found tables in scanned invoices (accuracy 70% → 90%+)"], ["segformer", "Trained a transformer to label every pixel of drone photos"]] },
  { id: "perf", n: "02", title: "Speed and scale", short: "Speed",
    line: "Makes AI models run in real time, on big servers and on small devices.",
    metric: "5×", metricLabel: "Robot truck: LiDAR obstacle maps went from 4 to 20 updates per second",
    proof: [["nav", "Obstacle mapping 5× faster (4 → 20 fps)"], ["rt", "Five models on twelve 4K streams, live"], ["hrms", "2× throughput and 80% lower server cost"],
      ["track", "Duplicate re-identification work cut from 4× to 1×"]], },
  { id: "research", n: "03", title: "Research to product", short: "Research",
    line: "Reads the paper, builds the model, and puts it in front of users.",
    metric: "2×", metricLabel: "Tracker built from a research paper: double the old tracking scores, shipped in 16 pull requests",
    proof: [["track", "Turned the SUSHI paper into a production tracker"], ["track", "Set up automatic evaluation and tuning runs"],
      ["nav", "Designed a path planner that works without GPS"], ["mafat", "Built a radar classifier from scratch (23rd in the world)"], ["relie", "Turned Google's ReLIE paper into open-source code"]] }
];
const CAP_LABEL = Object.fromEntries(PILLARS.map(p => [p.id, p.short]));

// Concept visuals for each pillar
function pillarViz(id) {
  id = ({ perception: "spatial", perf: "realtime" })[id] || id;
  const o = [`<svg viewBox="0 0 320 180" class="viz" aria-hidden="true" preserveAspectRatio="xMidYMid meet">`];
  const dash = `<animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1s" repeatCount="indefinite"/>`;
  if (id === "research") {
    o.push(`<rect x="18" y="34" width="70" height="96" rx="3" class="v-tile"/>`);
    for (let i = 0; i < 7; i++) o.push(`<line x1="28" y1="${50 + i * 10}" x2="${i % 3 === 2 ? 60 : 78}" y2="${50 + i * 10}" class="v-line" style="stroke-opacity:.5"/>`);
    o.push(`<text x="28" y="124" class="v-lab">arXiv</text><path d="M92 82 L 116 82" class="v-edge">${dash}</path>`);
    const N = [[140, 50], [140, 82], [140, 114], [180, 66], [180, 98], [214, 82]];
    [[0,3],[1,3],[1,4],[2,4],[3,5],[4,5],[0,4]].forEach(([a,b]) => o.push(`<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" class="v-line"/>`));
    N.forEach(([x, y], i) => o.push(`<circle cx="${x}" cy="${y}" r="${i === 5 ? 8 : 6}" class="${i === 5 ? "v-acc" : "v-ghost"}"/>`));
    o.push(`<path d="M224 82 L 246 82" class="v-edge">${dash}</path><rect x="250" y="56" width="52" height="52" rx="4" class="v-box"/><rect x="262" y="68" width="28" height="28" class="v-acc"/>`);
    for (let i = 0; i < 4; i++) o.push(`<line x1="${258 + i * 12}" y1="50" x2="${258 + i * 12}" y2="56" class="v-line"/><line x1="${258 + i * 12}" y1="108" x2="${258 + i * 12}" y2="114" class="v-line"/>`);
    o.push(`<text x="20" y="160" class="v-lab">PAPER → ARCHITECTURE → PRODUCTION C++</text>`);
  } else if (id === "realtime") {
    for (let i = 0; i < 12; i++) { const y = 18 + i * 12;
      o.push(`<line x1="16" y1="${y}" x2="304" y2="${y}" class="v-line" style="stroke-opacity:.18"/>`);
      o.push(`<rect y="${y - 3}" width="14" height="6" rx="2" class="v-acc"><animate attributeName="x" from="10" to="300" dur="${1.6 + (i % 4) * .25}s" begin="${(i * .17).toFixed(2)}s" repeatCount="indefinite"/></rect>`); }
    o.push(`<rect x="140" y="8" width="40" height="150" rx="5" class="v-box"/><text x="146" y="172" class="v-lab">GPU</text><text x="16" y="172" class="v-lab">12 × 4K IN</text><text x="236" y="172" class="v-lab">REAL TIME OUT</text>`);
  } else if (id === "spatial") {
    for (let i = 0; i <= 8; i++) { const t = i / 8; o.push(`<line x1="${100 + 120 * t}" y1="70" x2="${10 + 300 * t}" y2="170" class="v-line" style="stroke-opacity:.35"/>`); }
    for (let i = 0; i <= 5; i++) { const t = i / 5, y = 70 + 100 * t * t; o.push(`<line x1="${100 - 90 * (y - 70) / 100}" y1="${y}" x2="${220 + 90 * (y - 70) / 100}" y2="${y}" class="v-line" style="stroke-opacity:.35"/>`); }
    const C = [[30, 30], [160, 14], [290, 30]];
    C.forEach(([x, y]) => o.push(`<rect x="${x - 10}" y="${y - 7}" width="20" height="14" rx="2" class="v-acc"/><line x1="${x}" y1="${y}" x2="170" y2="122" class="v-edge">${dash}</line>`));
    o.push(`<circle cx="170" cy="122" r="6" class="v-acc"/><circle cx="170" cy="122" r="6" class="v-box"><animate attributeName="r" values="6;18" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite"/></circle><text x="180" y="140" class="v-lab">x, y in world space</text>`);
  }
  o.push("</svg>"); return o.join("");
}

const ROLES = [
  { org: "Hudl", title: "Machine Learning Engineer II", when: "Jul 2025 – now", where: "London",
    line: "Hudl makes video analysis tools for sport. I work on multi-camera tracking: the tracker, the video pipeline, camera calibration and the evaluation tools.",
    tags: ["Tracking", "Video pipelines", "Calibration"], proj: ["track"] },
  { org: "Hadean", title: "Research Engineer", when: "Apr 2024 – Jun 2025", where: "London",
    line: "I was the team's main AI expert, on simulation software for military training.",
    tags: ["3D scenes", "LLMs", "C++"], proj: ["sim"] },
  { org: "University of Sheffield", title: "MSc Autonomous and Intelligent Systems", when: "2022 – 2023", where: "Sheffield",
    line: "Graduated with Distinction. My dissertation was on explainable AI for cancer cell images.", tags: ["Distinction"], proj: [],
    more: [
      "Dissertation: compared four ways of showing which parts of a cell image a classifier used (GradCAM, layer-wise relevance propagation, saliency maps and visual attention). I scored them with deletion and addition tests, and wrote the scoring code from scratch.",
      "Led an industry project on deep reinforcement learning in additive manufacturing (3D printing).",
      "Led the team with the best results in the cohort on the Anasazi agent-based simulation, matching the best published results from 2009.",
      "Wrote a bash script and a Docker image so that the cohort and later students could set up the Repast simulation library easily."
    ] },
  { org: "Deep Learning Analytics", title: "Machine Learning Engineer", when: "Aug 2021 – Sep 2022", where: "Remote (Canada)",
    line: "Live analytics on twelve 4K video streams, 3D pose and live 3D graphics.", tags: ["Real time", "GPUs", "3D pose"], proj: ["rt", "segformer"],
    more: [
      "Made data processing 8× faster, from 2 hours to 15 minutes, by vectorising pandas code and moving it to cuDF (dataframes on the GPU).",
      "Built the data pipeline and a branched deep model from scratch, with 3D convolutions and LSTMs, to predict rain attenuation (signal loss in rain) from spatial and sensor data."
    ] },
  { org: "Blackstraw.ai", title: "Data Scientist / ML Engineer", when: "Sep 2019 – Aug 2021", where: "Mumbai",
    line: "Self-driving, video safety and document AI. Named Outstanding Performer in Q2 and Q3 2020, and Q1 2021.", tags: ["Edge AI", "Robotics", "Video"],
    proj: ["nav", "hrms", "docs"] },
  { org: "Vidgyor Media Technologies", title: "Machine Learning Engineer", when: "Jun 2019 – Aug 2019", where: "Bangalore",
    line: "A three-month role on an ad (advertisement) detection system for video streams.", tags: ["Video", "Tooling"], proj: [],
    more: [
      "Rebuilt the pipeline with modular code, better data retention practices and standard steps for future changes.",
      "Reduced false alarms by improving the pattern recognition.",
      "Built a tool for adding and testing new ad patterns on live or saved streams. Adding, testing and releasing a pattern went from 2 days to 5 minutes.",
      "Built a proof of concept for audio fingerprinting to support the ad detection."
    ] },
  { org: "Mumbai University", title: "B.E. in Computer Science", when: "2015 – 2019", where: "Mumbai",
    line: "My first degree. Alongside it I ran the college programming club and organised a state-level hackathon.", tags: ["Degree"], proj: [],
    more: [
      "Head of The Programmer's Club at the college.",
      "Lead organiser of the ERR_404 2.0 state-level hackathon, and part of the core and technical committee for the first ERR_404.",
      "Reached the Smart India Hackathon grand finale in 2018, and was first runner-up at two state-level hackathons in 2017.",
      "Assisted the PhD research project of Dr Saiqa Khan, an assistant professor, on plant disease detection with IoT (sensors) and machine learning."
    ] }
];

const SKILLS = [
  { g: "Vision & tracking", s: ["Multi-object tracking", "Detection / segmentation", "Pose & multi-view geometry", "Camera calibration"] },
  { g: "Real-time & GPU", s: ["CUDA", "TensorRT / Triton", "DeepStream / GStreamer", "LibTorch / ONNX"] },
  { g: "Modelling", s: ["PyTorch", "GNNs", "LLMs & RAG", "GANs / AutoEncoders"] },
  { g: "Systems", s: ["C++", "Python", "ROS", "Docker / K8s / Argo"] }
];
// ===================== SKILL DEPTH: OWNER, PLEASE CHECK =====================
// These values are ESTIMATES from the resume bullets, not facts from it.
// Depth per role: 0 = not used, 1 = used, 2 = regular, 3 = core.
// Columns: Blackstraw, DLA (Deep Learning Analytics), Hadean, Hudl.
// Used by the skills heatmap. Edit here only.
const HEAT_COLS = ["Blackstraw", "DLA", "Hadean", "Hudl"];
const HEAT_YEARS = ["2019–21", "2021–22", "2024–25", "2025–now"];
const HEAT = {
  "Multi-object tracking": [2,2,0,3], "Detection / segmentation": [3,3,1,2], "Pose & multi-view geometry": [0,3,1,2], "Camera calibration": [0,2,0,3],
  "CUDA": [2,3,0,1], "TensorRT / Triton": [3,3,0,1], "DeepStream / GStreamer": [2,3,0,3], "LibTorch / ONNX": [1,3,0,3],
  "PyTorch": [3,3,2,3], "GNNs": [0,0,0,3], "LLMs & RAG": [0,0,3,0], "GANs / AutoEncoders": [0,2,1,0],
  "C++": [2,3,3,3], "Python": [3,3,3,3], "ROS": [3,0,0,0], "Docker / K8s / Argo": [2,1,3,3]
};
// ================== END SKILL DEPTH ==================

// Which projects used each skill (from the resume). Used to link skills to projects.
const SKILL_PROJECTS = {
  "Multi-object tracking": ["track", "hrms"], "Detection / segmentation": ["rt", "hrms", "nav", "docs", "segformer"], "Pose & multi-view geometry": ["rt", "track"], "Camera calibration": ["track", "rt"],
  "CUDA": ["rt"], "TensorRT / Triton": ["rt", "hrms"], "DeepStream / GStreamer": ["track", "rt", "hrms"], "LibTorch / ONNX": ["track", "rt"],
  "PyTorch": ["track", "rt", "mafat", "relie", "segformer"], "GNNs": ["track"], "LLMs & RAG": ["sim"], "GANs / AutoEncoders": ["rt"],
  "C++": ["track", "rt", "nav", "sim"], "Python": ["track", "rt", "sim", "docs", "mafat", "relie", "segformer"], "ROS": ["nav"], "Docker / K8s / Argo": ["track", "sim", "hrms"]
};
// =============================================================================

// Full toolkit, copied from the Technical Skills section of resume.tex
const TOOLKIT = [
  { g: "Development", s: ["Python", "C", "C++", "CUDA", "SQL", "Flask", "Django", "FastAPI", "Redis", "Kafka", "ROS", "Bash"] },
  { g: "Machine learning", s: ["PyTorch", "PyTorch Distributed", "TensorFlow", "Keras", "scikit-learn"] },
  { g: "Deployment", s: ["Git", "Docker", "Kubernetes", "Argo Workflows", "GitHub Actions", "DeepStream", "GStreamer", "TensorRT", "Triton", "ONNX", "OpenVINO", "AWS"] },
  { g: "Libraries", s: ["LibTorch", "OpenCV", "HuggingFace", "NLTK", "cuDF", "Pandas", "NumPy", "Matplotlib"] }
];

// More projects: shown as a compact list under Projects. u = link, ul = its label, s = GitHub stars (checked 16 Dec 2026)
const MORE = [
  { t: "Docify: reading Indian ID cards", k: "App", y: "2019", s: 35, u: "https://github.com/Praneet9/Docify", ul: "GitHub",
    d: "A web service that reads the details from a photo of an Indian ID card (Aadhaar, PAN or driving licence) and returns them as JSON. It finds the text with a text detection model (CTPN) and reads it with Tesseract OCR (optical character recognition)." },
  { t: "Explaining cancer cell classifiers", k: "MSc dissertation", y: "2023",
    d: "I compared GradCAM, layer-wise relevance propagation, saliency maps and visual attention, which show which parts of a cell image a model used. I scored them by deleting or adding the highlighted parts and watching the model's confidence, and wrote the scoring code from scratch." },
  { t: "Travel mode from GPS traces", k: "Research paper", y: "2023", u: "https://www.sciencedirect.com/science/article/pii/S0968090X22003709", ul: "The paper",
    d: "My version of the paper Trajectory-as-a-Sequence, which tells whether a trip was on foot, by bike, by car or by taxi. I cleaned a 5 GB dataset in five steps (pandas vectorisation and multiprocessing), built features from the GPS points, and trained a sequence model (convolutional encoder, bidirectional LSTM decoder) from scratch." },
  { t: "Open-source ventilator software", k: "Open source", u: "https://github.com/pez-globo/pufferfish-software", ul: "GitHub",
    d: "Software for Pufferfish, an open-source ICU ventilator designed to be cheap and quick to build. I automated its install on Raspberry Pi with PhD researchers from Stanford University and the University of Utah, wrote system services for each software part, and added security and failure handling." },
  { t: "Visualising what an LSTM learns", k: "Deep learning", y: "2019", s: 24, u: "https://github.com/Praneet9/Visualising-LSTM-Activations", ul: "GitHub",
    d: "Shows what single cells of a text-generating LSTM (a recurrent neural network) respond to, as colour maps over the text. I wrote it up on Medium." },
  { t: "Skin disease check on Telegram", k: "Hackathon", y: "2019", s: 16, u: "https://github.com/Praneet9/Skin_Disease", ul: "GitHub",
    d: "Built in 24 hours at the Unscript 2k19 hackathon. You send a photo of your skin to a Telegram bot, and it names the likely skin disease or says the skin looks healthy." },
  { t: "Tomato plant disorder detection", k: "Research", y: "2018", u: "https://github.com/Praneet9/Plant_Monitor", ul: "GitHub",
    d: "Predicts disorders in tomato plants from leaf photos and from IoT sensor readings, using two separate models. The paper was published at the Asia-Pacific Federation for Information Technology in Agriculture (AFITA) conference at IIT Bombay." }
];

const HONOURS = [
  { n: "Outstanding Performer, 3 times", d: "Blackstraw.ai · Q2, Q3 2020 · Q1 2021", u: "#experience" },
  { n: "MSc with Distinction", d: "University of Sheffield", u: "#experience" },
  { n: "23rd of about 300 teams, MAFAT radar challenge", d: "case →", u: "work/mafat/" },
  { n: "Smart India Hackathon, grand finale", d: "national level · 2018" },
  { n: "First runner-up, KJSCE hackathon", d: "state level · 2017" },
  { n: "First runner-up, ITSA hackathon", d: "state level · 2017" }
];

// c = Medium claps, static as of 16 Dec 2026 (shown only from 10 up)
const WRITING = [
  { t: "Supercharging Pandas: 3600x faster with vectorization and cuDF", p: "Medium · 2023", u: "https://praneet9.medium.com/supercharging-pandas-3600x-faster-with-vectorization-and-cudf-11147145172f", c: 2 },
  { t: "Detecting defects in PCBs with YOLOX using OpenMMLab", p: "Towards Data Science · 2022", u: "https://medium.com/data-science/detecting-defects-in-pcbs-with-yolox-using-openmmlab-91c1775ac884", c: 18 },
  { t: "Semantic Segmentation with SegFormer", p: "Geek Culture · 2022", u: "https://medium.com/geekculture/semantic-segmentation-with-segformer-2501543d2be4", c: 121 },
  { t: "Real-time Object Detection on CPU", p: "Towards Data Science · 2021", u: "https://medium.com/data-science/real-time-object-detection-on-cpu-9f77d32deeaf", c: 101 },
  { t: "Distributed Training in PyTorch, Part 1: Distributed Data Parallel", p: "Analytics Vidhya · 2021", u: "https://medium.com/analytics-vidhya/distributed-training-in-pytorch-part-1-distributed-data-parallel-ae5c645e74cb", c: 54 },
  { t: "Visualising LSTM Activations in Keras", p: "Towards Data Science · 2020", u: "https://medium.com/data-science/visualising-lstm-activations-in-keras-b50206da96ff", c: 369 },
  { t: "Indian financial markets in the pandemic", p: "open report · 2020", u: "https://github.com/Praneet9/financial-markets-analysis-2020" },
  { t: "Disorder detection of tomato plants", p: "AFITA conference, IIT Bombay · 2018" }
];

const CERTS = [
  { n: "Deep Learning Specialisation", d: "Coursera" },
  { n: "30 Days of Federated Learning", d: "OpenMined" }
];

const OSS = [
  { n: "pufferfish-software", d: "Core deployment contributor, open-source low-cost ventilator", u: "https://github.com/pez-globo/pufferfish-software" },
  { n: "kornia", d: "Feature for the differentiable CV library for PyTorch", u: "https://github.com/kornia/kornia" },
  { n: "unifyai/ivy", d: "Two features for the ML framework", u: "https://github.com/unifyai/ivy" },
  { n: "tensorrt_demos", d: "Fixed the YOLOv3 TensorRT conversion bug", u: "https://github.com/jkjung-avt/tensorrt_demos" }
];

// Procedural, animated project visuals (SVG + SMIL). Colours come from CSS classes:
// v-line, v-edge, v-box, v-acc, v-ghost, v-tile, v-lab, v-big, v-hot
function viz(type, seed = 1) {
  let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const W = 320, H = 200, o = [`<svg viewBox="0 0 ${W} ${H}" class="viz" aria-hidden="true" preserveAspectRatio="xMidYMid meet">`];
  const dash = (d = "-16") => `<animate attributeName="stroke-dashoffset" from="0" to="${d}" dur="1s" repeatCount="indefinite"/>`;
  // a person, origin at the waist, about 25 units tall at s = 1
  const fig = (x, y, s = 1, cls = "v-fig") => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-11" r="3.3" class="${cls}"/><path d="M-4.5 -6.5h9a2 2 0 0 1 2 2v8h-2.6v7h-2.7v-6.5h-1.4v6.5h-2.7v-7h-2.6v-8a2 2 0 0 1 2-2z" class="${cls}"/></g>`;
  // a small label chip: ID, status or flag
  const tag = (x, y, t, bg = "v-tagbg", fg = "v-tagt") => `<rect x="${x}" y="${y}" width="${(t.length * 3.9 + 5).toFixed(1)}" height="8" rx="1.5" class="${bg}"/><text x="${x + 2.5}" y="${y + 6}" class="${fg}">${t}</text>`;
  if (type === "graph") {
    // three cameras see the same people; a GNN links them, so each person gets one ID on a top-down map
    const cams = [10, 112, 214], ids = [["03", "07", "11"], ["14", "07", "02"], ["05", "09", "07"]];
    cams.forEach((x, c) => {
      o.push(`<rect x="${x}" y="8" width="96" height="70" rx="3" class="v-tile"/><text x="${x + 4}" y="17" class="v-lab" style="font-size:7px">CAM ${c + 1}</text>`);
      ids[c].forEach((id, k) => { const px = x + 20 + k * 28 + (rnd() - .5) * 6, py = 52 + (k % 2) * 6, me = id === "07", dx = (k === 1 ? -1 : 1) * (4 + rnd() * 5);
        o.push(`<g><g transform="translate(${px.toFixed(1)} ${py})">${fig(0, 0, .9)}<rect x="-7.5" y="-15" width="15" height="26" class="${me ? "v-box" : "v-boxm"}"/>${tag(-7.5, -25, id, me ? "v-accbg" : "v-tagbg", me ? "v-tagi" : "v-tagt")}</g>
          <animateTransform attributeName="transform" type="translate" values="0 0;${dx.toFixed(1)} 0;0 0" dur="${(3 + rnd() * 2).toFixed(1)}s" repeatCount="indefinite"/></g>`); });
      o.push(`<path d="M${x + 48} 78 C ${x + 48} 88, 160 82, 160 88" class="v-edge" fill="none">${dash()}</path>`);
    });
    o.push(`<rect x="140" y="86" width="40" height="13" rx="6.5" class="v-accbg"/><text x="160" y="95" text-anchor="middle" class="v-tagi" style="font-size:7px">GNN</text><line x1="160" y1="99" x2="160" y2="108" class="v-edge"/>
      <rect x="10" y="108" width="300" height="76" rx="3" class="v-tile"/>`);
    ["03", "11", "14", "02", "05", "09", "07", "12", "06"].forEach((id, i) => { const cx = 34 + i * 31, cy = 146, rx = 8 + rnd() * 12, ry = 8 + rnd() * 14, me = id === "07",
      d = `M${(cx - rx).toFixed(1)} ${cy} a${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 0 ${(2 * rx).toFixed(1)} 0 a${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 0 ${(-2 * rx).toFixed(1)} 0`;
      if (me) o.push(`<path d="${d}" class="v-edge" fill="none" opacity=".45"/>`);
      o.push(`<g>${me ? `<circle r="4" class="v-acc"/><circle r="4" class="v-box"><animate attributeName="r" values="4;10" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite"/></circle>` : `<circle r="3.2" class="v-fig"/>`}<text x="5" y="-4" class="v-tagt"${me ? ' style="fill:var(--acc);font-weight:600"' : ""}>${id}</text>
        <animateMotion dur="${(6 + rnd() * 5).toFixed(1)}s" repeatCount="indefinite" path="${d}"${i % 2 ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ""}/></g>`); });
    o.push(`<text x="12" y="196" class="v-lab">3 CAMERAS → 1 ID PER PERSON · TOP-DOWN</text>`);
  } else if (type === "grid") {
    // 12 x 4K tiles flowing through 5 model stages
    for (let i = 0; i < 12; i++) { const x = 14 + (i % 3) * 46, y = 14 + Math.floor(i / 3) * 44, bx = x + 8 + rnd() * 20;
      o.push(`<rect x="${x}" y="${y}" width="40" height="38" rx="2" class="v-tile"/><rect x="${bx}" y="${y + 8 + rnd() * 6}" width="7" height="13" class="v-box"/><text x="${x + 3}" y="${y + 35}" class="v-lab" style="font-size:7px">4K·${String(i + 1).padStart(2, "0")}</text>`); }
    ["DETECT", "SEGMENT", "ATTRIBS", "POSE", "EVENTS"].forEach((m, i) => { const y = 16 + i * 35;
      o.push(`<path d="M152 ${30 + Math.min(i, 3) * 44} C 175 ${30 + Math.min(i, 3) * 44}, 175 ${y + 13}, 196 ${y + 13}" class="v-edge" fill="none">${dash()}</path>
      <rect x="196" y="${y}" width="76" height="26" rx="4" class="v-tile"/><text x="204" y="${y + 17}" class="v-lab">${m}</text>
      <rect x="196" y="${y}" width="0" height="26" rx="4" class="v-hot"><animate attributeName="width" values="0;76;0" dur="2.4s" begin="${i * .3}s" repeatCount="indefinite"/></rect>`); });
    o.push(`<path d="M272 100 L298 100" class="v-edge">${dash()}</path><g transform="translate(300 100)"><polygon points="-6,-18 10,-10 10,10 -6,18" class="v-acc"/></g><text x="184" y="194" class="v-lab">A100 · TRITON · TENSORRT</text>`);
  } else if (type === "lidar") {
    // top-down: LiDAR points build an occupancy grid around the truck while it drives a planned path to a waypoint
    for (let x = 0; x <= 320; x += 16) o.push(`<line x1="${x}" y1="0" x2="${x}" y2="192" class="v-line" style="stroke-opacity:.06"/>`);
    for (let y = 0; y <= 192; y += 16) o.push(`<line x1="0" y1="${y}" x2="320" y2="${y}" class="v-line" style="stroke-opacity:.06"/>`);
    [[2, 2, 3, 2], [12, 1, 2, 2], [9, 9, 3, 2], [17, 7, 2, 3], [6, 6, 1, 1], [1, 7, 3, 1]].forEach(([c, rw, w, h]) => {
      const X = c * 16, Y = rw * 16, Wd = w * 16, Hd = h * 16;
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) o.push(`<rect x="${X + i * 16 + 1}" y="${Y + j * 16 + 1}" width="14" height="14" rx="1.5" class="v-hot" style="opacity:.28"/>`);
      o.push(`<rect x="${X + 1}" y="${Y + 1}" width="${Wd - 2}" height="${Hd - 2}" rx="2" class="v-box"/>`);
      for (let k = 0; k < 4 + w * h * 3; k++) { const e = rnd(), [px, py] = [[X + e * Wd, Y], [X + Wd, Y + e * Hd], [X + e * Wd, Y + Hd], [X, Y + e * Hd]][Math.floor(rnd() * 4)];
        o.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r=".9" class="v-acc"/>`); }
    });
    const path = "M24 172 C 70 168, 96 140, 140 124 S 230 96, 296 30";
    o.push(`<path d="${path}" class="v-edge" fill="none" stroke-width="2">${dash()}</path>`);
    [[140, 124], [222, 99]].forEach(([x, y]) => o.push(`<rect x="${x - 3}" y="${y - 3}" width="6" height="6" transform="rotate(45 ${x} ${y})" class="v-tile" style="stroke:var(--acc)"/>`));
    o.push(`<g transform="translate(296 30)"><line x1="0" y1="0" x2="0" y2="-15" class="v-line" style="stroke-opacity:1"/><polygon points="0,-15 11,-11.5 0,-8" class="v-acc"/></g><text x="250" y="16" class="v-lab">WAYPOINT</text>
      <g><circle r="22" class="v-line" fill="none" stroke-dasharray="2 3" style="stroke-opacity:.35"/><circle r="38" class="v-line" fill="none" stroke-dasharray="2 4" style="stroke-opacity:.2"/>
        <g><path d="M0 0 L 40 -12 A 42 42 0 0 1 40 12 Z" class="v-hot"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.2s" repeatCount="indefinite"/></g>
        <rect x="-11" y="-5.5" width="15" height="11" rx="1.5" class="v-tile" style="stroke:var(--acc);stroke-width:1.4"/><rect x="5" y="-5" width="7" height="10" rx="2" class="v-acc"/>
        <animateMotion dur="10s" repeatCount="indefinite" rotate="auto" path="${path}"/></g>
      <rect x="4" y="182" width="190" height="14" rx="2" style="fill:var(--surface-2);opacity:.9"/><text x="8" y="192" class="v-lab">LIDAR → OCCUPANCY GRID · 20 FPS · NO GPS</text>`);
  } else if (type === "splat") {
    // left: a small block of terrain rebuilt as Gaussian splats from drone footage; right: an LLM turns a plain order into a unit movement
    // a small block of terrain rebuilt from drone footage: two peaks, shaded mesh, cut sides, splats on the surface
    const g = (u, v, a, b, w) => Math.exp(-((u - a) ** 2 + (v - b) ** 2) / (2 * w * w));
    const hgt = (u, v) => g(u, v, .3, .42, .12) + .68 * g(u, v, .72, .62, .11) + .04 * Math.sin(u * 9) * Math.cos(v * 7) + .05;
    const P = (u, v, h) => [24 + u * 120 + v * 56, 172 - u * 8 - v * 58 - h * 82], pt = q => q.map(n => n.toFixed(1)).join(",");
    const N = 14, base = -.2, edge = (f, rev) => { const a = []; for (let k = 0; k <= N; k++) a.push(f(k / N)); return rev ? a.reverse() : a; };
    o.push(`<polygon points="${[...edge(t => P(t, 0, hgt(t, 0))), ...edge(t => P(t, 0, base), 1)].map(pt).join(" ")}" class="v-side"/>
      <polygon points="${[...edge(t => P(1, t, hgt(1, t))), ...edge(t => P(1, t, base), 1)].map(pt).join(" ")}" class="v-side" style="fill-opacity:.2"/>`);
    for (let j = N - 1; j >= 0; j--) for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1) / N, v0 = j / N, v1 = (j + 1) / N;
      const q = [P(u0, v0, hgt(u0, v0)), P(u1, v0, hgt(u1, v0)), P(u1, v1, hgt(u1, v1)), P(u0, v1, hgt(u0, v1))].map(pt).join(" ");
      const shade = Math.min(.55, Math.max(.05, .2 - (hgt(u1, v0) - hgt(u0, v0)) * 2.2 + (hgt(u0, v1) - hgt(u0, v0)) * 1.2));
      o.push(`<polygon points="${q}" class="v-tile" style="stroke-width:.4"/><polygon points="${q}" class="v-acc" opacity="${shade.toFixed(2)}"/>`); }
    for (let k = 0; k < 46; k++) { const u = rnd(), v = rnd(), [x, y] = P(u, v, hgt(u, v));
      o.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(1.6 + rnd() * 2.2).toFixed(1)}" ry="${(1 + rnd() * 1.2).toFixed(1)}" class="v-acc" opacity="${(.25 + rnd() * .35).toFixed(2)}"/>`); }
    [[.12, .2], [.16, .3], [.85, .2], [.9, .32], [.55, .85]].forEach(([u, v]) => { for (let k = 0; k < 3; k++) { const [x, y] = P(u + (rnd() - .5) * .05, v + (rnd() - .5) * .05, hgt(u, v));
      o.push(`<polygon points="${x.toFixed(1)},${(y - 9).toFixed(1)} ${(x + 3).toFixed(1)},${y.toFixed(1)} ${(x - 3).toFixed(1)},${y.toFixed(1)}" class="v-tree"/>`); } });
    o.push(`<polyline points="${edge(t => { const u = .05 + t * .9, v = .18 + .5 * t * t; return P(u, v, hgt(u, v) + .01); }).map(pt).join(" ")}" class="v-edge" fill="none" style="stroke-opacity:.8"/>`);
    o.push(`<g><polygon points="0,4 -38,92 38,92" class="v-hot" style="opacity:.1"/><path d="M-38 92 L0 4 L38 92" class="v-edge" fill="none" style="stroke-opacity:.6"/><rect x="-12" y="-4" width="24" height="8" rx="3" class="v-acc"/><line x1="-18" y1="-6" x2="-6" y2="-6" class="v-line" style="stroke-opacity:.8"/><line x1="6" y1="-6" x2="18" y2="-6" class="v-line" style="stroke-opacity:.8"/>
        <animateTransform attributeName="transform" type="translate" values="70 6;150 10;70 6" dur="9s" repeatCount="indefinite"/></g>
      <text x="14" y="196" class="v-lab">LOCAL TERRAIN FROM DRONE FOOTAGE</text>
      <rect x="208" y="8" width="104" height="184" rx="4" class="v-tile"/><text x="214" y="20" class="v-lab" style="font-size:7px">SCENARIO · LLM</text>
      <rect x="214" y="26" width="92" height="30" rx="4" class="v-ghost"/><text x="219" y="38" class="v-txt">2nd platoon: wedge,</text><text x="219" y="49" class="v-txt">move north-east</text>`);
    for (let i = 0; i <= 4; i++) o.push(`<line x1="214" y1="${70 + i * 24}" x2="306" y2="${70 + i * 24}" class="v-line" style="stroke-opacity:.18"/><line x1="${214 + i * 23}" y1="70" x2="${214 + i * 23}" y2="166" class="v-line" style="stroke-opacity:.18"/>`);
    o.push(`<path d="M226 156 L 292 84" class="v-edge" fill="none">${dash()}</path><polygon points="294,82 284,85 291,92" class="v-acc"/>
      <g>${[[0, 0], [-9, 7], [9, 7]].map(([x, y]) => `<polygon points="${x},${y - 5} ${x + 4.5},${y + 3} ${x - 4.5},${y + 3}" class="v-acc"/>`).join("")}<animateMotion dur="5s" repeatCount="indefinite" path="M230 150 L 284 92"/></g>
      <text x="214" y="182" class="v-lab" style="font-size:7px">LAT-LONG · CGF IN C++</text>`);
  } else if (type === "cams") {
    // one live feed checked for distancing and face masks, with breaches flagged; the other feeds on the right
    const dur = 'dur="5s" repeatCount="indefinite"', kt = 'keyTimes="0;.4;.6;1"';
    o.push(`<rect x="8" y="8" width="200" height="146" rx="3" class="v-tile"/><text x="13" y="18" class="v-lab" style="font-size:7px">CAM 17 · LIVE</text>
      <circle cx="200" cy="15" r="2.5" class="v-warnbg"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>
      <line x1="8" y1="136" x2="208" y2="136" class="v-line" style="stroke-opacity:.15"/>
      <g transform="translate(150 70)">${fig(0, 0, .9)}<rect x="-2.8" y="-11" width="5.6" height="2.6" rx=".8" class="v-okbg"/><rect x="-7.5" y="-15" width="15" height="26" class="v-ok"/>${tag(-7.5, -25, "MASK OK", "v-okbg", "v-tagi")}</g>
      <g><g transform="translate(40 118)">${fig(0, 0, 1.5)}<rect x="-11" y="-23" width="22" height="40" class="v-ok"/></g><animateTransform attributeName="transform" type="translate" values="0 0;26 0;26 0;0 0" ${kt} ${dur}/></g>
      <g><g transform="translate(120 118)">${fig(0, 0, 1.5)}<rect x="-11" y="-23" width="22" height="40" class="v-ok"/></g><animateTransform attributeName="transform" type="translate" values="0 0;-26 0;-26 0;0 0" ${kt} ${dur}/></g>
      <g opacity="0"><rect x="55" y="95" width="22" height="40" class="v-warn"/><rect x="83" y="95" width="22" height="40" class="v-warn"/><line x1="77" y1="128" x2="83" y2="128" class="v-warn"/>
        ${tag(60, 82, "TOO CLOSE", "v-warnbg", "v-tagi")}<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.38;.42;.6;.64" ${dur} calcMode="discrete"/></g>
      <g transform="translate(176 120)">${fig(0, 0, 1.5)}<rect x="-8" y="-24" width="16" height="13" class="v-warn"><animate attributeName="opacity" values="1;.25;1" dur="1.1s" repeatCount="indefinite"/></rect>${tag(-16, -35, "NO MASK", "v-warnbg", "v-tagi")}</g>
      <text x="218" y="20" class="v-lab" style="font-size:7px">40 CAMERAS</text>`);
    for (let i = 0; i < 40; i++) { const x = 218 + (i % 5) * 19, y = 28 + Math.floor(i / 5) * 18, me = i === 16, hot = [3, 11, 22, 34].includes(i);
      o.push(`<rect x="${x}" y="${y}" width="16" height="14" rx="1.5" class="${me ? "v-box" : hot ? "v-warn" : "v-tile"}"${me ? ' style="fill:var(--soft)"' : ""}>${hot ? `<animate attributeName="opacity" values="1;.3;1" dur="${(1 + rnd()).toFixed(1)}s" repeatCount="indefinite"/>` : ""}</rect>`); }
    o.push(`<text x="10" y="172" class="v-lab">DISTANCING + FACE MASKS · FLAGGED LIVE</text>`);
  } else if (type === "table") {
    // a scanned invoice: find the header and the table, then read each field into a clean record
    const scrib = (x, y, w, op = .35) => `<line x1="${x}" y1="${y}" x2="${(x + w).toFixed(1)}" y2="${y}" class="v-line" style="stroke-opacity:${op};stroke-width:1.6;stroke-linecap:round"/>`;
    o.push(`<rect x="10" y="8" width="168" height="184" rx="3" class="v-tile"/>
      <rect x="20" y="18" width="20" height="14" rx="2" class="v-ghost"/><text x="44" y="25" class="v-txt" style="font-weight:600">Acme Supplies Ltd</text>${scrib(44, 30, 44, .3)}
      <text x="168" y="25" text-anchor="end" class="v-txt" style="font-weight:600;font-size:8px">INVOICE</text><text x="168" y="32" text-anchor="end" class="v-lab" style="font-size:5.5px">No. 0042 · 12/03/2021</text>`);
    for (let i = 0; i < 3; i++) o.push(scrib(20, 44 + i * 5, 34 + rnd() * 26));
    o.push(`<rect x="18" y="62" width="152" height="10" class="v-ghost"/><text x="22" y="69" class="v-lab" style="font-size:5.5px">ITEM</text><text x="118" y="69" class="v-lab" style="font-size:5.5px">QTY</text><text x="166" y="69" text-anchor="end" class="v-lab" style="font-size:5.5px">AMOUNT</text>`);
    ["120.00", "480.00", "64.50", "310.00", "265.50"].forEach((a, i) => { const y = 74 + i * 13;
      o.push(`${scrib(22, y + 6, 40 + rnd() * 44, .4)}<text x="120" y="${y + 8}" class="v-txt">${1 + Math.floor(rnd() * 9)}</text><text x="166" y="${y + 8}" text-anchor="end" class="v-txt">${a}</text><line x1="18" y1="${y + 12}" x2="170" y2="${y + 12}" class="v-line" style="stroke-opacity:.12"/>`); });
    o.push(`<text x="106" y="149" class="v-lab" style="font-size:6px">TOTAL</text><text x="166" y="149" text-anchor="end" class="v-txt" style="font-weight:600">1,240.00</text>
      <path d="M22 172 c6 -10 10 6 16 -2 s8 -8 12 0 s6 6 12 -4" class="v-line" fill="none" style="stroke-opacity:.5;stroke-width:1.2"/><line x1="20" y1="178" x2="78" y2="178" class="v-line" style="stroke-opacity:.25"/>
      <rect x="16" y="14" width="156" height="22" class="v-box"/><rect x="16" y="60" width="156" height="79" class="v-box" stroke-dasharray="4 3"/><rect x="102" y="141" width="70" height="12" class="v-box"/>
      <rect x="16" y="73" width="156" height="13" class="v-hot"><animate attributeName="y" values="73;86;99;112;125" dur="3s" calcMode="discrete" repeatCount="indefinite"/></rect>
      <rect x="188" y="8" width="124" height="184" rx="3" class="v-tile"/><text x="194" y="20" class="v-lab" style="font-size:7px">EXTRACTED FIELDS</text>
      <path d="M172 25 C 180 25, 182 40, 188 40" class="v-edge" fill="none">${dash()}</path>`);
    [["VENDOR", "Acme Supplies Ltd"], ["INVOICE NO.", "0042"], ["DATE", "12/03/2021"], ["LINE ITEMS", "5"], ["TOTAL", "1,240.00"]].forEach(([k, v], i) => { const y = 32 + i * 28;
      o.push(`<text x="194" y="${y + 6}" class="v-lab" style="font-size:5.5px">${k}</text><rect x="194" y="${y + 9}" width="112" height="13" rx="2" class="v-tagbg"/>
        <text x="198" y="${y + 18}" class="v-txt">${v}<animate attributeName="opacity" values="0;1;0" keyTimes="0;${(.1 + i * .14).toFixed(2)};.92" dur="5s" calcMode="discrete" repeatCount="indefinite"/></text>`); });
    o.push(`<text x="194" y="184" class="v-lab" style="font-size:6.5px">ACCURACY 70% → 90%+</text>`);
  } else if (type === "segment") {
    // a drone photo, and its pixel labels sweeping across it: buildings, roads, trees, grass, cars
    const cid = `seg${seed}`, kt = 'keyTimes="0;.45;.55;.95;1" dur="8s" repeatCount="indefinite"';
    const roofs = [[22, 20, 50, 36], [84, 24, 44, 30], [178, 20, 56, 40], [246, 26, 50, 32], [24, 128, 46, 30], [86, 126, 40, 34], [180, 128, 48, 32], [244, 124, 54, 38]];
    const trees = [[78, 74, 8], [134, 70, 7], [96, 84, 6], [204, 76, 9], [222, 84, 6], [292, 74, 8], [62, 86, 6]];
    const cars = [[40, 104, 11, 6], [222, 110, 11, 6], [154, 38, 6, 11], [270, 104, 11, 6]];
    const layer = (grass, road, roof, tree, car) => `<rect x="10" y="10" width="300" height="160" class="${grass[0]}" opacity="${grass[1]}"/>
      <rect x="10" y="100" width="300" height="18" class="${road[0]}" opacity="${road[1]}"/><rect x="150" y="10" width="16" height="160" class="${road[0]}" opacity="${road[1]}"/>
      ${roofs.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${roof[0]}" opacity="${roof[1]}"/>`).join("")}
      ${trees.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="${tree[0]}" opacity="${tree[1]}"/>`).join("")}
      ${cars.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" class="${car[0]}" opacity="${car[1]}"/>`).join("")}`;
    o.push(`<defs><clipPath id="${cid}"><rect x="10" y="10" width="0" height="160"><animate attributeName="width" values="0;300;300;0;0" ${kt}/></rect></clipPath></defs>
      <rect x="10" y="10" width="300" height="160" rx="3" class="v-tile"/>
      ${layer(["v-fig", .12], ["v-fig", .32], ["v-fig", .55], ["v-fig", .75], ["v-fig", .95])}
      ${roofs.map(([x, y, w, h]) => `<line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" class="v-line" style="stroke-opacity:.35"/>`).join("")}
      <g clip-path="url(#${cid})">${layer(["v-okbg", .28], ["v-fig", .45], ["v-acc", .85], ["v-okbg", .9], ["v-warnbg", 1])}</g>
      <line x1="10" y1="10" x2="10" y2="170" class="v-box" style="stroke-width:2"><animate attributeName="x1" values="10;310;310;10;10" ${kt}/><animate attributeName="x2" values="10;310;310;10;10" ${kt}/></line>
      ${tag(14, 14, "LABELS", "v-accbg", "v-tagi")}<rect x="276" y="14" width="30" height="8" rx="1.5" class="v-tagbg"/><text x="278.5" y="20" class="v-tagt">PHOTO</text>`);
    [["BUILDING", "v-acc", .85, 12], ["ROAD", "v-fig", .45, 82], ["TREE", "v-okbg", .9, 132], ["GRASS", "v-okbg", .28, 182], ["CAR", "v-warnbg", 1, 240]].forEach(([n, c, op, x]) =>
      o.push(`<rect x="${x}" y="181" width="8" height="8" rx="1.5" class="${c}" opacity="${op}"/><text x="${x + 12}" y="188" class="v-lab">${n}</text>`));
  } else if (type === "relie") {
    // ReLIE: OCR finds every word; each candidate date is scored from the words around it, and the best one wins
    const dur = 'dur="6s" repeatCount="indefinite"';
    o.push(`<rect x="10" y="10" width="170" height="182" rx="3" class="v-tile"/><rect x="18" y="18" width="24" height="12" rx="2" class="v-ghost"/>
      <text x="172" y="26" text-anchor="end" class="v-txt" style="font-weight:600;font-size:8px">INVOICE</text>
      <text x="104" y="40" class="v-txt">Date</text><text x="134" y="40" class="v-txt">12/03/2021</text>
      <text x="104" y="52" class="v-txt">No.</text><text x="134" y="52" class="v-txt">0042</text>`);
    for (let r = 0; r < 6; r++) { let x = 18; while (x < 166) { const w = 8 + rnd() * 22; if (x + w > 172) break; o.push(`<rect x="${x.toFixed(1)}" y="${66 + r * 11}" width="${w.toFixed(1)}" height="4" rx="1" class="v-fig" opacity=".28"/>`); x += w + 5; } }
    o.push(`<text x="18" y="144" class="v-txt">Due</text><text x="40" y="144" class="v-txt">30/03/2021</text>
      <text x="104" y="160" class="v-txt">Total</text><text x="134" y="160" class="v-txt" style="font-weight:600">1,240.00</text>
      <text x="18" y="184" class="v-lab" style="font-size:5.5px">Printed 02/04/2021</text>
      <rect x="131" y="33" width="44" height="10" class="v-box" stroke-dasharray="3 2"/><rect x="37" y="137" width="44" height="10" class="v-box" stroke-dasharray="3 2"/><rect x="44" y="178" width="35" height="9" class="v-box" stroke-dasharray="3 2"/>
      <rect x="131" y="33" width="44" height="10" class="v-box" style="stroke-width:2.2" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.32;.36;.9;.95" ${dur} calcMode="discrete"/></rect>
      ${[[101, 33, 20, 10], [101, 45, 16, 10], [132, 45, 19, 10], [139, 18, 35, 10]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="v-hot" style="opacity:.22"/>`).join("")}
      ${[[131, 37, 121, 37], [131, 42, 117, 48], [146, 43, 143, 45], [160, 33, 160, 28]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="v-edge" style="stroke-width:1;stroke-dasharray:2 2"/>`).join("")}
      <path d="M175 38 C 184 38, 184 64, 192 64" class="v-edge" fill="none">${dash()}</path>
      <rect x="190" y="10" width="120" height="182" rx="3" class="v-tile"/><text x="196" y="22" class="v-lab" style="font-size:6px">FIELD</text><text x="196" y="33" class="v-txt" style="font-weight:600;font-size:8px">Invoice date</text>
      <text x="196" y="52" class="v-lab" style="font-size:6px">CANDIDATES · SCORE</text>`);
    [["12/03/2021", 92, "v-acc"], ["30/03/2021", 38, "v-fig"], ["02/04/2021", 16, "v-fig"]].forEach(([d, w, c], i) => { const y = 60 + i * 32;
      o.push(`<text x="196" y="${y + 6}" class="v-txt">${d}</text><rect x="196" y="${y + 11}" width="100" height="6" rx="3" class="v-tagbg"/>
        <rect x="196" y="${y + 11}" width="0" height="6" rx="3" class="${c}"><animate attributeName="width" values="0;${w};${w};0" keyTimes="0;.3;.9;1" ${dur}/></rect>`); });
    o.push(`<g opacity="0">${tag(266, 60, "BEST", "v-accbg", "v-tagi")}<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.32;.36;.9;.95" ${dur} calcMode="discrete"/></g>
      <text x="196" y="166" class="v-lab" style="font-size:6px">EACH WORD SCORED FROM</text><text x="196" y="176" class="v-lab" style="font-size:6px">THE WORDS AROUND IT</text>`);
  } else if (type === "radar") {
    let d = "M10 70"; for (let x = 10; x <= 310; x += 4) d += ` L${x} ${(70 + Math.sin(x / 9) * 26 * Math.sin(x / 60) + (rnd() - .5) * 16).toFixed(1)}`;
    o.push(`<path d="${d}" class="v-edge" fill="none" stroke-dasharray="none"/>`);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 5; j++) o.push(`<rect x="${10 + i * 19}" y="${122 + j * 13}" width="17" height="11" class="v-acc" opacity="${(.08 + rnd() * .8).toFixed(2)}"/>`);
    o.push(`<line x1="10" y1="10" x2="10" y2="190" class="v-box"><animate attributeName="x1" values="10;310" dur="3s" repeatCount="indefinite"/><animate attributeName="x2" values="10;310" dur="3s" repeatCount="indefinite"/></line>`);
  }
  o.push("</svg>"); return o.join("");
}
// pause SMIL animations for reduced-motion users
function calmViz(root = document) { if (matchMedia("(prefers-reduced-motion: reduce)").matches) root.querySelectorAll("svg.viz").forEach(s => s.pauseAnimations && s.pauseAnimations()); }
