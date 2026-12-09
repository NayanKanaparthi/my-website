import type { Metadata } from 'next'
import PageHeader from '@/components/work/PageHeader'

export const metadata: Metadata = {
  title: 'Research',
  description: 'Papers and studies on AI infrastructure economics, AI adoption in organizations, and how AI-native startups get built.',
}

const papers = [
  {
    title:
      'Reflexive Demand in the AI Infrastructure Boom: Vendor Financing, Backlogs, & the CapEx and Cash Flow Imbalance (2022 to 2025)',
    venue: 'SSRN, listed as a Recent Top Paper',
    date: 'Posted December 2025',
    pages: '20 pages',
    link: 'https://papers.ssrn.com/abstract=5694302',
    doi: 'http://dx.doi.org/10.2139/ssrn.5694302',
    abstract:
      'Examines whether the post-2022 AI infrastructure expansion represents genuine demand or a reflexive, vendor-financed cycle. Documents three interlinked dynamics: a sharp rise in capital intensity across hyperscalers, exploding long-dated backlogs that remain largely unmonetized, and heavy reliance on vendor financing and abundant credit. Argues the resulting feedback loop (belief, financing, backlog, valuation, further financing) resembles the dot-com capex bubble with modern features like AI-specific vendor financing across Nvidia, Oracle, Microsoft, Amazon, and Google.',
    keywords: ['AI Infrastructure', 'Vendor Financing', 'Capital Expenditure', 'Reflexivity', 'Financial Cycles'],
  },
  {
    title:
      'The Adoption and Human Systems Layer: AI Agents as Organizational Members and the Implications for Organizational Behavior',
    venue: 'SSRN, New York University',
    date: 'Posted April 2026',
    pages: '28 pages',
    link: 'https://ssrn.com/abstract=6404938',
    doi: 'http://dx.doi.org/10.2139/ssrn.6404938',
    abstract:
      'Examines the organizational behavior conditions required for AI agents to function as genuine participants in workflows rather than underutilized technology. Presents three pillars of the adoption and human systems layer (change management addressing professional identity threat, training that develops collaborative competencies, and deliberate sociotechnical workflow redesign), plus a failure modes framework, an operational governance model, and a phased 90-day implementation roadmap. Central claim: AI agent adoption is not a technology problem with a behavioral component; it is a behavioral problem with a technology component.',
    keywords: ['AI Agents', 'Organizational Behavior', 'Change Management', 'Human-AI Collaboration', 'Sociotechnical Systems'],
  },
]

const studies = [
  {
    title: 'How AI-native startups get built',
    venue: 'Berkley Center for Entrepreneurship, NYU Stern',
    status: 'In progress, 2026',
    description:
      'An ordered method for building AI-native startups, drawn from eighteen case studies: twelve companies ' +
      'that worked and six matched failures. Every case follows the same template, covering how the company ' +
      'builds, what it sells, how it validated demand and where it broke, and every fact is checked by a ' +
      'separate verifier before it counts. A first working paper is drafted.',
    keywords: ['AI-native startups', 'Case-study research', 'Entrepreneurship method'],
  },
  {
    title: 'AIGIS v3 agent-safety benchmark',
    venue: 'Open benchmark in the AIGIS repository',
    status: 'November 2026',
    description:
      'A blind-graded test of a coding agent building agent features. Defenses present in the code rose from 43% ' +
      'with no Aigis to 75% with v2.1.1 and 90% with v3.0, six runs each. The sample is small, and the limits and a ' +
      'correction to the first published numbers are in the file.',
    keywords: ['Benchmarks', 'Agent safety', 'Evaluation'],
    link: 'https://github.com/NayanKanaparthi/aigis/blob/main/BENCHMARKS.md',
  },
  {
    title: 'I tried to give an LLM ADHD',
    venue: 'Independent study in mechanistic interpretability',
    status: 'Completed, 2026',
    description:
      'Tested three ways of loosening attention in Qwen 2.5 (attention dropout, flattening the softmax ' +
      'temperature and dropping heads) to see whether it makes the model more creative. It did not. The ' +
      'write-up is a clean negative result with an analysis of why each intervention failed.',
    keywords: ['Interpretability', 'Attention', 'Negative results'],
    link: 'https://github.com/NayanKanaparthi/adhd-attention-llm',
  },
]

export default function ResearchPage() {
  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Research"
        />

        <section className="sec first" aria-labelledby="papers-h">
          <div className="sec-h">
            <h2 id="papers-h">Papers</h2>
          </div>
          <ol className="entries">
            {papers.map((paper, i) => (
              <li key={paper.link} className="entry">
                <div className="side">
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {paper.date}
                  <br />
                  {paper.pages}
                </div>
                <article className="body">
                  <p className="venue">{paper.venue}</p>
                  <h3 className="serif">
                    <a href={paper.link} target="_blank" rel="noopener noreferrer">
                      {paper.title}
                    </a>
                  </h3>
                  <p className="abs">{paper.abstract}</p>
                  <p className="kw">{paper.keywords.join(', ')}</p>
                  <div className="btns">
                    <a href={paper.link} target="_blank" rel="noopener noreferrer">
                      Read on SSRN
                    </a>
                    <a href={paper.doi} target="_blank" rel="noopener noreferrer">
                      DOI
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="band blush" aria-labelledby="studies-h">
        <div className="wrap">
          <div className="sec-h">
            <h2 id="studies-h">Studies</h2>
          </div>
          <ol className="entries">
            {studies.map((study) => (
              <li key={study.title} className="entry">
                <div className="side">{study.status}</div>
                <article className="body">
                  <p className="venue">{study.venue}</p>
                  <h3 className="serif">{study.title}</h3>
                  <p className="abs">{study.description}</p>
                  <p className="kw">{study.keywords.join(', ')}</p>
                  {study.link && (
                    <div className="btns">
                      <a href={study.link} target="_blank" rel="noopener noreferrer">
                        Read it on GitHub
                      </a>
                    </div>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
