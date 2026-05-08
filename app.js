const creators = MOCK_CREATORS;
const project = MOCK_PROJECT;

const state = {
  route: "home",
  intakeStep: 0,
  creatorStep: 0,
  activeFilter: "All",
  selectedCreator: "ananya",
  saved: new Set(),
  team: {
    Director: null,
    Cinematographer: "ranjit",
    Photographer: "ananya",
    Editor: "tomba",
    Stylist: "meyi",
    Producer: "nima",
  },
};

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const mobilePanel = document.querySelector("#mobilePanel");
const menuButton = document.querySelector("#menuButton");

function routeTo(route, options = {}) {
  state.route = route;
  if (options.creator) state.selectedCreator = options.creator;
  render();
  app.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
  mobilePanel.classList.remove("open");
  mobilePanel.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function creatorById(id) {
  return creators.find((creator) => creator.id === id) || creators[0];
}

function button(label, route, className = "button") {
  return `<button class="${className}" data-route="${route}">${label}</button>`;
}

function creatorCard(creator) {
  const saved = state.saved.has(creator.id);
  return `
    <article class="card creator-card">
      <button class="text-button" data-creator="${creator.id}" aria-label="Open ${creator.name}'s profile">
        <div class="creator-image" style="background-image:url('${creator.image}')">
          <span class="image-badge">${creator.signal}</span>
        </div>
        <div class="creator-body">
          <div class="chip-row">
            <span class="chip good">${creator.verified}</span>
            <span class="chip">${creator.availability}</span>
          </div>
          <h3>${creator.name}</h3>
          <p class="muted">${creator.role}</p>
          <div class="meta-row"><span>${creator.place}</span><span>${creator.signal}</span></div>
          <div class="chip-row">${creator.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div>
          <p class="microcopy clean">${creator.languages.slice(0, 2).join(" / ")} - ${creator.industries.slice(0, 2).join(" / ")}</p>
          <p class="microcopy">${creator.languages.slice(0, 2).join(" / ")} · ${creator.industries.slice(0, 2).join(" / ")}</p>
        </div>
      </button>
      <div class="creator-body" style="padding-top:0">
        <button class="button secondary full" data-save="${creator.id}">${saved ? "Saved" : "Save Creator"}</button>
      </div>
    </article>
  `;
}

function renderHome() {
  return `
    <section class="page">
      <div class="hero">
        <div>
          <p class="eyebrow">Northeast India's managed creative network</p>
          <h1>Find the right creative people for work that carries place, taste, and trust.</h1>
          <p class="lede">Submit a brief, review a curated shortlist, and assemble trusted creative teams across Northeast India without open bidding or cold outreach.</p>
          <div class="actions">
            ${button("Submit a Project", "intake")}
            ${button("Apply as a Creator", "creator-onboarding", "button secondary")}
            ${button("Explore Creators", "explore", "button secondary")}
          </div>
          <div class="metric-row">
            <div><strong>148</strong><span>reviewed creators</span></div>
            <div><strong>8</strong><span>states mapped</span></div>
            <div><strong>42h</strong><span>avg shortlist time</span></div>
          </div>
          <div class="search-rail">
            <input aria-label="Search creators" placeholder="Search photographers, editors, designers, production crew..." />
            <button class="button" data-route="explore">Search</button>
          </div>
        </div>
        <div class="hero-visual" role="img" aria-label="Creative production scene">
          <div class="hero-card">
            <small>Recently matched - 10:40 AM</small>
            <h3>Tea brand launch campaign</h3>
            <p>6 roles checked for availability across Guwahati, Jorhat, Shillong, and Dimapur.</p>
            <div class="mini-list">
              <span>Photographer confirmed</span>
              <span>Cinematographer reviewing scope</span>
              <span>Producer available for travel</span>
            </div>
            <span class="chip good">Shortlist ready</span>
          </div>
        </div>
      </div>

      <section class="section">
        <div class="trust-strip">
          <div class="trust-item"><span class="trust-kicker">01</span><strong>Vetted profiles</strong><span class="muted">Portfolio, location, craft signals, and professional readiness reviewed before recommendation.</span></div>
          <div class="trust-item"><span class="trust-kicker">02</span><strong>Human matching</strong><span class="muted">Curated shortlists replace open bidding, rate races, and cold outreach.</span></div>
          <div class="trust-item"><span class="trust-kicker">03</span><strong>Team formation</strong><span class="muted">Assemble crews by role, availability, location, and working compatibility.</span></div>
          <div class="trust-item"><span class="trust-kicker">04</span><strong>Regional fluency</strong><span class="muted">Built around Assam, Meghalaya, Nagaland, Manipur, Mizoram, Tripura, Arunachal, and Sikkim.</span></div>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <p class="eyebrow">Featured talent</p>
            <h2>Proof-rich profiles, not gig listings.</h2>
          </div>
          ${button("View all", "explore", "button secondary")}
        </div>
        <div class="grid three">${creators.slice(0, 6).map(creatorCard).join("")}</div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <p class="eyebrow">Regional infrastructure</p>
            <h2>Built around real hiring contexts.</h2>
          </div>
        </div>
        <div class="grid four">
          ${["Assam", "Meghalaya", "Nagaland", "Manipur", "Mizoram", "Tripura", "Arunachal Pradesh", "Sikkim"]
            .map((stateName, index) => `<button class="card pad region-card text-button" data-route="explore"><span class="chip">${stateName}</span><h3>${stateName} talent map</h3><p class="muted">${18 + index * 4} reviewed profiles across production, design, content, and events.</p></button>`)
            .join("")}
        </div>
      </section>

      <section class="section grid three">
        <div class="card pad process-card">
          <span class="chip">1</span>
          <h3>Submit a brief</h3>
          <p class="muted">Share project type, deliverables, budget, timeline, location, rights, and visual references.</p>
        </div>
        <div class="card pad process-card">
          <span class="chip">2</span>
          <h3>Receive a curated shortlist</h3>
          <p class="muted">The team checks availability, budget fit, portfolio fit, project readiness, and risk flags.</p>
        </div>
        <div class="card pad process-card">
          <span class="chip">3</span>
          <h3>Build the team</h3>
          <p class="muted">Confirm team lead, role ownership, milestones, usage rights, and working notes in one place.</p>
        </div>
      </section>
    </section>
  `;
}

function renderExplore() {
  const filters = ["All", "Photography", "Video", "Design", "Production", "Sound", "Copy", "Available"];
  const shown = creators.filter((creator) => {
    if (state.activeFilter === "All") return true;
    if (state.activeFilter === "Available") return creator.availability.toLowerCase().includes("available");
    return `${creator.tags.join(" ")} ${creator.role} ${creator.industries.join(" ")}`
      .toLowerCase()
      .includes(state.activeFilter.toLowerCase());
  });

  return `
    <section class="page">
      <p class="eyebrow">Explore</p>
      <h1>Vetted creative talent across Northeast India.</h1>
      <p class="lede">Browse by craft, place, readiness, and proof of work. Discovery stays visual, but hiring decisions stay structured.</p>
      <div class="filter-bar">
        ${filters
          .map(
            (filter) =>
              `<button class="${state.activeFilter === filter ? "active" : ""}" data-filter="${filter}">${filter}</button>`
          )
          .join("")}
      </div>
      <div class="grid three">${shown.map(creatorCard).join("")}</div>
      <section class="section">
        <div class="section-header">
          <div>
            <p class="eyebrow">Curated collections</p>
            <h2>Start from a real project context.</h2>
          </div>
        </div>
        <div class="grid four">
          ${REGIONAL_COLLECTIONS
            .map((title) => `<button class="card pad text-button" data-route="team-builder"><h3>${title}</h3><p class="muted">Open as a suggested team board.</p></button>`)
            .join("")}
        </div>
      </section>
    </section>
  `;
}

function renderProfile() {
  const creator = creatorById(state.selectedCreator);
  return `
    <section class="page">
      <div class="profile-hero">
        <div class="profile-art" style="background-image:url('${creator.image}')"></div>
        <aside class="card profile-panel">
          <div>
            <div class="chip-row">
              <span class="chip good">${creator.verified}</span>
              <span class="chip">${creator.availability}</span>
            </div>
            <h1>${creator.name}</h1>
            <p class="lede">${creator.role}</p>
            <p class="muted">${creator.place}</p>
            <p>${creator.bio}</p>
            <div class="chip-row">${creator.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div>
          </div>
          <div>
            <p><strong>Languages</strong><br /><span class="muted">${creator.languages.join(", ")}</span></p>
            <p><strong>Industries</strong><br /><span class="muted">${creator.industries.join(", ")}</span></p>
            <p><strong>Equipment</strong><br /><span class="muted">${creator.equipment}</span></p>
            <div class="profile-signal-grid">
              <div><strong>92%</strong><span>brief fit</span></div>
              <div><strong>4.8</strong><span>client clarity</span></div>
              <div><strong>2d</strong><span>avg response</span></div>
            </div>
            <div class="actions">
              <button class="button" data-action="invite">Invite to Project</button>
              <button class="button secondary" data-save="${creator.id}">${state.saved.has(creator.id) ? "Saved" : "Save"}</button>
            </div>
          </div>
        </aside>
      </div>

      <section class="section">
        <div class="section-header">
          <div>
            <p class="eyebrow">Featured work</p>
            <h2>Portfolio proof.</h2>
          </div>
        </div>
        <div class="portfolio-grid">
          ${[creator.image, creator.portrait, "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80"]
            .map((url, index) => `<button class="portfolio-tile ${index === 0 ? "feature" : ""} text-button" style="background-image:url('${url}')" data-action="media" aria-label="Open portfolio item ${index + 1}"><span>${index === 0 ? "Tea estate campaign" : index === 1 ? "Editorial portrait set" : "Launch visuals"}</span></button>`)
            .join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <p class="eyebrow">Verified work</p>
            <h2>Project evidence and collaboration context.</h2>
          </div>
        </div>
        <div class="grid three">
          <div class="card pad proof-card"><span class="chip good">Verified</span><h3>Hospitality launch shoot</h3><p class="muted">Delivered 42 edited stills, 9 social cuts, and handoff files within agreed scope.</p></div>
          <div class="card pad proof-card"><span class="chip good">Repeat client</span><h3>Editorial product series</h3><p class="muted">Rehired after first campaign for art direction and natural-light product work.</p></div>
          <div class="card pad proof-card"><span class="chip">Team fit</span><h3>Producer note</h3><p class="muted">Works best with a clear shot list, lean crew, and brand-side reference board.</p></div>
        </div>
      </section>

      <section class="section grid three">
        <div class="card pad"><h3>Reliability</h3><p class="muted">Milestones delivered on time across recent projects.</p><span class="chip good">Strong</span></div>
        <div class="card pad"><h3>Communication</h3><p class="muted">Clear scope questions and timely replies during active work.</p><span class="chip good">Strong</span></div>
        <div class="card pad"><h3>Collaboration</h3><p class="muted">Works well with producers, stylists, editors, and client-side teams.</p><span class="chip good">Trusted</span></div>
      </section>
    </section>
  `;
}

function stepper(steps, active, type) {
  const step = steps[active];
  return `
    <section class="page">
      <div class="split-layout">
        <aside class="side-nav">
          <p class="eyebrow">${type === "intake" ? "Project intake" : "Creator application"}</p>
          ${steps.map((item, index) => `<button class="${index === active ? "active" : ""}" data-step="${type}:${index}">${index + 1}. ${item.title}</button>`).join("")}
        </aside>
        <div class="card form-card">
          <div class="progress"><span style="width:${((active + 1) / steps.length) * 100}%"></span></div>
          <p class="eyebrow" style="margin-top:24px">Step ${active + 1} of ${steps.length}</p>
          <h1>${step.heading}</h1>
          <p class="lede">${step.copy}</p>
          ${step.form}
          <div class="actions">
            <button class="button secondary" data-step="${type}:${Math.max(0, active - 1)}" ${active === 0 ? "disabled" : ""}>Back</button>
            <button class="button" data-next="${type}">${active === steps.length - 1 ? "Submit" : "Continue"}</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderIntake() {
  const steps = [
    {
      title: "Project type",
      heading: "What are you making?",
      copy: "Start with the shape of the work. A polished brief is not required.",
      form: `<div class="grid three">${["Campaign", "Photoshoot", "Brand identity", "Video", "Event", "Production crew"].map((x) => `<button class="card pad text-button" data-action="select">${x}</button>`).join("")}</div>`,
    },
    {
      title: "Deliverables",
      heading: "Define the output.",
      copy: "This helps the matchmaker understand roles, crew size, and timeline.",
      form: `<div class="form-grid"><div class="field full"><label>Project description</label><textarea>Launch campaign for a boutique tea brand with a brand film, product photography, and social cutdowns.</textarea></div><div class="field"><label>Location</label><input value="Guwahati + Jorhat" /></div><div class="field"><label>Timeline</label><input value="3 weeks" /></div></div>`,
    },
    {
      title: "Budget and roles",
      heading: "Set the working constraints.",
      copy: "Budget, role needs, and usage rights protect both sides from unclear expectations.",
      form: `<div class="form-grid"><div class="field"><label>Budget range</label><select><option>Rs 2.5L - Rs 4L</option><option>Rs 75K - Rs 1.5L</option></select></div><div class="field"><label>Team size</label><select><option>4-6 people</option><option>Single creator</option></select></div><div class="field full"><label>Required roles</label><input value="Director, cinematographer, photographer, editor, stylist, producer" /></div></div>`,
    },
    {
      title: "Review",
      heading: "Your brief is ready for curation.",
      copy: "Kind of Culture will review scope, availability, budget fit, and cultural context before showing creators.",
      form: `<div class="card pad"><h3>${project.title}</h3><p class="muted">${project.location} / ${project.timeline} / ${project.budget}</p><p>${project.deliverables}</p><div class="chip-row">${project.roles.map((role) => `<span class="chip">${role}</span>`).join("")}</div></div>`,
    },
  ];
  return stepper(steps, state.intakeStep, "intake");
}

function renderCreatorOnboarding() {
  const steps = [
    {
      title: "Identity",
      heading: "Show us the work you want to be hired for.",
      copy: "Your profile is reviewed for craft, clarity, and collaboration readiness.",
      form: `<div class="form-grid"><div class="field"><label>Name</label><input value="Ananya Deka" /></div><div class="field"><label>City / State</label><input value="Guwahati, Assam" /></div><div class="field full"><label>Short bio</label><textarea>I create editorial campaign imagery for fashion, food, and culture-led brands.</textarea></div></div>`,
    },
    {
      title: "Craft",
      heading: "Tell us where your work fits.",
      copy: "Roles, tools, and tags help match you to briefs without reducing you to a category.",
      form: `<div class="form-grid"><div class="field"><label>Primary role</label><input value="Photographer / Art Direction" /></div><div class="field"><label>Experience</label><select><option>3-5 years</option></select></div><div class="field full"><label>Skills and tools</label><input value="Editorial, product photography, styling, Sony A7IV, lighting" /></div></div>`,
    },
    {
      title: "Portfolio",
      heading: "Add proof of work.",
      copy: "Prioritize recent work that reflects the projects you want more of.",
      form: `<div class="form-grid"><div class="field full"><label>Portfolio links</label><textarea>https://behance.net/example\nhttps://instagram.com/example\nhttps://vimeo.com/example</textarea></div></div>`,
    },
    {
      title: "Availability",
      heading: "Set collaboration boundaries.",
      copy: "Clear availability and budget help avoid poor-fit invitations.",
      form: `<div class="form-grid"><div class="field"><label>Availability</label><select><option>Available from June 12</option></select></div><div class="field"><label>Minimum project budget</label><input value="Rs 35,000" /></div><div class="field full"><label>Travel preference</label><input value="Assam, Meghalaya, Nagaland with notice" /></div></div>`,
    },
    {
      title: "Submit",
      heading: "Ready for verification.",
      copy: "The team will review identity, portfolio ownership, craft quality, and professional readiness.",
      form: `<div class="card pad"><h3>Profile preview</h3><p class="muted">Photographer / Art Direction - Guwahati, Assam</p><span class="chip warn">Verification pending</span></div>`,
    },
  ];
  return stepper(steps, state.creatorStep, "creator");
}

