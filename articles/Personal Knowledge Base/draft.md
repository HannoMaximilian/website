# Thoughts on the personal knowledge base

*Text as provided by Hanno (small typo fixes only: "und" -> "and", "extension" -> "extending", "expending" -> "expanding"/"expand", "wright" -> "right", "ungovered" -> "ungoverned"; the unclear "in which kind of ensure" is left as written). The expandable section "My current Knowledge Base setup" contains made-up placeholder text. Published HTML: `writing/personal-knowledge-base.html` - keep both in sync.*

All unorganized persons are alike, each organized person is organized in a different way.

Throughout my career I was always unhappy about a tension between two things. On the one side, I felt a great relief from bringing clarity into fuzzy and messy topics. On the other hand, I never felt as if I could reliably persist the new-won clarity. Creating the slide that perfectly expressed relationships between things or ideas is temporarily great and it helps to have discussions that lead to a shared understanding, but they are a lot of work to build, and a lot of work to maintain. Writing down information into an Obsidian vault or some other note-taking tool is generally easy, but being thorough and disciplined was always hard:
- Keeping notes really up to date is a lot of work, it requires time that one needs to block
- Since these notes are typically just yours personally, you sometimes feel as if you are doing busy work, just writing something down that is in your head anyway.

When Andrej Karpathy shared his "Second Brain" ([instructions for your agent on how to build a personal Wiki using Markdown files](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)), this obviously solved both problems:
- Your agent would do the work of choosing a structure and creating/maintaining notes
- Since your agent will also use the Wiki to build the required context to act on your behalf, you very strongly know why you are doing this

Since I started using this idea a few weeks after Karpathy published it, I spent a lot of time adjusting and extending the functionality to best help me in my way of working, and my own knowledge base has become the center of my work.

<details><summary>My current Knowledge Base setup</summary>
(placeholder, see the HTML page)
</details>

I still spend quite some time to maintain the knowledge base. Not really for gathering raw information, but to bring clarity and to find new signal. While the work I spent maintaining my old "manual" Knowledge Base felt tedious and somehow irrelevant, I now have the feeling as if together with my agent, I am expanding the boundary of what I know. This happens basically in two different ways:
- **Hunting contradictions:** Frequently running a skill that searches for contradictions surfaces things with unclarity. Being forced by an agent to resolve the contradiction often requires deep thought, and it leads to both me and the knowledge base being richer. I have given the agent clear criteria on which pieces of information are "important", where any contradiction needs to be brought to surface, and which are unimportant enough that they can sustain a level of ambiguity/imprecision.
- **Expanding the knowledge frontier:** Purposefully telling the agent to ask me completely new questions that expand what is known. Here I heavily use a modified version of the grill-me skill from Matt Pocock.

The exact mechanisms/rituals/times of doing this are surely very individual, so I will not go too deep here into how I include this into my daily habits. In very short: A lot of the "progress" happens in one bigger dedicated session towards the end of my work day.

If I think about my knowledge base in a "visual" way, I see the typical graph of an Obsidian Vault, in which kind of ensure that very important nodes of the net are in the exact right place. And that there then is my agent, adding nodes and editing nodes. All of those agent-modified nodes are still forced into roughly the correct place, since friction-full connections to all the good, verified nodes are uncovered as conflicts. All the automatically added nodes are forced into a set of categories with dedicated "expectations" on what information the node of that category should carry, so we have some level of quality guarantee here as well.

Apart from the personal "Second Brain", most people also can leverage a sort of "Company Brain". At Databricks, we are blessed to be able to use our own product, Unity Ontology in combination with Genie One. Thinking about Ontology feels a lot like the description of the personal knowledge base: a network of connected pieces of information, some "deterministic/fixed/governed" (Genie Pages, Snippets), some "automatic/derived/ungoverned".

Over the next weeks/months integrate my personal knowledge base with the company brain. Thinking about the task literally "graphically", it seems obvious that I need to establish connections between nodes from my personal knowledge base with the nodes of Unity Ontology
- **Deterministic:** referencing pages/snippets
- **Loosely:** declaring only the connecting point from my end, and trusting Genie One to make the connection dynamically
