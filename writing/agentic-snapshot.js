// Interactive overview of my agentic setup.
// Clickable: the knowledge base, Omnigent, the transcription software, and the three skill groups.
// Clicking one shows a short description below the graphic (bold title, then normal text).
// The description area reserves a fixed height (the longest description) so the layout never jumps.
(function () {
  var info = {
    kb: {
      title: 'Knowledge base',
      text: 'My Obsidian vault: concise, linked markdown notes about customers, people, initiatives and topics, each with sources and expectations about what belongs in it. The agents and I both work from it, so it is the one place where everything I know lives.'
    },
    omnigent: {
      title: 'Omnigent',
      text: 'My single interface for all of my work, and an abstraction layer across my agents. It lets me switch harnesses and models, and it is a nicer interface for me to work with them. It is a Databricks product, and internally it is well integrated into our overall system architecture.'
    },
    transcription: {
      title: 'Personal transcription software',
      text: 'I heavily use OpenWhispr. I have a keyboard shortcut for starting a transcription, and everything I say gets transcribed locally on my laptop. Nothing is sent anywhere.'
    },
    kbskills: {
      title: 'Skills for building the knowledge base',
      text: 'Skills that only exist to maintain and build the knowledge base. They search the sources for new information, process meeting transcripts, ask me questions so that knowledge gets built while I need it, and write what an agent learned in a session back into the knowledge base.'
    },
    daily: {
      title: 'Skills for day-to-day work',
      text: 'Here I have a repository with my own personal skills that I heavily use. They include skills for building presentations in a certain style or layout that I like, and skills for certain processes I run, such as creating other kinds of artifacts.'
    },
    org: {
      title: 'Organizational skills',
      text: 'Everything Databricks provides me for my work. I can use these skills, and they are maintained and quality guaranteed.'
    }
  };

  var root = document.getElementById('agd');
  if (!root) return;
  var detail = root.querySelector('.agd-detail');
  var textP = root.querySelector('.agd-detail-text');
  var items = root.querySelectorAll('.agd-item');
  var current = null;

  function fill(d) {
    textP.textContent = '';
    var b = document.createElement('strong');
    b.className = 'agd-detail-title';
    b.textContent = d.title;
    textP.appendChild(b);
    textP.appendChild(document.createTextNode('. ' + d.text));
  }

  function open(n, d) {
    items.forEach(function (o) { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
    n.classList.add('active');
    n.setAttribute('aria-pressed', 'true');
    fill(d);
    detail.classList.add('agd-detail-open');
    current = n;
  }

  function close() {
    items.forEach(function (o) { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
    detail.classList.remove('agd-detail-open');
    textP.textContent = '';
    current = null;
  }

  // Reserve a fixed height equal to the tallest description at the current width,
  // so the stage never changes size regardless of what is clicked.
  function measure() {
    detail.style.minHeight = '0px';
    var max = 0;
    Object.keys(info).forEach(function (k) {
      fill(info[k]);
      if (detail.offsetHeight > max) max = detail.offsetHeight;
    });
    detail.style.minHeight = max + 'px';
    if (current) fill(info[current.getAttribute('data-id')]);
    else textP.textContent = '';
  }

  items.forEach(function (n) {
    n.addEventListener('click', function () {
      var d = info[n.getAttribute('data-id')];
      if (!d) return;
      if (current === n) { close(); return; }
      open(n, d);
    });
  });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) {
      var active = current;
      close();
      active.focus();
    }
  });

  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  window.addEventListener('load', measure);
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(measure, 150); });
})();

// The graphic sits inside a collapsed <details>: re-measure the reserved description height when it is opened.
document.querySelectorAll('details').forEach(function (d) {
  d.addEventListener('toggle', function () { window.dispatchEvent(new Event('resize')); });
});
