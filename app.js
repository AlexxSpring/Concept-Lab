const technicalLessons = [
    { id: 'neural-networks', topic: 'AI & Machine Learning', style: 'ai', symbol: 'Σ → σ', title: 'Neural Networks, from scratch', desc: 'Build an intuition for neurons, layers, forward passes, and learning.', time: 18, level: 'Beginner', body: window.conceptLabNeuralNetwork.body },
    { id: 'binary-search', topic: 'Data Structures', style: 'dsa', symbol: '[ L · M · R ]', title: 'Binary Search, step by step', desc: 'Learn the divide-and-conquer idea and avoid common off-by-one errors.', time: 7, level: 'Beginner', body: window.conceptLabLearningArticles.bodies['binary-search'] },
    { id: 'closures', topic: 'Web Development', style: 'web', symbol: '{ fn() }', title: 'JavaScript Closures made simple', desc: 'Explore lexical scope through a step-by-step execution trace.', time: 6, level: 'Beginner', body: window.conceptLabLearningArticles.bodies['closures'] },
    { id: 'cnn', topic: 'AI & Machine Learning', style: 'ai', symbol: '▦ × ▧', title: 'How CNNs see images', desc: 'Break down convolution, filters, feature maps, and pooling.', time: 9, level: 'Intermediate', body: window.conceptLabLearningArticles.bodies['cnn'] },
    { id: 'sliding-window', topic: 'Data Structures', style: 'dsa', symbol: '[▣▣▣] ·', title: 'The Sliding Window pattern', desc: 'Turn repeated calculations into efficient single-pass algorithms.', time: 7, level: 'Intermediate', body: window.conceptLabLearningArticles.bodies['sliding-window'] },
    { id: 'rest', topic: 'Web Development', style: 'web', symbol: 'GET /api', title: 'REST APIs: frontend meets backend', desc: 'Learn endpoints, HTTP methods, status codes, and JSON responses.', time: 9, level: 'Beginner', body: window.conceptLabLearningArticles.bodies['rest'] },
    { id: 'lstm', topic: 'AI & Machine Learning', style: 'ai', symbol: 'Cₜ → hₜ', title: 'LSTM and the long-term memory problem', desc: 'Understand why recurrent networks need gates and memory cells.', time: 9, level: 'Intermediate', body: window.conceptLabLearningArticles.bodies['lstm'] },
    { id: 'processes', topic: 'Computer Systems', style: 'systems', symbol: 'PID: 042', title: 'Processes vs. threads', desc: 'Understand scheduling, shared memory, and concurrency.', time: 8, level: 'Beginner', body: window.conceptLabLearningArticles.bodies['processes'] },
    { id: 'normalization', topic: 'Computer Systems', style: 'systems', symbol: 'PK ↔ FK', title: 'Database normalization, explained', desc: 'Learn why relational tables should avoid unnecessary duplication.', time: 9, level: 'Beginner', body: window.conceptLabLearningArticles.bodies['normalization'] },
    { id: 'linear-algebra-ml', topic: 'AI & Machine Learning', style: 'ai', symbol: 'A · x', title: 'Linear Algebra for Machine Learning', desc: 'Understand vectors, matrices, dot products, and transformations.', time: 7, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['linear-algebra-ml'] },
    { id: 'probability-statistics', topic: 'AI & Machine Learning', style: 'ai', symbol: 'P(A|B)', title: 'Probability and Statistics', desc: 'Reason about uncertainty, distributions, samples, and Bayes’ rule.', time: 7, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['probability-statistics'] },
    { id: 'calculus-gradients', topic: 'AI & Machine Learning', style: 'ai', symbol: '∇f', title: 'Calculus, Partial Derivatives and Gradients', desc: 'Connect local rates of change to learning model parameters.', time: 8, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['calculus-gradients'] },
    { id: 'mathematical-optimization', topic: 'AI & Machine Learning', style: 'ai', symbol: 'θ − η∇J', title: 'Mathematical Optimization', desc: 'Explore objectives, gradient descent, learning rates, and convergence.', time: 8, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['mathematical-optimization'] },
    { id: 'learning-paradigms', topic: 'AI & Machine Learning', style: 'ai', symbol: 'x → y', title: 'Supervised, Unsupervised and Reinforcement Learning', desc: 'Compare learning from labels, structure, and action-dependent rewards.', time: 7, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['learning-paradigms'] },
    { id: 'data-preprocessing', topic: 'AI & Machine Learning', style: 'ai', symbol: 'X → X′', title: 'Data Preprocessing and Feature Engineering', desc: 'Transform raw data safely and prevent preprocessing leakage.', time: 7, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['data-preprocessing'] },
    { id: 'linear-regression', topic: 'AI & Machine Learning', style: 'ai', symbol: 'ŷ = wx+b', title: 'Linear Regression', desc: 'Fit a line, calculate squared error, and interpret least squares.', time: 8, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['linear-regression'] },
    { id: 'logistic-regression', topic: 'AI & Machine Learning', style: 'ai', symbol: 'σ(z)', title: 'Logistic Regression', desc: 'Turn linear scores into probabilities and classification decisions.', time: 7, level: 'Beginner', body: window.conceptLabMlCurriculum.bodies['logistic-regression'] },
    { id: 'bias-variance', topic: 'AI & Machine Learning', style: 'ai', symbol: 'E = B²+V+σ²', title: 'Bias-Variance Tradeoff', desc: 'Understand model complexity, expected error, and generalization.', time: 8, level: 'Intermediate', body: window.conceptLabMlCurriculum.bodies['bias-variance'] },
    { id: 'model-evaluation', topic: 'AI & Machine Learning', style: 'ai', symbol: 'CV · F₁', title: 'Model Evaluation and Cross-Validation', desc: 'Choose metrics, read confusion matrices, and validate reliably.', time: 8, level: 'Intermediate', body: window.conceptLabMlCurriculum.bodies['model-evaluation'] },
    { id: 'regularization', topic: 'AI & Machine Learning', style: 'ai', symbol: 'L + λΩ', title: 'Overfitting, Underfitting and Regularization', desc: 'Fit polynomial models and see how penalties affect generalization.', time: 8, level: 'Intermediate', body: window.conceptLabMlCurriculum.bodies['regularization'] },
    ...window.conceptLabAdvancedCurriculum.catalog
].map(item => ({ ...item, type: 'lesson' }));

