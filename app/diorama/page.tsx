import styles from './diorama.module.css'

/*
 * Diorama: a team of AI agents Nayan built to market his own work.
 * Roles come from Diorama's playbook and platform-team notes, the architecture from its
 * "what exists today" table (Dec 12, 2026). Only built parts are described as built.
 * Diorama is a personal proof of work: never call it an agency, a service or a business.
 */

type Member = { id: string; name: string; role: string }
type Team = { no: string; name: string; type: string; color: string; fill: string; desc: string; members: Member[] }

const teams: Team[] = [
  {
    no: '001',
    name: 'Lead',
    type: 'Command',
    color: '#17202b',
    fill: '#e6eaee',
    desc: 'Hands out the jobs, makes the calls and talks to me. The lead routes the work to the right room and never makes posts, scripts, designs or films itself.',
    members: [{ id: 'lead', name: 'Lead', role: 'Gives the jobs, decides and reports to me in the team chat.' }],
  },
  {
    no: '002',
    name: 'Strategy',
    type: 'Strategy',
    color: 'var(--strategy)',
    fill: 'var(--strategy-f)',
    desc: 'Decides what to say, to whom, when and why. Owns the content calendar, the message for each audience and the one idea behind each piece.',
    members: [
      { id: 'pia', name: 'Pia', role: 'Planner. Owns the content calendar: what goes out when, on which platform, for which goal, made by whom.' },
      { id: 'sana', name: 'Sana', role: 'Strategist. The message for each audience, the posting plan and the call to action.' },
      { id: 'leo', name: 'Leo', role: 'Creative director. The one idea and the hooks, and picks the best copy.' },
      { id: 'ines', name: 'Ines', role: 'Researcher. Platform rules, timing, facts and sources.' },
    ],
  },
  {
    no: '003',
    name: 'Writers',
    type: 'Writing',
    color: 'var(--writers)',
    fill: 'var(--writers-f)',
    desc: 'One writer per platform, so each post sounds native to where it lands.',
    members: [
      { id: 'kai', name: 'Kai', role: 'X writer. Posts and threads for X.' },
      { id: 'nora', name: 'Nora', role: 'LinkedIn writer. Posts and articles for LinkedIn.' },
      { id: 'zoe', name: 'Zoe', role: 'Instagram writer. Captions and carousel copy.' },
    ],
  },
  {
    no: '004',
    name: 'Review',
    type: 'Review',
    color: 'var(--review)',
    fill: 'var(--review-f)',
    desc: 'The gate before anything reaches me. Every card is checked for facts, rules and plain words.',
    members: [{ id: 'vera', name: 'Vera', role: 'Reviewer. Nothing reaches me without her pass.' }],
  },
  {
    no: '005',
    name: 'Studio',
    type: 'Design',
    color: 'var(--studio)',
    fill: 'var(--studio-f)',
    desc: 'Turns the words into images and platform cuts.',
    members: [{ id: 'theo', name: 'Theo', role: 'Designer and video editor. Platform cuts of the film and cover images.' }],
  },
  {
    no: '006',
    name: 'Film studio',
    type: 'Film',
    color: 'var(--film)',
    fill: 'var(--film-f)',
    desc: 'Makes the videos from the facts, start to finish: script, footage, voice and score.',
    members: [
      { id: 'mara', name: 'Mara', role: 'Film director. Leads the film studio and its method.' },
      { id: 'sol', name: 'Sol', role: 'Scriptwriter. Film scripts written from the facts.' },
      { id: 'ash', name: 'Ash', role: 'Archivist. Finds public-domain footage and checks its licence.' },
      { id: 'bea', name: 'Bea', role: 'Voice and music. The voice and the score.' },
    ],
  },
  {
    no: '007',
    name: 'Outreach',
    type: 'Outreach',
    color: 'var(--outreach)',
    fill: 'var(--outreach-f)',
    desc: 'Finds the right people and drafts what to say to them. The drafts come to me, and only I send.',
    members: [
      { id: 'remy', name: 'Remy', role: 'Creator and community outreach.' },
      { id: 'priya', name: 'Priya', role: 'Enterprise outreach, for teams that might pilot AIGIS.' },
      { id: 'omar', name: 'Omar', role: 'Technical writer. Developer posts and the try-it guide.' },
      { id: 'june', name: 'June', role: 'Career lead. Makes my skill visible to people who hire.' },
    ],
  },
  {
    no: '008',
    name: 'Engineering',
    type: 'Advisors',
    color: 'var(--eng)',
    fill: 'var(--eng-f)',
    desc: 'Senior advisors who check the substance before I see a post. Each one sits on a different body of work.',
    members: [
      { id: 'rafi', name: 'Rafi', role: 'Checks every technical claim in every public post against the released code.' },
      { id: 'maya', name: 'Maya', role: 'Checks product vision and positioning on the big pieces, like the website and launch posts.' },
      { id: 'felix', name: 'Felix', role: 'Checks content about how AIGIS was built.' },
    ],
  },
  {
    no: '009',
    name: 'Platform',
    type: 'Platform',
    color: 'var(--platform)',
    fill: 'var(--platform-f)',
    desc: 'Runs the office itself. Platform watches how the team works, finds what is slow or broken, and fixes it with tests.',
    members: [
      { id: 'hana', name: 'Hana', role: 'Product manager for the office. Reads the audit, run logs, cost and my notes, then ranks the flaws by harm.' },
      { id: 'arjun', name: 'Arjun', role: 'Platform engineer. Builds the fixes in a throwaway copy and ships only when every test and the audit pass.' },
    ],
  },
  {
    no: '010',
    name: 'You',
    type: 'Human',
    color: '#c9302c',
    fill: '#fde2df',
    desc: 'The only one who can post, send or publish. My signed click is what approves a card.',
    members: [{ id: 'you', name: 'Nayan', role: 'Reads the cards, leaves notes, and approves or rejects every piece.' }],
  },
]