function renderShortlist() {
  return `
    <section class="page">
      <p class="eyebrow">Curated shortlist</p>
      <h1>${project.title}</h1>
      <p class="lede">${project.location} / ${project.timeline} / ${project.deliverables}</p>
      <div class="status-strip">
        <div><span>Curation status</span><strong>Ready for review</strong></div>
        <div><span>Creators contacted</span><strong>7</strong></div>
        <div><span>Confirmed interest</span><strong>4</strong></div>
        <div><span>Estimated range</span><strong>${project.budget}</strong></div>
      </div>
      <div class="grid">
        ${creators.slice(0, 4).map((creator, index) => `
          <article class="card shortlist-card">
            <div class="avatar-img" style="background-image:url('${creator.image}')"></div>
            <div>
              <div class="chip-row"><span class="chip good">${creator.verified}</span><span class="chip">${creator.availability}</span></div>
              <h3>${creator.name}</h3>
              <p class="muted">${creator.role} - ${creator.place}</p>
              <p>${index === 0 ? "Strong visual style match for natural-light product and editorial campaign work." : "Recommended based on role fit, regional availability, and prior campaign context."}</p>
              <div class="chip-row"><span class="chip good">Confirmed interest</span><span class="chip">Budget fit</span><span class="chip">${92 - index * 6}% confidence</span></div>
            </div>
            <div class="actions">
              <button class="button" data-action="intro">Request intro</button>
              <button class="button secondary" data-creator="${creator.id}">View</button>
            </div>
          </article>
        `).join("")}
      </div>
      <div class="actions">
        ${button("Build a Team", "team-builder")}
        ${button("Open Workspace", "workspace", "button secondary")}
      </div>
    </section>
  `;
}