const blogs = window.conceptLabBlogs.map(item => ({ ...item, type: 'blog', level: 'Introductory' }));
const items = [...blogs, ...technicalLessons];
const itemById = new Map(items.map(item => [item.id, item]));
const saved = readSet('conceptlab.saved');
const completed = readSet('conceptlab.completed');

function readSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); }
    catch { return new Set(); }
}
function saveState() {
    try {
        localStorage.setItem('conceptlab.saved', JSON.stringify([...saved]));
        localStorage.setItem('conceptlab.completed', JSON.stringify([...completed]));
    } catch { /* Storage can be unavailable in private browsing. */ }
}
const byId = id => document.getElementById(id);
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

const aiModules = [
    { title: 'Module 1 — Mathematical Foundations', desc: 'Linear algebra, probability, calculus, and optimization.', ids: ['linear-algebra-ml', 'probability-statistics', 'calculus-gradients', 'mathematical-optimization'] },
    { title: 'Module 2 — Machine Learning Fundamentals', desc: 'Learning paradigms, data, regression, generalization, and evaluation.', ids: ['learning-paradigms', 'data-preprocessing', 'linear-regression', 'logistic-regression', 'regularization', 'bias-variance', 'model-evaluation'] },
    ...window.conceptLabAdvancedCurriculum.modules.map((module, index) => ({
        title: module.title, desc: module.desc,
        ids: index === 1 ? ['neural-networks', 'cnn', 'lstm', ...module.ids] : module.ids
    }))
];
const paths = [
    { key: 'ai-ml-foundations', title: 'AI & Machine Learning Foundations', desc: 'A guided route from mathematical foundations through classical ML, deep learning, generative AI, and LLM systems.', icon: 'Σ', modules: aiModules, ids: aiModules.flatMap(module => module.ids) },
    { key: 'problem-solving-dsa', title: 'Problem Solving with DSA', desc: 'Build algorithmic thinking with efficient search and reusable problem-solving patterns.', icon: '[ ]', modules: [{ title: 'Core patterns', desc: 'Search and window-based scans.', ids: ['binary-search', 'sliding-window'] }], ids: ['binary-search', 'sliding-window'] },
    { key: 'full-stack-foundations', title: 'Full-stack Foundations', desc: 'Connect browser behavior, APIs, concurrency, and reliable relational data.', icon: '</>', modules: [{ title: 'Web and data foundations', desc: 'Core concepts for building interactive applications.', ids: ['closures', 'rest', 'processes', 'normalization'] }], ids: ['closures', 'rest', 'processes', 'normalization'] }
];
const relatedArticleIds = {
    'neural-networks': ['linear-algebra-ml', 'calculus-gradients', 'mathematical-optimization'],
    'binary-search': ['sliding-window'], closures: ['rest'], cnn: ['neural-networks', 'linear-algebra-ml', 'lstm'],
    'sliding-window': ['binary-search'], rest: ['closures', 'normalization'], lstm: ['neural-networks', 'calculus-gradients', 'mathematical-optimization'],
    processes: ['rest'], normalization: ['rest'], 'linear-algebra-ml': ['neural-networks', 'calculus-gradients', 'linear-regression'],
    'probability-statistics': ['logistic-regression', 'model-evaluation', 'bias-variance'], 'calculus-gradients': ['mathematical-optimization', 'neural-networks', 'linear-algebra-ml'],
    'mathematical-optimization': ['calculus-gradients', 'regularization', 'neural-networks'], 'learning-paradigms': ['data-preprocessing', 'model-evaluation', 'logistic-regression'],
    'data-preprocessing': ['model-evaluation', 'linear-regression', 'probability-statistics'], 'linear-regression': ['linear-algebra-ml', 'probability-statistics', 'regularization'],
    'logistic-regression': ['linear-regression', 'probability-statistics', 'model-evaluation'], 'bias-variance': ['regularization', 'model-evaluation', 'linear-regression'],
    'model-evaluation': ['probability-statistics', 'bias-variance', 'data-preprocessing'], regularization: ['mathematical-optimization', 'linear-regression', 'bias-variance']
};

