# How articles on this site are written

Articles are personal thoughts of Hanno Zang, published on hannozang.com and then shared as a LinkedIn post that links to the article.
This file is the reference for anyone (human or Claude) helping to prepare them. Keep it up to date.

## Principles
- **Personal, not professional.** The articles are my own thoughts. They are not about my work or my employer: no
  company names, internal projects, internal data or colleagues. Public things (a published blog post, a product's
  public documentation) can be referenced and credited.
- **Tone: pensive.** Thinking out loud, "this is how I currently see it". Tentative rather than preaching, first person,
  plain words, short paragraphs. Honest about weak spots and about what I don't know. No marketing voice, no
  listicle style, no "10 lessons".
- **The author writes the texts.** Claude helps with structure, questions, gathering sources, critique and polishing,
  but does not invent opinions, experiences or facts. Drafts are proposals; Hanno rewrites them in his voice.
  Small typo fixes are fine if reported (same rule as in `CLAUDE.md`).
- **Credit sources clearly** (people, articles, talks). Quote sparingly and verify every quote and claim before publishing.
- **End open.** A tentative stance plus a few open questions is better than a conclusion.
- **Length:** readable in about 5-8 minutes unless the topic needs more. Optional short "Exkurs" boxes for side thoughts.
- **Language:** English by default (the LinkedIn audience). A German version can come later if wanted.

## Folder layout
One subfolder per article, named after the article, in `articles/`:

```
articles/
  GUIDELINES.md              this file
  <Article Title>/
    outline.md               storyline, points to include, open questions (working notes)
    original_draft.md        the text exactly as the author wrote it (reference, never edited by Claude)
    draft.md                 the working text (wording adjusted by Claude based on the author's feedback)
    sources.md               references with links and what was taken from each
    linkedin.md              the LinkedIn post text that links to the article
    (images, e.g. figures)   only web-sized files
```

Every article also gets an abstract rectangular (square, 1:1) cover graphic for the Writing page, saved as `img/writing/<slug>.svg`
(or a web-sized image), pointing in the direction of the article without illustrating it literally.

Not every file has to exist from the start. `outline.md` comes first.

## Workflow
1. **Outline:** collect the points, group them into a flow, mark open questions.
2. **Draft:** Hanno writes (or dictates); Claude reviews for flow, gaps, contradictions, tone.
3. **Fact check:** every source and claim in `sources.md` is verified.
4. **Privacy check:** nothing from work or employer, no personal data of others.
5. **Publish:** convert to an HTML page in `writing/<slug>.html` (navbar/footer copied from `writing/personal-knowledge-base.html`,
   see `CLAUDE.md`), add it to the list in `writing.html`, run `tools/smoke-test.js`, merge to `master`.
6. **LinkedIn:** write `linkedin.md` (short teaser, link to the article), post after the deploy is live.

## Technical notes
- No third-party requests in articles either (no embedded videos, fonts, trackers, external images) - see `CLAUDE.md`.
- The markdown working files in `articles/` are not published: `.assetsignore` excludes `articles/**/*.md`.
  Only the final HTML pages and their images go live.
- Work on a branch (e.g. `claude_articles`), merge to `master` when ready; `master` is production.