const party = ['lead', 'pia', 'sana', 'leo', 'ines', 'kai', 'nora', 'zoe', 'vera', 'theo', 'mara', 'sol', 'ash', 'bea', 'remy', 'priya', 'omar', 'june', 'rafi', 'maya', 'felix', 'hana', 'arjun']

const quests = [
  { title: 'A goal becomes a plan', body: 'A planner turns a goal into a plan, and code checks the plan before anything runs.', color: 'var(--strategy)' },
  { title: 'Helpers draft, a judge picks', body: 'Helpers on cheap models draft side by side, in waves. One judge model picks the best version.', color: 'var(--writers)' },
  { title: 'Code checks the facts', body: 'Every number has to come from the fact sheet, with no hype words and no claim the code cannot back up.', color: 'var(--eng)' },
  { title: 'Vera reviews the card', body: 'The result becomes a card. Nothing reaches me until Vera passes it.', color: 'var(--review)' },
  { title: 'Only my click ships it', body: 'My signed click approves a card or marks it posted. The agents never post or send anything themselves.', color: '#c9302c' },
  { title: 'It learns, without retraining', body: 'A note from me becomes a saved preference only after the team reads it back and I confirm it.', color: 'var(--outreach)' },
]

const models = [
  'Claude Fable 5.2 (lead)',
  'Claude Opus',
  'Claude Sonnet (judge)',
  'Claude Haiku (helpers)',
  'GPT (second reader)',
  'Kimi, Gemini, Qwen',
  'Local Ollama fallback',
  'ElevenLabs voice',
]

// Memory and design choices follow the Diorama blog ("How I built a multi-agent system", v6).
const memory = [
  { name: 'Semantic', what: 'What is true', body: 'My preferences. Each one has a source line, a signed confirmation and a version, and only one is current per topic.' },
  { name: 'Episodic', what: 'What happened', body: 'The work, the goal, the outcome, the rules used and the text before and after my edits. Code fills every field; a lesson with no outcome is refused.' },
  { name: 'Procedural', what: 'How the team works', body: 'Hard rules live in code. Learned rules come from repeated lessons and need me to switch them on.' },
  { name: 'Prospective', what: 'What to do later', body: 'Tasks that wake on a time or an event, look at the world again and run exactly once. Kept in code, because models forget to do things later.' },
]

const choices = [
  { title: 'One orchestrator, fewer agents than you think', body: 'A planner splits the work, cheap models draft side by side, one stronger model judges, and code checks the result. Parts running at the same time may never own the same output.' },
  { title: 'Shared context through one log', body: 'Every message, note and click is one line in a shared log. One context builder decides which slice goes into each prompt, and outside text is fenced as material, never as instructions.' },
  { title: 'A context graph, only where it earns its place', body: 'One note per person, post or rule, with typed links written by code from real ids. One hop from a few starting notes, within a budget. No embeddings or graph server.' },
  { title: 'Four kinds of memory', body: 'Semantic, episodic, procedural and prospective, each with its own store and rules.' },
  { title: 'Learning from feedback without retraining', body: 'My notes become preferences only after a read-back and my signed yes, and confirmed memory goes into the prompts.' },
  { title: 'Code guards and the human click', body: 'Guards check every tool call before it runs. The browser helper can type a draft but cannot press Enter. Only my signed click approves anything.' },
  { title: 'A sandbox around every agent', body: 'Each job gets only the tools it needs, in its own box: a container per job, or a small virtual machine for code it did not write. A broker hands out short-lived tokens, outbound traffic goes through an allowlist, and the memory database and signing key are out of every agent’s reach.' },
  { title: 'Every job has a goal, and every result is scored', body: 'Nothing enters the task list without one primary goal. Results are scored later against my own baseline on that platform.' },
  { title: 'Durable execution', body: 'Each job is a LangGraph graph saved after every step, so a sleeping machine resumes instead of repeating. Each task runs once, and a request can only close with an outcome.' },
  { title: 'See everything, and know what it costs', body: 'Every job leaves a run log with its model calls and cost. Cheap models do the wide work, one stronger model judges, and providers fail over.' },
]