function htmlForBlog(item) {
    const sections = item.sections.map(([title, body]) => `<section class="blog-section"><h2>${title}</h2>${body}</section>`).join('');
    const lessons = item.relatedLessons.map(id => itemById.get(id)).filter(Boolean);
    const resources = item.refs.map(([title, url, note]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a><p>${note}</p></li>`).join('');
    return `<div class="blog-reading">
        <figure class="blog-reading-art"><img src="${item.cover}" alt="${escapeHTML(item.coverAlt)}"><figcaption>${escapeHTML(item.coverAlt)}.</figcaption></figure>
        <p class="blog-lede">${item.intro}</p>
        ${sections}
        <section class="go-deeper"><div class="eyebrow dark">OPTIONAL NEXT STEP</div><h2>Go deeper into this concept</h2><p>Continue with a detailed lesson when you want the mathematics, worked examples, and interactive practice.</p><div class="go-deeper-links">${lessons.map(lesson => `<button type="button" class="related-concept-link" data-open="${lesson.id}">${lesson.title}<span aria-hidden="true">↗</span></button>`).join('')}</div></section>
        <section class="blog-references"><h2>References and further reading</h2><ol>${resources}</ol></section>
    </div>`;
}

function cardArt(item, variant = '') {
    const relevantBlog = item.type === 'blog' ? item : blogForLesson(item);
    if (relevantBlog) return `<img src="${relevantBlog.cover}" alt="${escapeHTML(relevantBlog.coverAlt)}" loading="lazy">`;
    return `<span class="art-symbol ${escapeHTML(item.style || 'systems')}" aria-hidden="true">${item.symbol || '↗'}</span>`;
}
function blogForLesson(lesson) {
    if (lesson.id === 'cnn') return blogs.find(item => item.id === 'blog-ai-sees-images');
    if (lesson.id === 'ai-agents') return blogs.find(item => item.id === 'blog-ai-agents');
    if (lesson.id === 'activation-functions') return blogs.find(item => item.id === 'blog-activation-functions');
    if (['tokenization', 'word-embeddings', 'transformers-self-attention', 'llm-architecture-training', 'rag'].includes(lesson.id)) return blogs.find(item => item.id === 'blog-chatgpt-language');
    if (['activation-functions', 'loss-functions', 'backpropagation', 'optimizers', 'rnn', 'gru', 'batchnorm-dropout'].includes(lesson.id)) return blogs.find(item => item.id === 'blog-training-ai-model');
    if (['linear-algebra-ml', 'probability-statistics', 'calculus-gradients', 'mathematical-optimization'].includes(lesson.id)) return blogs.find(item => item.id === 'blog-math-behind-ai');
    if (['knn', 'word-embeddings'].includes(lesson.id)) return blogs.find(item => item.id === 'blog-recommendation-systems');
    if (['data-preprocessing', 'bias-variance', 'regularization', 'model-evaluation'].includes(lesson.id)) return blogs.find(item => item.id === 'blog-model-mistakes');
    if (lesson.topic === 'AI & Machine Learning') return blogs.find(item => item.id === 'blog-how-machines-learn');
    return null;
}
function renderCard(item, className = '') {
    const complete = item.type === 'lesson' && completed.has(item.id);
    const bookmarked = saved.has(item.id);
    const dateText = item.published ? `<time datetime="${item.published}">${new Date(`${item.published}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time>` : escapeHTML(item.level || 'Lesson');
    return `<article class="story-card ${item.type === 'blog' ? 'blog-card' : 'lesson-card'} ${className}">
        <button class="story-cover" type="button" data-open="${item.id}" aria-label="Read ${escapeHTML(item.title)}">${cardArt(item)}</button>
        <div class="story-card-body"><div class="story-meta"><span>${escapeHTML(item.topic)}</span><span>${dateText}</span></div>
            <div class="story-type">${item.type === 'blog' ? 'BLOG' : 'TECHNICAL LESSON'}${complete ? ' · COMPLETED' : ''}</div>
            <h3><button type="button" data-open="${item.id}">${escapeHTML(item.title)}</button></h3>
            <p>${escapeHTML(item.summary || item.desc)}</p>
            <div class="story-card-foot"><span>${item.readTime || item.time} min read</span><button class="save-button ${bookmarked ? 'is-saved' : ''}" type="button" data-save="${item.id}" aria-label="${bookmarked ? 'Remove from saved' : 'Save for later'}" aria-pressed="${bookmarked}">${bookmarked ? '★' : '☆'}</button></div>
        </div>
    </article>`;
}

function renderHome() {
    const featured = blogs.find(item => item.id === 'blog-how-machines-learn');
    byId('featuredStory').innerHTML = `<article class="featured-story"><button class="featured-image" type="button" data-open="${featured.id}"><img src="${featured.cover}" alt="${escapeHTML(featured.coverAlt)}"></button><div class="featured-copy"><div class="story-type">FEATURED BLOG · ${featured.readTime} MIN READ</div><h3><button type="button" data-open="${featured.id}">${featured.title}</button></h3><p>${featured.summary}</p><button class="inline-arrow" type="button" data-open="${featured.id}">Read the story <span aria-hidden="true">↗</span></button></div></article>`;
    const discoverIds = ['blog-chatgpt-language', 'blog-ai-sees-images', 'blog-model-mistakes', 'blog-recommendation-systems'];
    byId('discoverStories').innerHTML = discoverIds.map(id => renderCard(itemById.get(id))).join('');
    byId('recentStories').innerHTML = [...blogs].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 4).map(item => `<article class="recent-row"><time datetime="${item.published}">${new Date(`${item.published}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time><span class="recent-topic">${escapeHTML(item.topic)}</span><button type="button" data-open="${item.id}">${item.title}</button><span class="recent-time">${item.readTime} min</span></article>`).join('');
    const topics = [...new Set(blogs.map(item => item.topic))];
    byId('homeTopics').innerHTML = topics.map(topic => `<a href="#explore?topic=${encodeURIComponent(topic)}">${escapeHTML(topic)} <span aria-hidden="true">↗</span></a>`).join('');
}

const topicNames = [...new Set(items.map(item => item.topic))].sort((a, b) => a.localeCompare(b));
function populateTopicFilter() {
    byId('topicFilter').innerHTML = '<option value="all">All topics</option>' + topicNames.map(topic => `<option value="${escapeHTML(topic)}">${escapeHTML(topic)}</option>`).join('');
}
function updateExploreUrl(key, value) {
    const route = parseRoute();
    const params = new URLSearchParams(route.query || '');
    if (!value || value === 'all') params.delete(key); else params.set(key, value);
    const query = params.toString();
    history.replaceState(history.state, '', `#explore${query ? `?${query}` : ''}`);
    currentRoute = parseRoute();
    renderExplore();
}
function renderExplore() {
    const route = currentRoute?.page === 'explore' ? currentRoute : parseRoute();
    const params = new URLSearchParams(route.query || '');
    const format = params.get('format') || 'all';
    const topic = params.get('topic') || 'all';
    const search = params.get('q') || '';
    byId('search').value = search;
    byId('topicFilter').value = topicNames.includes(topic) ? topic : 'all';
    document.querySelectorAll('[data-format]').forEach(button => {
        const active = button.dataset.format === format;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
    });
    const query = search.trim().toLowerCase();
    const result = items.filter(item => (format === 'all' || item.type === format) && (topic === 'all' || item.topic === topic) && (!query || `${item.title} ${item.summary || item.desc} ${item.topic}`.toLowerCase().includes(query)));
    byId('resultCount').textContent = `${result.length} ${result.length === 1 ? 'result' : 'results'}`;
    byId('clearFilters').hidden = format === 'all' && topic === 'all' && !search;
    byId('exploreCards').innerHTML = result.map(item => renderCard(item)).join('');
    byId('empty').hidden = result.length > 0;
}

function pathProgress(path) { return path.ids.filter(id => completed.has(id)).length; }
function renderPathOverview() {
    byId('pathOverview').innerHTML = paths.map(path => {
        const done = pathProgress(path);
        const modules = path.modules.length;
        return `<article class="course-card"><div class="course-card-top"><span class="course-icon" aria-hidden="true">${escapeHTML(path.icon)}</span><span class="course-counts">${modules} ${modules === 1 ? 'module' : 'modules'} · ${path.ids.length} lessons</span></div><h2>${escapeHTML(path.title)}</h2><p>${escapeHTML(path.desc)}</p><div class="course-progress-line"><span>${done} of ${path.ids.length} lessons complete</span><span>${path.ids.length ? Math.round(done / path.ids.length * 100) : 0}%</span></div><div class="progress" role="progressbar" aria-label="${escapeHTML(path.title)} progress" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="${path.ids.length}"><div style="width:${path.ids.length ? done / path.ids.length * 100 : 0}%"></div></div><button class="primary course-open" type="button" data-course="${path.key}">${done ? 'Continue learning' : 'View course'}</button></article>`;
    }).join('');
}
function renderCourse(pathKey) {
    const path = paths.find(item => item.key === pathKey);
    const overview = byId('pathOverview');
    const detail = byId('courseDetail');
    if (!path) { overview.hidden = false; detail.hidden = true; return; }
    overview.hidden = true;
    detail.hidden = false;
    const done = pathProgress(path);
    detail.innerHTML = `<button type="button" class="back-link" data-course-back>← All learning paths</button><div class="course-detail-heading"><div><div class="eyebrow dark">COURSE · ${path.modules.length} MODULES · ${path.ids.length} LESSONS</div><h2>${escapeHTML(path.title)}</h2><p>${escapeHTML(path.desc)}</p></div><div class="course-detail-progress"><strong>${done} / ${path.ids.length}</strong><span>lessons complete</span></div></div><div class="course-start-row"><div class="progress" role="progressbar" aria-label="Course progress" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="${path.ids.length}"><div style="width:${path.ids.length ? done / path.ids.length * 100 : 0}%"></div></div><button class="primary" type="button" data-start-path="${path.key}">${done ? 'Continue course' : 'Start course'}</button></div><div class="curriculum-list">${path.modules.map((module, index) => {
        const moduleDone = module.ids.filter(id => completed.has(id)).length;
        const lessons = module.ids.map(id => itemById.get(id)).filter(Boolean);
        return `<details class="curriculum-module"><summary><span class="module-number">${String(index + 1).padStart(2, '0')}</span><span class="module-name"><strong>${escapeHTML(module.title.replace(/^Module \d+ — /, ''))}</strong><small>${escapeHTML(module.desc)}</small></span><span class="module-progress">${moduleDone} / ${lessons.length}</span></summary><ol>${lessons.map(lesson => `<li><button class="module-lesson" type="button" data-open="${lesson.id}" data-course-origin="${path.key}">${completed.has(lesson.id) ? '✓ ' : ''}${escapeHTML(lesson.title)}</button><small>${lesson.time} min · ${lesson.level}</small></li>`).join('')}</ol></details>`;
    }).join('')}</div>`;
}

function renderSaved() {
    const savedBlogs = blogs.filter(item => saved.has(item.id));
    const savedLessons = technicalLessons.filter(item => saved.has(item.id));
    updateSavedCount();
    byId('savedBlogsCount').textContent = `${savedBlogs.length} saved`;
    byId('savedLessonsCount').textContent = `${savedLessons.length} saved`;
    byId('savedBlogs').innerHTML = savedBlogs.map(item => renderCard(item)).join('');
    byId('savedLessons').innerHTML = savedLessons.map(item => renderCard(item)).join('');
    byId('savedBlogsEmpty').hidden = savedBlogs.length > 0;
    byId('savedLessonsEmpty').hidden = savedLessons.length > 0;
}
function updateSavedCount() {
    byId('savedCount').textContent = String(saved.size);
    byId('mobileSavedCount').textContent = String(saved.size);
}

function improveArticleStructure(root, id) {
    root.querySelectorAll('h2').forEach(heading => {
        if (!/prerequisites?/i.test(heading.textContent)) return;
        const paragraph = heading.nextElementSibling;
        if (!paragraph || paragraph.tagName !== 'P') return;
        const items = paragraph.innerHTML.split(/(?<=\.)\s+(?=[A-Z0-9(])|(?<=;)\s+(?=[A-Z0-9(])/).map(item => item.trim()).filter(Boolean);
        if (!items.length) return;
        const list = document.createElement('ul');
        list.className = 'article-prerequisites';
        items.forEach(item => { const entry = document.createElement('li'); entry.innerHTML = item; list.append(entry); });
        paragraph.replaceWith(list);
    });
    root.querySelectorAll('h2').forEach(heading => {
        if (!/applications?|limitations?|misconceptions?|key takeaways/i.test(heading.textContent)) return;
        let sibling = heading.nextElementSibling;
        while (sibling && !/^H[1-6]$/.test(sibling.tagName)) {
            const next = sibling.nextElementSibling;
            if (sibling.tagName === 'P' && !sibling.classList.contains('nn-live-result')) {
                const pieces = sibling.innerHTML.split(/(?<=[.!?])\s+(?=[A-Z0-9(])|(?<=;)\s+(?=[A-Z0-9(])/).map(item => item.trim()).filter(Boolean);
                if (pieces.length > 1) {
                    const list = document.createElement('ul'); list.className = 'article-summary-list';
                    pieces.forEach(item => { const entry = document.createElement('li'); entry.innerHTML = item; list.append(entry); });
                    sibling.replaceWith(list);
                }
            }
            sibling = next;
        }
    });
    const related = (relatedArticleIds[id] || []).map(relatedId => itemById.get(relatedId)).filter(Boolean);
    if (related.length) {
        const section = document.createElement('section');
        section.className = 'article-related';
        section.innerHTML = '<h2>Related technical lessons</h2><ul>' + related.map(item => `<li><button class="related-concept-link" type="button" data-open="${item.id}">${escapeHTML(item.title)}</button></li>`).join('') + '</ul>';
        root.append(section);
    }
    const relatedBlogs = blogs.filter(blog => blog.relatedLessons.includes(id));
    if (relatedBlogs.length) {
        const section = document.createElement('section');
        section.className = 'related-blogs';
        section.innerHTML = `<div class="eyebrow dark">START WITH THE BIG PICTURE</div><h2>Related introductory reads</h2><div class="related-blog-links">${relatedBlogs.map(blog => `<button type="button" class="related-concept-link" data-open="${blog.id}">${escapeHTML(blog.title)} <span aria-hidden="true">↗</span></button>`).join('')}</div>`;
        root.append(section);
    }
}

let currentRoute = null;
let currentItem = null;
let appOpenedReader = false;
let currentCourseKey = null;
function decodeHash() {
    return location.hash.slice(1);
}
function parseRoute(hash = decodeHash()) {
    let value = hash || 'home';
    if (value === 'library') value = 'explore';
    if (value === 'roadmaps') value = 'learning-paths';
    const split = value.indexOf('?');
    let pathname = split >= 0 ? value.slice(0, split) : value;
    const query = split >= 0 ? value.slice(split + 1) : '';
    try { pathname = decodeURIComponent(pathname); } catch { /* Keep a malformed fragment routable as text. */ }
    if (pathname.startsWith('article/')) {
        const id = pathname.slice('article/'.length);
        const params = new URLSearchParams(query);
        return { page: 'article', id, from: params.get('from') || 'home', full: value, query };
    }
    if (pathname.startsWith('learning-paths/')) return { page: 'learning-paths', courseKey: pathname.slice('learning-paths/'.length), full: value, query };
    if (pathname === 'home' || pathname === 'explore' || pathname === 'learning-paths' || pathname === 'saved') return { page: pathname, full: value, query };
    if (itemById.has(pathname)) return { page: 'article', id: pathname, from: 'home', full: `article/${pathname}?from=home`, query: `from=home` };
    return { page: 'home', full: 'home', query: '' };
}
function setVisiblePage(page) {
    document.querySelectorAll('[data-page]').forEach(section => { section.hidden = section.dataset.page !== page; });
    document.querySelectorAll('.navlink').forEach(link => {
        const routePage = link.getAttribute('href').slice(1).split('?')[0];
        const active = routePage === page || (page === 'article' && link.hash.slice(1) === currentRoute?.from);
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
}
function mountTechnicalLesson(item, article) {
    article.innerHTML = `<div class="reading-meta"><span class="reading-format">TECHNICAL LESSON</span>${escapeHTML(item.topic)} · ${item.time} min · ${item.level}</div><h1 id="reader-title">${escapeHTML(item.title)}</h1><p class="reader-summary">${escapeHTML(item.desc)}</p>${item.body}`;
    improveArticleStructure(article, item.id);
    if (item.id === 'neural-networks') window.conceptLabNeuralNetwork.mount(article);
    else if (window.conceptLabLearningArticles.bodies[item.id]) window.conceptLabLearningArticles.mount(item.id, article);
    else if (window.conceptLabMlCurriculum.bodies[item.id]) window.conceptLabMlCurriculum.mount(item.id, article);
    else window.conceptLabAdvancedCurriculum.mount(item.id, article);
}
function mountBlog(item, article) {
    article.innerHTML = `<div class="reading-meta"><span class="reading-format">INTRODUCTORY BLOG</span>${escapeHTML(item.topic)} · ${item.readTime} min read</div><h1 id="reader-title">${escapeHTML(item.title)}</h1>${htmlForBlog(item)}`;
}
function syncReaderControls() {
    if (!currentItem) return;
    const lesson = currentItem.type === 'lesson';
    byId('readerSave').textContent = saved.has(currentItem.id) ? '★ Saved' : '☆ Save for later';
    byId('readerSave').setAttribute('aria-pressed', String(saved.has(currentItem.id)));
    byId('completeBtn').hidden = !lesson;
    byId('completeBtn').textContent = completed.has(currentItem.id) ? '✓ Completed — undo' : 'Mark lesson complete';
    byId('nextBtn').hidden = !lesson;
    byId('readerBottom').hidden = !lesson;
    if (lesson) {
        const courseKey = currentRoute?.from?.startsWith('learning-paths/') ? currentRoute.from.slice('learning-paths/'.length) : null;
        const path = paths.find(item => item.key === courseKey);
        const sequence = path ? path.ids : technicalLessons.map(item => item.id);
        const nextIndex = sequence.indexOf(currentItem.id) + 1;
        byId('nextBtn').disabled = nextIndex >= sequence.length;
        byId('nextBtn').textContent = path ? 'Next lesson in course' : 'Next technical lesson';
    }
}
function openReader(item, fromRoute) {
    if (!item) return;
    currentItem = item;
    currentCourseKey = fromRoute.startsWith('learning-paths/') ? fromRoute.slice('learning-paths/'.length) : null;
    const article = byId('article');
    if (item.type === 'blog') mountBlog(item, article); else mountTechnicalLesson(item, article);
    if (window.conceptLabMath) window.conceptLabMath.render(article);
    syncReaderControls();
    if (!byId('reader').open) byId('reader').showModal();
    byId('reader').scrollTop = 0;
}
function navigateToItem(item, origin = currentRoute?.full || 'home') {
    if (!item) return;
    appOpenedReader = true;
    const hash = `#article/${encodeURIComponent(item.id)}?from=${encodeURIComponent(origin)}`;
    if (location.hash === hash) { currentRoute = parseRoute(); openReader(item, origin); } else location.hash = hash;
}
function closeReader() {
    if (appOpenedReader && currentRoute?.page === 'article') { appOpenedReader = false; history.back(); return; }
    location.hash = `#${currentRoute?.from || 'home'}`;
}
function renderRoute() {
    currentRoute = parseRoute();
    const route = currentRoute;
    const baseRoute = route.page === 'article' ? parseRoute(route.from) : route;
    const page = baseRoute.page;
    setVisiblePage(page);
    if (page === 'home') renderHome();
    if (page === 'explore') renderExplore();
    if (page === 'learning-paths') {
        renderPathOverview();
        renderCourse(baseRoute.courseKey);
    }
    if (page === 'saved') renderSaved();
    if (route.page === 'article') {
        const item = itemById.get(route.id);
        if (item) openReader(item, route.from);
        else { byId('reader').close(); location.hash = `#${route.from || 'home'}`; }
    } else if (byId('reader').open) {
        byId('reader').close();
        currentItem = null;
        appOpenedReader = false;
    }
    document.title = route.page === 'article' && itemById.has(route.id) ? `${itemById.get(route.id).title} — Concept Lab` : 'Concept Lab — Understand the technology shaping our world';
}

function initialize() {
    populateTopicFilter();
    updateSavedCount();
    renderHome();
    renderPathOverview();
    renderRoute();
    window.addEventListener('hashchange', renderRoute);
    byId('search').addEventListener('input', event => updateExploreUrl('q', event.target.value));
    byId('topicFilter').addEventListener('change', event => updateExploreUrl('topic', event.target.value));
    document.addEventListener('click', event => {
        const target = event.target.closest('button, a');
        if (!target) return;
        if (target.dataset.open) { event.preventDefault(); navigateToItem(itemById.get(target.dataset.open)); return; }
        if (target.dataset.save) {
            const id = target.dataset.save;
            saved.has(id) ? saved.delete(id) : saved.add(id);
            saveState();
            updateSavedCount();
            renderRoute();
            return;
        }
        if (target.dataset.format) { updateExploreUrl('format', target.dataset.format); return; }
        if (target.dataset.course) { location.hash = `#learning-paths/${target.dataset.course}`; return; }
        if (target.hasAttribute('data-course-back')) { location.hash = '#learning-paths'; return; }
        if (target.dataset.startPath) {
            const path = paths.find(item => item.key === target.dataset.startPath);
            const next = path?.ids.map(id => itemById.get(id)).find(item => item && !completed.has(item.id)) || itemById.get(path?.ids[0]);
            navigateToItem(next, currentRoute.full);
            return;
        }
        if (target.dataset.relatedOpen) { navigateToItem(itemById.get(target.dataset.relatedOpen)); return; }
    });
    byId('clearFilters').addEventListener('click', () => {
        history.replaceState(history.state, '', '#explore'); currentRoute = parseRoute(); renderExplore();
    });
    byId('readerSave').addEventListener('click', () => {
        if (!currentItem) return;
        saved.has(currentItem.id) ? saved.delete(currentItem.id) : saved.add(currentItem.id);
        saveState(); syncReaderControls(); renderSaved();
    });
    byId('completeBtn').addEventListener('click', () => {
        if (!currentItem || currentItem.type !== 'lesson') return;
        completed.has(currentItem.id) ? completed.delete(currentItem.id) : completed.add(currentItem.id);
        saveState(); syncReaderControls();
        renderPathOverview();
        if (currentRoute.from.startsWith('learning-paths/')) renderCourse(currentRoute.from.slice('learning-paths/'.length));
    });
    byId('nextBtn').addEventListener('click', () => {
        if (!currentItem) return;
        const path = paths.find(item => item.key === currentCourseKey);
        const sequence = path ? path.ids : technicalLessons.map(item => item.id);
        const next = itemById.get(sequence[sequence.indexOf(currentItem.id) + 1]);
        navigateToItem(next, currentRoute.from);
    });
    byId('closeReader').addEventListener('click', closeReader);
    byId('reader').addEventListener('cancel', event => { event.preventDefault(); closeReader(); });
    byId('mobileSaved').addEventListener('click', () => { location.hash = '#saved'; });
    document.addEventListener('keydown', event => {
        if (event.key === '/' && !byId('reader').open && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
            event.preventDefault(); location.hash = '#explore'; setTimeout(() => byId('search').focus(), 0);
        }
    });
}

initialize();
