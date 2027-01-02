# Thoughts on the personal knowledge base

*Text as provided by Hanno (wording adjusted after his spoken feedback of 2026-12-31) (small typo fixes only: "und" -> "and", "the  overall" (double space) -> "the overall", "fuflilled" -> "fulfilled", "things be true" -> "things to be true", "extension" -> "extending", "expending" -> "expanding"/"expand", "wright" -> "right", "were" -> "where", "that would I need" -> "that I would need"; the unclear "in which kind of ensure" is left as written). Published HTML: `writing/personal-knowledge-base.html` - keep both in sync.*



In the following text, I want to share how I use a Karpathy-style Knowledge Base for my daily work, and how it fits into the wider agentic setup I use today.
## Background
A big part of my professional life has always been about bringing clarity into fuzzy, somewhat messy topics, I enjoy this task a lot intellectually. But while building that clarity in my head, or even in discrete output like slides, is easy, I failed for years to build a knowledge base system that fulfilled my wish of continuously storing a clear representation of the topics I was working on. I tried physical notes on paper, OneNote and ultimately Obsidian, but all of these manual ways of notetaking failed because of the same reasons:
- Keeping notes really up to date is a lot of work, it requires time that one needs to block
- Since these notes are typically just yours personally, you sometimes feel as if you are doing busy work, just writing something down that is in your head anyway.

When Andrej Karpathy shared his ["LLM wiki"](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) (instructions for your agent on how to build a personal Wiki using Markdown files), this seemed super interesting and promising to me, because it seemed to solve both problems that I had before and that kept me from having a good working system:
- Your agent would do the work of choosing a structure and creating/maintaining notes
- Since your agent will also use the Wiki to build the required context to act on your behalf, you very strongly know why you are doing this

## Building my own personal knowledge base
I used Karpathy's markdown file as my starting point. But I soon realized that I needed certain changes for the system to work better for me: my own structure, my own adapted skills, and general adjustments for my way of working. I spent a lot of time adjusting and extending it, and my own personal knowledge base, which could also be seen as a "second brain", has become the center of my work.

**Deep dive (expandable box with tabs inside this chapter): My current Knowledge Base setup**

*Tab "Structure":*

I enforce that all the notes (markdown files) that the agent creates are about one of the following categories:
- **Customer page** -> The main overview page of one customer. I have one of these for each customer I work with, it is not one file with all the customers in it. From here, all other related initiatives, topics and people are referenced
- **Person page** -> Short note on people I work with, mostly referencing the initiatives and topics they work on
- **Initiative page** -> A bigger "thing" or project that I am jointly working with the customer on. Something that is connected to the engagement I am responsible for
- **Topic page** -> Basically just a smaller side-topic that I watch and sometimes influence

Each of these kinds of pages also has associated expectations, to make sure that the right kind of information gets written into it. They do not force the entire file to be a certain way, but they make sure that the agent knows which pieces of information I want to have.

All of the notes are kept concise, and they link to each other. All of the notes also have a section "sources", which points to the places where new information can be found (e.g. Google Drive folder with documents, Slack Channels, names of Google Meet cadences where we have note taking enabled). This way, the agent regularly searches for new information proactively. I trigger that proactive search with a skill that I run on most days before closing the laptop. This skill is also the main method I have for searching for contradictions.

*Tab "Skills":*

**Update knowledge base.** This is the proactive skill mentioned above. The main agent triggers many sub agents. They search the "sources" listed in the notes for new information, for each of the customers I work with and across all initiatives and topics. The agent then asks me questions and points out contradictions. It is one run that brings in new information across all customers, initiatives and topics in one go.

**Process transcripts.** When a meeting transcript is available, a sub agent creates a summary of the meeting. It also looks at the existing knowledge base and surfaces to the orchestrating agent all the conflicts and open questions that the new information would now cause. The skill then forces me to provide solutions to the conflicts and answers to the open questions.

**Question me.** This is a derived version of the grill-me skill from Matt Pocock, in which I am asked about certain things. I use it often when I do some work related to a given customer, initiative or topic, so this knowledge gets built while I need it.

**Close session.** Whenever my agent works on something, it gets new information in its interaction with me. When the task is done, I call this skill to write the new information from the context back into the knowledge base.

Knowledge gets into my knowledge base in two ways:

**By working on the knowledge base itself.** I still spend quite some time to maintain the knowledge base. Not really for gathering raw information, but to bring clarity and to find new signal. While the work I spent maintaining my old "manual" Knowledge Base felt tedious and somehow irrelevant, it now feels like my agent and I are expanding the boundary of what I know. Here I am building knowledge proactively, and this happens basically in two different ways:
- **Hunting contradictions:** Frequently running a skill that searches for contradictions surfaces things with unclarity. Being forced by an agent to resolve the contradiction often requires deep thought, and it leads to both me and the knowledge base being richer. I have given the agent clear criteria on which pieces of information are "important", where any contradiction needs to be brought to surface, and which are unimportant enough that they can sustain a level of ambiguity/imprecision that the agent will fix later once the underlying data is clearer.
- **Expanding the knowledge frontier:** Purposefully telling the agent to ask me completely new questions that expand what is known. Here I heavily use a modified version of the grill-me skill from Matt Pocock.

**By working on topics.** This is a big part of how the knowledge base is built. Whenever I work on a topic with an agent, it picks up new information in its interaction with me. When the task is done, I call the *Close session* skill, which makes sure that all of the new information gets written back into the knowledge base.