function renderTeamBuilder() {
  return `
    <section class="page">
      <p class="eyebrow">Team builder</p>
      <h1>Assemble a temporary creative crew.</h1>
      <p class="lede">Each team needs one accountable lead, confirmed availability, clear roles, and a single project proposal.</p>
      <div class="project-summary">
        <div><span>Project</span><strong>${project.title}</strong></div>
        <div><span>Location</span><strong>${project.location}</strong></div>
        <div><span>Timeline</span><strong>${project.timeline}</strong></div>
        <div><span>Budget</span><strong>${project.budget}</strong></div>
      </div>
      <div class="team-board">
        ${project.roles.map((role) => {
          const member = state.team[role] ? creatorById(state.team[role]) : null;
          return `
            <div class="role-slot ${member ? "filled" : ""}">
              <span class="chip">${role}</span>
              ${member ? `<h3>${member.name}</h3><p class="muted">${member.place}</p><p>${member.role}</p><div class="slot-meta"><span>Availability confirmed</span><span>${role === "Producer" ? "Team lead candidate" : "Role fit checked"}</span></div><button class="button secondary full" data-clear-role="${role}">Remove</button>` : `<h3>Needs recommendation</h3><p class="muted">Ask Kind of Culture to suggest a fit.</p><div class="slot-meta"><span>2 possible matches</span><span>Scope check needed</span></div><button class="button secondary full" data-fill-role="${role}">Suggest creator</button>`}
            </div>
          `;
        }).join("")}
      </div>
      <section class="section card pad">
        <div class="section-header compact">
          <div>
            <h3>Team proposal estimate</h3>
            <p class="muted">Rs 2.8L - Rs 3.7L based on selected roles, location days, edit scope, and usage rights.</p>
          </div>
          <span class="chip good">Low scope risk</span>
        </div>
        <div class="estimate-grid">
          <div><span>Production</span><strong>Rs 1.4L</strong></div>
          <div><span>Post</span><strong>Rs 80K</strong></div>
          <div><span>Travel buffer</span><strong>Rs 35K</strong></div>
          <div><span>Usage</span><strong>Organic + paid social</strong></div>
        </div>
        <div class="actions">
          <button class="button" data-action="proposal">Request team proposal</button>
          ${button("Open Workspace", "workspace", "button secondary")}
        </div>
      </section>
    </section>
  `;
}

