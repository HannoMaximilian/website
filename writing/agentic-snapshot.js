// Interactive overview of my agentic setup.
// Clickable: the knowledge base, OmniGent, the transcription software, and the three skill groups.
// Clicking one shows its description (and, for a skill group, the skills it holds) below the graphic.
(function () {
  var info = {
    kb: {
      title: 'Knowledge base',
      text: 'My Obsidian vault: concise, linked markdown notes about customers, people, initiatives and topics, each with sources and expectations about what belongs in it. The agents and I both work from it, so it is the one place where everything I know lives.'
    },
    omnigent: {
      title: 'OmniGent',
      text: 'My single interface for all of my work, and an abstraction layer across my agents. It lets me switch harnesses and models, and it is a nicer interface for me to work with them. It is also how I use the models and capabilities that Databricks provides.'
    },
    transcription: {
      title: 'Personal transcription software',
      text: 'I heavily use OpenWhispr. I have a keyboard shortcut for starting a transcription, and everything I say gets transcribed locally on my laptop. Nothing is sent anywhere.'
    },
    kbskills: {
      title: 'Skills for building the knowledge base',
      intro: 'Skills that only exist to maintain and build the knowledge base.',
      list: [
        ['Update knowledge base', 'The proactive skill. The main agent triggers many sub agents that search the sources listed in the notes for new information, for each of my customers and across all initiatives and topics. The agent then asks me questions and points out contradictions. One run brings in new information across everything; I run it on most days before closing the laptop.'],
        ['Process transcripts', 'When a meeting transcript is available, a sub agent summarizes the meeting and checks it against the existing knowledge base. It reports conflicts and open questions to the orchestrating agent, and I have to resolve them.'],
        ['Question me', 'A derived version of the grill-me skill from Matt Pocock. The agent asks me about certain things, so that knowledge gets built while I need it, for example when working on a customer, initiative or topic.'],
        ['Close session', 'When a task is done, I call this skill to write the new information from the session back into the knowledge base.']
      ]
    },
    daily: {
      title: 'Skills for day-to-day work',
      intro: 'Skills I use for my general work.',
      list: [
        ['Generate presentations', 'Builds presentations, drawing on what the knowledge base knows about the topic.'],
        ['Generate CVs', 'Builds CVs from the information in the knowledge base.'],
        ['Travel invoice', 'Prepares my travel invoice, so I do not have to do it by hand.'],
        ['\u2026 and more', 'Further skills for my day-to-day work. They all run on the same agents and are grounded in the same knowledge base.']
      ]
    },
    org: {
      title: 'Organizational skills',
      text: 'Everything Databricks provides me for my work. I can use these skills, and they are maintained and quality guaranteed.'
    }
  };

  var root = document.getElementById('agd');
  if (!root) return;
  var title = root.querySelector('.agd-detail-title');
  var body = root.querySelector('.agd-detail-body');
  var detail = root.querySelector('.agd-detail');
  var items = root.querySelectorAll('.agd-item');
  var current = null;

  function close() {
    items.forEach(function (o) { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
    detail.hidden = true;
    detail.classList.remove('agd-detail-open');
    current = null;
  }

  function render(d) {
    title.textContent = d.title;
    body.textContent = '';
    if (d.text) {
      var p = document.createElement('p');
      p.className = 'agd-detail-text';
      p.textContent = d.text;
      body.appendChild(p);
    }
    if (d.intro) {
      var pi = document.createElement('p');
      pi.className = 'agd-detail-text';
      pi.textContent = d.intro;
      body.appendChild(pi);
    }
    if (d.list) {
      var ul = document.createElement('ul');
      ul.className = 'agd-detail-list';
      d.list.forEach(function (row) {
        var li = document.createElement('li');
        var b = document.createElement('strong');
        b.textContent = row[0];
        li.appendChild(b);
        li.appendChild(document.createTextNode(' ' + row[1]));
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }
  }

  items.forEach(function (n) {
    n.addEventListener('click', function () {
      var id = n.getAttribute('data-id');
      var d = info[id];
      if (!d) return;
      if (current === n) { close(); return; }
      items.forEach(function (o) {
        o.classList.remove('active');
        o.setAttribute('aria-pressed', 'false');
      });
      n.classList.add('active');
      n.setAttribute('aria-pressed', 'true');
      render(d);
      detail.hidden = false;
      // allow the browser to apply "hidden=false" before the open transition
      requestAnimationFrame(function () { detail.classList.add('agd-detail-open'); });
      current = n;
    });
  });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) {
      var active = current;
      close();
      active.focus();
    }
  });
})();
