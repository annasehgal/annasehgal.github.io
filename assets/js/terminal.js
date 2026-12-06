    'use strict';
    // Read-only virtual filesystem. No command can access a visitor's real machine.
    const D = entries => ({ type: 'dir', entries });
    const F = (text, url = null) => ({ type: 'file', text, url });
    const GH = 'https://github.com/annasehgal/';
    const fs = D({
      "me.png": { ...F("Anna Sehgal | Portrait"), image: "assets/me.png" },
      'me-ascii.txt': {
        ...F(`
                   %Ox*~;-o###
                o;.     .  ,   .;O
             O: ..,:::::,,:;,,:,  ,x
           o. .::::::,,,::;;,.,::,. .*
          , ,::,::,,;~*xxxooo+;::,::, ;
         . ::::;:,;o###OOOOOOOO*;::::: :
        : ::::::,;o#OoxxxxxxOOOOo-::::: :
       * ,,::::,:+xxxoxxoxxxxoooo*;,:::, x
        ,,:,::::-xOOOOOxoxOOxxxxo*-:::::.,
      ;.:::::,,,;;;-~**oooo******++;,,::: o
     o :,::::::;++----+*o**+-;:::;;:,,:::.:
     ,.:,::::,,:,,:;;-+oxx*~~--~++~;:,:,:,.
    o :,,:::::.;:,;;;-+x%#o~;;, ,:,,:,::,, %
    - :,,:,:;-+xxxoxOxox%#ooo*++~-::~;,:,: *
    ,.:,,,,,;~#%%%%#xo*O%O**O####Oo~+;,:,,.:
   #.,,.:,,:;oO##Oo~*oO%%%x++xO#%Ox+~,,:,,,.%
   #,.,,:,,:;oxo*+~+*-~oo*+++oxOOx*-;.:,,,, o
   #:.,,,,,:;++---oOo*~----+*+~+++--,.:,,,, -
   %:.,,,,.,;+*+--;---+*~~++~;--~--: ,:,,,,.-
   %;.,,,,..,+o***~-++~~~~;:;-+*~-: .:,,,,,.~
   #;.,,,,,. ,+*ooo+--;;---++++~;. .::,,,,:.-O
  %+.,,,,,,,. .-*oxxxxxoo***+~;,  ,::,,:.:;,:%
 %-.,,:,,,,,,.  .:~***oxo+~-:.  ..:,,,,:.::;;O
 ~ .,,:,,:::,..    ,,:::,,,,   .,,,.,,,,.::;-+
* .,,,,,,,,,,....,..,,:,:::,........,,:,,::,:;x
: ,,.,,,,,..,. . ,;,::;;;;,..........,,..,,,,,;`),
        asciiArt: true
      },
      "education.txt": F("California State University, Chico | Aug 2023\u2013expected May 2027\nB.S. Computer Science\nMinors: Cybersecurity, Business Administration, Marketing\nSeufferlein Sales Program certificate (in progress)\n\nStanford Continuing Studies | November 2026\nTECH 68: Machine Learning for Business with Python\n\nSelected coursework: Operating Systems, Advanced Algorithms, Data\nStructures, Programming Languages, Embedded Systems Development,\nComputer Networks, Software Engineering, Numerical Methods and\nParallel Programming (in progress).\n\nPlanned: M.S. Computer Science enrollment in Fall 2027."),
      "leadership.txt": F("President | ACM-W, CSU Chico | May 2025\u2013present\nOrganize industry speakers, coding workshops, alumni-led mock technical\ninterviews, officer meetings, and campus collaborations.\n\nTreasurer | ACM and The Rust Club | 2025\u20132026\nSupported budgets, expenses, and funding for technical events.\n\nStudent Representative, Voting Member | IRA and SLF committees\nCSU Chico | 2025\u20132026\n\nWCCDC Orange Team Volunteer Judge | March 2026\nSupported judging and communication with nine competing Blue Teams."),
      "honors.txt": F("National Cyber League | Fall 2025: 7 / 4,214\nSpring 2026 team competition: top 100\n\nChico State Hackathon | 1st, Division 1 (2025); 2nd (2024)\nASA NorCal DataFest | Best Visualization (2024, 2025)\nGrowTECH Student Lightning Round | 3rd, NEXTGEN Adoptare (Oct 2026)\nDean\u2019s List | Fall 2023, Spring 2025, Fall 2025\n\nActivities: ICPC North America regionals (2023, 2024),\nCal Hacks 11.0 and 12.0, WCCDC Orange Team volunteering/judging (2026)."),
      "skills.txt": F("Languages: Python, C++, C, TypeScript, JavaScript, SQL, OCaml\nML / numerical: scikit-learn, pandas, NumPy, Keras, XGBoost, CatBoost, Qiskit\nParallel computing: CUDA, OpenMP, MPI (coursework), threads, processes, IPC\nTools: Git, GitHub Actions, Linux, Docker, Google Cloud, PostgreSQL\nApplications: Django REST Framework, React, Streamlit, Shopify"),

      'about.txt': F("Anna Sehgal (she/her) | Chico, California\nB.S. Computer Science, CSU Chico | Expected May 2027\nMinors: Cybersecurity, Business Administration, Marketing\n\nI work on scientific computing, machine learning, and software systems.\nAt Chico State Enterprises, I optimize pavement-temperature simulations\nand evaluate ML models with Dr. Kun Zhang. My research also explores\nquantum optimization, AI-assisted conservation, and LLM evaluation.\n\nI am a Break Through Tech AI Fellow working on a State Street industry\nproject, a technical intern with ChicoSTART NEXTGEN: Adoptare, and\npresident of ACM-W at CSU Chico.\n\nEmail: annasehgal05@gmail.com\nBrowse research/, projects/, education.txt, and experience.txt."),
      'interests.txt': F('Efficient AI inference | Parallel & numerical computing | ML systems\nHardware-aware optimization | Local/cloud execution | Robotics & autonomy'),
      'experience.txt': F("Undergraduate Research Assistant | Chico State Enterprises\nAug 2026\u2013present | Dr. Kun Zhang\nOptimized Python pavement-temperature simulations; built benchmarks,\nvalidated numerical outputs, and evaluated weather-based ML models.\n\nAI Fellow, Fall AI Studio | State Street / Break Through Tech\nAug 2026\u2013present | Remote\nCrowdfunding prediction: data validation, preprocessing, feature\nengineering, U.S./international dataset comparisons, and a Streamlit app.\n\nBreak Through Tech AI Fellow | Cornell Tech\nMay 2026\u2013present | 2026\u20132027 program\nSelected from 4,500+ applicants; completed ML Foundations using Python,\npandas, scikit-learn, and Keras. Built and evaluated Census classifiers.\n\nTechnical Intern, NEXTGEN: Adoptare | ChicoSTART\nAug 2026\u2013present | Chico, CA\nImproved a nonprofit Shopify website across authentication, security,\nperformance, and usability. Team placed third at GrowTECH 2026.\n\nInstructional Student Assistant, CSCI 311 | CSU Chico\nSep 2025\u2013May 2026\nSupported 35+ students with algorithms, labs, pseudocode, debugging,\nand Linux/SSH development environments."),
      'start-here.txt': F('Welcome! Browse research/ and projects/ to explore my work.\nUse: ls, cd projects, tree, cat <file>, open <file>, or help.\nAll terminal commands are simulated in your browser.'),
      research: D({
        'manuscripts.txt': F('Manuscripts in preparation (not yet published)\n\nApplying QAOA to the Max-Cut Problem: A Study in Quantum Optimization\nResearch with Dr. Jaime Raigoza; conference manuscript in preparation.\n\nHuman-in-loop response to anti-poaching of Elephants\nWorking title; position paper on AI-assisted ranger response prioritization.'),
        'tempy.txt': F("Pavement-temperature simulation | Dr. Kun Zhang\nChico State Enterprises | Aug 2026\u2013present\n\nReduced runtimes from 16 to 6.5 minutes and 53 to 18 minutes in two\nPython scripts by profiling repeated work and loop-invariant calculations.\nCompared roughly 701,000 output cells against a numerical reference.\nBuilt reproducible benchmarks for continued optimization."),
        'parallel-fft.txt': F('Parallel FFT | Ongoing\nExploring CUDA, OpenMP, and MPI implementations and performance tradeoffs.', GH + 'final-parallel-project'),
        'qaoa-maxcut.txt': F("QAOA for Max-Cut | Dr. Jaime Raigoza | 2025\u2013present\nImplemented Python/Qiskit circuits and compared with the\nGoemans\u2013Williamson approximation across depths, optimizers, and noise.\nConference manuscript in preparation; not yet published.", GH + 'qaoa-implementation'),
        'elephant-conservation.txt': F("Elephant conservation | Dr. Sam Siewert | Jan 2026\u2013present\nInvestigating sensor placement, Monte Carlo simulation, and reinforcement\nlearning for poaching detection and ranger-response prioritization\nunder limited resources. Position paper manuscript in preparation."),
        'git-quality-ai.txt': F("LLM-based Git commit-quality evaluation | Dr. Kevin Buffardi\nResearch volunteer | Jan 2026\u2013present\nComparing model assessments and investigating consistency and limitations."),
        'scientific-ml.txt': F("Pavement-temperature prediction | Dr. Kun Zhang\nEvaluated Random Forest, XGBoost, and CatBoost on FHWA LTPP/InfoPave\nand weather data over 1-, 10-, 40-, and 44-year periods. Examined temporal\nand cross-state errors. Explored PINNs and DeepXDE; lagged weather\nfeatures improved one experiment\u2019s test MAE from 2.56\u00b0C to 1.47\u00b0C.")
      }),
      projects: D({
        'readme.txt': F('Explore projects by area:\n  ai201/             LLMs, agents, transformers, robustness\n  machine-learning/  Model development and evaluation\n  systems/           Parallel FFT, PageRank, algorithms\n  software/          Applications and tooling\n  security/          Security-related projects\n\nRun: cd ai201  (while inside projects/)'),
        ai201: D({
          'city-guides-rag.txt': F('City Guides RAG | CodePath AI201 | 2026\nCity-guide retrieval with embeddings, chunking, relevance cutoffs,\nand source attribution.'),
          'rulesbot-rag.txt': F('RulesBot / The Unofficial Guide | CodePath AI201\nRetrieval-augmented QA, embeddings, chunking, and grounded answers.', GH + 'ai201-lab1-rulesbot-starter'),
          'fitfindr.txt': F('FitFindr | CodePath AI201\nAgent workflows with tools, retries, failure handling, and token/latency observations.', GH + 'ai201-project2-fitfindr-starter-v2026'),
          'takemeter.txt': F('TakeMeter | CodePath AI201\nFine-tuned DistilBERT and analyzed class-level errors, validation, and training choices.', GH + 'ai201-project3-takemeter-starter-v2026'),
          'provenance-guard.txt': F("Provenance Guard | CodePath AI201 | 2026\nTested GPT-2 and stylometric signals in 56 adversarial cases; analyzed\nfalse positives, evasion, and threshold tradeoffs.", GH + 'ai201-project4-provenance-guard-starter-v2026')
        }),
        'machine-learning': D({
          'census-classification.txt': F('Census Income Classification\nLogistic regression vs. TensorFlow/Keras neural network; overfitting,\naccuracy, F1, and model complexity.', GH + 'census-income-classification'),
          'state-street.txt': F("State Street / Break Through Tech AI Studio | Aug 2026\u2013present\nCrowdfunding prediction using Kickstarter data: schema, encoding,\nSHA-256 integrity checks, missing data, outliers, and feature preparation.\nCompared U.S., international, and combined datasets; built a Streamlit\napp for interactive model evaluation.", GH + 'statestreet_project_notes'),
          'ml-lifecycle.txt': F('ML Life Cycle, Evaluation & Deployment\nCoursework and experimentation with machine-learning workflows.', GH + 'ml-life-cycle-evaluation-deployment'),
          'scientific-ml.txt': F("Pavement-temperature prediction | Dr. Kun Zhang\nEvaluated Random Forest, XGBoost, and CatBoost on FHWA LTPP/InfoPave\nand weather data over 1-, 10-, 40-, and 44-year periods. Examined temporal\nand cross-state errors. Explored PINNs and DeepXDE; lagged weather\nfeatures improved one experiment\u2019s test MAE from 2.56\u00b0C to 1.47\u00b0C.")
        }),
        systems: D({
          'os-performance.txt': F('Operating Systems Performance Study | 2025\nBenchmarked C threads versus Python processes for matrix multiplication,\nMonte Carlo simulation, and DNS workloads. Implemented shared memory,\npipes, and producer-consumer synchronization; evaluated Docker overhead\non GCP. Private repository; collaborator access available.'),
          'parallel-fft.txt': F('Parallel FFT | Numerical Methods & Parallel Programming\nCUDA, OpenMP, MPI; work in progress.', GH + 'final-parallel-project'),
          'pagerank.txt': F("PageRank | C++ | 2025\nCSV I/O, convergence logging, and Top-K graph rankings.\nValidated against NetworkX across 19 runnable cases; automated builds\nand reference checks with GitHub Actions.", GH + 'pagerank-project'),
          'qaoa-maxcut.txt': F("QAOA for Max-Cut | Dr. Jaime Raigoza | 2025\u2013present\nImplemented Python/Qiskit circuits and compared with the\nGoemans\u2013Williamson approximation across depths, optimizers, and noise.\nConference manuscript in preparation; not yet published.", GH + 'qaoa-implementation'),
          'algorithm-practice.txt': F('Algorithm practice | C++\nData structures and algorithm implementations.', GH + 'algorithm-practice'),
          'ev-route-planner.txt': F('Electric Vehicle Route Planner\nBattery-constrained graph routing and modified Dijkstra pathfinding.')
        }),
        software: D({
          'circlestrategy.txt': F("CircleStrategy | 2025\u20132026\nCommunity learning platform using React/TypeScript, Django REST,\nPostgreSQL, authentication, and Docker. Deployed on Google Cloud with\nCloud SQL, Nginx/Gunicorn, SSL/DNS, and load balancing.", GH + 'circlestrategy'),
          'discord-reminder-bot.txt': F('Discord Reminder Bot\nPython scheduling, management, and reminder delivery.', GH + 'discord-reminder-bot'),
          'sync.txt': F('Sync | In progress\nSpeech-to-text and subtitle translation experiments with local fallback.'),
          'mind-quest.txt': F('Mind Quest\nSvelte frontend and authentication for a student wellness application.'),
          'agro-ai.txt': F('Agro.ai\nPlant identification and gardening advice application.'),
          'color-vision.txt': F('Color Vision Project\nC++ color-palette analysis and accessibility simulation.')
        }),
        security: D({
          'phishshield.txt': F('PhishShield | Security project', GH + 'PhishShield'),
          'cybersecurity.txt': F('Cybersecurity interests\nCybersecurity and digital forensics coursework;\nNational Cyber League and collegiate cyber defense experience.')
        })
      }),
      links: D({
        'email.url': F('Email | annasehgal05@gmail.com', 'mailto:annasehgal05@gmail.com'),
        'github.url': F('GitHub | https://github.com/annasehgal', 'https://github.com/annasehgal'),
        'linkedin.url': F('LinkedIn | https://www.linkedin.com/in/annasehgal', 'https://www.linkedin.com/in/annasehgal'),
        'portfolio.url': F('Portfolio | https://annasehgal.github.io', 'https://annasehgal.github.io')
      })
    });

    const output = document.getElementById('output');
    const input = document.getElementById('command');
    const prompt = document.getElementById('prompt');
    let cwd = [];
    let previousDir = [];
    const history = [];
    let historyPos = 0;
    const HOME = '/Users/annasehgal';
    const commands = ['help','man','ls','cd','pwd','cat','less','head','tail','tree','find',
      'grep','wc','file','stat','open','date','whoami','id','hostname','uname','echo',
      'history','clear','neofetch','fastfetch','social','projects','research','which','exit'];
    const pathCommands = ['cd','ls','cat','open','less','head','tail','tree','find','wc','file','stat'];
    const visiblePath = p => p.length ? '~/' + p.join('/') : '~';
    const fullPath = p => HOME + (p.length ? '/' + p.join('/') : '');
    const updatePrompt = () => { prompt.textContent = `annasehgal@portfolio:${visiblePath(cwd)} %`; };

    function resolve(target = '.') {
      if (typeof target !== 'string') return null;
      let base = cwd;
      let rest = target;
      if (target.startsWith('~')) { base = []; rest = target.slice(1); }
      else if (target.startsWith('/')) {
        if (target === '/' || target === HOME || target === HOME + '/') {
          base = []; rest = '';
        } else if (target.startsWith(HOME + '/')) {
          base = []; rest = target.slice(HOME.length + 1);
        } else return null;
      }
      const parts = [...base];
      for (const part of rest.split('/')) {
        if (!part || part === '.') continue;
        if (part === '..') parts.pop();
        else parts.push(part);
      }
      let node = fs;
      for (const part of parts) {
        if (node.type !== 'dir' || !Object.prototype.hasOwnProperty.call(node.entries, part)) return null;
        node = node.entries[part];
      }
      return { node, path: parts };
    }

    function line(text, className = 'result') {
      const e = document.createElement('div'); e.className = className;
      e.textContent = String(text); output.append(e); scrollOutput(); return e;
    }
    function scrollOutput() { output.scrollTop = output.scrollHeight; }
    function showUrl(url) {
      const e = document.createElement('div'); e.className = 'result';
      const a = document.createElement('a'); a.href = url; a.target = '_blank';
      a.rel = 'noopener noreferrer'; a.className = 'url'; a.textContent = url;
      e.append(a); output.append(e); scrollOutput();
    }
    function filenames(node, path, long = false, hidden = false) {
      const entries = Object.entries(node.entries).sort(([an,a],[bn,b]) =>
        a.type === b.type ? an.localeCompare(bn) : a.type === 'dir' ? -1 : 1);
      if (hidden) entries.unshift(['.', D({})], ['..', D({})]);
      if (long) {
        const lines = entries.map(([name, child]) =>
          `${child.type === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--'}  anna  staff  ${name}${child.type === 'dir' ? '/' : ''}`);
        line(lines.join('\n'));
        return;
      }
      const row = document.createElement('div'); row.className = 'listing';
      for (const [name, child] of entries) {
        const b = document.createElement('button'); b.type = 'button';
        b.className = 'item ' + (child.type === 'dir' ? 'directory' : child.url ? 'link' : '');
        b.textContent = name + (child.type === 'dir' && name !== '.' && name !== '..' ? '/' : '');
        b.addEventListener('click', event => {
          const clicked = name === '.' ? '.' : name === '..' ? '..' : '~/' + [...path, name].join('/');
          execute((child.type === 'dir' ? 'cd ' : 'cat ') + clicked);
          if (event.pointerType !== 'touch') input.focus();
        });
        row.append(b);
      }
      output.append(row); scrollOutput();
    }
    function tree(node, indent = '') {
      return Object.entries(node.entries).map(([name, child], i, arr) => {
        const last = i === arr.length - 1;
        const branch = indent + (last ? '└── ' : '├── ') + name + (child.type === 'dir' ? '/' : '');
        return branch + (child.type === 'dir' && Object.keys(child.entries).length
          ? '\n' + tree(child, indent + (last ? '    ' : '│   ')) : '');
      }).join('\n');
    }
    function walk(node, parts = []) {
      let found = [];
      if (node.type === 'dir') for (const [name, child] of Object.entries(node.entries)) {
        const next = [...parts, name]; found.push({ name, node: child, path: next });
        found = found.concat(walk(child, next));
      }
      return found;
    }
    function printFile(node, target, count = null, fromEnd = false) {
      if (!node || node.type !== 'file') return;
      const rows = node.text.split('\n');
      let text = node.text;
      if (count !== null) text = (fromEnd ? rows.slice(-count) : rows.slice(0, count)).join('\n');
      const result = line(text, node.asciiArt ? 'result ascii-portrait' : 'result');
      if (node.asciiArt && count === null) {
        result.setAttribute('role', 'img');
        result.setAttribute('aria-label', 'ASCII portrait of Anna Sehgal');
      }
      if (node.image && count === null) {
        const portrait = document.createElement('img');
        portrait.src = node.image; portrait.alt = 'Anna Sehgal';
        portrait.className = 'portrait';
        portrait.addEventListener('load', scrollOutput);
        output.append(portrait); scrollOutput();
      }
      if (node.url && count === null) {
        showUrl(node.url);
        line('Use: open ' + target, 'instruction');
      }
    }
    function localTimestamp(date = new Date()) {
      const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const pad = n => String(n).padStart(2,'0');
      return `${days[date.getDay()]} ${months[date.getMonth()]} ${pad(date.getDate())} ` +
        `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    }
    function systemInfo() {
      const box = document.createElement('div'); box.className = 'system';
      const a = document.createElement('pre'); a.className = 'logo';
      a.setAttribute('aria-label', 'Rainbow ASCII letter A');
      a.textContent = [
        '        /\\        ',
        '       /  \\       ',
        '      / /\\ \\      ',
        '     / ____ \\     ',
        '    /_/    \\_\\    '
      ].join('\n');
      const specs = document.createElement('div'); specs.className = 'specs';
      const title = document.createElement('div'); title.className = 'spec-title';
      title.textContent = 'annasehgal@portfolio'; specs.append(title);
      for (const item of [
        '--------------------------',
        'Name:      Anna Sehgal',
        'Study:     Computer Science · CSU Chico',
        'Machine:   Apple M2 Pro · 16 GB (owner)',
        'Terminal:  zsh-inspired · browser sandbox',
        'Interests: AI systems · parallel computing'
      ]) {
        const e = document.createElement('div'); e.textContent = item;
        specs.append(e);
      }
      box.append(a,specs); output.append(box); scrollOutput();
    }

    // Supports simple quoted arguments, not arbitrary shell expressions or pipes.
    function tokenize(command) {
      const parts = [];
      const regex = /"([^"]*)"|'([^']*)'|(\S+)/g;
      for (const m of command.matchAll(regex)) parts.push(m[1] ?? m[2] ?? m[3]);
      return parts;
    }
    function execute(raw) {
      raw = raw.trim(); if (!raw) return;
      const e = document.createElement('div'); e.className = 'entry';
      const span = document.createElement('span'); span.className = 'prompt';
      span.textContent = `annasehgal@portfolio:${visiblePath(cwd)} % `;
      e.append(span,document.createTextNode(raw)); output.append(e);
      history.push(raw); historyPos = history.length;
      const [name, ...args] = tokenize(raw);
      const cmd = (name || '').toLowerCase();
      const target = args[0] || '.';
      const found = resolve(target);
      switch (cmd) {
        case 'help':
          line('Navigation:  ls [-la] [path], cd [path], cd .., cd -, pwd, tree [path], find [path] [name]\n' +
            'Reading:     cat <file>, less <file>, head [-n N] <file>, tail [-n N] <file>\n' +
            'Searching:   grep <word> <file|dir>, wc <file>, file <path>, stat <path>\n' +
            'Links:       open <file>, social\n' +
            'Terminal:    help, man <command>, whoami, id, date, hostname, uname, which\n' +
            '             echo <text>, history, clear, neofetch, fastfetch, exit\n' +
            'Shortcuts:   projects, research\n\n' +
            'Select blue folders to navigate or select a filename to read it. Use Tab to autocomplete and Shift+Tab to leave the prompt.\n' +
            'This is a safe, read-only virtual terminal, not a real shell.');
          break;
        case 'man':
          line(args.length ? `Manual: ${target}\nRun "help" for supported syntax and commands.` : 'man: provide a command');
          break;
        case 'ls': {
          const flags = args.filter(x => x.startsWith('-'));
          const requested = args.find(x => !x.startsWith('-')) || '.';
          const x = resolve(requested);
          if (!x) line(`ls: ${requested}: No such file or directory`, 'result error');
          else if (x.node.type === 'file') line(x.path.at(-1));
          else filenames(x.node, x.path, flags.some(x => x.includes('l')), flags.some(x => x.includes('a')));
          break;
        }
        case 'cd': {
          const requested = args[0] || '~';
          const x = requested === '-' ? resolve('~/' + previousDir.join('/')) : resolve(requested);
          if (!x) line(`cd: no such file or directory: ${requested}`, 'result error');
          else if (x.node.type !== 'dir') line(`cd: not a directory: ${requested}`, 'result error');
          else { const old = cwd; cwd = x.path; previousDir = old; if (requested === '-') line(fullPath(cwd)); }
          break;
        }
        case 'pwd': line(fullPath(cwd)); break;
        case 'cat': case 'less': {
          if (!args.length) { line(`${cmd}: provide a filename`, 'result error'); break; }
          for (const path of args) {
            const x = resolve(path);
            if (!x) line(`${cmd}: ${path}: No such file or directory`, 'result error');
            else if (x.node.type === 'dir') line(`${cmd}: ${path}: Is a directory (try ls ${path})`, 'result error');
            else printFile(x.node, path);
          }
          break;
        }
        case 'head': case 'tail': {
          let n = 10, p = args[0];
          if (args[0] === '-n') { n = Math.max(0, Number.parseInt(args[1],10) || 10); p = args[2]; }
          if (!p) { line(`${cmd}: provide a filename`, 'result error'); break; }
          const x = resolve(p);
          if (!x || x.node.type !== 'file') line(`${cmd}: ${p}: Not a file`, 'result error');
          else printFile(x.node, p, n, cmd === 'tail');
          break;
        }
        case 'tree': {
          const x = resolve(target);
          if (!x || x.node.type !== 'dir') line(`tree: ${target}: Not a directory`, 'result error');
          else line(visiblePath(x.path) + '/\n' + tree(x.node));
          break;
        }
        case 'find': {
          const dirTarget = args[0] || '.';
          const x = resolve(dirTarget);
          if (!x || x.node.type !== 'dir') { line(`find: ${dirTarget}: Not a directory`, 'result error'); break; }
          const match = args[1] || '';
          const data = walk(x.node, x.path).filter(f => !match || f.name.toLowerCase().includes(match.replaceAll('*','').toLowerCase()));
          line(data.length ? data.map(f => fullPath(f.path) + (f.node.type === 'dir' ? '/' : '')).join('\n') : '(no matches)');
          break;
        }
        case 'grep': {
          if (args.length < 2) { line('Usage: grep <text> <file|directory>', 'result error'); break; }
          const [needle, p] = args;
          const x = resolve(p);
          if (!x) { line(`grep: ${p}: No such file or directory`, 'result error'); break; }
          const files = x.node.type === 'dir'
            ? walk(x.node, x.path).filter(f => f.node.type === 'file')
            : [{ path: x.path, node: x.node }];
          const matches = [];
          for (const f of files) for (const [i, row] of f.node.text.split('\n').entries()) {
            if (row.toLowerCase().includes(needle.toLowerCase())) matches.push(`${fullPath(f.path)}:${i+1}: ${row}`);
          }
          line(matches.length ? matches.join('\n') : '(no matches)');
          break;
        }
        case 'wc': {
          if (!args.length || !found || found.node.type !== 'file') line('wc: provide a file', 'result error');
          else { const t = found.node.text; line(`${t.split('\n').length}  ${t.trim().split(/\s+/).length}  ${t.length}  ${target}`); }
          break;
        }
        case 'file': case 'stat':
          if (!args.length || !found) line(`${cmd}: ${target}: Not found`, 'result error');
          else line(`${target}: ${found.node.type === 'dir' ? 'directory' : found.node.image ? 'PNG image' : found.node.url ? 'text document with a web link' : 'UTF-8 text document'}`);
          break;
        case 'open':
          if (found?.node.image || found?.node.asciiArt) { printFile(found.node, target); break; }
          if (!args.length || !found || found.node.type !== 'file' || !found.node.url)
            line(`open: ${target}: No URL associated with file`, 'result error');
          else { window.open(found.node.url, '_blank', 'noopener,noreferrer'); line('Opening ' + found.node.url); }
          break;
        case 'date': line(new Date().toString()); break;
        case 'whoami': line('Anna Sehgal | CS @ CSU Chico | ML systems, scientific computing, and parallelism'); break;
        case 'id': line('uid=501(annasehgal) gid=20(staff)  [simulated]'); break;
        case 'hostname': line('portfolio'); break;
        case 'uname': line(args.includes('-a') ? 'Darwin portfolio arm64 (simulated terminal)' : 'Darwin (simulated)'); break;
        case 'echo': line(args.join(' ')); break;
        case 'which': line(args.length && commands.includes(args[0]) ? '/usr/bin/' + args[0] + ' (simulated)' : `${target}: not found`); break;
        case 'history': line(history.map((h,i) => `${String(i+1).padStart(3)}  ${h}`).join('\n')); break;
        case 'clear': output.replaceChildren(); break;
        case 'neofetch': case 'fastfetch': systemInfo(); break;
        case 'social': execute('ls ~/links'); break;
        case 'projects': execute('cd ~/projects'); execute('ls'); break;
        case 'research': execute('cd ~/research'); execute('ls'); break;
        case 'exit': line('This is a browser-based portfolio. You can close the tab to exit.'); break;
        default:
          line(`${name}: command not found. Type help.`, 'result error');
      }
      updatePrompt(); scrollOutput();
    }

    function completeInput() {
      const parts = input.value.match(/^(\s*)(\S+)(?:(\s+)(\S*))?$/);
      if (!parts) return;

      const [, indent, command, separator, partial] = parts;
      const name = command.toLowerCase();
      let before = indent;
      let matches;
      if (!separator) {
        matches = commands.filter(candidate => candidate.startsWith(name));
      } else {
        if (!pathCommands.includes(name)) return;
        const slash = partial.lastIndexOf('/');
        const folder = partial.slice(0, slash + 1);
        const prefix = partial.slice(slash + 1);
        const parent = resolve(folder || '.');
        if (parent?.node.type !== 'dir') return;
        before += command + separator + folder;
        matches = Object.entries(parent.node.entries)
          .filter(([entry]) => entry.startsWith(prefix))
          .map(([entry, node]) => entry + (node.type === 'dir' ? '/' : ''));
      }

      if (matches.length === 1) {
        input.value = before + matches[0] + (separator ? '' : ' ');
      } else if (matches.length > 1) {
        line(matches.sort().join('  '));
      }
    }

    document.getElementById('shell').addEventListener('submit', e => {
      e.preventDefault(); execute(input.value); input.value = '';
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp') {
        e.preventDefault(); if (historyPos > 0) input.value = history[--historyPos];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault(); if (historyPos < history.length - 1) input.value = history[++historyPos];
        else { historyPos = history.length; input.value = ''; }
      } else if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        completeInput();
      }
    });

    line('Last login: ' + localTimestamp(new Date()) + ' on ttys001', 'login');
    systemInfo();
    filenames(fs, []);
    line('Type help to explore or select me.png to view my photo. This is a read-only virtual filesystem.', 'instruction');
    updatePrompt();
    output.scrollTop = 0;
