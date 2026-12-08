// Shared resume content (inlined into each concept at build time)
const METRICS = [
  { v: "5×", k: "Robot truck: LiDAR obstacle maps went from 4 to 20 updates per second", d: "C++ rewrite of occupancy grid generation on ROS (Blackstraw.ai).", p: "nav" },
  { v: "−80%", k: "Safety monitoring: the same 40 camera feeds on a fifth of the server cost", d: "TensorRT optimisation doubled throughput, deployed on DeepStream 5 (Blackstraw.ai).", p: "hrms" },
  { v: "12", k: "Live 4K video streams, analysed by five AI models at once", d: "C++ and CUDA streaming on Nvidia A100 servers (Deep Learning Analytics).", p: "rt" },
  { v: "2×", k: "Tracker built from a research paper: double the tracking scores of the old trackers", d: "Graph neural network tracker, shipped in 16 pull requests (Hudl).", p: "track" }
];

// Layer 1 fields (title, hook, metric, metricLabel) use plain words.
// Detail fields (summary, bullets, flow, stack) carry the technical names, with acronyms spelled out.
const PROJECTS = [
  { id: "track", lead: "Led & owned", caps: ["research", "perception", "perf"], domain: "Multi-camera video", type: "graph", org: "Hudl", year: "2025–now",
    title: "Cross-camera tracking",
    hook: "Tracks every person across many cameras and gives each one a single ID.",
    metric: "2×", metricLabel: "better tracking scores than the old trackers",
    metric2: "−52%", metric2Label: "average position error, down from 2.44 m to 1.16 m",
    summary: "I designed and built a new tracker from scratch. It is a graph neural network (GNN) based on SUSHI, a research paper on hierarchical graph tracking. It links detections from all cameras, so each person keeps one global ID. I also own the multi-sensor video pipeline that the tracker runs in.",
    bullets: [
      "Led the move to production as a stack of 16 pull requests.",
      "Wrote the C++ inference path with LibTorch and TorchScript. TensorRT cannot run dynamic graphs, so it was not an option.",
      "Built offline and online versions. Both double the tracking metrics of the heuristic trackers.",
      "Moved the Higher Order Tracker (HOT) to online processing, and fixed the stalls and memory failures that broke full-length recordings.",
      "Cut duplicated re-identification (ReID) inference from 4× to 1×.",
      "Cut positional mean absolute error (MAE) by 52%, from 2.44 m to 1.16 m, with camera calibration and projection work.",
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
      "Built data ingestion and feature extraction for event classification. It reached 90%+ AUC (area under the curve) and automated hours of manual labelling.",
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
  { id: "uav", lead: "Built", caps: ["perf"], domain: "Drones", type: "uav", org: "Blackstraw.ai", year: "2019–21",
    title: "Drone detection on small devices",
    hook: "Finds and follows drones in real time, on a small edge computer.",
    metric: "Live", metricLabel: "real-time speed on Nvidia Jetson Nano and Xavier",
    summary: "Detection and tracking pipelines for UAVs (unmanned aerial vehicles, or drones). They run in real time on Nvidia Jetson Nano and Xavier edge devices.",
    bullets: [
      "Quantised the models to half precision (FP16), so they run faster on small GPUs.",
      "Used C++ and CUDA threading to reach real-time speed."
    ],
    flow: ["Camera", "Detector (FP16)", "Tracker", "C++/CUDA threads", "Jetson Nano / Xavier"],
    stack: ["Jetson", "CUDA", "C++", "FP16"] },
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
      "Built a RAG (retrieval-augmented generation) system on Gemma 2 to check doctrine, in an air-gapped network. It cost 80% less than Gemini 1.5 Pro calls, with no loss in accuracy."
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
    metric: "#23", metricLabel: "global rank on the public leaderboard",
    metric2: "0.9028", metric2Label: "ROC AUC (accuracy score)",
    summary: "A data science competition run by the Israeli Ministry of Defense and its Directorate of Defense Research & Development (DDR&D). The task: classify radar signal segments as human or animal.",
    bullets: [
      "Built a CRNN (convolutional recurrent neural network) from scratch.",
      "Handled the class imbalance with Focal Loss and hyperparameter tuning.",
      "Used an ensemble that picks the better score of two strong models. Also explored transformers to lift the score."
    ],
    flow: ["Radar segment", "CRNN", "Focal Loss", "Ensemble", "Human / animal"],
    stack: ["PyTorch", "CRNN", "Focal Loss"], link: "https://github.com/Praneet9/mafat-radar-challenge-seekers" }
];

// Capability pillars: layer 1. Each has a proof metric and evidence across companies and domains.
const PILLARS = [
  { id: "perception", n: "01", title: "Computer vision and 3D", short: "Vision & 3D",
    line: "Turns camera and sensor data into where things are, in 3D.",
    metric: "2.4 → 1.2 m", metricLabel: "Multi-camera tracking: average error in each person's position, down from 2.44 m to 1.16 m",
    proof: [["track", "Calibrated cameras and projected people into 3D space"], ["rt", "Built 3D pose from several camera views"],
      ["nav", "Built obstacle maps from LiDAR for a self-driving truck"], ["sim", "Tested 3D scene rebuilding from drone footage"], ["docs", "Found tables in scanned invoices (accuracy 70% → 90%+)"]] },
  { id: "perf", n: "02", title: "Speed and scale", short: "Speed",
    line: "Makes AI models run in real time, on big servers and on small devices.",
    metric: "5×", metricLabel: "Robot truck: LiDAR obstacle maps went from 4 to 20 updates per second",
    proof: [["nav", "Obstacle mapping 5× faster (4 → 20 fps)"], ["rt", "Five models on twelve 4K streams, live"], ["hrms", "2× throughput and 80% lower server cost"],
      ["track", "Duplicate re-identification work cut from 4× to 1×"], ["uav", "Drone tracking in real time on Jetson devices"]] },
  { id: "research", n: "03", title: "Research to product", short: "Research",
    line: "Reads the paper, builds the model, and puts it in front of users.",
    metric: "2×", metricLabel: "Tracker built from a research paper: double the old tracking scores, shipped in 16 pull requests",
    proof: [["track", "Turned the SUSHI paper into a production tracker"], ["track", "Set up automatic evaluation and tuning runs"],
      ["nav", "Designed a path planner that works without GPS"], ["mafat", "Built a radar classifier from scratch (23rd in the world)"]] }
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
  } else if (id === "stack") {
    const L = ["CI · ARGO · K8S", "DOCKER", "GSTREAMER · DEEPSTREAM", "C++ · CUDA · LIBTORCH", "PYTORCH MODEL"];
    L.forEach((l, i) => { const y = 14 + i * 31; o.push(`<rect x="${40 + i * 6}" y="${y}" width="${240 - i * 12}" height="24" rx="4" class="v-tile"/><text x="${52 + i * 6}" y="${y + 16}" class="v-lab">${l}</text>`); });
    o.push(`<circle cx="264" r="6" class="v-acc"><animate attributeName="cy" values="152;26;152" dur="3.2s" repeatCount="indefinite"/></circle><line x1="264" y1="26" x2="264" y2="152" class="v-edge">${dash}</line>`);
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
    line: "Graduated with Distinction.", tags: ["Distinction"], proj: [] },
  { org: "Deep Learning Analytics", title: "Machine Learning Engineer", when: "Aug 2021 – Sep 2022", where: "Remote (Canada)",
    line: "Live analytics on twelve 4K video streams, 3D pose and live 3D graphics.", tags: ["Real time", "GPUs", "3D pose"], proj: ["rt"] },
  { org: "Blackstraw.ai", title: "Data Scientist / ML Engineer", when: "Sep 2019 – Aug 2021", where: "Mumbai",
    line: "Self-driving, drones, video safety and document AI. Named Outstanding Performer in Q2 and Q3 2020, and Q1 2021.", tags: ["Edge AI", "Robotics", "Video"],
    proj: ["nav", "uav", "hrms", "docs"] }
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
// Used by the skill charts (A heatmap, B radar, C and D treemap). Edit here only.
const HEAT_COLS = ["Blackstraw", "DLA", "Hadean", "Hudl"];
const HEAT = {
  "Multi-object tracking": [2,2,0,3], "Detection / segmentation": [3,3,1,2], "Pose & multi-view geometry": [0,3,1,2], "Camera calibration": [0,2,0,3],
  "CUDA": [2,3,0,1], "TensorRT / Triton": [3,3,0,1], "DeepStream / GStreamer": [2,3,0,3], "LibTorch / ONNX": [1,3,0,3],
  "PyTorch": [3,3,2,3], "GNNs": [0,0,0,3], "LLMs & RAG": [0,0,3,0], "GANs / AutoEncoders": [0,2,1,0],
  "C++": [2,3,3,3], "Python": [3,3,3,3], "ROS": [3,0,0,0], "Docker / K8s / Argo": [2,1,3,3]
};
// ================== END SKILL DEPTH ==================

// Which projects used each skill (from the resume). Used by concept D to link skills to projects.
const SKILL_PROJECTS = {
  "Multi-object tracking": ["track", "hrms", "uav"], "Detection / segmentation": ["rt", "hrms", "nav", "uav", "docs"], "Pose & multi-view geometry": ["rt", "track"], "Camera calibration": ["track", "rt"],
  "CUDA": ["rt", "uav"], "TensorRT / Triton": ["rt", "hrms"], "DeepStream / GStreamer": ["track", "rt", "hrms"], "LibTorch / ONNX": ["track", "rt"],
  "PyTorch": ["track", "rt", "mafat"], "GNNs": ["track"], "LLMs & RAG": ["sim"], "GANs / AutoEncoders": ["rt"],
  "C++": ["track", "rt", "nav", "uav", "sim"], "Python": ["track", "rt", "sim", "docs", "mafat"], "ROS": ["nav"], "Docker / K8s / Argo": ["track", "sim", "hrms"]
};
// =============================================================================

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
  if (type === "graph") {
    // four camera views -> hierarchical graph -> one global ID on a top-down floor map
    const cams = [[18, 18], [18, 62], [18, 106], [18, 150]];
    cams.forEach(([x, y], i) => {
      const bx = x + 12 + i * 9;
      o.push(`<rect x="${x}" y="${y}" width="58" height="36" rx="3" class="v-tile"/><text x="${x + 3}" y="${y + 9}" class="v-lab">CAM ${i + 1}</text>
      <rect x="${bx}" y="${y + 12}" width="10" height="18" class="v-box"><animate attributeName="x" values="${bx};${bx + 8};${bx}" dur="${3 + i * .4}s" repeatCount="indefinite"/></rect>
      <path d="M${x + 58} ${y + 18} C 110 ${y + 18}, 110 ${i < 2 ? 60 : 140}, 130 ${i < 2 ? 60 : 140}" class="v-edge" fill="none">${dash()}</path>`);
    });
    o.push(`<circle cx="134" cy="60" r="7" class="v-ghost"/><circle cx="134" cy="140" r="7" class="v-ghost"/>
      <path d="M141 60 C 160 60, 160 100, 176 100 M141 140 C 160 140, 160 100, 176 100" class="v-edge" fill="none">${dash()}</path>
      <circle cx="188" cy="100" r="13" class="v-acc"/><circle cx="188" cy="100" r="13" class="v-box"><animate attributeName="r" values="13;24" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite"/></circle>
      <text x="188" y="104" text-anchor="middle" class="v-big">09</text>
      <line x1="201" y1="100" x2="216" y2="100" class="v-edge"/>
      <rect x="218" y="40" width="94" height="120" rx="3" class="v-tile"/>`);
    for (let gx = 0; gx < 6; gx++) for (let gy = 0; gy < 8; gy++) o.push(`<circle cx="${228 + gx * 15}" cy="${50 + gy * 14.5}" r=".9" class="v-ghost" style="fill-opacity:.6"/>`);
    for (let i = 0; i < 7; i++) o.push(`<circle cx="${228 + rnd() * 74}" cy="${50 + rnd() * 100}" r="3" class="v-ghost"/>`);
    o.push(`<circle r="4.5" class="v-acc"><animateMotion dur="7s" repeatCount="indefinite" path="M240 130 C 260 110, 280 120, 290 80 S 250 60, 240 130"/></circle><text x="222" y="172" class="v-lab">1 ID · ALL CAMS</text>`);
  } else if (type === "grid") {
    // 12 x 4K tiles flowing through 5 model stages
    for (let i = 0; i < 12; i++) { const x = 14 + (i % 3) * 46, y = 14 + Math.floor(i / 3) * 44, bx = x + 8 + rnd() * 20;
      o.push(`<rect x="${x}" y="${y}" width="40" height="38" rx="2" class="v-tile"/><rect x="${bx}" y="${y + 8 + rnd() * 6}" width="7" height="13" class="v-box"/><text x="${x + 3}" y="${y + 35}" class="v-lab" style="font-size:7px">4K·${String(i + 1).padStart(2, "0")}</text>`); }
    ["DETECT", "SEGMENT", "ATTRIBS", "POSE", "EVENTS"].forEach((m, i) => { const y = 16 + i * 35;
      o.push(`<path d="M152 ${30 + Math.min(i, 3) * 44} C 175 ${30 + Math.min(i, 3) * 44}, 175 ${y + 13}, 196 ${y + 13}" class="v-edge" fill="none">${dash()}</path>
      <rect x="196" y="${y}" width="76" height="26" rx="4" class="v-tile"/><text x="204" y="${y + 17}" class="v-lab">${m}</text>
      <rect x="196" y="${y}" width="0" height="26" rx="4" class="v-hot"><animate attributeName="width" values="0;76;0" dur="2.4s" begin="${i * .3}s" repeatCount="indefinite"/></rect>`); });
    o.push(`<path d="M272 100 L298 100" class="v-edge">${dash()}</path><g transform="translate(300 100)"><polygon points="-6,-18 10,-10 10,10 -6,18" class="v-acc"/></g><text x="196" y="194" class="v-lab">A100 · TRITON · TENSORRT</text>`);
  } else if (type === "lidar") {
    // occupancy grid + rotating LiDAR sweep + planned path to waypoint
    const cx = 92, cy = 150;
    for (let i = 0; i < 21; i++) for (let j = 0; j < 13; j++) { const x = 8 + i * 15, y = 4 + j * 15;
      const occ = (rnd() > .86) || (i > 12 && i < 15 && j > 3 && j < 9) || (j < 2 && i < 8);
      o.push(`<rect x="${x}" y="${y}" width="13" height="13" rx="1.5" class="${occ ? "v-box" : "v-tile"}" ${occ ? "" : `opacity="${(.25 + rnd() * .5).toFixed(2)}"`}/>`); }
    o.push(`<g><path d="M${cx} ${cy} L ${cx + 150} ${cy - 40} A 155 155 0 0 0 ${cx + 120} ${cy - 100} Z" class="v-hot"/><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="4s" repeatCount="indefinite"/></g>
      <path d="M${cx} ${cy} C 130 120, 160 150, 180 110 S 250 40, 288 34" class="v-edge" fill="none" stroke-width="2.5">${dash()}</path>
      <rect x="${cx - 8}" y="${cy - 5}" width="16" height="11" rx="2" class="v-acc"/>
      <g transform="translate(288 34)"><line x1="0" y1="0" x2="0" y2="-16" class="v-line" style="stroke-opacity:1"/><polygon points="0,-16 11,-12 0,-8" class="v-acc"/></g>
      <text x="12" y="194" class="v-lab">LIDAR · 20 FPS · NO GPS</text>`);
  } else if (type === "uav") {
    o.push(`<rect x="12" y="12" width="296" height="176" rx="6" class="v-tile"/>`);
    for (let i = 0; i < 5; i++) o.push(`<line x1="12" y1="${40 + i * 32}" x2="308" y2="${40 + i * 32}" class="v-line" style="stroke-opacity:.12"/>`);
    o.push(`<g><g><line x1="-16" y1="-9" x2="16" y2="9" class="v-line" style="stroke-opacity:1"/><line x1="-16" y1="9" x2="16" y2="-9" class="v-line" style="stroke-opacity:1"/>
      ${[[-16,-9],[16,9],[-16,9],[16,-9]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="2.5" class="v-acc"/>`).join("")}
      <rect x="-30" y="-24" width="60" height="48" class="v-box"/><text x="-30" y="-29" class="v-lab">UAV 0.97 · ID 3</text></g>
      <animateMotion dur="9s" repeatCount="indefinite" path="M90 110 C 140 50, 220 60, 240 100 S 160 160, 90 110"/></g>
      <path d="M90 110 C 140 50, 220 60, 240 100 S 160 160, 90 110" class="v-edge" fill="none" opacity=".5"/>
      <text x="20" y="180" class="v-lab">JETSON XAVIER · FP16 · REAL TIME</text>`);
  } else if (type === "splat") {
    for (let i = 0; i < 46; i++) { const x = 30 + rnd() * 260, y = 90 + rnd() * 90 - (x > 120 && x < 210 ? 50 * rnd() : 0);
      o.push(`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(6 + rnd() * 16).toFixed(0)}" ry="${(4 + rnd() * 9).toFixed(0)}" class="v-acc" opacity="${(.08 + rnd() * .3).toFixed(2)}" transform="rotate(${(rnd() * 60 - 30).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`); }
    o.push(`<g><polygon points="0,0 -46,70 46,70" class="v-hot"/><rect x="-14" y="-8" width="28" height="10" rx="3" class="v-acc"/><animateTransform attributeName="transform" type="translate" values="80 20;240 26;80 20" dur="8s" repeatCount="indefinite"/></g>
      <text x="14" y="192" class="v-lab">GAUSSIAN SPLATS · DRONE VIEW</text>`);
  } else if (type === "cams") {
    for (let i = 0; i < 40; i++) { const x = 12 + (i % 8) * 38, y = 12 + Math.floor(i / 8) * 36; const hot = rnd() > .84;
      o.push(`<rect x="${x}" y="${y}" width="32" height="30" rx="2" class="v-tile"/>${hot ? `<rect x="${x + 9}" y="${y + 6}" width="12" height="18" class="v-box"><animate attributeName="opacity" values="1;.2;1" dur="${1.2 + rnd()}s" repeatCount="indefinite"/></rect>` : ""}`); }
  } else if (type === "table") {
    o.push(`<rect x="60" y="14" width="200" height="172" rx="4" class="v-tile"/>`);
    for (let j = 0; j < 7; j++) o.push(`<line x1="74" y1="${62 + j * 16}" x2="246" y2="${62 + j * 16}" class="v-line" style="stroke-opacity:.3"/>`);
    o.push(`<rect x="72" y="24" width="90" height="22" class="v-box"/><rect x="72" y="56" width="176" height="114" class="v-box" stroke-dasharray="4 3"/>
      <rect x="72" y="56" width="60" height="114" class="v-hot"><animate attributeName="x" values="72;132;188;72" dur="3s" repeatCount="indefinite"/></rect>`);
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