function renderWorkspace() {
  return `
    <section class="page">
      <p class="eyebrow">Project workspace</p>
      <h1>${project.title}</h1>
      <div class="status-strip">
        <div><span>Status</span><strong>Pre-production active</strong></div>
        <div><span>Next review</span><strong>Tomorrow, 4:00 PM</strong></div>
        <div><span>Open items</span><strong>3</strong></div>
        <div><span>Scope health</span><strong>Stable</strong></div>
      </div>
      <div class="workspace">
        <div>
          <section class="card pad">
            <h3>Milestones</h3>
            <div class="timeline">
              ${[
                ["Scope", "Scope, rights, and team roles confirmed.", "Approved"],
                ["Pre-production", "Moodboard, locations, shot list, and schedule.", "In progress"],
                ["Shoot", "2 production days across Guwahati and Jorhat.", "Not started"],
                ["Delivery", "Brand film, photos, and cutdowns.", "Not started"],
              ].map(([title, copy, status]) => `<div class="timeline-row"><strong>${title}</strong><span class="muted">${copy}</span><span class="chip ${status === "Approved" ? "good" : ""}">${status}</span></div>`).join("")}
            </div>
          </section>
          <section class="section card pad">
            <h3>Files and references</h3>
            <p class="muted">Tea estate references, packaging shots, music direction, campaign copy, and brand guide.</p>
            <div class="file-list">
              <span>brand-guide.pdf</span>
              <span>estate-reference-board.fig</span>
              <span>packaging-shots.zip</span>
            </div>
            <button class="button secondary" data-action="upload">Add reference</button>
          </section>
        </div>
        <aside class="card pad workspace-panel">
          <h3>Team</h3>
          ${Object.entries(state.team).map(([role, id]) => id ? `<p class="team-row"><strong>${role}</strong><br /><span class="muted">${creatorById(id).name}</span></p>` : "").join("")}
          <hr />
          <h3>Next action</h3>
          <p class="muted">Confirm pre-production references before the team locks the shoot schedule.</p>
          <button class="button full" data-action="approve">Approve references</button>
        </aside>
      </div>
    </section>
  `;
}

