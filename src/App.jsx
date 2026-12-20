
import { useMemo, useState } from "react";
import {
  LayoutDashboard, FolderKanban, Users, Wallet, BriefcaseBusiness,
  ChartNoAxesCombined, Palette, Search, Bell, ChevronDown, ChevronLeft,
  Plus, ArrowUpRight, Clock, MessageSquare, CircleAlert, CheckCircle2,
  CalendarDays, FileText, Menu, X, Sparkles, MoreHorizontal
} from "lucide-react";
import "./App.css";

// Navigation permissions
const navigation = [
  { id: "home", label: "Home", icon: LayoutDashboard, roles: ["Admin", "Editor"] },
  { id: "projects", label: "Projects", icon: FolderKanban, roles: ["Admin", "Editor"] },
  { id: "clients", label: "Clients", icon: Users, roles: ["Admin", "Editor"] },
  { id: "finance", label: "Finance", icon: Wallet, roles: ["Admin"] },
  { id: "hiring", label: "Hiring", icon: BriefcaseBusiness, roles: ["Admin"] },
  { id: "sales", label: "Sales", icon: ChartNoAxesCombined, roles: ["Admin"] },
];

const pagePermissions = {
  home: ["Admin", "Editor"],
  projects: ["Admin", "Editor"],
  clients: ["Admin", "Editor"],
  finance: ["Admin"],
  hiring: ["Admin"],
  sales: ["Admin"],
  call: ["Admin"],
  design: ["Admin", "Editor"],
};

const initialProjects = [
  { name: "Website redesign", client: "Sunrise Foods", owner: "Riya Menon", status: "In progress", due: "Today", priority: "High" },
  { name: "Brand identity system", client: "Bloom Skincare", owner: "Jia Tan", status: "Client review", due: "Tomorrow", priority: "Normal" },
  { name: "Mobile app launch", client: "Kestrel Motors", owner: "Pranav Shah", status: "Blocked", due: "Dec 22", priority: "Urgent" },
  { name: "Social campaign", client: "Halo Jewellers", owner: "Sana Dutt", status: "In progress", due: "Dec 23", priority: "Normal" },
  { name: "Landing page", client: "Northwind Telecom", owner: "Neha Verma", status: "To do", due: "Dec 24", priority: "Low" },
];

const clients = [
  { name: "Sunrise Foods", contact: "Ananya Sharma", email: "ananya@sunrise.example", projects: 3, health: "Healthy", initials: "SF" },
  { name: "Bloom Skincare", contact: "Meera Kapoor", email: "meera@bloom.example", projects: 2, health: "At risk", initials: "BS" },
  { name: "Kestrel Motors", contact: "Rahul Verma", email: "rahul@kestrel.example", projects: 4, health: "Healthy", initials: "KM" },
  { name: "Halo Jewellers", contact: "Aisha Khan", email: "aisha@halo.example", projects: 1, health: "Healthy", initials: "HJ" },
];

const invoices = [
  { id: "INV-204", client: "Sunrise Foods", amount: "₹45,000", status: "Overdue", date: "Dec 15" },
  { id: "INV-205", client: "Bloom Skincare", amount: "₹28,000", status: "Pending", date: "Dec 22" },
  { id: "INV-206", client: "Kestrel Motors", amount: "₹72,000", status: "Paid", date: "Dec 18" },
];

const candidates = [
  { name: "Aarav Mehta", role: "Frontend Developer", stage: "Technical round", date: "Today" },
  { name: "Sara Khan", role: "Product Designer", stage: "Interview", date: "Tomorrow" },
  { name: "Kabir Singh", role: "Account Manager", stage: "Screening", date: "Dec 23" },
];

const leads = [
  { company: "Acme Studios", contact: "Rohan Das", value: "₹1,20,000", stage: "Proposal" },
  { company: "Pixel House", contact: "Nisha Roy", value: "₹85,000", stage: "Negotiation" },
  { company: "Urban Leaf", contact: "Dev Malhotra", value: "₹60,000", stage: "New lead" },
];

function Status({ children }) {
  const value = String(children).toLowerCase().replaceAll(" ", "-");
  return <span className={`status status-${value}`}>{children}</span>;
}

