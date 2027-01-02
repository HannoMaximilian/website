// Interactive overview of my agentic setup: click an element to show its description.
(function () {
  var info = {
    me: ['Me', 'I work on the topics myself and I also build the knowledge base together with my agents. The knowledge base is built for the agents and for me.'],
    voice: ['Personal transcription software', 'I do not type to my agents, I speak to them. A personal transcription software turns my speech into text.'],
    omni: ['OmniGent', 'The single interface for all of my work. Whatever I do, I start here and reach the agents from here.'],
    agents: ['Agents', 'All of my agents, no matter which ones, are always grounded in the knowledge base. They read it to build their context and they write new information back into it.'],
    kb: ['Knowledge base', 'The Obsidian vault: concise, linked markdown notes (customers, people, initiatives, topics), each with sources and expectations. It is used by the agents and by me, and it is the center of information for all of them.'],
    update: ['Update knowledge base', 'The proactive skill. The main agent triggers many sub agents that search the sources listed in the notes for new information, for each of my customers and across all initiatives and topics. The agent then asks me questions and points out contradictions. One run brings in new information across everything; I run it on most days before closing the laptop.'],
    transcripts: ['Process transcripts', 'When a meeting transcript is available, a sub agent summarizes the meeting and checks it against the existing knowledge base. It reports conflicts and open questions to the orchestrating agent, and I have to resolve them.'],
    question: ['Question me', 'A derived version of the grill-me skill from Matt Pocock. The agent asks me about certain things, so that knowledge gets built while I need it, for example when working on a customer, initiative or topic.'],
    close: ['Close session', 'When a task is done, I call this skill to write the new information from the session back into the knowledge base.'],
    slides: ['Generate presentations', 'Creates presentations, grounded in what the knowledge base knows about the topic.'],
    cv: ['Generate CVs', 'Creates CVs from the information the knowledge base holds.'],
    travel: ['Travel invoice', 'Prepares my travel invoice, so I do not have to do it by hand.'],
    more: ['\u2026 and more', 'Further skills for my day-to-day work. They all run on the same agents and are grounded in the same knowledge base.']
  };
  var root = document.getElementById('agentic');
  if (!root) return;
  var title = root.querySelector('.ag-detail-title');
  var text = root.querySelector('.ag-detail-text');
  var nodes = root.querySelectorAll('.ag-node');
  nodes.forEach(function (n) {
    n.addEventListener('click', function () {
      var d = info[n.getAttribute('data-id')];
      if (!d) return;
      nodes.forEach(function (o) { o.classList.remove('active'); });
      n.classList.add('active');
      title.textContent = d[0];
      text.textContent = d[1];
    });
  });
})();