// From the runner notes ("lanes instead of one lock").
const concurrency = [
  { title: 'Control plane', body: 'Intake reads my clicks, notes and answers, saves them and shows them on the card. It has its own short lock and makes no model calls, so it is never stuck behind work.', color: 'var(--strategy)' },
  { title: 'Execution plane', body: 'Work runs in lanes: notes, film, make, review and background, each with its own number of slots. The scheduler only schedules; workers run the jobs.', color: 'var(--eng)' },
  { title: 'Priority queue', body: 'A worker claims the next due task in one locked step, my feedback first. A shared cap on model calls always leaves the last slot for my feedback.', color: 'var(--writers)' },
  { title: 'Version-safe commits', body: 'Every card is one thing with many versions, and only one is live. If a newer note arrived while a job ran, its output is saved as stale and never goes live.', color: 'var(--review)' },
  { title: 'Cooperative cancel', body: 'A newer note stops the running job at its next graph step, and the new job carries the earlier asks forward. Newer words win.', color: 'var(--outreach)' },
  { title: 'Shared state', body: 'Agents share state through the append-only log and SQLite tables, not through each other. The page and every job read the same record.', color: 'var(--platform)' },
]

function Sprite({ id, className }: { id: string; className?: string }) {
  return (
    <img
      className={className}
      src={`/diorama/sprites/${id}.png`}
      alt=""
      width={52}
      height={48}
      loading="lazy"
      style={{ imageRendering: 'pixelated' }}
    />
  )
}

function Node({ title, body, kind }: { title: string; body: string; kind?: 'code' | 'you' }) {
  const cls = kind === 'code' ? `${styles.node} ${styles.nodeCode}` : kind === 'you' ? `${styles.node} ${styles.nodeYou}` : styles.node
  return (
    <div className={cls}>
      <b>{title}</b>
      <span>{body}</span>
    </div>
  )
}

const Arrow = () => (
  <span className={styles.arrow} aria-hidden="true">
    ▶
  </span>
)