function renderBusinessDashboard() {
  return `
    <section class="page">
      <p class="eyebrow">Business dashboard</p>
      <h1>Projects, matches, and teams.</h1>
      <div class="status-strip">
        <div><span>Open briefs</span><strong>2</strong></div>
        <div><span>Shortlists ready</span><strong>1</strong></div>
        <div><span>Creators confirmed</span><strong>6</strong></div>
        <div><span>Pending approvals</span><strong>3</strong></div>
      </div>
      <div class="dashboard-grid">
        <div class="card pad dashboard-main">
          <span class="chip good">Shortlist ready</span>
          <h3>Active project</h3>
          <p><strong>${project.title}</strong></p>
          <p class="muted">${project.location} / ${project.timeline}</p>
          <div class="progress"><span style="width:58%"></span></div>
          <p class="microcopy clean">Pre-production references need approval before schedule lock.</p>
          <div class="actions">
            ${button("Review Shortlist", "shortlist")}
            ${button("Open Workspace", "workspace", "button secondary")}
          </div>
        </div>
        <div class="card pad">
          <h3>Saved creators</h3>
          <p class="muted">${state.saved.size || 0} saved for future briefs.</p>
          <div class="chip-row">${Array.from(state.saved).map((id) => `<span class="chip">${creatorById(id).name}</span>`).join("") || `<span class="chip">No saved creators yet</span>`}</div>
        </div>
      </div>
      <section class="section">
        <div class="section-header">
          <div>
            <p class="eyebrow">Recommended for your next brief</p>
            <h2>Saved from recent matching activity.</h2>
          </div>
        </div>
        <div class="grid three">${creators.slice(0, 3).map(creatorCard).join("")}</div>
      </section>
    </section>
  `;
}

