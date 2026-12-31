import { useEffect, useState } from "react";
import {
  Home, Search, Bookmark, Briefcase, GraduationCap,
  Trophy, CalendarDays, Moon, Sun, ExternalLink,
  CheckCircle, Clock, Menu, X, LayoutDashboard,
  RefreshCw, MapPin, Filter, Trash2, Globe
} from "lucide-react";

import "./styles.css";

const opportunities = [
  {
    id: 1,
    title: "Software Engineering Internship",
    company: "Microsoft",
    category: "Internship",
    location: "India",
    mode: "Hybrid",
    link: "https://careers.microsoft.com/",
    description: "Explore software engineering internship opportunities."
  },
  {
    id: 2,
    title: "Software Engineering Internship",
    company: "Google",
    category: "Internship",
    location: "India",
    mode: "Hybrid",
    link: "https://careers.google.com/",
    description: "Explore student and internship opportunities at Google."
  },
  {
    id: 3,
    title: "SDE Internship",
    company: "Amazon",
    category: "Internship",
    location: "India",
    mode: "Hybrid",
    link: "https://www.amazon.jobs/",
    description: "Explore software development internship roles."
  },
  {
    id: 4,
    title: "Technology Internship",
    company: "IBM",
    category: "Internship",
    location: "India",
    mode: "Hybrid",
    link: "https://www.ibm.com/careers",
    description: "Explore technology and software internship roles."
  },
  {
    id: 5,
    title: "Technology Internship",
    company: "Infosys",
    category: "Internship",
    location: "India",
    mode: "Hybrid",
    link: "https://career.infosys.com/",
    description: "Explore student and graduate opportunities."
  },
  {
    id: 6,
    title: "Software Developer",
    company: "Tech Mahindra",
    category: "Job",
    location: "India",
    mode: "Hybrid",
    link: "https://careers.techmahindra.com/",
    description: "Explore software and technology job openings."
  },
  {
    id: 7,
    title: "Graduate Opportunities",
    company: "TCS",
    category: "Job",
    location: "India",
    mode: "Hybrid",
    link: "https://www.tcs.com/careers",
    description: "Explore graduate and entry-level opportunities."
  },
  {
    id: 8,
    title: "Graduate Careers",
    company: "Wipro",
    category: "Job",
    location: "India",
    mode: "Hybrid",
    link: "https://careers.wipro.com/",
    description: "Explore fresher and graduate opportunities."
  },
  {
    id: 9,
    title: "Junior Developer Roles",
    company: "Accenture",
    category: "Job",
    location: "India",
    mode: "Hybrid",
    link: "https://www.accenture.com/in-en/careers",
    description: "Explore technology and entry-level jobs."
  },
  {
    id: 10,
    title: "Smart India Hackathon",
    company: "Government of India",
    category: "Hackathon",
    location: "India",
    mode: "Offline",
    link: "https://sih.gov.in/",
    description: "Explore the official Smart India Hackathon portal."
  },
  {
    id: 11,
    title: "Innovation Challenges",
    company: "Unstop",
    category: "Hackathon",
    location: "Online",
    mode: "Online",
    link: "https://unstop.com/",
    description: "Discover hackathons, competitions and challenges."
  },
  {
    id: 12,
    title: "Developer Hackathons",
    company: "Devpost",
    category: "Hackathon",
    location: "Online",
    mode: "Online",
    link: "https://devpost.com/",
    description: "Discover developer hackathons and competitions."
  },
  {
    id: 13,
    title: "Student Hackathons",
    company: "MLH",
    category: "Hackathon",
    location: "Online",
    mode: "Online",
    link: "https://mlh.io/",
    description: "Explore student-focused hackathon events."
  },
  {
    id: 14,
    title: "Innovation Competitions",
    company: "Hack2Skill",
    category: "Hackathon",
    location: "India",
    mode: "Online",
    link: "https://hack2skill.com/",
    description: "Discover innovation and technology competitions."
  },
  {
    id: 15,
    title: "National Scholarship Portal",
    company: "Government of India",
    category: "Scholarship",
    location: "India",
    mode: "Online",
    link: "https://scholarships.gov.in/",
    description: "Check government scholarship schemes and eligibility."
  },
  {
    id: 16,
    title: "AICTE Scholarships",
    company: "AICTE",
    category: "Scholarship",
    location: "India",
    mode: "Online",
    link: "https://www.aicte-india.org/",
    description: "Explore AICTE student scholarship information."
  },
  {
    id: 17,
    title: "UGC Scholarships",
    company: "UGC",
    category: "Scholarship",
    location: "India",
    mode: "Online",
    link: "https://www.ugc.gov.in/",
    description: "Explore scholarship and fellowship information."
  },
  {
    id: 18,
    title: "Virtual Work Experience",
    company: "Forage",
    category: "Internship",
    location: "Online",
    mode: "Online",
    link: "https://www.theforage.com/",
    description: "Explore virtual work experience programs."
  },
  {
    id: 19,
    title: "Student Opportunities",
    company: "Microsoft Learn",
    category: "Internship",
    location: "Online",
    mode: "Online",
    link: "https://learn.microsoft.com/",
    description: "Explore student learning and career resources."
  },
  {
    id: 20,
    title: "Developer Learning",
    company: "Google Developers",
    category: "Internship",
    location: "Online",
    mode: "Online",
    link: "https://developers.google.com/",
    description: "Explore developer learning and community programs."
  }
];