export default function DioramaPage() {
  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <div className={`${styles.wrap} ${styles.barRow}`}>
          <a className={styles.mark} href="#top">
            Diorama
          </a>
          <span className={styles.markSub}>A marketing team of AI agents</span>
          <span className={styles.spacer} />
          <a className={`${styles.navLink} ${styles.navHide}`} href="#team">
            Team
          </a>
          <a className={`${styles.navLink} ${styles.navHide}`} href="#how">
            How
          </a>
          <a className={`${styles.navLink} ${styles.navHide}`} href="#architecture">
            Architecture
          </a>
          <a className={styles.navLink} href="/">
            Nayan
          </a>
        </div>
      </header>

      <main id="top">
        {/* Title screen */}
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <div className={styles.title}>
              <h1 className={styles.logo}>
                Diora<span>ma</span>
              </h1>
              <p className={styles.tagline}>A marketing team of AI agents</p>
              <div className={styles.party} aria-hidden="true">
                {party.map((id, i) => (
                  <img
                    key={id}
                    src={`/diorama/sprites/${id}.png`}
                    alt=""
                    width={52}
                    height={48}
                    className={i % 3 === 0 ? styles.bob : undefined}
                    style={{ imageRendering: 'pixelated', animationDelay: `${(i % 5) * 0.2}s` }}
                  />
                ))}
              </div>
              <p className={styles.press}>
                <a href="#team" style={{ textDecoration: 'none' }}>
                  <span className={styles.blink}>▶</span> Press start to meet the team
                </a>
              </p>
            </div>

            <div className={styles.dialogRow}>
              <div className={styles.dialog}>
                <div className={styles.speaker}>
                  <Sprite id="you" />
                  <span className={styles.speakerName}>Nayan</span>
                </div>
                <p className={styles.dialogText}>
                  I built a team of AI agents that markets my own work. It plans, writes, checks and reviews every piece,
                  learns from my feedback without retraining, and nothing goes out without my click.
                </p>
                <span className={`${styles.caret} ${styles.blink}`} aria-hidden="true">
                  ▼
                </span>
              </div>
              <figure style={{ margin: 0 }}>
                <div className={styles.screen}>
                  <div className={styles.screenLabel}>
                    <span>Introducing Diorama</span>
                    <span>0:58</span>
                  </div>
                  <video controls playsInline preload="metadata" poster="/diorama/intro-poster.jpg">
                    <source src="/diorama/intro.mp4" type="video/mp4" />
                  </video>
                </div>
                <figcaption className={styles.cap}>In my own voice. AIGIS, my open-source project, is the first project it covers.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* The office replay */}
        <section className={styles.sec} id="office" style={{ paddingTop: 0 }}>
          <div className={styles.wrap}>
            <div className={styles.world}>
              <div className={styles.secHead}>
                <span className={styles.stage}>World 1: the office</span>
                <h2 className={styles.h2}>Every move is a real action from the team’s log.</h2>
                <p className={`${styles.intro} ${styles.worldText}`}>
                  The office draws the team’s shared log as it happens: who is working, who is waiting, every message
                  and every saved file. When the day ends, I can replay everything and see who did what. This is a real
                  day, replayed at double speed.
                </p>
              </div>
              <div className={styles.screen} style={{ boxShadow: 'none' }}>
                <div className={styles.screenLabel}>
                  <span className={styles.rec}>● Replay the day</span>
                  <span>2x</span>
                </div>
                <video autoPlay muted loop playsInline preload="metadata" poster="/diorama/replay-poster.jpg" aria-label="A replay of the Diorama office during a real working day">
                  <source src="/diorama/replay.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* Team dex */}
        <section className={styles.sec} id="team">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.stage}>World 2: the team</span>
              <h2 className={styles.h2}>Ten rooms, one job each.</h2>
              <p className={styles.intro}>
                Each agent is a role with a name and a desk, run as a prompt rather than a long-running process. The lead
                routes the work, and every room does one kind of job and hands it on.
              </p>
            </div>
            <div className={styles.dex}>
              {teams.map((t) => (
                <article key={t.name} className={styles.entry}>
                  <div className={styles.entryHead} style={{ background: t.fill }}>
                    <div>
                      <div className={styles.entryNo}>No. {t.no}</div>
                      <h3 className={styles.entryName}>{t.name}</h3>
                    </div>
                    <span className={styles.type} style={{ background: t.color }}>
                      {t.type}
                    </span>
                  </div>
                  <div className={styles.entryBody}>
                    <p className={styles.entryDesc}>{t.desc}</p>
                    <div className={styles.members}>
                      {t.members.map((m) => (
                        <div key={m.id} className={styles.member}>
                          <Sprite id={m.id} />
                          <div>
                            <div className={styles.memberName}>{m.name}</div>
                            <div className={styles.memberRole}>{m.role}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Quest log */}
        <section className={styles.sec} id="how">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.stage}>World 3: the quest</span>
              <h2 className={styles.h2}>From a goal to a post I approve.</h2>
            </div>
            <div className={styles.quests}>
              {quests.map((q, i) => (
                <article key={q.title} className={styles.quest}>
                  <div className={styles.questTop}>
                    <span className={styles.questN} style={{ background: q.color }}>
                      {i + 1}
                    </span>
                    <h3>{q.title}</h3>
                  </div>
                  <p>{q.body}</p>
                </article>
              ))}
            </div>
            <figure style={{ margin: '40px auto 0', maxWidth: 980 }}>
              <div className={styles.screen}>
                <div className={styles.screenLabel}>
                  <span>How Diorama works</span>
                  <span>1:21</span>
                </div>
                <video controls playsInline preload="metadata" poster="/diorama/how-it-works-poster.jpg">
                  <source src="/diorama/how-it-works.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption className={styles.cap}>The walkthrough, in my own voice.</figcaption>
            </figure>
          </div>
        </section>

        {/* Architecture map */}
        <section className={styles.sec} id="architecture">
          <div className={styles.wrap}>
            <div className={styles.world}>
              <div className={styles.secHead}>
                <span className={styles.stage}>World 4: under the hood</span>
                <h2 className={styles.h2}>The architecture.</h2>
                <p className={`${styles.intro} ${styles.worldText}`}>
                  A durable backend on one machine. The agents share context through an append-only log and shared
                  files, the jobs are checkpointed graphs, and the rules that matter live in code, not in prompts.
                </p>
              </div>

              <div className={styles.map}>
                <div className={styles.lane}>
                  <span className={styles.laneTitle}>1. Something wakes the team</span>
                  <div className={styles.flow}>
                    <Node title="Scheduler" body="A launchd tick every five minutes, plus a watcher that picks up my notes within seconds." />
                    <Arrow />
                    <Node title="Task queue" body="Future work saved in SQLite. A task wakes on time or on an event, looks at the world again and runs once." />
                    <Arrow />
                    <Node title="LangGraph job" body="Each job is a graph, saved to SQLite after every step, so a crash resumes instead of repeating work." />
                  </div>
                </div>

                <div className={styles.lane}>
                  <span className={styles.laneTitle}>2. The team makes the work</span>
                  <div className={styles.flow}>
                    <Node title="Plan" body="A planner breaks the goal into steps." />
                    <Arrow />
                    <Node title="Validate plan" body="Code, not a model, checks the plan." kind="code" />
                    <Arrow />
                    <Node title="Fan out" body="Helpers on cheap models draft in parallel waves." />
                    <Arrow />
                    <Node title="Judge" body="One Sonnet judge picks the best draft." />
                    <Arrow />
                    <Node title="Facts check" body="Code checks every number against the fact sheet." kind="code" />
                  </div>
                </div>

                <div className={styles.lane}>
                  <span className={styles.laneTitle}>3. The gate</span>
                  <div className={styles.flow}>
                    <Node title="Card" body="The result becomes a card on my page, with every version kept." />
                    <Arrow />
                    <Node title="Vera’s review" body="Facts, rules and plain words. No pass, no card for me." />
                    <Arrow />
                    <Node title="My signed click" body="The only thing that approves a card. I post it myself." kind="you" />
                  </div>
                </div>
              </div>

              <h3 className={styles.subHead}>Four kinds of memory</h3>
              <div className={styles.memGrid}>
                {memory.map((m) => (
                  <article key={m.name} className={styles.memCard}>
                    <b>{m.name}</b>
                    <span className={styles.memWhat}>{m.what}</span>
                    <p>{m.body}</p>
                  </article>
                ))}
              </div>

              <h3 className={styles.subHead}>Ten design choices</h3>
              <div className={styles.choices}>
                {choices.map((c, i) => (
                  <article key={c.title} className={styles.choice}>
                    <span className={styles.choiceN}>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <b>{c.title}</b>
                      <p>{c.body}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className={styles.models} aria-label="Models" style={{ marginTop: 22 }}>
                {models.map((m) => (
                  <span key={m} className={styles.chip}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Concurrency */}
        <section className={styles.sec} id="concurrency">
          <div className={styles.wrap}>
            <div className={styles.secHead}>
              <span className={styles.stage}>World 5: many agents at once</span>
              <h2 className={styles.h2}>One lock became a control plane and lanes.</h2>
              <p className={styles.intro}>
                The first version ran everything through one lock and one executor. A long job blocked everything behind
                it, including my notes. So the runner was split into a control plane that takes in my input and an
                execution plane that does the work.
              </p>
            </div>

            <div className={styles.beforeAfter}>
              <article className={styles.ba}>
                <span className={styles.baTag}>Before</span>
                <p>One lock, one executor. A note of mine waited up to 505 seconds behind a long job, and a film job waited 901 seconds behind another.</p>
              </article>
              <span className={styles.baArrow} aria-hidden="true">
                ▶
              </span>
              <article className={`${styles.ba} ${styles.baAfter}`}>
                <span className={styles.baTag}>After</span>
                <p>Lanes. My note shows on its card in under 5 seconds, and my feedback’s job starts within 60 seconds even while a film renders. Both are audit checks.</p>
              </article>
            </div>

            <div className={styles.quests} style={{ marginTop: 24 }}>
              {concurrency.map((c, i) => (
                <article key={c.title} className={styles.quest}>
                  <div className={styles.questTop}>
                    <span className={styles.questN} style={{ background: c.color }}>
                      {i + 1}
                    </span>
                    <h3>{c.title}</h3>
                  </div>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className={styles.wrap}>
          <footer className={styles.foot}>
            <span className={styles.footText}>
              Diorama is built by <a href="/">Nayan Kanaparthi</a>. Its first project is <a href="/aigis">AIGIS</a>.
            </span>
            <a className={styles.btn} href="/">
              Back to my site
            </a>
          </footer>
        </div>
      </main>
    </div>
  )
}
