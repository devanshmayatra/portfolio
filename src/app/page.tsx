"use client";

import { useRef, useState, type ReactNode } from "react";
import "./App.css";

const links = {
  github: "https://github.com/devanshmayatra",
  linkedin: "https://www.linkedin.com/in/devanshmayatra/",
  email: "mailto:devanshm@umd.edu",
};

const projects = [
  {
    id: "vision",
    category: "Computer vision",
    name: "Deep Learning Lab / MiniNN",
    description: "A modular neural-network library on PyTorch tensors and autograd, with custom layers, optimizers and reproducible training workflows.",
    stack: ["PyTorch", "CIFAR-10", "Gradient checking"],
    problem: "Understand neural-network behavior below framework abstractions and validate custom implementations.",
    approach: "Implemented convolution, BatchNorm, dropout, residual/projection blocks, Adam/AdamW and restorable checkpoints. Reworked convolution from explicit loops to unfold + matrix multiplication and benchmarked against native PyTorch.",
    takeaway: "A scratch-trained residual CNN reached 78.42% CIFAR-10 validation accuracy. Separately, an ImageNet-pretrained ResNet-18 reached 91.05% held-out test accuracy after fine-tuning. Checked 26 manually derived Makemore gradients against autograd: maximum absolute error 2.24 × 10⁻⁸.",
    href: "https://github.com/devanshmayatra/neural-networks-zero-to-hero",
    linkLabel: "Explore the experiments",
  },
  {
    id: "retrieval",
    category: "Retrieval systems",
    name: "DocuMind AI",
    description: "A deployed retrieval-augmented generation application with multi-format ingestion, hybrid search and source-attributed answers.",
    stack: ["Qdrant", "Dense + BM42", "FlashRank", "Streamlit"],
    problem: "Naive semantic search can miss relevant context across uploaded documents.",
    approach: "Built PDF, DOCX, TXT and Markdown ingestion with dense + BM42 hybrid retrieval, FlashRank reranking, query reformulation and streamed generation.",
    takeaway: "Answers remain traceable to retrieved evidence through source attribution. The retrieval pipeline is available as an interactive Streamlit application.",
    href: "https://documind-v1.streamlit.app/",
    linkLabel: "Try DocuMind",
  },
  {
    id: "dispatch",
    category: "Applied ML",
    name: "SmartDispatch AI",
    description: "An end-to-end price-prediction pipeline connecting feature engineering and LightGBM with API-based inference.",
    stack: ["LightGBM", "K-Means", "FastAPI", "Docker"],
    problem: "Capture time- and location-dependent demand patterns and expose reproducible predictions through an application interface.",
    approach: "Engineered cyclic temporal features and spatial K-Means clusters, evaluated gradient-boosted prediction against a project baseline and iterated feature representations.",
    takeaway: "Packaged inference behind FastAPI and Docker, separating training from serving so experiments can be reproduced and predictions exposed through a production-style API.",
    href: "https://github.com/devanshmayatra/smartdispatch-ai-engine",
    linkLabel: "Inspect the pipeline",
  },
];

const experience = [
  {
    company: "Robin Home AI",
    title: "Full Stack Developer Intern",
    dates: "Aug 2025 – May 2026",
    description: "Built core mobile and backend workflows for the first beta within a six-month development cycle, working directly with the CEO and CTO. Developed Python preprocessing for telemetry/sensor logs and asynchronous FastAPI services, keeping key backend workflows below 100 ms response time.",
    detail: "Python · FastAPI · Redis · PostgreSQL · AWS EC2, RDS & S3 · Product analytics",
  },
  {
    company: "Kraft Nexus",
    title: "Junior React JS Developer",
    dates: "Apr 2025 – Aug 2025",
    description: "Consolidated frontend patterns into 30+ reusable React components shared across production applications, saving about 15 engineering hours per week. Improved Lighthouse scores by 15 points and built aviation interfaces for training status, flight-duty limits, calendars and operational charts.",
    detail: "React · Reusable components · Performance optimization · Aviation workflows",
  },
  {
    company: "JKB Education and IT Services",
    title: "Full-Stack Developer Intern",
    dates: "Nov 2023 – Mar 2025",
    description: "Built full-stack prediction and operations tools used by roughly 100–200 daily users. Automated reporting and administrative workflows, reducing manual operational effort by more than 80%, and maintained web/mobile features across a 16-month engagement.",
    detail: "Full-stack development · Reporting automation · Backend services · Databases",
  },
];

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}

function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <Arrow />
    </a>
  );
}

