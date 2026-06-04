export interface Blog {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  authors: string[];
  imageUrl: string;
  category: string;
  isTrending?: boolean;
  content: string;
}

export const blogs: Blog[] = [
  {
    id: "1",
    slug: "financing-the-future-nuclear-energy",
    title: "Financing the Future",
    subtitle: "Nuclear Energy and Green Investment",
    date: "27-07-2025",
    authors: ["FED Editorial"],
    imageUrl: "/blogs/nuclear-energy.png", // We will use a gradient fallback if image is missing
    category: "Finance",
    isTrending: false,
    content: `
As the world shifts towards sustainable energy, nuclear power is emerging as a critical component of green investment portfolios. Despite historical controversies, modern nuclear technology offers a reliable, low-carbon energy source capable of meeting base-load demands that renewable sources like wind and solar currently struggle to fulfill consistently.

## The Case for Green Investment

Investment in nuclear energy is no longer seen just as a traditional infrastructure play, but as a vital part of the climate solution. Governments and private equity are recognizing that achieving net-zero emissions requires a diverse energy mix.

The financial sector is increasingly categorizing nuclear projects under "green" or "sustainable" taxonomies, unlocking new avenues for funding and development. The European Union's recent inclusion of nuclear energy in its green taxonomy is a massive milestone that redirects institutional capital toward advanced reactor research.

### Why Investors are Looking at Nuclear

1. **Unmatched Reliability:** Unlike solar and wind, nuclear power plants run 24/7. They provide a reliable baseload that stabilizes the grid.
2. **High Energy Density:** A single uranium pellet creates as much energy as 1 ton of coal.
3. **Small Modular Reactors (SMRs):** The next generation of nuclear tech shrinks the power plant. SMRs require drastically lower upfront capital, can be factory-built, and offer passive safety features that eliminate meltdowns.

> "The transition to clean energy must be grounded in mathematical reality. You cannot run a global industrial economy solely on intermittent sources. Nuclear is the heavy lifter of the green transition."

### The Venture Capital Landscape

We are seeing a historic boom in climate-tech VC funding directed at nuclear startups. Companies like TerraPower (backed by Bill Gates) and Commonwealth Fusion Systems are raising billions. The focus isn't just on traditional fission, but on making commercial fusion a reality within the next decade.

For retail and institutional investors, the "green premium" applied to nuclear assets is shifting the traditional risk-reward models. As public perception shifts and regulatory bodies streamline approval processes, early investments in nuclear infrastructure companies, uranium miners, and SMR designers represent a highly lucrative ESG-aligned strategy.
    `,
  },
  {
    id: "2",
    slug: "skys-not-the-limit-ig-drones",
    title: "SKY'S not the LIMIT !! IG DRONES",
    subtitle: "Built in India, Designed for India, Ready for the World",
    date: "20-07-2025",
    authors: ["Sahil Sharma", "Chun Chayanika Uday Singh"],
    imageUrl: "/blogs/ig-drones.png",
    category: "Technology",
    isTrending: true,
    content: `
India's drone ecosystem is experiencing unprecedented growth, spearheaded by innovative startups like IG Drones. With a focus on indigenous technology—"Built in India, Designed for India, Ready for the World"—these companies are transforming industries from agriculture to infrastructure monitoring.

## Revolutionizing Infrastructure Inspection

Drones are no longer just for aerial photography. They are critical tools for mapping, surveying, and inspecting large-scale infrastructure projects. By leveraging AI and machine learning, drones can process vast amounts of data to provide actionable insights.

### The IG Drones Approach

IG Drones is pioneering Enterprise Drone Solutions. Their flagship models are designed to withstand harsh weather conditions while delivering millimeter-level accuracy for topographic surveys. 

Here are some of the key sectors being transformed:
- **Powerline Monitoring:** Identifying faults in high-tension wires autonomously using thermal imaging.
- **Railway Surveys:** Mapping new railway corridors in a fraction of the time it takes manual survey teams.
- **Disaster Management:** Deploying Rapid Response Drones to assess flood damage and locate stranded individuals.

### The "Make in India" Advantage

What sets startups like IG Drones apart is their commitment to local manufacturing. By designing proprietary flight controllers and building localized supply chains, they are making India self-reliant in aerospace technology. The government's PLI (Production Linked Incentive) scheme for drones has provided the exact financial catalyst needed to scale production and push these technologies into international markets.
    `,
  },
  {
    id: "3",
    slug: "building-future-ready-teams",
    title: "Building Future Ready Teams:",
    subtitle: "How Upskilling is Shaping Tomorrow's Workforce",
    date: "15-07-2025",
    authors: ["HR Innovation Team"],
    imageUrl: "/blogs/future-teams.png",
    category: "Career",
    isTrending: true,
    content: `
In an era of rapid technological advancement, the skills required to succeed are constantly evolving. Organizations must prioritize continuous learning to build "future-ready" teams.

## The Upskilling Imperative

It is no longer sufficient to rely solely on the skills acquired during formal education. The half-life of learned skills is shrinking, making upskilling and reskilling strategic imperatives for both individuals and corporations. The World Economic Forum estimates that over 1 billion people will need to be reskilled by 2030.

### Key Focus Areas for 2025 and Beyond

1. **AI and Automation Fluency**
   Understanding how to work alongside AI is becoming a core competency. This isn't just for software engineers. Marketers need to understand generative AI, HR needs to understand predictive analytics, and finance needs to understand algorithmic modeling.

2. **Hyper-Adaptability**
   The ability to unlearn outdated practices and rapidly assimilate new workflows. As SaaS tools turnover every 2-3 years, rigid adherence to "how we've always done it" is a career killer.

3. **Emotional Intelligence (EQ) in a Remote World**
   With distributed asynchronous teams, the ability to communicate with empathy and clarity over text and video is paramount.

### How Startups Can Implement Upskilling

Startups operate lean, so massive L&D budgets aren't realistic. Instead, focus on creating a culture of learning:

- **Stipends:** Offer a flat monthly stipend for books, courses, or workshops.
- **Hackathons:** Run internal cross-functional hackathons where team members have to use a technology outside their immediate domain.
- **Mentorship Rings:** Pair junior employees with seniors, but also implement "reverse mentoring" where younger digital-native employees teach executives about emerging platforms.

Investing in employee development not only future-proofs the organization but also acts as the ultimate retention tool. When your team knows they are growing faster at your company than they would anywhere else, they stay.
    `,
  }
];

export const getBlogBySlug = (slug: string) => {
  return blogs.find((blog) => blog.slug === slug);
};