If I think about my knowledge base in a "visual" way, I see the typical graph of an Obsidian Vault. I enforce a certain structure, and with it certain expectations that work to some level as a quality guarantee. I think of the notes in a somewhat fixed way, as if I were taking away some level of freedom that the agents would otherwise have if they were allowed to create everything as they want to. This makes me more sure that everything the agent adds is also quality guaranteed, because it comes into an existing, well thought-out knowledge base, and everything "non-fitting" would be uncovered as a contradiction.

## How my agents work with the knowledge base
The root directory of my Knowledge Base is the starting point of all my agent sessions. When I start a new agent, it automatically reads the instructions in that root directory and understands that a lot of the information required for the task it is about to receive can be derived from this knowledge base. In my initial message to the agent, I typically start with "Please familiarize yourself with customer/initiative/topic while I record a transcript with instructions". With the maturity of the knowledge base that I have today, this is often enough to make an agent very educated about the topic it should support me with.

**Deep dive (expandable, interactive graphic): My agentic setup** - see `writing/personal-knowledge-base.html`; the graphic is a copy of the final version of `writing/agentic-setup.html` (snapshot files `writing/agentic-snapshot.*`; re-copy them if the standalone page changes).

Throughout a task, the agent is typically gathering new information, either because I share it directly with my agent, or because the agent finds that new information somewhere else. I therefore end all of my sessions with a standard skill that forces the agent to write all of the new information back into the knowledge base.

## What I want to do next
Apart from the personal knowledge base, more and more people also can leverage a sort of "Company Brain". At Databricks, we get to use our own products, Genie One running on top of Unity Ontology. Thinking about Ontology feels a lot like the description of the personal knowledge base: a network of connected pieces of information, some "deterministic/fixed/governed" (Pages, Metric Views), some "automatic/derived/uncurated" (learned knowledge snippets).

Over the next weeks/months I plan to better integrate my personal knowledge base with the company brain. Thinking about the task literally "graphically", it seems obvious that I would need to establish connections between nodes from my personal knowledge base with the nodes of Unity Ontology. My current idea would be to have two different kinds of connections:
- **Deterministic:** referencing specific things, like Pages
- **Loosely:** declaring only the connecting point from my end, and trusting Genie One to make the connection dynamically (and if it makes a very strong one, have the agent convert it to a deterministic one)

Ideally, I will then try to keep my personal knowledge base as small as possible and only keep information that nobody besides me cares about, or information that only I should keep.


## Thoughts about the future of personal knowledge management
Thinking about the personal knowledge base and the "Company Brain" as they are today, I could imagine the following trends to happen over the next 1 to 3 years:
### Personal knowledge will shrink
I assume that there will be fewer of these personal knowledge bases, and a much bigger "Company Brain". If the governance in company brains becomes good and granular enough, your purely personal pieces of information could stay available only to you, and to the agents that operate under your credentials. Then fewer people will make the effort of building their own personal knowledge base, because the "Company Brain" will be more frictionless and automatic.

I don't think it disappears entirely, though. A company brain only knows what happens in its systems, and some things, like half-formed thoughts or notes that should stay with me when I change jobs, I will probably still want to keep myself.

### Everything will be transcribed
I assume that at some point, having a meeting that is not transcribed and not added to the company brain will appear as useless. Everything will be transcribed and processed automatically, without employees having to set things up accordingly.

### Company Brain as a strategic asset

I believe that going forward, ensuring that the Company Brain is free of contradictions will become a declared goal of the organization, and extending it will become a major priority in itself. Potentially, certain people/domains/teams will be responsible for a subset of the overall Company Brain, and they will be continuously alerted whenever there are unclarities or contradictions in the knowledge base. This could finally put an end to the deeply contradicting documentation that can often be found in a typical Confluence space.

### An advanced Company Brain could have an effect on job redundancies
I could imagine that once a Company Brain is mature, and it has deep access to data that describes the actions employees take in their daily work, it will become much easier to do the same work with fewer people. Agents could pick up a bigger part of the work in each role, because they would then understand not only what happens in the technical systems they have access to, but also how decisions get made. For example, an agent that knows why a similar exception was approved last time, and who had to sign off on it, could prepare the next comparable decision without anyone having to reconstruct that history by hand.

I am not sure this is what will happen. A lot depends on whether companies use that capacity to do more instead of to cut, and on how much of the unwritten knowledge, judgement and accountability can be captured at all.

## Closing thoughts

Building this personal knowledge base has made me think much more deeply about information, about signal and about noise, and about how to express and store knowledge coherently, so that it cannot be misunderstood and conflicts are easy to detect. Apart from the value of a system that helps me in my daily work, I simply enjoy working on these topics, and I find it fascinating to see where companies like Databricks are taking their products for building knowledge bases. It has also given me a new appreciation for meetings: watching my agents work their content into my knowledge base, I see how much relevant signal I actually get out of them.

---

## Original versions (kept so they can be restored; not on the page)

**Personal knowledge will decrease**
I assume that there will be much less of these personal "Second Brain" knowledge bases, and a much bigger "Company Brain". The governance in these company brains will be so good and so granular, that your solely personal pieces of information will only be available to you, and to the agents that operate under your credentials. People will not do the effort of building their own "Second Brain", because the "Company Brain" will be much more frictionless and automatic.

**An advanced Company Brain will lead to job redundancies**
I imagine that once a Company Brain is mature, and it has deep access to data that describes the actions that employees are taking in their daily work, it will become very easy to reduce the headcount of each role. Agents will be able to pick up a much bigger part of the work required in each job, given that they now not only can understand what happens in the technical systems it has access to, but also the way that decisions get made.
