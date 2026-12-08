/* ==========================================================================
   15 Bespoke Interactive Chapter Simulations (Chapters 1 - 15)
   Focusing on Project-Based Learning, Human Relations & AI Agent Fluency
   ========================================================================== */

(function () {
  function meter(label, value, color, suffix = "%") {
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    return `
      <div class="meter-row">
        <div class="meter-head">
          <span>${label}</span>
          <span class="control-val">${clamped}${suffix}</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill ${color}" style="width:${clamped}%"></div>
        </div>
      </div>
    `;
  }

  function markInteracted(chNum) {
    if (window.BookState) window.BookState.markSimRun(chNum);
  }

  /* ------------------------------------------------------------------------
     CH 1: Knowledge Velocity & Agent Autonomy Era Explorer + Myth Buster
     ------------------------------------------------------------------------ */
  function simChapter1(el) {
    const eras = [
      {
        name: "Oral & Library Era",
        year: "Pre-1990",
        scarcity: 92,
        aiAutonomy: 0,
        humanFocus: "Memory, manual lookup, and 'Googling in your head' through quiet reflection.",
        classroom: "Teacher and library books are the primary gateways to facts; memorization signals competence.",
        insight: "In Satya's youth in Kurnool, public libraries built mental synthesis because answers were scarce. Today, answers are abundant—so education must shift from storing facts to connecting them."
      },
      {
        name: "Internet & Search Era",
        year: "1995–2021",
        scarcity: 28,
        aiAutonomy: 15,
        humanFocus: "Information filtering, keyword search, and early digital literacy.",
        classroom: "Students can look up any date or formula in seconds, yet standardized exams still test recall.",
        insight: "The internet broke information scarcity, creating the first mismatch between industrial curricula and modern work."
      },
      {
        name: "Generative Chatbots",
        year: "2022–2024",
        scarcity: 8,
        aiAutonomy: 48,
        humanFocus: "Prompting, fact verification, and protecting original student voice.",
        classroom: "Take-home essays and routine problem sets are suddenly automatable; educators confront cognitive offloading.",
        insight: "Generative AI turned fluency into a commodity. Asking 'Did the student write every sentence?' misses the bigger question: 'Did the student think, lead, and build?'"
      },
      {
        name: "Autonomous AI Agent Era",
        year: "2025–2030+",
        scarcity: 2,
        aiAutonomy: 86,
        humanFocus: "Project framing, human relationship leadership, and orchestrating multi-agent teams.",
        classroom: "Students act as project directors—delegating research, simulation, and prototyping to specialized AI agents while owning ethics, empathy, and real-world impact.",
        insight: "When AI agents can execute multi-step workflows, the durable human advantage becomes Project-Based Creation, Human Relations, and Ethical Judgment."
      }
    ];

    let eraIdx = 3;
    const render = () => {
      const e = eras[eraIdx];
      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row">
                <span>Select Historical Inflection Point</span>
                <span class="control-val">${e.year}</span>
              </div>
              <div class="segmented-row">
                ${eras.map((item, i) => `<button type="button" class="seg-btn ${i === eraIdx ? "active" : ""}" data-era="${i}">${item.name}</button>`).join("")}
              </div>
            </div>
            <div class="sim-insight">
              <strong>Classroom Reality:</strong> ${e.classroom}
            </div>
            <div class="sim-insight" style="border-left-color:var(--accent-terracotta);">
              <strong>Core Human Advantage:</strong> ${e.humanFocus}
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Knowledge Scarcity", e.scarcity, "amber")}
              ${meter("Machine / Agent Execution Autonomy", e.aiAutonomy, "teal")}
              ${meter("Value of Human Judgment & Relationships", Math.min(98, 45 + Math.round(e.aiAutonomy * 0.62)), "sage")}
            </div>
            <div class="sim-insight" style="border-left-color:var(--accent-sage);">
              <strong>Educator Takeaway:</strong> ${e.insight}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-era]").forEach((btn) => {
        btn.addEventListener("click", () => {
          eraIdx = parseInt(btn.dataset.era, 10);
          markInteracted(1);
          render();
        });
      });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 2: 2030 Workforce & Superagency Orchestrator
     ------------------------------------------------------------------------ */
  function simChapter2(el) {
    const roles = [
      { id: "educator", name: "Learning Architect (Educator)", routine: 45, relational: 95, agents: "Lesson Scaffolding Agent, Formative Feedback Agent, Accessibility Translator", humanEdge: "1-on-1 mentoring, emotional safety, sparking curiosity, and community partnership." },
      { id: "engineer", name: "AI Systems & Product Builder", routine: 60, relational: 78, agents: "Coding Agent, Automated QA Verifier, Architecture Simulator", humanEdge: "Framing user pain points, ethical tradeoffs, stakeholder alignment, and system taste." },
      { id: "clinician", name: "AI-Augmented Clinician", routine: 48, relational: 96, agents: "Diagnostic Pattern Agent, Medical Literature Synthesizer, Charting Agent", humanEdge: "Compassionate bedside communication, moral consent, and whole-person judgment." },
      { id: "founder", name: "Social Impact Entrepreneur", routine: 55, relational: 92, agents: "Market Research Agent, Financial Scenario Agent, Prototype Agent", humanEdge: "Inspiring teams, building trust with partners, and navigating ambiguity with courage." }
    ];
    let roleIdx = 0;
    let collab = 75;

    const render = () => {
      const r = roles[roleIdx];
      const aiShare = Math.round(r.routine * (collab / 100));
      const superagency = Math.min(99, Math.round(35 + collab * 0.45 + r.relational * 0.22));
      const humanRelWeight = Math.min(98, Math.round(r.relational * (0.65 + (collab / 100) * 0.35)));
      const displacementRisk = Math.max(8, Math.round(r.routine * (1 - collab / 115)));

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Choose 2030 Career Role</span></div>
              <div class="segmented-row">
                ${roles.map((ro, i) => `<button type="button" class="seg-btn ${i === roleIdx ? "active" : ""}" data-r="${i}">${ro.name}</button>`).join("")}
              </div>
            </div>
            <div class="control-group">
              <div class="control-label-row">
                <span>Human + AI Agent Collaboration Fluency</span>
                <span class="control-val">${collab}%</span>
              </div>
              <input type="range" id="ch2-collab" min="10" max="100" value="${collab}" />
            </div>
            <div class="sim-code-block">Active AI Agent Crew:\n• ${r.agents.split(", ").join("\n• ")}</div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Superagency Impact Multiplier", superagency, "teal")}
              ${meter("Human Relations & Trust Value", humanRelWeight, "sage")}
              ${meter("Routine Tasks Delegated to Agents", aiShare, "amber")}
              ${meter("Career Displacement Vulnerability", displacementRisk, "terracotta")}
            </div>
            <div class="sim-insight">
              <strong>Irreplaceable Human Value:</strong> ${r.humanEdge}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => { roleIdx = +b.dataset.r; markInteracted(2); render(); }));
      el.querySelector("#ch2-collab").addEventListener("input", (e) => { collab = +e.target.value; markInteracted(2); render(); });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 3: Curriculum Transformation Studio (Content -> Capability + PBL)
     ------------------------------------------------------------------------ */
  function simChapter3(el) {
    const subjects = [
      {
        name: "Mathematics",
        oldTask: "Solve 35 identical quadratic equations by hand for a Friday speed quiz.",
        hybridTask: "Use an AI tutor to diagnose algebra gaps, then analyze real municipal water-usage datasets.",
        pblTask: "Team Project: Model local urban heat-island mitigation for the city council—directing Python data agents to run simulations while defending statistical ethics live."
      },
      {
        name: "English / ELA",
        oldTask: "Write a solitary 5-paragraph summary of a novel from memory.",
        hybridTask: "Draft an original editorial, then invite an AI critique agent to challenge logical weak spots.",
        pblTask: "Team Project: Launch a community oral-history podcast & documentary—conducting empathetic live interviews, using AI agents for transcript indexing, and presenting human-authored narratives."
      },
      {
        name: "Science",
        oldTask: "Memorize periodic table groups and textbook definitions for multiple-choice exams.",
        hybridTask: "Use interactive AI simulations to test hypotheses before entering the wet lab.",
        pblTask: "Team Project: Design a low-cost soil-health sensor & restoration plan for a school garden—using AI agents for literature review while collaborating with local ecologists."
      },
      {
        name: "Social Studies",
        oldTask: "Memorize treaty dates and historical figures for a timeline test.",
        hybridTask: "Debate historical primary sources while auditing an AI's summary for cultural bias.",
        pblTask: "Team Project: Host a simulated UN/Civic AI Ethics Summit—researching regional policies with AI agents and negotiating human consensus treaties across peer delegations."
      }
    ];

    let subIdx = 0;
    let shift = 80;

    const render = () => {
      const s = subjects[subIdx];
      const stage = shift < 35 ? "Industrial Content Model" : shift < 72 ? "AI-Assisted Transition" : "AI-Era Capability & PBL Studio";
      const task = shift < 35 ? s.oldTask : shift < 72 ? s.hybridTask : s.pblTask;
      const agency = Math.round(22 + shift * 0.74);
      const relations = Math.round(18 + shift * 0.76);
      const agentFluency = Math.round(5 + shift * 0.88);

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Select Subject Area</span></div>
              <div class="segmented-row">
                ${subjects.map((sub, i) => `<button type="button" class="seg-btn ${i === subIdx ? "active" : ""}" data-sub="${i}">${sub.name}</button>`).join("")}
              </div>
            </div>
            <div class="control-group">
              <div class="control-label-row">
                <span>Curriculum Shift (Memorization → Capability)</span>
                <span class="control-val">${shift}%</span>
              </div>
              <input type="range" id="ch3-shift" min="0" max="100" value="${shift}" />
            </div>
            <div class="sim-code-block">Stage: ${stage}\n\nTransformed Learning Experience:\n${task}</div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Critical Thinking & Learner Agency", agency, "teal")}
              ${meter("Human Relations & Civic Empathy", relations, "sage")}
              ${meter("AI Agent & Data Literacy", agentFluency, "amber")}
            </div>
            <div class="sim-insight">
              <strong>Core Principle:</strong> Content is no longer the finish line—it is the raw material students use to build real-world capabilities, relationships, and judgment.
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => { subIdx = +b.dataset.sub; markInteracted(3); render(); }));
      el.querySelector("#ch3-shift").addEventListener("input", (e) => { shift = +e.target.value; markInteracted(3); render(); });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 4: G5 Project-Based Learning Team & AI Agent Builder
     ------------------------------------------------------------------------ */
  function simChapter4(el) {
    const projects = [
      "Clean Water Micro-Sensor & Dashboard for Rural Schools",
      "Multilingual AI Homework Companion for First-Gen Families",
      "Zero-Waste Campus Food Redistribution Marketplace"
    ];
    let projIdx = 0;
    let humans = 7;
    let mentorHrs = 5;
    let agents = { researcher: true, prototyper: true, critic: true };

    const render = () => {
      const agentCount = Object.values(agents).filter(Boolean).length;
      const optimalTeamPenalty = Math.abs(humans - 7) * 5;
      const pblImpact = Math.min(98, Math.round(45 + agentCount * 12 + mentorHrs * 4 - optimalTeamPenalty));
      const cohesion = Math.min(98, Math.round(52 + mentorHrs * 6.5 - Math.max(0, humans - 8) * 6 - Math.max(0, 4 - humans) * 5));
      const ipReadiness = Math.min(96, Math.round(32 + agentCount * 16 + mentorHrs * 3.5 + (agents.critic ? 10 : -8)));

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Real-World Workshop Mission</span></div>
              <div class="segmented-row">
                ${projects.map((p, i) => `<button type="button" class="seg-btn ${i === projIdx ? "active" : ""}" data-p="${i}">Challenge ${i + 1}</button>`).join("")}
              </div>
              <div style="font-size:0.86rem;color:var(--ink-secondary);margin-top:0.2rem;"><strong>Selected:</strong> ${projects[projIdx]}</div>
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Human Studio Team Size (G5 Sweet Spot: 7)</span><span class="control-val">${humans} learners</span></div>
              <input type="range" id="ch4-humans" min="2" max="12" value="${humans}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Human Coach / Mentor Hours per Week</span><span class="control-val">${mentorHrs} hrs</span></div>
              <input type="range" id="ch4-mentor" min="0" max="8" value="${mentorHrs}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Attach Specialized AI Agents</span></div>
              <div class="segmented-row">
                <button type="button" class="seg-btn ${agents.researcher ? "active" : ""}" data-ag="researcher">Field Research Agent</button>
                <button type="button" class="seg-btn ${agents.prototyper ? "active" : ""}" data-ag="prototyper">Rapid Prototype Agent</button>
                <button type="button" class="seg-btn ${agents.critic ? "active" : ""}" data-ag="critic">Devil's Advocate Critic</button>
              </div>
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Real-World Project Impact", pblImpact, "teal")}
              ${meter("Team Trust & Human Cohesion", cohesion, "sage")}
              ${meter("Student-Owned IP & Rigor", ipReadiness, "amber")}
            </div>
            <div class="sim-insight">
              <strong>G5 Workshop Diagnosis:</strong> ${
                !agents.critic
                  ? "Warning: Without a Devil's Advocate Critic agent (and mentor pushback), teams accept polished first drafts without stress-testing assumptions."
                  : mentorHrs < 3
                  ? "Add more human mentoring! Technology accelerates prototyping, but human coaching resolves team friction and rewires habits."
                  : humans === 7
                  ? `Optimal G5 Pod (7 learners + human coach + ${agentCount} role-bounded AI agent${agentCount === 1 ? "" : "s"})! High psychological safety, clear role ownership, and real-world deliverable quality.`
                  : "Strong studio setup. Notice how pods around 5–7 learners maximize voice per student while keeping real-world scope ambitious."
              }
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { projIdx = +b.dataset.p; markInteracted(4); render(); }));
      el.querySelector("#ch4-humans").addEventListener("input", (e) => { humans = +e.target.value; markInteracted(4); render(); });
      el.querySelector("#ch4-mentor").addEventListener("input", (e) => { mentorHrs = +e.target.value; markInteracted(4); render(); });
      el.querySelectorAll("[data-ag]").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.ag;
        agents[k] = !agents[k];
        markInteracted(4);
        render();
      }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 5: Authentic Assessment & Cognitive Integrity Lab
     ------------------------------------------------------------------------ */
  function simChapter5(el) {
    const modes = [
      {
        name: "Timed Multiple-Choice Exam",
        sovereignty: 38,
        cheatingVuln: 72,
        realWorld: 22,
        feedback: "Measures fast recall under anxiety, misses creativity, collaboration, and real-world transfer."
      },
      {
        name: "Unsupervised Take-Home Essay",
        sovereignty: 28,
        cheatingVuln: 91,
        realWorld: 40,
        feedback: "Easily offloaded to LLMs; creates an adversarial 'AI detector' arms race that erodes student-teacher trust."
      },
      {
        name: "Process Portfolio + Prompt Log",
        sovereignty: 82,
        cheatingVuln: 26,
        realWorld: 84,
        feedback: "Students submit drafts, research logs, AI prompts, and explicit reflections on what they rejected or revised."
      },
      {
        name: "PBL Artifact + Live Oral Defense",
        sovereignty: 95,
        cheatingVuln: 10,
        realWorld: 96,
        feedback: "The gold standard: students build a real artifact with AI agents, demonstrate peer collaboration, and defend every decision live in dialogue."
      }
    ];
    let idx = 3;

    const render = () => {
      const m = modes[idx];
      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Choose Assessment Architecture</span></div>
              <div class="segmented-row">
                ${modes.map((item, i) => `<button type="button" class="seg-btn ${i === idx ? "active" : ""}" data-m="${i}">${item.name}</button>`).join("")}
              </div>
            </div>
            <div class="sim-code-block">Opposite-of-Cheating Rule:\nAsk students to defend WHY they chose a solution,\nWHERE they disagreed with their AI agent, and\nHOW their human teammates improved the final design.</div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Verified Critical Sovereignty", m.sovereignty, "sage")}
              ${meter("Real-World Career Transfer", m.realWorld, "teal")}
              ${meter("Cognitive Offloading Vulnerability", m.cheatingVuln, "terracotta")}
            </div>
            <div class="sim-insight">
              <strong>Assessment Verdict:</strong> ${m.feedback}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { idx = +b.dataset.m; markInteracted(5); render(); }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 6: Live "Prompt & Provoke" Multi-Agent Workbench
     ------------------------------------------------------------------------ */
  function simChapter6(el) {
    const levels = [
      {
        label: "L1: Shortcut Prompt",
        retention: 18,
        depth: 22,
        prompt: "Write a 500-word essay on how to make public schools more equitable with AI.",
        response: "[Generic 5-paragraph essay generated in 4 seconds. Smooth prose, zero original reasoning, student learns almost nothing and cannot defend the claims.]",
        note: "Trap: Outsourcing the draft short-circuits neural growth. This is cognitive offloading, not AI fluency."
      },
      {
        label: "L2: Persona & Context",
        retention: 54,
        depth: 58,
        prompt: "Act as an education policy researcher. List 3 equity bottlenecks for rural high schools adopting AI tools, with one trade-off for each.",
        response: "1) Broadband & device sharing — trade-off: mobile-first offline caching vs rich cloud labs.\n2) Teacher PD time — trade-off: rapid rollout vs deep pedagogical trust.\n3) Language representation — trade-off: local dialects vs standard corpora.",
        note: "Better: Context sharpens output, but the student is still passively consuming a list."
      },
      {
        label: "L3: Socratic Co-Pilot",
        retention: 84,
        depth: 82,
        prompt: "I believe rural schools should invest in teacher coaching before buying tablets. Do NOT write my argument—ask me 3 tough counter-questions to expose weak assumptions.",
        response: "Q1: What happens if a coached teacher returns to a classroom with zero reliable connectivity?\nQ2: Which metric would prove your coaching changed student projects within 90 days?\nQ3: How do you bring skeptical parents into the coalition?",
        note: "Strong: The AI acts as a Socratic sparring partner, forcing the human learner to sharpen logic."
      },
      {
        label: "L4: Prompt & Provoke Roundtable",
        retention: 96,
        depth: 97,
        prompt: "Convene a multi-agent roundtable inspired by Satya's experiment: Mahatma Gandhi (human dignity & grassroots), Bill Gates (scalable systems), and a Rural Principal (daily realities). Have them debate my 3-step AI school plan—then ask ME to synthesize a final policy resolution.",
        response: "GANDHI AGENT: 'Does this tool serve the last child in the village and cultivate head, heart, and hand?'\nGATES AGENT: 'Measure learning velocity per dollar and open-source the teacher playbooks.'\nPRINCIPAL AGENT: 'Protect 4 hours/week for teacher collaboration first—or the software sits unused.'\n→ HUMAN SYNTHESIS REQUIRED: Write your reconciled 1-page action charter.",
        note: "Mastery: Satya's 'Prompt & Provoke' turns AI agents into a cognitive amphitheater where the human remains the moral and strategic synthesizer."
      }
    ];
    let idx = 3;

    const render = () => {
      const lv = levels[idx];
      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Select Prompt Sophistication Level</span></div>
              <div class="segmented-row">
                ${levels.map((item, i) => `<button type="button" class="seg-btn ${i === idx ? "active" : ""}" data-lv="${i}">${item.label}</button>`).join("")}
              </div>
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Student's Prompt to AI Agent</span></div>
              <div class="sim-code-block">${lv.prompt}</div>
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Student Learning & Retention", lv.retention, "sage")}
              ${meter("Original Thinking Depth", lv.depth, "teal")}
            </div>
            <div class="sim-code-block" style="background:var(--bg-surface);">${lv.response}</div>
            <div class="sim-insight">
              <strong>Pedagogical Analysis:</strong> ${lv.note}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-lv]").forEach((b) => b.addEventListener("click", () => { idx = +b.dataset.lv; markInteracted(6); render(); }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 7: Algorithmic Bias & School AI Governance Audit Simulator
     ------------------------------------------------------------------------ */
  function simChapter7(el) {
    let dataDiversity = 70;
    let humanReview = 80;
    let privacyGuard = 85;

    const render = () => {
      const fairness = Math.min(98, Math.round(dataDiversity * 0.55 + humanReview * 0.45));
      const trust = Math.min(99, Math.round(fairness * 0.45 + privacyGuard * 0.4 + humanReview * 0.15));
      const risk = Math.max(4, Math.round(100 - (dataDiversity * 0.4 + humanReview * 0.35 + privacyGuard * 0.25)));

      let status = "Approved for Supervised Classroom Pilot";
      if (risk > 45) status = "BLOCKED — Unacceptable Bias or Privacy Exposure";
      else if (risk > 24) status = "Conditional — Strengthen Human-in-the-Loop Guardrails";

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Training Data Cultural & Linguistic Diversity</span><span class="control-val">${dataDiversity}%</span></div>
              <input type="range" id="ch7-div" min="15" max="100" value="${dataDiversity}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Human Educator Override & Review Rate</span><span class="control-val">${humanReview}%</span></div>
              <input type="range" id="ch7-hum" min="0" max="100" value="${humanReview}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Student Data Minimization & Consent (FERPA/PDPA)</span><span class="control-val">${privacyGuard}%</span></div>
              <input type="range" id="ch7-priv" min="10" max="100" value="${privacyGuard}" />
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Algorithmic Equity & Fairness", fairness, "teal")}
              ${meter("Parent & Community Trust Score", trust, "sage")}
              ${meter("Harm & Disparate Impact Risk", risk, "terracotta")}
            </div>
            <div class="sim-insight">
              <strong>School Ethics Board Decision:</strong> ${status}. As the U.S. Department of Education reminds us: <em>"AI in education can only grow at the speed of trust."</em>
            </div>
          </div>
        </div>
      `;
      el.querySelector("#ch7-div").addEventListener("input", (e) => { dataDiversity = +e.target.value; markInteracted(7); render(); });
      el.querySelector("#ch7-hum").addEventListener("input", (e) => { humanReview = +e.target.value; markInteracted(7); render(); });
      el.querySelector("#ch7-priv").addEventListener("input", (e) => { privacyGuard = +e.target.value; markInteracted(7); render(); });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 8: Teacher Time-Reclamation & Coaching Simulator
     ------------------------------------------------------------------------ */
  function simChapter8(el) {
    let adminOffload = 65;
    let gradingAid = 60;
    let pdInvestment = 75;

    const render = () => {
      const reclaimedHrs = ((adminOffload * 0.08) + (gradingAid * 0.09)).toFixed(1);
      const mentoringPct = Math.min(95, Math.round(28 + parseFloat(reclaimedHrs) * 3.8 + pdInvestment * 0.18));
      const burnoutDrop = Math.min(88, Math.round(parseFloat(reclaimedHrs) * 4.5 + pdInvestment * 0.25));
      const confidence = Math.min(96, Math.round(14 + pdInvestment * 0.82));

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Delegate Admin & Scheduling to AI Agents</span><span class="control-val">${adminOffload}%</span></div>
              <input type="range" id="ch8-admin" min="0" max="95" value="${adminOffload}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>AI First-Pass Rubric & Differentiation Aid</span><span class="control-val">${gradingAid}%</span></div>
              <input type="range" id="ch8-grade" min="0" max="90" value="${gradingAid}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>School Investment in Teacher Coaching & PD</span><span class="control-val">${pdInvestment}%</span></div>
              <input type="range" id="ch8-pd" min="0" max="100" value="${pdInvestment}" />
            </div>
          </div>
          <div class="sim-output">
            <div style="font-family:var(--font-serif);font-size:1.55rem;font-weight:600;color:var(--accent-teal);margin-bottom:0.85rem;">
              +${reclaimedHrs} hrs/week <span style="font-size:0.9rem;font-family:var(--font-sans);color:var(--ink-muted);font-weight:500;">reclaimed for 1-on-1 human mentoring &amp; PBL studio coaching</span>
            </div>
            <div class="sim-meters">
              ${meter("1-on-1 Human Connection Capacity", mentoringPct, "sage")}
              ${meter("Educator AI Confidence (vs 14% baseline)", confidence, "teal")}
              ${meter("Educator Burnout Relief", burnoutDrop, "amber")}
            </div>
            <div class="sim-insight">
              <strong>Leadership Insight:</strong> Buying AI licenses without teacher professional development leaves 86% of educators under-supported. Reinvest every reclaimed hour into human relationships!
            </div>
          </div>
        </div>
      `;
      el.querySelector("#ch8-admin").addEventListener("input", (e) => { adminOffload = +e.target.value; markInteracted(8); render(); });
      el.querySelector("#ch8-grade").addEventListener("input", (e) => { gradingAid = +e.target.value; markInteracted(8); render(); });
      el.querySelector("#ch8-pd").addEventListener("input", (e) => { pdInvestment = +e.target.value; markInteracted(8); render(); });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 9: The "Electric Bike" Cognitive Load & Age-Band Simulator
     ------------------------------------------------------------------------ */
  function simChapter9(el) {
    const bands = [
      { name: "Early Childhood (3–7)", sweetSpot: 12, advice: "Prioritize tactile play, storytelling, eye contact, and physical exploration. Keep AI invisible behind the teacher—never replacing human bonding." },
      { name: "Middle Childhood (8–12)", sweetSpot: 32, advice: "Introduce curiosity co-exploration and 'how algorithms think' games while protecting foundational reading, handwriting, and productive struggle." },
      { name: "Adolescence (13–18)", sweetSpot: 48, advice: "Treat AI as an 'electric bike': students still pedal hard on thesis framing, ethics, and verification while AI helps climb steeper interdisciplinary hills." }
    ];
    let bandIdx = 2;
    let assist = 45;

    const render = () => {
      const b = bands[bandIdx];
      const dist = Math.abs(assist - b.sweetSpot);
      const neuralGrowth = Math.max(12, Math.round(95 - dist * 1.15));
      const offloadRisk = Math.min(98, Math.max(5, Math.round((assist - b.sweetSpot) * 1.45 + 14)));
      const zone = assist <= b.sweetSpot + 12 && assist >= Math.max(0, b.sweetSpot - 15)
        ? "Optimal 'Electric Bike' Zone (High Productive Struggle + High Amplification)"
        : assist > b.sweetSpot + 12
        ? "Warning: Cognitive Offloading Zone (AI is pedaling for the learner!)"
        : "Pure Solo Effort Zone (Solid fundamentals; consider light scaffolding for complex leaps)";

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Developmental Stage</span></div>
              <div class="segmented-row">
                ${bands.map((bd, i) => `<button type="button" class="seg-btn ${i === bandIdx ? "active" : ""}" data-b="${i}">${bd.name}</button>`).join("")}
              </div>
            </div>
            <div class="control-group">
              <div class="control-label-row">
                <span>AI Assistance Level ("Motor Power")</span>
                <span class="control-val">${assist}%</span>
              </div>
              <input type="range" id="ch9-assist" min="0" max="100" value="${assist}" />
            </div>
            <div class="sim-insight" style="border-left-color:var(--accent-amber);">
              <strong>Zone Status:</strong> ${zone}
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Durable Neural Mastery & Effort", neuralGrowth, "teal")}
              ${meter("Cognitive Offloading / Skill Collapse Risk", offloadRisk, "terracotta")}
              ${meter("Recommended Sweet-Spot Alignment", Math.max(10, 100 - dist * 1.5), "sage")}
            </div>
            <div class="sim-insight">
              <strong>Neuroscience Guidance:</strong> ${b.advice}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-b]").forEach((btn) => btn.addEventListener("click", () => { bandIdx = +btn.dataset.b; markInteracted(9); render(); }));
      el.querySelector("#ch9-assist").addEventListener("input", (e) => { assist = +e.target.value; markInteracted(9); render(); });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 10: Human Relations & Empathy Scenario Studio (Truly Human Leadership)
     ------------------------------------------------------------------------ */
  function simChapter10(el) {
    const scenarios = [
      {
        title: "PBL Team Conflict: AI Over-Reliance",
        prompt: "Two nights before your 7-student PBL showcase, Maya discovers Arjun pasted an unverified AI agent report into the team deck. Tension spikes in the group chat.",
        choices: [
          {
            label: "Publicly call Arjun out & delete his slides",
            eq: 24, trust: 18, outcome: 42,
            feedback: "Shame destroys psychological safety. Arjun disengages, and the team loses a teammate instead of building ownership."
          },
          {
            label: "Quietly redo his slides alone at 2 AM",
            eq: 46, trust: 40, outcome: 58,
            feedback: "Avoids immediate conflict, but builds resentment and deprives Arjun of real learning and accountability."
          },
          {
            label: "Hold a 15-min empathetic check-in + co-verify together",
            eq: 94, trust: 92, outcome: 95,
            feedback: "Truly Human Leadership in action! Asking 'What felt overwhelming?' uncovers the root cause, restores trust, and turns AI fact-checking into a shared team habit."
          }
        ]
      },
      {
        title: "The Quiet Builder in a Loud Studio",
        prompt: "During a G5 project sprint, two vocal teammates dominate brainstorming while Leo—who has deep community insight—stays silent and retreats to chatting only with an AI assistant.",
        choices: [
          {
            label: "Let the fastest talkers drive so the deadline is met",
            eq: 28, trust: 30, outcome: 50,
            feedback: "You ship faster, but miss crucial human insight and reinforce social isolation."
          },
          {
            label: "Use structured round-robin listening & invite Leo to lead user interviews",
            eq: 95, trust: 94, outcome: 96,
            feedback: "High-EQ facilitation! Giving every voice structured space unlocks hidden genius and models Bob Chapman's principle that everyone deserves to feel valued."
          },
          {
            label: "Ask an AI agent to vote on the best team idea",
            eq: 32, trust: 26, outcome: 44,
            feedback: "Outsourcing human alignment to an algorithm erodes group cohesion and leadership growth."
          }
        ]
      }
    ];
    let sIdx = 0;
    let cIdx = 2;

    const render = () => {
      const sc = scenarios[sIdx];
      const ch = sc.choices[Math.min(cIdx, sc.choices.length - 1)];
      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Select Classroom / Team Dilemma</span></div>
              <div class="segmented-row">
                ${scenarios.map((s, i) => `<button type="button" class="seg-btn ${i === sIdx ? "active" : ""}" data-s="${i}">${s.title}</button>`).join("")}
              </div>
            </div>
            <p style="font-size:0.92rem;margin:0.25rem 0;"><strong>Situation:</strong> ${sc.prompt}</p>
            <div class="control-group">
              <div class="control-label-row"><span>How Do You Lead?</span></div>
              ${sc.choices.map((c, i) => `
                <button type="button" class="seg-btn ${i === cIdx ? "active" : ""}" data-c="${i}" style="text-align:left;width:100%;padding:0.65rem 0.9rem;">
                  ${i + 1}. ${c.label}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Emotional Intelligence & Empathy", ch.eq, "sage")}
              ${meter("Psychological Safety & Trust", ch.trust, "teal")}
              ${meter("Long-Term Project & Team Health", ch.outcome, "amber")}
            </div>
            <div class="sim-insight">
              <strong>Relational Outcome:</strong> ${ch.feedback}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => { sIdx = +b.dataset.s; cIdx = 0; markInteracted(10); render(); }));
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { cIdx = +b.dataset.c; markInteracted(10); render(); }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 11: 21-Day Habit Rewiring & Mid-Career Reskilling Planner
     ------------------------------------------------------------------------ */
  function simChapter11(el) {
    let dailyMin = 45;
    let pblProjects = 3;
    let peerCoach = true;

    const render = () => {
      const habitStrength = Math.min(98, Math.round(30 + dailyMin * 0.85 + (peerCoach ? 18 : 0)));
      const portfolioReady = Math.min(98, Math.round(20 + pblProjects * 18 + dailyMin * 0.35 + (peerCoach ? 12 : 0)));
      const marketVelocity = Math.min(97, Math.round((habitStrength * 0.45) + (portfolioReady * 0.55)));

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Daily AI-Coached Practice (21-Day Rewiring)</span><span class="control-val">${dailyMin} min/day</span></div>
              <input type="range" id="ch11-min" min="10" max="90" value="${dailyMin}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Real-World Workshop Projects Completed (90 Days)</span><span class="control-val">${pblProjects} projects</span></div>
              <input type="range" id="ch11-proj" min="0" max="5" value="${pblProjects}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Human Mentor &amp; Peer Cohort Accountability</span></div>
              <div class="segmented-row">
                <button type="button" class="seg-btn ${peerCoach ? "active" : ""}" data-pc="1">With Human Cohort &amp; Mentor</button>
                <button type="button" class="seg-btn ${!peerCoach ? "active" : ""}" data-pc="0">Solo Self-Paced Videos</button>
              </div>
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("21-Day Cognitive Habit Rewiring", habitStrength, "teal")}
              ${meter("Verified Portfolio & Micro-Credential Strength", portfolioReady, "sage")}
              ${meter("90-Day Career Transition Readiness", marketVelocity, "amber")}
            </div>
            <div class="sim-insight">
              <strong>Reskilling Formula:</strong> ${
                peerCoach && pblProjects >= 2
                  ? "High-impact trajectory! Combining daily AI-agent practice with human coaching and real workshop deliverables beats passive MOOC completion rates by 5x."
                  : "Watch out for 'tutorial purgatory'—pair AI tools with human accountability and ship tangible public artifacts!"
              }
            </div>
          </div>
        </div>
      `;
      el.querySelector("#ch11-min").addEventListener("input", (e) => { dailyMin = +e.target.value; markInteracted(11); render(); });
      el.querySelector("#ch11-proj").addEventListener("input", (e) => { pblProjects = +e.target.value; markInteracted(11); render(); });
      el.querySelectorAll("[data-pc]").forEach((b) => b.addEventListener("click", () => { peerCoach = b.dataset.pc === "1"; markInteracted(11); render(); }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 12: Global National Strategy & Equity Budget Allocator
     ------------------------------------------------------------------------ */
  function simChapter12(el) {
    const presets = {
      singapore: { name: "Singapore Blueprint", infra: 30, pd: 35, openAi: 20, equity: 15, note: "Coherent national MOE execution: EdTech Masterplan 2030, Student Learning Space AI assistants, and SkillsFuture lifelong pathways." },
      dubai: { name: "Dubai KHDA Model", infra: 25, pd: 25, openAi: 35, equity: 15, note: "Public-private agility: KHDA quality ratings paired with Dubai Future Foundation AI academies across diverse international curricula." },
      india: { name: "India Scale-Up", infra: 35, pd: 25, openAi: 15, equity: 25, note: "Closing the rural digital divide while shifting millions of graduates from rote exams to G5 project-based AI workshops." },
      us: { name: "US DoE / AI4K12", infra: 25, pd: 30, openAi: 20, equity: 25, note: "Human-in-the-loop ethical governance, AI4K12 Five Big Ideas, and district-level public-private equity grants." }
    };
    let activeKey = "singapore";
    let infra = 30, pd = 35, openAi = 20, equity = 15;

    const render = () => {
      const total = Math.max(1, infra + pd + openAi + equity);
      const pInf = Math.round((infra / total) * 100);
      const pPd = Math.round((pd / total) * 100);
      const pAi = Math.round((openAi / total) * 100);
      const pEq = 100 - pInf - pPd - pAi;

      const equityIndex = Math.min(98, Math.round(pInf * 0.9 + pEq * 1.4 + pPd * 0.5));
      const teacherAdoption = Math.min(98, Math.round(pPd * 1.7 + pAi * 0.6 + 15));
      const innovation = Math.min(98, Math.round(pAi * 1.5 + pPd * 0.8 + pInf * 0.5));

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Load Real-World National Strategy</span></div>
              <div class="segmented-row">
                ${Object.entries(presets).map(([k, v]) => `<button type="button" class="seg-btn ${k === activeKey ? "active" : ""}" data-pr="${k}">${v.name}</button>`).join("")}
              </div>
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Broadband &amp; Device Infrastructure</span><span class="control-val">${pInf}%</span></div>
              <input type="range" id="ch12-inf" min="5" max="60" value="${infra}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Teacher AI Coaching &amp; PD</span><span class="control-val">${pPd}%</span></div>
              <input type="range" id="ch12-pd" min="5" max="60" value="${pd}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Safe Open AI Agents &amp; PBL Platforms</span><span class="control-val">${pAi}%</span></div>
              <input type="range" id="ch12-ai" min="5" max="60" value="${openAi}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Multilingual &amp; Rural Equity Guardrails</span><span class="control-val">${pEq}%</span></div>
              <input type="range" id="ch12-eq" min="5" max="60" value="${equity}" />
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Digital Equity & Divide Closure", equityIndex, "sage")}
              ${meter("Classroom Teacher Adoption", teacherAdoption, "teal")}
              ${meter("Ecosystem Innovation Velocity", innovation, "amber")}
            </div>
            <div class="sim-insight">
              <strong>Policy Benchmark (${presets[activeKey].name}):</strong> ${presets[activeKey].note}
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-pr]").forEach((b) => b.addEventListener("click", () => {
        activeKey = b.dataset.pr;
        const p = presets[activeKey];
        infra = p.infra; pd = p.pd; openAi = p.openAi; equity = p.equity;
        markInteracted(12);
        render();
      }));
      el.querySelector("#ch12-inf").addEventListener("input", (e) => { infra = +e.target.value; markInteracted(12); render(); });
      el.querySelector("#ch12-pd").addEventListener("input", (e) => { pd = +e.target.value; markInteracted(12); render(); });
      el.querySelector("#ch12-ai").addEventListener("input", (e) => { openAi = +e.target.value; markInteracted(12); render(); });
      el.querySelector("#ch12-eq").addEventListener("input", (e) => { equity = +e.target.value; markInteracted(12); render(); });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 13: Family AI Charter & Home Co-Learning Builder
     ------------------------------------------------------------------------ */
  function simChapter13(el) {
    const habits = [
      { id: "curiosity", label: "Weekly 'I don't know—let's investigate together' family curiosity hour", pts: 22, checked: true },
      { id: "unplugged", label: "Daily protected unplugged creative play, reading, or outdoor building", pts: 22, checked: true },
      { id: "verify", label: "Fact-check AI answers together ('How do we know this is true?')", pts: 20, checked: true },
      { id: "boundaries", label: "Co-created screen boundaries (curious partnership, not secret surveillance)", pts: 18, checked: true },
      { id: "community", label: "Monthly community visit (library, makerspace, museum, or school AI night)", pts: 18, checked: false }
    ];
    let age = "Ages 8–12";
    const ages = ["Ages 4–7", "Ages 8–12", "Ages 13–18"];

    const render = () => {
      const score = habits.reduce((acc, h) => acc + (h.checked ? h.pts : 0), 0);
      const selectedList = habits.filter((h) => h.checked).map((h) => `✓ ${h.label}`).join("\n");

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Child's Age Stage</span></div>
              <div class="segmented-row">
                ${ages.map((a) => `<button type="button" class="seg-btn ${a === age ? "active" : ""}" data-age="${a}">${a}</button>`).join("")}
              </div>
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Select Your Family Co-Learning Commitments</span></div>
              ${habits.map((h, i) => `
                <label class="check-item ${h.checked ? "checked" : ""}">
                  <input type="checkbox" data-hi="${i}" ${h.checked ? "checked" : ""} />
                  <span style="font-size:0.88rem;">${h.label}</span>
                </label>
              `).join("")}
            </div>
          </div>
          <div class="sim-output">
            <div class="sim-meters">
              ${meter("Home Future-Readiness Vitality", score, "sage")}
            </div>
            <div class="sim-code-block">OUR FAMILY AI CHARTER (${age})\n─────────────────────────────\n${selectedList || "Select commitments on the left to generate your charter."}</div>
            <div class="sim-insight">
              <strong>Parenting Principle:</strong> Children mirror how we handle uncertainty. When parents model curiosity, empathy, and ethical boundaries with AI, the home becomes the strongest learning studio of all.
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-age]").forEach((b) => b.addEventListener("click", () => { age = b.dataset.age; markInteracted(13); render(); }));
      el.querySelectorAll("[data-hi]").forEach((cb) => cb.addEventListener("change", () => {
        habits[+cb.dataset.hi].checked = cb.checked;
        markInteracted(13);
        render();
      }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 14: The Human-AI Frontier Compass (Interactive Classifier)
     ------------------------------------------------------------------------ */
  function simChapter14(el) {
    const tasks = [
      { text: "Comforting a student grieving a family loss", best: "human", why: "Purely human: requires lived empathy, presence, and love that silicon cannot feel." },
      { text: "Generating 10 practice quizzes in 3 reading levels", best: "agent", why: "Ideal for AI agents: high repeatability frees human educators for coaching." },
      { text: "Designing a neighborhood climate-resilience prototype", best: "co", why: "Superagency sweet spot: humans hold community empathy & ethics; AI agents run models & prototypes." },
      { text: "Deciding whether a school's predictive grading tool is morally fair", best: "human", why: "Irreplaceably human: machines compute probabilities, never what ought to be." },
      { text: "Synthesizing 40 research papers into a starting bibliography", best: "co", why: "Human + Agent: agents accelerate discovery while humans verify primary sources and frame insight." }
    ];
    const answers = {};

    const render = () => {
      const answeredCount = Object.keys(answers).length;
      const correctCount = tasks.filter((t, i) => answers[i] === t.best).length;

      el.innerHTML = `
        <div class="sim-controls">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <strong>Classify Each Challenge: Delegate to Agents, Co-Create, or Keep Irreplaceably Human</strong>
            <span class="progress-chip">${correctCount}/${tasks.length} aligned</span>
          </div>
          ${tasks.map((t, i) => {
            const pick = answers[i];
            return `
              <div style="background:var(--bg-paper);border:1px solid var(--border-hairline);border-radius:var(--radius-md);padding:1rem;">
                <div style="font-weight:600;margin-bottom:0.6rem;">${i + 1}. ${t.text}</div>
                <div class="segmented-row">
                  <button type="button" class="seg-btn ${pick === "agent" ? "active" : ""}" data-ti="${i}" data-v="agent">Delegate to AI Agents</button>
                  <button type="button" class="seg-btn ${pick === "co" ? "active" : ""}" data-ti="${i}" data-v="co">Co-Create (Human + AI)</button>
                  <button type="button" class="seg-btn ${pick === "human" ? "active" : ""}" data-ti="${i}" data-v="human">Irreplaceably Human</button>
                </div>
                ${pick ? `<div style="margin-top:0.6rem;font-size:0.86rem;color:${pick === t.best ? "var(--accent-sage)" : "var(--accent-terracotta)"};"><strong>${pick === t.best ? "✓ Spot on:" : "Consider:"}</strong> ${t.why}</div>` : ""}
              </div>
            `;
          }).join("")}
          ${answeredCount === tasks.length ? `<div class="sim-insight"><strong>Your Human Advantage Compass:</strong> The rise of AI does not shrink the human role—it sharpens our focus on Judgment, Ethics, Creative Meaning, and Love.</div>` : ""}
        </div>
      `;
      el.querySelectorAll("[data-ti]").forEach((btn) => {
        btn.addEventListener("click", () => {
          answers[+btn.dataset.ti] = btn.dataset.v;
          markInteracted(14);
          render();
        });
      });
    };
    render();
  }

  /* ------------------------------------------------------------------------
     CH 15: Vision 2030 Future Scenario Simulator & Personal Action Plan
     ------------------------------------------------------------------------ */
  function simChapter15(el) {
    let pbl = 82, teacherEmp = 85, equity = 80, ethics = 84;
    let role = "Educator";
    const roadmaps = {
      Educator: [
        "Week 1: Redesign one upcoming unit into a real-world Project-Based Learning sprint.",
        "Month 1: Co-create a classroom AI Transparency & 'Prompt & Provoke' charter with students.",
        "Year 1: Reclaim 5+ hours/week from routine admin via AI agents and reinvest into 1-on-1 mentoring."
      ],
      Leader: [
        "Week 1: Audit broadband, device access, and student data privacy across every campus.",
        "Month 1: Launch a cross-stakeholder AI Task Force (teachers, parents, students, ethicists).",
        "Year 1: Fund sustained teacher coaching and transition grading policies toward authentic portfolios."
      ],
      Parent: [
        "Week 1: Start a nightly curiosity ritual—explore one open-ended question together.",
        "Month 1: Co-write a Family AI Charter balancing unplugged play, empathy, and algorithm literacy.",
        "Year 1: Partner with your local school and library to expand maker and PBL opportunities."
      ],
      Student: [
        "Week 1: Upgrade from shortcut prompts to Socratic & 'Prompt & Provoke' questioning.",
        "Month 1: Form a peer project pod and build a real artifact solving a local community problem.",
        "Year 1: Curate a public portfolio documenting your human leadership, collaborations, and AI workflows."
      ]
    };

    const render = () => {
      const avg = Math.round((pbl + teacherEmp + equity + ethics) / 4);
      let scenario = "Scenario 1: The Human-Centered Learning Ecosystem";
      let color = "var(--accent-sage)";
      let summary = "AI agents personalize support and eliminate drudgery, while schools become vibrant studios of Project-Based Learning, human connection, and equitable opportunity.";
      if (equity < 45) {
        scenario = "Scenario 3: The Fragmented Future";
        color = "var(--accent-terracotta)";
        summary = "Without equitable broadband and public-private investment, elite schools build AI-augmented creators while under-resourced communities fall further behind.";
      } else if (teacherEmp < 50 || pbl < 50) {
        scenario = "Scenario 2: The Technocentric Factory";
        color = "var(--accent-amber)";
        summary = "Schools buy dashboards and automated screen drills, optimizing compliance while sidelining human mentors, empathy, and authentic creation.";
      }

      el.innerHTML = `
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-group">
              <div class="control-label-row"><span>Project-Based Learning Adoption</span><span class="control-val">${pbl}%</span></div>
              <input type="range" id="ch15-pbl" min="10" max="100" value="${pbl}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Educator Empowerment &amp; Relational Time</span><span class="control-val">${teacherEmp}%</span></div>
              <input type="range" id="ch15-tch" min="10" max="100" value="${teacherEmp}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Global Equity &amp; Access Investment</span><span class="control-val">${equity}%</span></div>
              <input type="range" id="ch15-eq" min="10" max="100" value="${equity}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Ethical AI Agent Governance</span><span class="control-val">${ethics}%</span></div>
              <input type="range" id="ch15-eth" min="10" max="100" value="${ethics}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>Generate Your Personal Action Roadmap</span></div>
              <div class="segmented-row">
                ${Object.keys(roadmaps).map((r) => `<button type="button" class="seg-btn ${r === role ? "active" : ""}" data-role="${r}">${r}</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="sim-output">
            <div style="font-family:var(--font-mono);font-size:0.75rem;text-transform:uppercase;letter-spacing:0.08em;color:${color};font-weight:700;margin-bottom:0.25rem;">Projected 2030 Outcome</div>
            <div style="font-family:var(--font-serif);font-size:1.45rem;font-weight:600;margin-bottom:0.65rem;">${scenario}</div>
            <div class="sim-meters">
              ${meter("2030 Human Flourishing Index", avg, equity < 45 ? "terracotta" : (teacherEmp < 50 ? "amber" : "sage"))}
            </div>
            <p style="font-size:0.9rem;color:var(--ink-secondary);margin:0 0 0.85rem;">${summary}</p>
            <div class="sim-code-block">ACTION ROADMAP FOR ${role.toUpperCase()}S:\n• ${roadmaps[role].join("\n• ")}</div>
          </div>
        </div>
      `;
      el.querySelector("#ch15-pbl").addEventListener("input", (e) => { pbl = +e.target.value; markInteracted(15); render(); });
      el.querySelector("#ch15-tch").addEventListener("input", (e) => { teacherEmp = +e.target.value; markInteracted(15); render(); });
      el.querySelector("#ch15-eq").addEventListener("input", (e) => { equity = +e.target.value; markInteracted(15); render(); });
      el.querySelector("#ch15-eth").addEventListener("input", (e) => { ethics = +e.target.value; markInteracted(15); render(); });
      el.querySelectorAll("[data-role]").forEach((b) => b.addEventListener("click", () => { role = b.dataset.role; markInteracted(15); render(); }));
    };
    render();
  }

  /* ------------------------------------------------------------------------
     HOME PAGE MINI-SIM: Industrial vs AI-Era Paradigm Explorer
     ------------------------------------------------------------------------ */
  function simHomeParadigm(el) {
    const dims = [
      { name: "Purpose of School", old: "Memorizing scarce facts for standardized exams", next: "Cultivating durable capabilities: PBL, human relations, and AI-agent orchestration" },
      { name: "Role of the Teacher", old: "Content lecturer & solitary grader", next: "Learning architect, mentor, and steward of human relationships" },
      { name: "Role of the Student", old: "Passive recipient working in isolation", next: "Active creator leading project pods and auditing AI agent crews" },
      { name: "Assessment", old: "Timed recall quizzes & solitary take-home essays", next: "Authentic project portfolios, process logs, and live oral defenses" },
      { name: "Technology", old: "Blocked, bolted-on, or used for passive drills", next: "Transparent 'electric bike' co-pilot amplifying inquiry and equity" }
    ];
    let idx = 0;

    const render = () => {
      const d = dims[idx];
      el.innerHTML = `
        <div class="segmented-row" style="margin-bottom:1.25rem;">
          ${dims.map((item, i) => `<button type="button" class="seg-btn ${i === idx ? "active" : ""}" data-d="${i}">${item.name}</button>`).join("")}
        </div>
        <div class="sim-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">
          <div class="sim-output" style="border-top:3px solid var(--accent-terracotta);">
            <div class="module-kicker" style="color:var(--accent-terracotta);">Industrial-Age Model (Fading)</div>
            <p style="margin:0.4rem 0 0;font-size:1.02rem;color:var(--ink-primary);font-family:var(--font-serif);">${d.old}</p>
          </div>
          <div class="sim-output" style="border-top:3px solid var(--accent-sage);">
            <div class="module-kicker" style="color:var(--accent-sage);">AI-Era Superagency Model (Rising)</div>
            <p style="margin:0.4rem 0 0;font-size:1.02rem;color:var(--ink-primary);font-family:var(--font-serif);">${d.next}</p>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { idx = +b.dataset.d; render(); }));
    };
    render();
  }

  const SIM_MAP = {
    "home-paradigm": simHomeParadigm,
    "1": simChapter1,
    "2": simChapter2,
    "3": simChapter3,
    "4": simChapter4,
    "5": simChapter5,
    "6": simChapter6,
    "7": simChapter7,
    "8": simChapter8,
    "9": simChapter9,
    "10": simChapter10,
    "11": simChapter11,
    "12": simChapter12,
    "13": simChapter13,
    "14": simChapter14,
    "15": simChapter15
  };

  function initSimulations() {
    document.querySelectorAll("[data-sim-id]").forEach((el) => {
      const fn = SIM_MAP[el.dataset.simId];
      if (fn) fn(el);
    });
  }

  document.addEventListener("DOMContentLoaded", initSimulations);
})();
