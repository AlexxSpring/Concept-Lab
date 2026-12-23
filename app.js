const articles = [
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
    ...window.conceptLabAdvancedCurriculum.catalog,
];
const aiModules = [
    { title: 'Module 1 — Mathematical Foundations', desc: 'Linear algebra, probability, calculus, and optimization.', ids: ['linear-algebra-ml', 'probability-statistics', 'calculus-gradients', 'mathematical-optimization'] },
    { title: 'Module 2 — Machine Learning Fundamentals', desc: 'Learning paradigms, data, regression, generalization, and evaluation.', ids: ['learning-paradigms', 'data-preprocessing', 'linear-regression', 'logistic-regression', 'regularization', 'bias-variance', 'model-evaluation'] },
    ...window.conceptLabAdvancedCurriculum.modules.map((module, index) => ({
        title: module.title, desc: module.desc,
        ids: index === 1 ? ['neural-networks', 'cnn', 'lstm', ...module.ids] : module.ids
    }))
];
const paths = [
    { title: 'AI & ML Foundations', icon: 'Σ', desc: 'A six-module route from mathematical foundations through classical ML, deep learning, generative AI, and LLM systems.', ids: [...aiModules.flatMap(module => module.ids)], modules: aiModules },
    { title: 'Problem Solving with DSA', icon: '[ ]', desc: 'Master essential patterns for coding interviews and algorithmic thinking.', ids: ['binary-search', 'sliding-window'] },
    { title: 'Full-stack Foundations', icon: '</>', desc: 'Connect browser logic, backend APIs, and relational databases.', ids: ['closures', 'rest', 'normalization'] }
];
const $ = id => document.getElementById(id);
function getSet(key) { try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')) } catch { return new Set() } }
let saved = getSet('conceptlab.saved'), completed = getSet('conceptlab.completed'), topic = 'All topics', savedOnly = false, showAllArticles = false, current = null;
function persist() { try { localStorage.setItem('conceptlab.saved', JSON.stringify([...saved])); localStorage.setItem('conceptlab.completed', JSON.stringify([...completed])) } catch { } }
function toggleSaved(id) { saved.has(id) ? saved.delete(id) : saved.add(id); persist(); render(); if (current) syncReader() }
const filters = ['All topics', ...new Set(articles.map(a => a.topic))];
function render() {
    const q = $('search').value.toLowerCase().trim(); $('filters').innerHTML = filters.map(t => '<button class="filter ' + (t === topic ? 'active' : '') + '" aria-pressed="' + (t === topic) + '" data-topic="' + t + '">' + t + '</button>').join('');
    const matching = articles.filter(a => (topic === 'All topics' || a.topic === topic) && (!savedOnly || saved.has(a.id)) && ([a.title, a.desc, a.topic, a.level].join(' ').toLowerCase().includes(q)));
    $('resultCount').textContent = matching.length + ' ' + (matching.length === 1 ? 'article' : 'articles') + (savedOnly ? ' saved' : ''); $('resetSaved').hidden = !savedOnly; $('savedCount').textContent = saved.size; $('savedBtn').setAttribute('aria-pressed', String(savedOnly)); $('empty').hidden = matching.length > 0;
    const showAll = showAllArticles || savedOnly || topic !== 'All topics' || q.length > 0;
    const visible = showAll ? matching : matching.slice(0, 9);
    $('cards').innerHTML = visible.map(a => '<article class="article-card"><div class="art ' + a.style + '"><div class="bubble"></div><div class="bubble"></div><div class="bubble"></div><span class="symbol">' + a.symbol + '</span></div><div class="card-body"><div class="card-meta"><span>' + a.topic + '</span><span>' + a.time + ' min read</span></div><button class="card-title" data-open="' + a.id + '">' + a.title + '</button><p class="card-desc">' + a.desc + '</p><div class="card-foot"><span>' + (completed.has(a.id) ? '✓ Completed' : a.level) + '</span><button class="read" data-open="' + a.id + '">Read article</button><button class="save" data-save="' + a.id + '" aria-label="' + (saved.has(a.id) ? 'Remove bookmark' : 'Bookmark article') + '" aria-pressed="' + saved.has(a.id) + '">' + (saved.has(a.id) ? '★' : '☆') + '</button></div></div></article>').join('');
    $('libraryMore').innerHTML = !showAll && matching.length > visible.length ? '<button type="button" class="outline" data-show-articles>Show all ' + matching.length + ' articles</button>' : showAll && matching.length > 9 && topic === 'All topics' && !savedOnly && !q ? '<button type="button" class="outline" data-show-articles>Show fewer articles</button>' : '';
    $('paths').innerHTML = paths.map((p, i) => {
        const n = p.ids.filter(id => completed.has(id)).length;
        const modules = p.modules ? '<div class="curriculum-modules">' + p.modules.map(module => {
            const done = module.ids.filter(id => completed.has(id)).length;
            return '<details class="curriculum-module"><summary><strong>' + module.title + '</strong><span>' + done + ' / ' + module.ids.length + ' complete</span></summary><p>' + module.desc + '</p><div class="progress" role="progressbar" aria-label="' + module.title + ' progress" aria-valuenow="' + done + '" aria-valuemin="0" aria-valuemax="' + module.ids.length + '"><div style="width:' + done / module.ids.length * 100 + '%"></div></div><ol>' + module.ids.map(id => { const lesson = articles.find(article => article.id === id); return '<li><button type="button" class="module-lesson" data-open="' + id + '" data-sequence="' + i + '">' + (completed.has(id) ? '✓ ' : '') + lesson.title + '</button><small>' + lesson.time + ' min · ' + lesson.level + '</small></li>' }).join('') + '</ol></details>';
        }).join('') + '</div>' : '';
        const related = p.relatedIds ? '<details class="curriculum-related"><summary>Existing deep-learning lessons (' + p.relatedIds.filter(id => completed.has(id)).length + ' / ' + p.relatedIds.length + ' complete)</summary><ul>' + p.relatedIds.map(id => { const lesson = articles.find(article => article.id === id); return '<li><button type="button" class="module-lesson" data-open="' + id + '" data-sequence="' + i + '">' + lesson.title + '</button></li>' }).join('') + '</ul></details>' : '';
        return '<div class="path-card"><div class="path-icon">' + p.icon.replace(/</g, '&lt;') + '</div><h3>' + p.title + '</h3><p>' + p.desc + '</p><div class="progress" role="progressbar" aria-label="' + p.title + ' core curriculum progress" aria-valuenow="' + n + '" aria-valuemin="0" aria-valuemax="' + p.ids.length + '"><div style="width:' + n / p.ids.length * 100 + '%"></div></div><small>' + n + ' of ' + p.ids.length + ' core lessons completed</small><button class="outline" data-path="' + i + '">' + (n === p.ids.length ? 'Review path' : n ? 'Continue path' : 'Start path') + '</button>' + modules + related + '</div>';
    }).join('')
}
const relatedArticleIds = {
    'neural-networks': ['linear-algebra-ml', 'calculus-gradients', 'mathematical-optimization'],
    'binary-search': ['sliding-window'],
    closures: ['rest'],
    cnn: ['neural-networks', 'linear-algebra-ml', 'lstm'],
    'sliding-window': ['binary-search'],
    rest: ['closures', 'normalization'],
    lstm: ['neural-networks', 'calculus-gradients', 'mathematical-optimization'],
    processes: ['rest'],
    normalization: ['rest'],
    'linear-algebra-ml': ['neural-networks', 'calculus-gradients', 'linear-regression'],
    'probability-statistics': ['logistic-regression', 'model-evaluation', 'bias-variance'],
    'calculus-gradients': ['mathematical-optimization', 'neural-networks', 'linear-algebra-ml'],
    'mathematical-optimization': ['calculus-gradients', 'regularization', 'neural-networks'],
    'learning-paradigms': ['data-preprocessing', 'model-evaluation', 'logistic-regression'],
    'data-preprocessing': ['model-evaluation', 'linear-regression', 'probability-statistics'],
    'linear-regression': ['linear-algebra-ml', 'probability-statistics', 'regularization'],
    'logistic-regression': ['linear-regression', 'probability-statistics', 'model-evaluation'],
    'bias-variance': ['regularization', 'model-evaluation', 'linear-regression'],
    'model-evaluation': ['probability-statistics', 'bias-variance', 'data-preprocessing'],
    regularization: ['mathematical-optimization', 'linear-regression', 'bias-variance']
};
function improveArticleStructure(root, id) {
    root.querySelectorAll('h2').forEach(heading => {
        if (!/prerequisites?/i.test(heading.textContent)) return;
        const paragraph = heading.nextElementSibling;
        if (!paragraph || paragraph.tagName !== 'P') return;
        const items = paragraph.innerHTML.split(/(?<=\.)\s+(?=[A-Z0-9(])|(?<=;)\s+(?=[A-Z0-9(])/).map(item => item.trim()).filter(Boolean);
        if (!items.length) return;
        const list = document.createElement('ul');
        list.className = 'article-prerequisites';
        items.forEach(item => {
            const entry = document.createElement('li');
            entry.innerHTML = item;
            list.append(entry);
        });
        paragraph.replaceWith(list);
    });
    root.querySelectorAll('h2').forEach(heading => {
        if (!/applications?|limitations?|misconceptions?|key takeaways/i.test(heading.textContent)) return;
        let sibling = heading.nextElementSibling;
        while (sibling && !/^H[1-6]$/.test(sibling.tagName)) {
            const next = sibling.nextElementSibling;
            if (sibling.tagName === 'P' && !sibling.classList.contains('nn-live-result')) {
                const items = sibling.innerHTML.split(/(?<=[.!?])\s+(?=[A-Z0-9(])|(?<=;)\s+(?=[A-Z0-9(])/).map(item => item.trim()).filter(Boolean);
                if (items.length > 1) {
                    const list = document.createElement('ul');
                    list.className = 'article-summary-list';
                    items.forEach(item => {
                        const entry = document.createElement('li');
                        entry.innerHTML = item;
                        list.append(entry);
                    });
                    sibling.replaceWith(list);
                }
            }
            sibling = next;
        }
    });
    const related = (relatedArticleIds[id] || []).map(relatedId => articles.find(item => item.id === relatedId)).filter(Boolean);
    if (!related.length) return;
    const section = document.createElement('section');
    section.className = 'article-related';
    section.setAttribute('aria-labelledby', 'related-concepts-title');
    section.innerHTML = '<h2 id="related-concepts-title">Related concepts</h2><ul>' + related.map(item => '<li><button class="related-concept-link" type="button" data-related-open="' + item.id + '">' + item.title + '</button></li>').join('') + '</ul>';
    root.append(section);
}
let activePath = null;
function openArticle(id, path = null) { current = articles.find(a => a.id === id); if (!current) return; activePath = path; $('article').innerHTML = '<div class="reading-meta">' + current.topic + ' · ' + current.time + ' min read · ' + current.level + '</div><h1 id="reader-title">' + current.title + '</h1><p>' + current.desc + '</p>' + current.body; improveArticleStructure($('article'), current.id); if (current.id === 'neural-networks') window.conceptLabNeuralNetwork.mount($('article')); else if (window.conceptLabLearningArticles.bodies[current.id]) window.conceptLabLearningArticles.mount(current.id, $('article')); else if (window.conceptLabMlCurriculum.bodies[current.id]) window.conceptLabMlCurriculum.mount(current.id, $('article')); else window.conceptLabAdvancedCurriculum.mount(current.id, $('article')); window.conceptLabMath.render($('article')); syncReader(); if (!$('reader').open) $('reader').showModal(); $('reader').scrollTop = 0 }
function syncReader() { if (!current) return; $('readerSave').textContent = saved.has(current.id) ? '★ Saved' : '☆ Save article'; $('readerSave').setAttribute('aria-pressed', String(saved.has(current.id))); $('completeBtn').textContent = completed.has(current.id) ? '✓ Completed — undo' : 'Mark as complete'; let seq = activePath === null ? articles.map(a => a.id) : paths[activePath].ids; $('nextBtn').disabled = seq.indexOf(current.id) >= seq.length - 1 }
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.topic) { topic = b.dataset.topic; showAllArticles = false; render() } if (b.dataset.save) toggleSaved(b.dataset.save); if (b.dataset.open) openArticle(b.dataset.open, b.dataset.sequence === undefined ? null : Number(b.dataset.sequence)); if (b.dataset.relatedOpen) { const relatedId = b.dataset.relatedOpen; const relatedPath = activePath !== null && paths[activePath].ids.includes(relatedId) ? activePath : null; openArticle(relatedId, relatedPath) } if (b.dataset.showArticles !== undefined) { showAllArticles = !showAllArticles; render() } if (b.dataset.path !== undefined) { let i = Number(b.dataset.path), p = paths[i]; openArticle(p.ids.find(id => !completed.has(id)) || p.ids[0], i) } })
$('search').addEventListener('input', render); $('savedBtn').onclick = () => { savedOnly = !savedOnly; topic = 'All topics'; $('search').value = ''; render(); location.hash = 'library' }; $('resetSaved').onclick = () => { savedOnly = false; render() }; $('closeReader').onclick = () => $('reader').close(); $('readerSave').onclick = () => toggleSaved(current.id); $('completeBtn').onclick = () => { completed.has(current.id) ? completed.delete(current.id) : completed.add(current.id); persist(); render(); syncReader() }; $('nextBtn').onclick = () => { const seq = activePath === null ? articles.map(a => a.id) : paths[activePath].ids; let id = seq[seq.indexOf(current.id) + 1]; if (id) openArticle(id, activePath) }; $('reader').addEventListener('click', e => { if (e.target === $('reader')) $('reader').close() }); document.addEventListener('keydown', e => { if (e.key === '/' && !$('reader').open && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); $('search').focus() } }); document.querySelectorAll('.navlink').forEach(a => a.addEventListener('click', () => { document.querySelectorAll('.navlink').forEach(n => n.classList.remove('active')); a.classList.add('active'); if (a.hash === '#library') { savedOnly = false; render() } })); render();
