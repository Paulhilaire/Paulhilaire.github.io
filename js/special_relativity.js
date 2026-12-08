(() => {
  const lectures = [
    { key: 'lecture-1', file: 'Lecture 1 Introduction.md' },
    { key: 'lecture-2', file: 'Lecture 2 Lorentz Transformations.md' }
  ];
  const loadedLectures = new Set();
  const lectureStatus = document.getElementById('lecture-status');
  const lectureTabs = [...document.querySelectorAll('.lecture-tab')];

  function selectLecture(lectureKey, focusTab = false) {
    document.querySelectorAll('.lecture-panel').forEach(panel => {
      panel.hidden = panel.id !== `panel-${lectureKey}`;
    });
    lectureTabs.forEach(tab => {
      const selected = tab.dataset.lecture === lectureKey;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
    });

    const selectedLecture = lectures.find(lecture => lecture.key === lectureKey);
    if (selectedLecture) renderLecture(selectedLecture);
  }

  function addTableOfContents(article, lectureKey) {
    const marker = article.querySelector('[data-table-of-contents]');
    if (!marker) return;

    const headings = [...article.querySelectorAll('h2, h3')];
    if (!headings.length) {
      marker.remove();
      return;
    }

    const details = document.createElement('details');
    details.className = 'lecture-toc';
    details.open = true;
    const summary = document.createElement('summary');
    summary.textContent = 'On this page';
    details.append(summary);

    const list = document.createElement('ul');
    let sublist = null;
    headings.forEach((heading, index) => {
      const slug = heading.textContent.trim().toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      heading.id = `${lectureKey}-${slug || 'section'}-${index + 1}`;
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent.trim();
      item.append(link);

      if (heading.tagName === 'H2') {
        list.append(item);
        sublist = document.createElement('ul');
        item.append(sublist);
      } else if (sublist) {
        sublist.append(item);
      } else {
        list.append(item);
      }
    });

    details.append(list);
    marker.replaceWith(details);
  }

  function protectMath(markdown) {
    const codeBlocks = [];
    const mathExpressions = [];
    const saveCode = code => {
      const token = `CODEBLOCK${codeBlocks.length}X`;
      codeBlocks.push(code);
      return token;
    };

    // Keep TeX inside Markdown code spans/fences untouched by the math pass.
    let prepared = markdown.replace(/(^|\n)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2[ \t]*(?=\n|$)/g, (block, leadingNewline) => {
      return `${leadingNewline}${saveCode(block.slice(leadingNewline.length))}`;
    });
    prepared = prepared.replace(/(`+)([\s\S]*?)\1/g, saveCode);

    // Markdown treats trailing TeX row separators (\\) as hard line breaks.
    // Replace math before Markdown parsing, then put it back as text for MathJax.
    prepared = prepared.replace(/\$\$([\s\S]*?)\$\$|\$([^\n$]+?)\$/g, (match, displayBody) => {
      const token = `MATHBLOCK${mathExpressions.length}X`;
      mathExpressions.push({
        source: match,
        display: displayBody !== undefined
      });
      return token;
    });

    prepared = prepared.replace(/CODEBLOCK(\d+)X/g, (_match, index) => codeBlocks[Number(index)]);
    return { markdown: prepared, mathExpressions };
  }

  function restoreMath(article, mathExpressions) {
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(textNode => {
      const text = textNode.nodeValue;
      const tokenPattern = /MATHBLOCK(\d+)X/g;
      let match;
      let lastIndex = 0;
      let replaced = false;
      const fragment = document.createDocumentFragment();

      while ((match = tokenPattern.exec(text)) !== null) {
        replaced = true;
        if (match.index > lastIndex) {
          fragment.append(document.createTextNode(text.slice(lastIndex, match.index)));
        }

        const expression = mathExpressions[Number(match[1])];
        const mathNode = document.createElement('span');
        if (expression.display) mathNode.className = 'math-source-display';
        mathNode.textContent = expression.source;
        fragment.append(mathNode);
        lastIndex = tokenPattern.lastIndex;
      }

      if (replaced) {
        if (lastIndex < text.length) fragment.append(document.createTextNode(text.slice(lastIndex)));
        textNode.replaceWith(fragment);
      }
    });
  }

  async function renderLecture(lecture) {
    if (loadedLectures.has(lecture.key)) return;
    const article = document.getElementById(lecture.key);
    const sourceUrl = new URL(`./docs/lectures/SpecialRelativity/md_files/${encodeURIComponent(lecture.file)}`, document.baseURI);
    lectureStatus.textContent = `Loading ${lecture.file}…`;

    try {
      const response = await fetch(sourceUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      let markdown = await response.text();

      markdown = markdown.replace(/```table-of-contents\s*```/gi, '<div data-table-of-contents></div>');
      markdown = markdown.replace(/!\[\[([^\]]+)\]\]/g, (_match, filename) => {
        const imageName = filename.trim();
        const figurePath = imageName.startsWith('figures/') ? imageName : `figures/${imageName}`;
        return `![](<${figurePath}>)`;
      });

      const preparedMarkdown = protectMath(markdown);
      article.innerHTML = marked.parse(preparedMarkdown.markdown);
      restoreMath(article, preparedMarkdown.mathExpressions);
      addTableOfContents(article, lecture.key);

      article.querySelectorAll('img').forEach(image => {
        const imagePath = image.getAttribute('src')?.trim();
        if (!imagePath) {
          const note = document.createElement('span');
          note.className = 'missing-figure';
          note.textContent = 'This image has no source path.';
          image.replaceWith(note);
          return;
        }

        image.src = new URL(imagePath, sourceUrl).href;
        image.addEventListener('error', () => {
          const note = document.createElement('span');
          note.className = 'missing-figure';
          note.textContent = `Image could not be loaded: ${imagePath}`;
          image.replaceWith(note);
        }, { once: true });
      });

      article.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#')) link.href = new URL(href, sourceUrl).href;
      });

      await MathJax.typesetPromise([article]);
      loadedLectures.add(lecture.key);
      lectureStatus.textContent = '';
    } catch (error) {
      lectureStatus.textContent = window.location.protocol === 'file:'
        ? 'Browsers do not allow importing Markdown directly from file://. Open this page through the website or a local HTTP(S) server to read the lecture.'
        : `Could not load or render ${lecture.file}: ${error.message}`;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    lectureTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectLecture(tab.dataset.lecture));
      tab.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % lectureTabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + lectureTabs.length) % lectureTabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = lectureTabs.length - 1;
        selectLecture(lectureTabs[nextIndex].dataset.lecture, true);
      });
    });

    selectLecture('lecture-1');
  });
})();