function renderCreatorDashboard() {
  return `
    <section class="page">
      <p class="eyebrow">Creator dashboard</p>
      <h1>Your profile is almost ready for better-fit work.</h1>
      <div class="dashboard-grid">
        <div class="card pad">
          <h3>Profile readiness</h3>
          <div class="progress"><span style="width:76%"></span></div>
          <p class="muted" style="margin-top:12px">Add 2 more verified projects to improve match confidence.</p>
          ${button("Edit Profile", "creator-onboarding")}
        </div>
        <div class="card pad">
          <h3>New opportunity</h3>
          <p><strong>${project.title}</strong></p>
          <p class="muted">${project.budget} / ${project.location}</p>
          <div class="actions">
            <button class="button" data-action="interest">Interested</button>
            <button class="button secondary" data-action="decline">Decline</button>
          </div>
        </div>
      </div>
      <section class="section grid three">
        <div class="card pad"><h3>Verification</h3><span class="chip warn">Portfolio review pending</span></div>
        <div class="card pad"><h3>Availability</h3><span class="chip good">Available from June 12</span></div>
        <div class="card pad"><h3>Reputation</h3><p class="muted">Signals appear after completed platform projects.</p></div>
      </section>
    </section>
  `;
}

function renderAdmin() {
  return `
    <section class="page">
      <p class="eyebrow">Admin matching workspace</p>
      <h1>Curate the shortlist before the client sees it.</h1>
      <div class="status-strip">
        <div><span>Brief quality</span><strong>Clear</strong></div>
        <div><span>Budget fit</span><strong>Healthy</strong></div>
        <div><span>Availability checked</span><strong>4/6 roles</strong></div>
        <div><span>Risk flags</span><strong>None</strong></div>
      </div>
      <div class="admin-grid">
        <aside class="card pad">
          <h3>Project intake queue</h3>
          <div class="queue-list">
            <button class="queue-item active"><strong>${project.title}</strong><br /><span class="muted">Ready for matching</span></button>
            <button class="queue-item"><strong>Music festival visuals</strong><br /><span class="muted">Needs clarification</span></button>
            <button class="queue-item"><strong>Restaurant identity</strong><br /><span class="muted">Budget review</span></button>
          </div>
        </aside>
        <section class="card pad">
          <h3>Candidate search</h3>
          <div class="filter-bar">
            <button class="active">Portfolio verified</button>
            <button>Available</button>
            <button>Within budget</button>
            <button>Guwahati + travel</button>
          </div>
          <div class="candidate-list">
            ${creators.map((creator, index) => `<button class="queue-item candidate-item" data-admin-add="${creator.id}"><strong>${creator.name}</strong><br /><span class="muted">${creator.role} - match confidence ${92 - index * 5}</span><br /><span class="chip good">Style fit</span> <span class="chip">${index < 4 ? "Available" : "Check availability"}</span><p class="microcopy clean">${creator.place} - ${creator.industries.join(", ")}</p></button>`).join("")}
          </div>
        </section>
        <aside class="card pad">
          <h3>Client shortlist</h3>
          ${creators.slice(0, 3).map((creator) => `<p class="team-row"><strong>${creator.name}</strong><br /><span class="muted">Reason: role fit, style fit, regional availability.</span></p>`).join("")}
          <div class="admin-note">
            <strong>Matchmaker note</strong>
            <p class="muted">Present as a calm, production-ready team. Mention that all candidates have confirmed interest before intro.</p>
          </div>
          <button class="button full" data-route="shortlist">Publish shortlist</button>
        </aside>
      </div>
    </section>
  `;
}