function Metric({ icon: Icon, label, value, note, trend }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span className="metric-icon"><Icon size={18} /></span>
        <span className="metric-trend">{trend}</span>
      </div>
      <p>{label}</p>
      <h2>{value}</h2>
      <span className="muted small">{note}</span>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("Admin");
  const [dataMode, setDataMode] = useState("normal");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState("Sunrise Foods");

  const visibleNav = navigation.filter(item => item.roles.includes(role));
  const multiplier = dataMode === "overloaded" ? 5 : 1;

  const safePage = pagePermissions[page]?.includes(role) ? page : "home";

  const projectData = useMemo(() => {
    if (dataMode === "empty") return [];

    return Array.from(
      { length: initialProjects.length * multiplier },
      (_, i) => ({
        ...initialProjects[i % initialProjects.length],
        name: multiplier > 1
          ? `${initialProjects[i % initialProjects.length].name} ${Math.floor(i / initialProjects.length) + 1}`
          : initialProjects[i].name,
      })
    );
  }, [dataMode, multiplier]);

  const filteredProjects = projectData.filter(item =>
    `${item.name} ${item.client} ${item.owner} ${item.status}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const changePage = (id) => {
    if (!pagePermissions[id]?.includes(role)) {
      setPage("home");
      setQuery("");
      setMobileOpen(false);
      return;
    }

    setPage(id);
    setQuery("");
    setMobileOpen(false);
  };

  const pageTitles = {
    home: ["Good morning", "Here's what needs your attention today."],
    projects: ["Projects", "Track delivery, ownership and deadlines."],
    clients: ["Clients", "Every relationship, in one place."],
    finance: ["Finance", "Invoices, payments and cash flow."],
    hiring: ["Hiring", "Keep candidates and interviews moving."],
    sales: ["Sales", "Track opportunities and next steps."],
    call: ["Before the client call", "Your client briefing, all in one place."],
    design: ["Design system", "The visual language behind Nexora."],
  };

  const title = pageTitles[safePage] || pageTitles.home;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={20} /></div>
          <span>Nexora</span>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="workspace-switch">
          <div className="workspace-avatar">W</div>
          <div>
            <strong>Wyrd Media Labs</strong>
            <small>Workspace</small>
          </div>
          <ChevronDown size={16} />
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav">
          {visibleNav.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${safePage === item.id ? "active" : ""}`}
                onClick={() => changePage(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.id === "home" && <span className="nav-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="nav-label nav-label-spaced">TOOLS</div>
        <nav className="main-nav">
          {role === "Admin" && (
            <button
              className={`nav-item ${safePage === "call" ? "active" : ""}`}
              onClick={() => changePage("call")}
            >
              <MessageSquare size={18} />
              <span>Client call brief</span>
            </button>
          )}

          <button
            className={`nav-item ${safePage === "design" ? "active" : ""}`}
            onClick={() => changePage("design")}
          >
            <Palette size={18} />
            <span>Design system</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={17} />
            <div>
              <strong>Need a hand?</strong>
              <small>Explore your workspace</small>
            </div>
          </div>

          <div className="profile">
            <div className="profile-avatar">MA</div>
            <div>
              <strong>Muzammil Ahmad</strong>
              <small>{role} account</small>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(true)}>
            <Menu size={21} />
          </button>

          <div className="breadcrumbs">
            Workspace <span>/</span> <strong>{title[0]}</strong>
          </div>

          <div className="top-actions">
            <label className="role-switch">
              <span>View as</span>
              <select
                value={role}
                onChange={e => {
                  setRole(e.target.value);
                  setPage("home");
                  setQuery("");
                  setMobileOpen(false);
                }}
              >
                <option>Admin</option>
                <option>Editor</option>
              </select>
            </label>

            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} /><i />
            </button>
            <div className="top-avatar">MA</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">SATURDAY, DECEMBER 20, 2026</div>
              <h1>{title[0]}</h1>
              <p>{title[1]}</p>
            </div>

            <div className="heading-actions">
              {safePage !== "home" && (
                <button className="text-button" onClick={() => changePage("home")}>
                  <ChevronLeft size={16} />
                  Back to Home
                </button>
              )}

              <select
                className="mode-select"
                value={dataMode}
                onChange={e => setDataMode(e.target.value)}
              >
                <option value="normal">Normal data</option>
                <option value="empty">Empty state</option>
                <option value="overloaded">Overloaded · 5× data</option>
              </select>

              <button className="primary-button" onClick={() => changePage("projects")}>
                <Plus size={17} /> New item
              </button>
            </div>
          </div>

          {safePage === "home" && (
            <HomePage role={role} mode={dataMode} onNavigate={changePage} />
          )}

          {safePage === "projects" && (
            <ProjectsPage items={filteredProjects} query={query} setQuery={setQuery} />
          )}

          {safePage === "clients" && (
            <ClientsPage
              onOpenCall={() => changePage("call")}
              role={role}
              mode={dataMode}
            />
          )}

          {safePage === "finance" && <FinancePage mode={dataMode} />}
          {safePage === "hiring" && <HiringPage mode={dataMode} />}
          {safePage === "sales" && <SalesPage mode={dataMode} />}

          {safePage === "call" && (
            <ClientCallPage selected={selectedClient} setSelected={setSelectedClient} />
          )}

          {safePage === "design" && <DesignPage />}
        </div>
      </main>
    </div>
  );
}