function NetworkDemo() {
  const [input, setInput] = useState(0.6);
  const [intervention, setIntervention] = useState(0);

  // A small fixed network: each layer uses the previous layer's outputs.
  const inputs = [input, 1 - input];
  const hidden = [
    Math.tanh(inputs[0] * 1.8 - inputs[1] * 0.8 + intervention),
    Math.tanh(inputs[0] * -1.2 + inputs[1] * 1.6),
    Math.tanh(inputs[0] * 0.6 + inputs[1] * 0.9 - 0.5),
  ];
  const logit = hidden[0] * 1.2 - hidden[1] * 0.9 + hidden[2] * 0.5;
  const output = 1 / (1 + Math.exp(-logit));
  const baselineHidden = Math.tanh(inputs[0] * 1.8 - inputs[1] * 0.8);
  const baseline = 1 / (1 + Math.exp(-(baselineHidden * 1.2 - hidden[1] * 0.9 + hidden[2] * 0.5)));
  const delta = output - baseline;

  const layers = [
    inputs.map((value, i) => ({ x: 48, y: 95 + i * 110, value })),
    hidden.map((value, i) => ({ x: 190, y: 55 + i * 95, value })),
    [{ x: 332, y: 150, value: output }],
  ];

  return (
    <figure className="network-demo">
      <div className="demo-heading">
        <span>A small network, exposed</span>
        <span className="mono">2 → 3 → 1</span>
      </div>

      <svg
        className="network"
        viewBox="0 0 380 300"
        role="img"
        aria-label="A fixed neural network with two inputs, three hidden neurons and one output"
      >
        {layers.slice(0, -1).flatMap((layer, layerIndex) =>
          layer.flatMap((node, nodeIndex) =>
            layers[layerIndex + 1].map((next, nextIndex) => (
              <line
                key={`${layerIndex}-${nodeIndex}-${nextIndex}`}
                x1={node.x}
                y1={node.y}
                x2={next.x}
                y2={next.y}
                stroke="currentColor"
                strokeOpacity={0.12 + Math.abs(node.value) * 0.35}
              />
            ))
          )
        )}

        {layers.flatMap((layer, layerIndex) =>
          layer.map((node, nodeIndex) => (
            <g key={`${layerIndex}-${nodeIndex}`}>
              <circle
                cx={node.x}
                cy={node.y}
                r={11 + Math.abs(node.value) * 6}
                className={
                  layerIndex === 1 && nodeIndex === 0
                    ? "neuron selected"
                    : "neuron"
                }
              />
              <text
                x={node.x}
                y={node.y + 36}
                textAnchor="middle"
                className="node-value"
              >
                {node.value.toFixed(2)}
              </text>
            </g>
          ))
        )}
      </svg>

      <div className="demo-controls">
        <label>
          <span>
            Input <output>{input.toFixed(2)}</output>
          </span>
          <input
            type="range"
            aria-label="Input"
            min="0"
            max="1"
            step="0.01"
            value={input}
            onChange={(event) => setInput(Number(event.target.value))}
          />
        </label>

        <label>
          <span>
            Highlighted neuron’s bias
            <output>{intervention.toFixed(2)}</output>
          </span>
          <input
            type="range"
            aria-label="Highlighted neuron bias"
            min="-2"
            max="2"
            step="0.05"
            value={intervention}
            onChange={(event) =>
              setIntervention(Number(event.target.value))
            }
          />
        </label>
      </div>

      <div className="demo-result">
        <div><span>Output · sigmoid</span>
        <strong>{output.toFixed(3)}</strong></div>
        <div className="baseline"><span>Δ vs zero bias</span><output>{delta >= 0 ? "+" : ""}{delta.toFixed(3)}</output></div>
        <button
          type="button"
          onClick={() => {
            setInput(0.6);
            setIntervention(0);
          }}
        >
          Reset
        </button>
      </div>

      <details className="network-method">
        <summary>Inspect the computation</summary>
        <p>Inputs: x and 1 − x. Hidden layer: tanh(Wx + b). Output: sigmoid(1.2h₁ − 0.9h₂ + 0.5h₃).</p>
        <p className="mono">h₁ = tanh(1.8x − 0.8(1 − x) + b)</p>
        <p>The bias slider changes only h₁. The delta compares the output with b = 0 at the same input.</p>
      </details>
      <figcaption>
        Change an input or one neuron’s bias and follow the result.
        This fixed-weight demonstration is illustrative, not a trained classifier.
      </figcaption>
    </figure>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const detailId = `${project.id}-details`;

  return (
    <article className="project">
      <div className="project-number mono">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="project-content">
        <span className="project-category">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>

        <ul className="tags" aria-label="Technologies">
          {project.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <button
          className="detail-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={detailId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Close project notes" : "Read project notes"}
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>

        {(
          <div className="project-details" id={detailId} hidden={!expanded}>
            <dl>
              <div>
                <dt>Problem</dt>
                <dd>{project.problem}</dd>
              </div>
              <div>
                <dt>Approach</dt>
                <dd>{project.approach}</dd>
              </div>
              <div>
                <dt>Evidence</dt>
                <dd>{project.takeaway}</dd>
              </div>
            </dl>
          </div>
        )}

        {project.href && (
          <ExternalLink href={project.href} className="project-link">
            {project.linkLabel}
          </ExternalLink>
        )}
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const menuButton = useRef<HTMLButtonElement>(null);
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const visibleProjects = projects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Back to top">
            Devansh Mayatra<span aria-hidden="true">.</span>
          </a>

          <button
            className="menu-toggle"
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav
            id="navigation"
            className={menuOpen ? "navigation open" : "navigation"}
            aria-label="Main navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            {["Work", "Experience", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Résumé <Arrow /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="container hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Machine learning · Software engineering</p>
            <h1>
              Devansh Mayatra
            </h1>
            <p className="hero-description">
              I study applied machine learning at the University of Maryland and build computer vision models, from custom PyTorch layers to object detectors.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#work">
                View selected work <Arrow />
              </a>
              <a className="button secondary" href={links.email}>
                Get in touch <Arrow />
              </a>
            </div>

            <p className="hero-meta">
              College Park, MD <span>UMD · M.S. expected May 2028</span>
            </p>
          </div>

          <article className="detection-note" aria-labelledby="detection-title">
            <p className="mono">Global Wheat Detection · Nov 2026</p>
            <h2 id="detection-title">The whole image won</h2>
            <p>On my local split, Faster R-CNN scored higher on full images than on 640px tiles.</p>
            <dl aria-label="Local scores at confidence 0.70">
              <div>
                <dt>Full image</dt>
                <dd><span aria-hidden="true" className="score-bar full" /><strong>64.18%</strong></dd>
              </div>
              <div>
                <dt>640px tiles</dt>
                <dd><span aria-hidden="true" className="score-bar tiled" /><strong>44.70%</strong></dd>
              </div>
            </dl>
            <details>
              <summary>Evaluation setup and what changed</summary>
              <p>Both scores use a 0.70 confidence cutoff and an 80/20 image-level split (seed 42). The model was a COCO-initialized TorchVision Faster R-CNN ResNet-50 FPN v2 at epoch 4.</p>
              <p>Filtering predictions near internal tile edges helped, but the best filtered tiled score was 49.86% at a 0.80 cutoff. The full-image submission scored 0.6228 public and 0.5560 private on Kaggle.</p>
            </details>
          </article>
        </section>

        <div className="container introduction-strip">
          <span>Built core workflows for the first beta at Robin Home AI</span>
          <span>Currently focused on deep learning & computer vision</span>
        </div>

        <section className="container section" id="work">
          <div className="section-heading">
            <p className="section-label">01 / Selected work</p>
            <div>
              <h2>From experiments to systems</h2>
              <p>
                Explore the problem, approach and implementation behind each project.
              </p>
            </div>
          </div>

          <article className="voc-note">
            <h3>Object detection on PASCAL VOC</h3>
            <p>On 4,952 VOC2007 test images, a custom MiniNN detector with a 12-block FPN reached <strong>19.19% VOC07 mAP@0.50</strong>. A COCO-initialized TorchVision ResNet-50 FPN v2 reached <strong>70.18%</strong> on the same metric. The two runs differ in architecture and initialization.</p>
          </article>

          <div className="work-toolbar">
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="project-count mono" role="status">{visibleProjects.length} of {projects.length} projects</p>
          </div>
          <div className="projects">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={projects.indexOf(project)}
              />
            ))}
          </div>
        </section>

        <details className="container experiment-demo">
          <summary>Try an illustrative neural network</summary>
          <NetworkDemo />
        </details>

        <section className="container section" id="experience">
          <div className="section-heading">
            <p className="section-label">02 / Experience</p>
            <div>
              <h2>Built with real constraints</h2>
              <p>
                Product decisions, working software and the people who use it.
              </p>
            </div>
          </div>

          {experience.map((job) => (
            <article className="experience-row" key={job.company}>
              <div><h3>{job.company}</h3><p className="experience-dates mono">{job.dates}</p></div>
              <div>
                <h4>{job.title}</h4>
                <p>{job.description}</p>
                <span className="experience-detail">{job.detail}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="container section" id="about">
          <div className="section-heading">
            <p className="section-label">03 / About</p>
            <div>
              <h2>Understand it. Build it. Test it.</h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I started with application development: interfaces, APIs and
                production workflows. That background now shapes how I approach
                machine learning.
              </p>
              <p>
                My current focus is deep learning and computer vision. I’m
                interested in what happens inside a model, how to evaluate it
                honestly, and how to turn an experiment into reliable software.
              </p>
              <ExternalLink href={links.github} className="project-link">
                Follow the work on GitHub
              </ExternalLink>
            </div>

            <dl className="skills">
              <div>
                <dt>Models & experiments</dt>
                <dd>PyTorch, scikit-learn, NumPy, pandas, LightGBM, XGBoost</dd>
              </div>
              <div>
                <dt>Systems & serving</dt>
                <dd>FastAPI, PostgreSQL, Redis, Qdrant, Docker, AWS</dd>
              </div>
              <div>
                <dt>Application engineering</dt>
                <dd>Python, C++, Go, SQL, TypeScript, React, Next.js</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="container section contact" id="contact">
          <p className="section-label">04 / Contact</p>
          <h2>Let’s build useful ML systems</h2>
          <p>
            Let’s talk about ML engineering, computer vision, research
            collaborations or software that needs to work beyond a demo.
          </p>
          <a className="contact-email" href={links.email}>
            devanshm@umd.edu <Arrow />
          </a>

          <div className="contact-links">
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Read résumé <Arrow /></a>
            <ExternalLink href={links.github}>GitHub</ExternalLink>
            <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>Devansh Mayatra · Machine learning & software</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}