function render() {
  const routes = {
    home: renderHome,
    explore: renderExplore,
    profile: renderProfile,
    intake: renderIntake,
    "creator-onboarding": renderCreatorOnboarding,
    shortlist: renderShortlist,
    "team-builder": renderTeamBuilder,
    workspace: renderWorkspace,
    "business-dashboard": renderBusinessDashboard,
    "creator-dashboard": renderCreatorDashboard,
    admin: renderAdmin,
  };

  app.innerHTML = (routes[state.route] || renderHome)();
}

document.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  const creatorButton = event.target.closest("[data-creator]");
  const saveButton = event.target.closest("[data-save]");
  const filterButton = event.target.closest("[data-filter]");
  const stepButton = event.target.closest("[data-step]");
  const nextButton = event.target.closest("[data-next]");
  const fillRole = event.target.closest("[data-fill-role]");
  const clearRole = event.target.closest("[data-clear-role]");
  const action = event.target.closest("[data-action]");
  const adminAdd = event.target.closest("[data-admin-add]");

  if (routeButton) {
    routeTo(routeButton.dataset.route);
    return;
  }

  if (creatorButton) {
    routeTo("profile", { creator: creatorButton.dataset.creator });
    return;
  }

  if (saveButton) {
    const id = saveButton.dataset.save;
    if (state.saved.has(id)) {
      state.saved.delete(id);
      showToast("Creator removed from saved list.");
    } else {
      state.saved.add(id);
      showToast("Creator saved for future briefs.");
    }
    render();
    return;
  }

  if (filterButton) {
    state.activeFilter = filterButton.dataset.filter;
    render();
    return;
  }

  if (stepButton) {
    const [type, value] = stepButton.dataset.step.split(":");
    if (type === "intake") state.intakeStep = Number(value);
    if (type === "creator") state.creatorStep = Number(value);
    render();
    return;
  }

  if (nextButton) {
    const type = nextButton.dataset.next;
    if (type === "intake") {
      if (state.intakeStep >= 3) {
        showToast("Brief submitted. Curating your shortlist.");
        routeTo("shortlist");
      } else {
        state.intakeStep += 1;
        render();
      }
    }
    if (type === "creator") {
      if (state.creatorStep >= 4) {
        showToast("Application submitted for verification.");
        routeTo("creator-dashboard");
      } else {
        state.creatorStep += 1;
        render();
      }
    }
    return;
  }

  if (fillRole) {
    state.team[fillRole.dataset.fillRole] = "lalthan";
    showToast(`${fillRole.dataset.fillRole} role filled with a suggested creator.`);
    render();
    return;
  }

  if (clearRole) {
    state.team[clearRole.dataset.clearRole] = null;
    showToast(`${clearRole.dataset.clearRole} role cleared.`);
    render();
    return;
  }

  if (action) {
    const messages = {
      invite: "Invitation flow opened. In the MVP this would attach the creator to a project.",
      media: "Portfolio media detail opened.",
      select: "Selection saved.",
      intro: "Intro requested. Creator availability is confirmed before scheduling.",
      proposal: "Team proposal requested.",
      upload: "Reference upload placeholder.",
      approve: "References approved.",
      interest: "Interest sent to the matchmaker.",
      decline: "Opportunity declined.",
    };
    showToast(messages[action.dataset.action] || "Prototype action triggered.");
    return;
  }

  if (adminAdd) {
    showToast(`${creatorById(adminAdd.dataset.adminAdd).name} added to the internal shortlist.`);
  }
});

menuButton.addEventListener("click", () => {
  const isOpen = mobilePanel.classList.toggle("open");
  mobilePanel.setAttribute("aria-hidden", String(!isOpen));
});

render();