function HomePage({ role, mode, onNavigate }) {
  const isEmpty = mode === "empty";
  const isOverloaded = mode === "overloaded";

  const waitingOnUs = [
    { icon: Clock, title: "Mobile app launch", detail: "Kestrel Motors · Fix onboarding flow", tag: "Due today" },
    { icon: FileText, title: "Homepage revisions", detail: "Sunrise Foods · Upload updated designs", tag: "High priority" },
    { icon: CalendarDays, title: "Prepare campaign assets", detail: "Halo Jewellers · Social campaign", tag: "Tomorrow" },
  ];

  const waitingOnClient = [
    { icon: MessageSquare, title: "Homepage design approval", detail: "Sunrise Foods · Requested yesterday", tag: "1 day waiting" },
    { icon: CheckCircle2, title: "Brand guidelines sign-off", detail: "Bloom Skincare · Sent Dec 18", tag: "2 days waiting" },
  ];

  const ourItems = isOverloaded
    ? Array.from({ length: 15 }, (_, i) => waitingOnUs[i % waitingOnUs.length])
    : waitingOnUs;

  const clientItems = isOverloaded
    ? Array.from({ length: 10 }, (_, i) => waitingOnClient[i % waitingOnClient.length])
    : waitingOnClient;

  return (
    <>
      <section className="metrics-grid">
        <Metric
          icon={CircleAlert}
          label="Needs attention"
          value={isEmpty ? "0" : isOverloaded ? "25" : "5"}
          note="Across your workspace"
          trend="Today"
        />

        <Metric
          icon={FolderKanban}
          label="Active projects"
          value={isEmpty ? "0" : isOverloaded ? "25" : "5"}
          note={isEmpty ? "0 due this week" : isOverloaded ? "10 due this week" : "2 due this week"}
          trend={isEmpty ? "Projects" : "↗ 12%"}
        />

        {role === "Admin" && (
          <Metric
            icon={Wallet}
            label="Pending payments"
            value={isEmpty ? "₹0" : isOverloaded ? "₹3,65,000" : "₹73,000"}
            note={isEmpty ? "0 invoices outstanding" : isOverloaded ? "10 invoices outstanding" : "2 invoices outstanding"}
            trend="Finance"
          />
        )}

        <Metric
          icon={Users}
          label="Active clients"
          value={isEmpty ? "0" : isOverloaded ? "20" : "4"}
          note={isEmpty ? "No active accounts" : "Across all accounts"}
          trend="Clients"
        />
      </section>

      <section className="attention-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Waiting on us</h3>
              <p>Things your team needs to move forward</p>
            </div>
            <Status>Our action</Status>
          </div>

          {isEmpty ? (
            <EmptyState
              title="Nothing waiting on your team"
              text="New tasks will appear here when they need action."
            />
          ) : (
            ourItems.map((item, i) => (
              <AttentionItem key={i} {...item} />
            ))
          )}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Waiting on client</h3>
              <p>Items that need a client response</p>
            </div>
            <Status>Client action</Status>
          </div>

          {isEmpty ? (
            <EmptyState
              title="No client responses pending"
              text="Client approvals and feedback will show here."
            />
          ) : (
            clientItems.map((item, i) => (
              <AttentionItem key={i} {...item} />
            ))
          )}
        </div>
      </section>

      <section className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <h3>Today's overview</h3>
            <p>
              {role === "Admin"
                ? "Your work across the five apps"
                : "Your work across Projects and Clients"}
            </p>
          </div>

          {role === "Admin" && (
            <button className="text-button" onClick={() => onNavigate("call")}>
              Open client brief <ArrowUpRight size={15} />
            </button>
          )}
        </div>

        {isEmpty ? (
          <EmptyState
            title="Your workspace is clear"
            text="There is no data to show. Switch to Normal data to see the sample workspace."
          />
        ) : (
          <div className="overview-list">
            <OverviewRow
              icon={FolderKanban}
              title="Projects"
              detail={isOverloaded ? "25 active projects" : "5 active projects"}
              onClick={() => onNavigate("projects")}
            />

            <OverviewRow
              icon={Users}
              title="Clients"
              detail={isOverloaded ? "20 active relationships" : "4 active relationships"}
              onClick={() => onNavigate("clients")}
            />

            {role === "Admin" && (
              <>
                <OverviewRow
                  icon={Wallet}
                  title="Finance"
                  detail={isOverloaded ? "₹3,65,000 pending across invoices" : "₹73,000 pending across invoices"}
                  onClick={() => onNavigate("finance")}
                />

                <OverviewRow
                  icon={BriefcaseBusiness}
                  title="Hiring"
                  detail={isOverloaded ? "15 candidates in progress" : "3 candidates in progress"}
                  onClick={() => onNavigate("hiring")}
                />

                <OverviewRow
                  icon={ChartNoAxesCombined}
                  title="Sales"
                  detail={isOverloaded ? "15 opportunities in pipeline" : "3 opportunities in pipeline"}
                  onClick={() => onNavigate("sales")}
                />
              </>
            )}
          </div>
        )}
      </section>
    </>
  );
}