const categories = [
  "All",
  "Internship",
  "Job",
  "Hackathon",
  "Scholarship"
];

const initialApplications = {};

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState(() =>
    JSON.parse(localStorage.getItem("opporhub_saved") || "[]")
  );
  const [applications, setApplications] = useState(() =>
    JSON.parse(
      localStorage.getItem("opporhub_applications") ||
      JSON.stringify(initialApplications)
    )
  );
  const [dark, setDark] = useState(
    localStorage.getItem("opporhub_theme") === "dark"
  );
  const [menu, setMenu] = useState(false);
  const [liveJobs, setLiveJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [liveError, setLiveError] = useState(false);

  useEffect(() => {
    localStorage.setItem("opporhub_saved", JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    localStorage.setItem(
      "opporhub_applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("opporhub_theme", dark ? "dark" : "light");
  }, [dark]);

  async function fetchLiveJobs() {
    setLoading(true);
    setLiveError(false);

    try {
      const response = await fetch(
        "https://remotive.com/api/remote-jobs?limit=30"
      );

      if (!response.ok) throw new Error("API unavailable");

      const data = await response.json();

      const jobs = data.jobs.map(job => ({
        id: "live-" + job.id,
        title: job.title,
        company: job.company_name,
        category: "Live Job",
        location: job.candidate_required_location || "Remote",
        mode: "Remote",
        link: job.url,
        description: job.description
          ? job.description.replace(/<[^>]*>/g, "").slice(0, 180)
          : "Remote job opportunity.",
        live: true
      }));

      setLiveJobs(jobs);
    } catch {
      setLiveError(true);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchLiveJobs();
  }, []);

  const allOpportunities = [...opportunities, ...liveJobs];

  function toggleSave(id) {
    setSaved(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  }

  function updateApplication(id, status) {
    setApplications(old => {
      const updated = { ...old };

      if (status === "Not Applied") {
        delete updated[id];
      } else {
        updated[id] = status;
      }

      return updated;
    });
  }

  const filtered = allOpportunities.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      item.category === category ||
      (category === "Job" && item.category === "Live Job");

    return matchesSearch && matchesCategory;
  });

  let displayed = filtered;

  if (page === "Saved") {
    displayed = allOpportunities.filter(item => saved.includes(item.id));
  }

  if (page === "Application Tracker") {
    displayed = allOpportunities.filter(
      item => applications[item.id]
    );
  }

  if (page === "Live Opportunities") {
    displayed = liveJobs;
  }

  const stats = [
    {
      title: "Opportunities",
      value: allOpportunities.length,
      icon: Briefcase
    },
    {
      title: "Saved",
      value: saved.length,
      icon: Bookmark
    },
    {
      title: "Applied",
      value: Object.keys(applications).length,
      icon: CheckCircle
    },
    {
      title: "Categories",
      value: 4,
      icon: Trophy
    }
  ];

  const navigation = [
    ["Dashboard", Home],
    ["All Opportunities", Briefcase],
    ["Live Opportunities", Globe],
    ["Saved", Bookmark],
    ["Application Tracker", CheckCircle],
    ["Deadline Tracker", CalendarDays]
  ];

  function changePage(name) {
    setPage(name);
    setSearch("");
    setCategory("All");
    setMenu(false);
  }

  return (
    <div className={dark ? "app dark" : "app"}>
      <aside className={menu ? "sidebar show" : "sidebar"}>
        <div className="brand">
          <div className="logo">O</div>
          <h2>OpporHub</h2>
          <button className="close" onClick={() => setMenu(false)}>
            <X />
          </button>
        </div>

        <p className="label">MAIN MENU</p>

        {navigation.map(([name, Icon]) => (
          <button
            key={name}
            className={page === name ? "nav active" : "nav"}
            onClick={() => changePage(name)}
          >
            <Icon size={19} />
            {name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <h4>YOUR CAREER STARTS HERE 🚀</h4>
          <small>Discover. Apply. Achieve.</small>
        </div>
      </aside>

      <main className="main">
        <header>
          <button className="menu-btn" onClick={() => setMenu(true)}>
            <Menu />
          </button>

          <div>
            <h2>{page}</h2>
            <p>Discover opportunities. Build your future.</p>
          </div>

          <button
            className="theme"
            onClick={() => setDark(!dark)}
            title="Change theme"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </header>

        {page === "Dashboard" && (
          <>
            <section className="hero">
              <div>
                <span>WELCOME TO OPPORHUB</span>
                <h1>
                  Your Next Opportunity
                  <br />
                  Starts Here.
                </h1>
                <p>
                  Find internships, jobs, hackathons and scholarships
                  in one place.
                </p>

                <button onClick={() => changePage("All Opportunities")}>
                  Explore Opportunities →
                </button>
              </div>

              <div className="hero-icon">🚀</div>
            </section>

            <section className="stats">
              {stats.map(({ title, value, icon: Icon }) => (
                <div className="stat" key={title}>
                  <Icon />
                  <h2>{value}</h2>
                  <p>{title}</p>
                </div>
              ))}
            </section>

            <div className="section-heading">
              <h2>Explore Opportunities</h2>
              <button onClick={() => changePage("All Opportunities")}>
                View All →
              </button>
            </div>

            <section className="quick-categories">
              {[
                ["Internships", "Internship", GraduationCap],
                ["Jobs", "Job", Briefcase],
                ["Hackathons", "Hackathon", Trophy],
                ["Scholarships", "Scholarship", GraduationCap]
              ].map(([name, value, Icon]) => (
                <button
                  key={name}
                  onClick={() => {
                    setCategory(value);
                    setPage("All Opportunities");
                  }}
                >
                  <Icon />
                  <span>{name}</span>
                </button>
              ))}
            </section>

            <h2 className="section-title">Featured Opportunities</h2>
          </>
        )}

        {page !== "Dashboard" &&
          page !== "Deadline Tracker" && (
            <section className="search-box">
              <Search />
              <input
                placeholder="Search by title, company or location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </section>
          )}

        {(page === "Dashboard" || page === "All Opportunities") && (
          <div className="filters">
            {categories.map(item => (
              <button
                key={item}
                className={
                  category === item ? "filter selected" : "filter"
                }
                onClick={() => {
                  setCategory(item);
                  setPage("All Opportunities");
                }}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {page === "Live Opportunities" && (
          <div className="live-banner">
            <div>
              <h3>Live Remote Job Feed</h3>
              <p>Remote job listings retrieved from Remotive.</p>
            </div>

            <button onClick={fetchLiveJobs} disabled={loading}>
              <RefreshCw size={16} />
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>
        )}

        {page === "Deadline Tracker" && (
          <>
            <h2 className="section-title">Application Deadlines</h2>
            <div className="empty">
              <CalendarDays size={42} />
              <h3>No verified deadlines available</h3>
              <p>
                Visit the official opportunity websites to check
                current closing dates.
              </p>
              <button onClick={() => changePage("All Opportunities")}>
                Browse Opportunities
              </button>
            </div>
          </>
        )}

        {page !== "Deadline Tracker" && (
          <>
            {page !== "Dashboard" && (
              <p className="result-count">
                {displayed.length} opportunities found
              </p>
            )}

            {page === "Application Tracker" && (
              <p className="info-text">
                Update your application status using the dropdown
                on each opportunity.
              </p>
            )}

            {page === "Saved" && (
              <h3 className="section-title">Your Saved Opportunities</h3>
            )}

            {liveError && page === "Live Opportunities" && (
              <p className="warning">
                Live feed is temporarily unavailable. Check your
                internet connection or try again later.
              </p>
            )}

            <section className="cards">
              {displayed.slice(0, page === "Dashboard" ? 6 : undefined).map(item => (
                <article className="card" key={item.id}>
                  <div className="card-top">
                    <span className="badge">
                      {item.category}
                    </span>

                    <button
                      className="save"
                      onClick={() => toggleSave(item.id)}
                      title="Save opportunity"
                    >
                      <Bookmark
                        fill={
                          saved.includes(item.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>

                  <h3>{item.title}</h3>
                  <p className="company">{item.company}</p>

                  <p className="location">
                    <MapPin size={14} />
                    {item.location} · {item.mode}
                  </p>

                  <p className="description">
                    {item.description}
                  </p>

                  <div className="application-status">
                    <label>Application Status</label>

                    <select
                      value={applications[item.id] || "Not Applied"}
                      onChange={e =>
                        updateApplication(item.id, e.target.value)
                      }
                    >
                      <option>Not Applied</option>
                      <option>Interested</option>
                      <option>Applied</option>
                      <option>Under Review</option>
                      <option>Interview</option>
                      <option>Selected</option>
                      <option>Rejected</option>
                    </select>
                  </div>

                  <div className="card-actions">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit Website <ExternalLink size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </section>

            {displayed.length === 0 && (
              <div className="empty">
                <Search size={40} />
                <h3>No opportunities found</h3>
                <p>Try another search or save some opportunities.</p>
                <button onClick={() => changePage("All Opportunities")}>
                  Browse All
                </button>
              </div>
            )}
          </>
        )}

        <footer>
          © 2026 OpporHub · Student Opportunity Hub
          <br />
          Always verify eligibility and deadlines on official websites.
        </footer>
      </main>
    </div>
  );
}