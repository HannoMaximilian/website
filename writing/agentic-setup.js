// Interactive overview of my agentic setup.
// Only the knowledge base and the individual skills are clickable; clicking one
// shows its title and description in the detail panel.
(function () {
  var info = {
    kb: ['Knowledge base', 'My Obsidian vault: concise, linked markdown notes about customers, people, initiatives and topics, each with sources and expectations about what belongs in it. The agents and I both work from it, so it is the one place where everything I know lives.'],
    update: ['Update knowledge base', 'The proactive skill. The main agent triggers many sub agents that search the sources listed in the notes for new information, for each of my customers and across all initiatives and topics. The agent then asks me questions and points out contradictions. One run brings in new information across everything; I run it on most days before closing the laptop.'],
    transcripts: ['Process transcripts', 'When a meeting transcript is available, a sub agent summarizes the meeting and checks it against the existing knowledge base. It reports conflicts and open questions to the orchestrating agent, and I have to resolve them.'],
    question: ['Question me', 'A derived version of the grill-me skill from Matt Pocock. The agent asks me about certain things, so that knowledge gets built while I need it, for example when working on a customer, initiative or topic.'],
    close: ['Close session', 'When a task is done, I call this skill to write the new information from the session back into the knowledge base.'],
    slides: ['Generate presentations', 'Builds presentations, drawing on what the knowledge base knows about the topic.'],
    cv: ['Generate CVs', 'Builds CVs from the information in the knowledge base.'],
    travel: ['Travel invoice', 'Prepares my travel invoice, so I do not have to do it by hand.'],
    more: ['\u2026 and more', 'Further skills for my day-to-day work. They all run on the same agents and are grounded in the same knowledge base.']
  };
  var root = document.getElementById('ag2');
  if (!root) return;
  var title = root.querySelector('.ag2-detail-title');
  var text = root.querySelector('.ag2-detail-text');
  var detail = root.querySelector('.ag2-detail');
  var items = root.querySelectorAll('.ag2-item');
  items.forEach(function (n) {
    n.addEventListener('click', function () {
      var d = info[n.getAttribute('data-id')];
      if (!d) return;
      items.forEach(function (o) {
        o.classList.remove('active');
        o.setAttribute('aria-pressed', 'false');
      });
      n.classList.add('active');
      n.setAttribute('aria-pressed', 'true');
      title.textContent = d[0];
      text.textContent = d[1];
      if (detail) detail.classList.add('ag2-detail-filled');
    });
  });
})();