function AttentionItem({ icon: Icon, title, detail, tag }) {
  return (
    <div className="attention-item">
      <span className="attention-icon"><Icon size={17} /></span>
      <div className="attention-copy">
        <strong>{title}</strong>
        <small>{detail}</small>
      </div>
      <span className="attention-tag">{tag}</span>
    </div>
  );
}

function OverviewRow({ icon: Icon, title, detail, onClick }) {
  return (
    <button className="overview-row" onClick={onClick}>
      <span className="overview-icon"><Icon size={18} /></span>
      <strong>{title}</strong>
      <span>{detail}</span>
      <ArrowUpRight size={16} />
    </button>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <span><Search size={22} /></span>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

function ProjectsPage({ items, query, setQuery }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>All projects</h3>
          <p>Project delivery and ownership</p>
        </div>
        <span className="count-label">{items.length} items</span>
      </div>

      <div className="search-box">
        <Search size={17} />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search projects, clients or owners..."
        />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No projects found"
          text="Try another search or switch the data state to Normal."
        />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Project</th>
                <th>Client</th>
                <th>Owner</th>
                <th>Status</th>
                <th>Due date</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p, i) => (
                <tr key={`${p.name}-${i}`}>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.client}</td>
                  <td>{p.owner}</td>
                  <td><Status>{p.status}</Status></td>
                  <td>{p.due}</td>
                  <td><Status>{p.priority}</Status></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ClientsPage({ onOpenCall, role, mode }) {
  const items = mode === "empty"
    ? []
    : Array.from(
        { length: mode === "overloaded" ? 20 : 4 },
        (_, i) => {
          const client = clients[i % clients.length];
          return {
            ...client,
            name: mode === "overloaded"
              ? `${client.name} ${Math.floor(i / clients.length) + 1}`
              : client.name,
          };
        }
      );

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Client directory</h3>
          <p>Relationships and active work</p>
        </div>
        <span className="count-label">{items.length} clients</span>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No clients found"
          text="Client relationships will appear here when you add them."
        />
      ) : (
        <div className="client-grid">
          {items.map((c, i) => (
            <div className="client-card" key={`${c.name}-${i}`}>
              <div className="client-card-top">
                <div className="client-avatar">{c.initials}</div>
                <Status>{c.health}</Status>
              </div>
              <h3>{c.name}</h3>
              <p>{c.contact}</p>
              <small>{c.email}</small>
              <div className="client-card-bottom">
                <span>{c.projects} active projects</span>
                {role === "Admin" && (
                  <button className="text-button" onClick={onOpenCall}>
                    Open brief <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function FinancePage({ mode }) {
  const rows = mode === "empty"
    ? []
    : Array.from(
        { length: mode === "overloaded" ? 15 : 3 },
        (_, i) => invoices[i % invoices.length]
      );

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Invoices</h3>
          <p>Track what has been billed and collected</p>
        </div>
        <span className="count-label">{rows.length} invoices</span>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No invoices yet"
          text="Invoices will appear here when you add finance records."
        />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Due date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, i) => (
                <tr key={i}>
                  <td><strong>{x.id}{i >= 3 ? `-${i + 1}` : ""}</strong></td>
                  <td>{x.client}</td>
                  <td>{x.amount}</td>
                  <td>{x.date}</td>
                  <td><Status>{x.status}</Status></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function HiringPage({ mode }) {
  const rows = mode === "empty"
    ? []
    : Array.from(
        { length: mode === "overloaded" ? 15 : 3 },
        (_, i) => candidates[i % candidates.length]
      );

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Open candidates</h3>
          <p>Hiring pipeline and interview stages</p>
        </div>
        <span className="count-label">{rows.length} candidates</span>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No candidates in pipeline"
          text="New applicants will appear here."
        />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Role</th>
                <th>Stage</th>
                <th>Next step</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c, i) => (
                <tr key={i}>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.role}</td>
                  <td><Status>{c.stage}</Status></td>
                  <td>{c.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function SalesPage({ mode }) {
  const rows = mode === "empty"
    ? []
    : Array.from(
        { length: mode === "overloaded" ? 15 : 3 },
        (_, i) => leads[i % leads.length]
      );

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Sales pipeline</h3>
          <p>Opportunities and next steps</p>
        </div>
        <span className="count-label">{rows.length} opportunities</span>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No active opportunities"
          text="New sales leads will appear here."
        />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Contact</th>
                <th>Deal value</th>
                <th>Stage</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l, i) => (
                <tr key={i}>
                  <td><strong>{l.company}</strong></td>
                  <td>{l.contact}</td>
                  <td>{l.value}</td>
                  <td><Status>{l.stage}</Status></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ClientCallPage({ selected, setSelected }) {
  const client = clients.find(c => c.name === selected) || clients[0];

  return (
    <div className="call-layout">
      <section className="client-hero panel">
        <div className="call-topline">
          <span className="live-dot" />
          CLIENT MEETING · IN 10 MINUTES
        </div>

        <div className="client-hero-main">
          <div className="client-avatar large">
            {selected.split(" ").map(x => x[0]).join("")}
          </div>

          <div>
            <h2>{selected}</h2>
            <p>Key account · Active partnership</p>
            <p className="small muted">
              {client.contact} · {client.email}
            </p>
          </div>

          <select
            value={selected}
            onChange={e => setSelected(e.target.value)}
          >
            {clients.map(c => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="last-message">
          <div className="message-heading">
            <MessageSquare size={16} />
            LAST CLIENT MESSAGE
            <span>· Today, 9:42 AM</span>
          </div>

          <blockquote>
            “Please share the revised homepage before our next review.
            We'd also like to confirm the campaign timeline.”
          </blockquote>

          <small>— {client.contact}, Client</small>
        </div>
      </section>

      <div className="waiting-grid">
        <section className="panel waiting-card">
          <div className="panel-heading">
            <div>
              <h3>Waiting on client</h3>
              <p>We need their input</p>
            </div>
            <Status>Client action</Status>
          </div>

          <AttentionItem
            icon={CheckCircle2}
            title="Homepage design approval"
            detail="Sent Dec 19 · Awaiting sign-off"
            tag="1 day"
          />

          <AttentionItem
            icon={FileText}
            title="Campaign content feedback"
            detail="Sent Dec 18 · Draft shared"
            tag="2 days"
          />
        </section>

        <section className="panel waiting-card">
          <div className="panel-heading">
            <div>
              <h3>Waiting on us</h3>
              <p>Our team's next actions</p>
            </div>
            <Status>Our action</Status>
          </div>

          <AttentionItem
            icon={Clock}
            title="Revised homepage"
            detail="Riya Menon · Design updates"
            tag="Today"
          />

          <AttentionItem
            icon={CalendarDays}
            title="Campaign timeline"
            detail="Mihir Kapoor · Share schedule"
            tag="Today"
          />
        </section>
      </div>

      <div className="call-info-grid">
        <section className="panel">
          <h3>Projects</h3>
          <p className="muted small">Active work and delivery</p>

          <div className="compact-line">
            <strong>Website redesign</strong>
            <Status>In progress</Status>
          </div>
          <p className="small muted">Owner: Riya Menon</p>

          <div className="compact-line">
            <strong>Social campaign</strong>
            <Status>Client review</Status>
          </div>
          <p className="small muted">Owner: Mihir Kapoor</p>
        </section>

        <section className="panel">
          <h3>Finance</h3>
          <p className="muted small">Account health</p>

          <div className="finance-highlight">
            ₹45,000
            <small>Outstanding invoice · INV-204</small>
          </div>

          <Status>Overdue</Status>
          <p className="small muted">Payment due: Dec 15, 2026</p>
        </section>

        <section className="panel">
          <h3>Sales</h3>
          <p className="muted small">Next opportunity</p>

          <strong>Q1 campaign expansion</strong>
          <p className="small muted">
            Proposal discussion · ₹1,20,000
          </p>
          <Status>Proposal stage</Status>
        </section>

        <section className="panel">
          <h3>Hiring</h3>
          <p className="muted small">Account team recruitment</p>

          <strong>Account Manager</strong>
          <p className="small muted">Kabir Singh · Screening</p>
          <Status>In progress</Status>
        </section>
      </div>
    </div>
  );
}

function DesignPage() {
  const colors = [
    { name: "Ink", hex: "#17251F" },
    { name: "Forest", hex: "#276B50" },
    { name: "Mint", hex: "#E7F3EC" },
    { name: "Canvas", hex: "#F6F8F6" },
    { name: "Amber", hex: "#D99B36" },
    { name: "Rose", hex: "#C75B61" },
  ];

  return (
    <div className="design-page">
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Colour palette</h3>
            <p>Core colours used across Nexora</p>
          </div>
        </div>

        <div className="swatch-grid">
          {colors.map(c => (
            <div className="swatch" key={c.name}>
              <div style={{ background: c.hex }} />
              <strong>{c.name}</strong>
              <small>{c.hex}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Typography scale</h3>
        <div className="type-sample">
          <span>Display · 32px</span>
          <h1>Make work flow.</h1>
        </div>
        <div className="type-sample">
          <span>Heading · 22px</span>
          <h2>Workspace overview</h2>
        </div>
        <div className="type-sample">
          <span>Body · 14px</span>
          <p>Clear information, readable labels and consistent hierarchy.</p>
        </div>
        <div className="type-sample">
          <span>Caption · 12px</span>
          <small className="muted">Supporting details and metadata</small>
        </div>
      </section>

      <section className="panel">
        <h3>Spacing scale</h3>
        <div className="spacing-list">
          {[4, 8, 12, 16, 24, 32, 48].map(n => (
            <div key={n}>
              <span>{n}px</span>
              <i style={{ width: n * 2 }} />
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Core components</h3>
        <div className="component-showcase">
          <div>
            <small>BUTTON</small>
            <button className="primary-button">
              <Plus size={15} /> Primary action
            </button>
          </div>

          <div>
            <small>INPUT</small>
            <input className="demo-input" placeholder="Enter a value" />
          </div>

          <div>
            <small>STATUS TAG</small>
            <Status>In progress</Status>
          </div>

          <div>
            <small>CARD</small>
            <div className="demo-card">Reusable content card</div>
          </div>

          <div>
            <small>TABS</small>
            <div className="demo-tabs">
              <b>Overview</b>
              <span>Activity</span>
            </div>
          </div>

          <div>
            <small>EMPTY STATE</small>
            <div className="demo-empty">
              <Search size={17} /> No results found
            </div>
          </div>

          <div>
            <small>ALERT</small>
            <div className="demo-alert">
              <CircleAlert size={16} /> Action required
            </div>
          </div>

          <div>
            <small>TABLE ROW</small>
            <div className="demo-row">
              Project Alpha <Status>In progress</Status>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
