(function () {
    const greek = {
        'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\epsilon', 'ζ': '\\zeta',
        'η': '\\eta', 'θ': '\\theta', 'ι': '\\iota', 'κ': '\\kappa', 'λ': '\\lambda', 'μ': '\\mu', 'ν': '\\nu',
        'ξ': '\\xi', 'π': '\\pi', 'ρ': '\\rho', 'σ': '\\sigma', 'τ': '\\tau', 'φ': '\\phi',
        'υ': '\\upsilon', 'χ': '\\chi', 'ψ': '\\psi', 'ω': '\\omega', 'Γ': '\\Gamma', 'Δ': '\\Delta',
        'Σ': '\\sum', 'Ω': '\\Omega'
    };
    const subscriptDigits = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
    const superscriptDigits = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };

    function texify(value) {
        return String(value)
            .replace(/⁷⁄₃/g, '\\frac{7}{3}')
            .replace(/½/g, '\\frac{1}{2}')
            .replace(/([A-Za-z])([₀₁₂₃₄₅₆₇₈₉]+)/g, (_, base, digits) => base + '_{' + [...digits].map(digit => subscriptDigits[digit]).join('') + '}')
            .replace(/([A-Za-z])([ᵢⱼ])/g, (_, base, subscript) => base + '_{' + (subscript === 'ᵢ' ? 'i' : 'j') + '}')
            .replace(/([A-Za-z])ᵀ/g, '$1^{T}')
            .replace(/([A-Za-z])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g, (_, base, powers) => base + '^{' + [...powers].map(power => superscriptDigits[power]).join('') + '}')
            .replace(/x̄/g, '\\bar{x}')
            .replace(/ȳ/g, '\\bar{y}')
            .replace(/ŷ/g, '\\hat{y}')
            .replace(/([A-Za-z])′/g, '$1^{\\prime}')
            .replace(/[αβγδεζηθικλμνξπρστυφχψωΓΔΣΩ]/g, symbol => greek[symbol])
            .replace(/∑/g, '\\sum ')
            .replace(/∏/g, '\\prod ')
            .replace(/∫/g, '\\int ')
            .replace(/ℝ/g, '\\mathbb{R}')
            .replace(/∞/g, '\\infty')
            .replace(/∂/g, '\\partial ')
            .replace(/∇/g, '\\nabla ')
            .replace(/∈/g, '\\in ')
            .replace(/∩/g, '\\cap ')
            .replace(/∪/g, '\\cup ')
            .replace(/∝/g, '\\propto ')
            .replace(/∼/g, '\\sim ')
            .replace(/÷/g, '\\div ')
            .replace(/⊙/g, '\\odot ')
            .replace(/×/g, '\\times ')
            .replace(/·/g, '\\cdot ')
            .replace(/→/g, '\\to ')
            .replace(/←/g, '\\leftarrow ')
            .replace(/≤/g, '\\le ')
            .replace(/≥/g, '\\ge ')
            .replace(/≈/g, '\\approx ')
            .replace(/−/g, '-')
            .replace(/⌊/g, '\\lfloor ')
            .replace(/⌋/g, '\\rfloor ')
            .replace(/√\(([^()]*)\)/g, '\\sqrt{$1}')
            .replace(/√([A-Za-z0-9]+)/g, '\\sqrt{$1}')
            .replace(/√/g, '\\sqrt ')
            .replace(/\bargmin\b/g, '\\operatorname*{arg\\,min}')
            .replace(/\bargmax\b/g, '\\operatorname*{arg\\,max}')
            .replace(/\bVar(?=\s*\()/g, '\\operatorname{Var}')
            .replace(/\bP(?=\s*\()/g, '\\Pr')
            .replace(/\bE(?=\s*\[)/g, '\\mathbb{E}')
            .replace(/\bO(?=\s*\()/g, '\\mathcal{O}')
            .replace(/\bMSE\b/g, '\\mathrm{MSE}')
            .replace(/\bRMSE\b/g, '\\mathrm{RMSE}')
            .replace(/\bReLU\b/g, '\\operatorname{ReLU}')
            .replace(/\btanh\b/g, '\\tanh ')
            .replace(/\blog\b/g, '\\log ')
            .replace(/\bln\b/g, '\\ln ')
            .replace(/\blim\b/g, '\\lim ')
            .replace(/\bsup\b/g, '\\sup ')
            .replace(/\binf\b/g, '\\inf ')
            .replace(/\bmax\b/g, '\\max ')
            .replace(/\bmin\b/g, '\\min ')
            .replace(/\bsigmoid\b/g, '\\operatorname{sigmoid}')
            .replace(/\bsoftmax\b/g, '\\operatorname{softmax}');
    }

    function insideCode(node) {
        return !!(node.parentElement && node.parentElement.closest('pre, code, textarea, script, style, svg, .katex'));
    }

    function convertEquationBlocks(root) {
        root.querySelectorAll('.nn-equation').forEach(equation => {
            if (equation.dataset.mathReady === 'true') return;
            let source = equation.innerHTML
                .replace(/<br\s*\/?\s*>/gi, ' \\\\ & ')
                .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, '_{$1}')
                .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, '^{$1}')
                .replace(/<\/?var\b[^>]*>/gi, '')
                .replace(/&nbsp;|&#160;/gi, ' \\quad ')
                .replace(/<[^>]*>/g, '');
            const decoder = document.createElement('div');
            decoder.innerHTML = source;
            source = texify(decoder.textContent.trim());
            equation.textContent = '\\[\\begin{aligned}& ' + source + '\\end{aligned}\\]';
            equation.dataset.mathReady = 'true';
            equation.classList.add('math-display');
        });
    }

    function convertVarElements(root) {
        [...root.querySelectorAll('var')].forEach(variable => {
            if (insideCode(variable)) return;
            let tex = texify(variable.textContent.trim());
            let next = variable.nextSibling;
            while (next && next.nodeType === Node.ELEMENT_NODE && /^(SUB|SUP)$/.test(next.tagName)) {
                const marker = next.tagName === 'SUB' ? '_' : '^';
                tex += marker + '{' + texify(next.textContent.trim()) + '}';
                const consumed = next;
                next = next.nextSibling;
                consumed.remove();
            }
            variable.replaceWith(document.createTextNode('\\(' + tex + '\\)'));
        });
    }

    function convertRemainingSubscripts(root) {
        [...root.querySelectorAll('sub, sup')].forEach(mark => {
            if (insideCode(mark) || mark.closest('.nn-equation')) return;
            const previous = mark.previousSibling;
            if (!previous || previous.nodeType !== Node.TEXT_NODE) return;
            const match = previous.nodeValue.match(/([A-Za-zΑ-Ωα-ωℝ∇∂Σ][A-Za-zΑ-Ωα-ω0-9ℝ∇∂Σ]*|ŷ)\s*$/u);
            if (!match) return;
            const token = match[1];
            const before = previous.nodeValue.slice(0, match.index);
            if (before) previous.nodeValue = before;
            else previous.remove();
            const marker = mark.tagName === 'SUB' ? '_' : '^';
            mark.replaceWith(document.createTextNode('\\(' + texify(token) + marker + '{' + texify(mark.textContent.trim()) + '}\\)'));
        });
    }

    function convertPlainExpressions(root) {
        const atom = '(?:[A-Za-zΑ-Ωα-ωℝ∇∂Σŷȳ][A-Za-zΑ-Ωα-ω0-9_₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵀᵢⱼ̂̄′]*\\((?:[^()\\n]|\\([^()\\n]*\\))*\\)|[A-Za-zΑ-Ωα-ωℝ∇∂Σŷȳ][A-Za-zΑ-Ωα-ω0-9_₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵀᵢⱼ̂̄′]*|\\d+(?:\\.\\d+)?(?:\\([^()\\n]*\\))?[A-Za-zΑ-Ωα-ω0-9_₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵢⱼ̂̄]*|\\((?:[^()\\n]|\\([^()\\n]*\\))*\\))';
        const operator = '(?:=|≈|≤|≥|∈|→|←|∩|∪|\\+|−|×|÷)';
        const expression = atom + '\\s*' + operator + '\\s*' + atom + '(?:\\s*' + operator + '\\s*' + atom + ')*';
        const leadingExpression = new RegExp('^(\\s*' + operator + '\\s*' + atom + '(?:\\s*' + operator + '\\s*' + atom + ')*)', 'u');
        const functionNotation = '(?:O|P|E|Var|f|g|J|L|MSE|RMSE|RSS|ReLU|sigmoid|softmax|tanh|log|ln|lim|sup|inf)\\s*\\((?:[^()\\n]|\\([^()\\n]*\\))*\\)';
        const formula = new RegExp('(' + expression + '|' + functionNotation + ')', 'gu');
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);
        textNodes.forEach(node => {
            if (insideCode(node) || node.nodeValue.includes('$') || node.nodeValue.includes('\\(') || node.nodeValue.includes('\\[') || node.nodeValue.includes('\\)') || node.nodeValue.includes('\\]')) return;
            const source = node.nodeValue;
            formula.lastIndex = 0;
            let match;
            let last = 0;
            const fragment = document.createDocumentFragment();
            let changed = false;
            const previous = node.previousSibling;
            const followsMath = previous && previous.nodeType === Node.TEXT_NODE && previous.nodeValue.trimEnd().endsWith('\\)');
            const leading = followsMath ? source.match(leadingExpression) : null;
            if (leading && leading[0].trim()) {
                const spaces = leading[0].match(/^\s*/)[0];
                if (spaces) fragment.append(document.createTextNode(spaces));
                fragment.append(document.createTextNode('\\(' + texify(leading[0].trim()) + '\\)'));
                last = leading[0].length;
                changed = true;
            }
            formula.lastIndex = last;
            while ((match = formula.exec(source))) {
                if (match.index > last) fragment.append(document.createTextNode(source.slice(last, match.index)));
                fragment.append(document.createTextNode('\\(' + texify(match[1].trim()) + '\\)'));
                last = formula.lastIndex;
                changed = true;
            }
            if (!changed) return;
            if (last < source.length) fragment.append(document.createTextNode(source.slice(last)));
            node.replaceWith(fragment);
        });
    }

    function highlightAndAddCopy(root) {
        root.querySelectorAll('pre > code').forEach(code => {
            if (window.Prism && code.className.match(/(?:^|\s)language-[\w-]+/)) window.Prism.highlightElement(code);
            const pre = code.parentElement;
            if (pre.querySelector(':scope > .code-copy')) return;
            pre.classList.add('has-copy');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'code-copy';
            button.textContent = 'Copy';
            button.setAttribute('aria-label', 'Copy code');
            button.addEventListener('click', async () => {
                const text = code.textContent;
                try {
                    let copied = false;
                    if (navigator.clipboard && window.isSecureContext) {
                        try {
                            await navigator.clipboard.writeText(text);
                            copied = true;
                        } catch (_) { /* Use the selection fallback when clipboard permission is unavailable. */ }
                    }
                    if (!copied) {
                        const buffer = document.createElement('textarea');
                        buffer.value = text;
                        buffer.setAttribute('readonly', '');
                        buffer.style.position = 'fixed';
                        buffer.style.opacity = '0';
                        document.body.append(buffer);
                        buffer.select();
                        copied = document.execCommand('copy');
                        buffer.remove();
                    }
                    if (!copied) throw new Error('Clipboard copy was blocked.');
                    button.textContent = 'Copied';
                    window.setTimeout(() => { button.textContent = 'Copy'; }, 1200);
                } catch (_) {
                    const selection = window.getSelection();
                    const range = document.createRange();
                    range.selectNodeContents(code);
                    selection.removeAllRanges();
                    selection.addRange(range);
                    button.textContent = 'Code selected';
                    window.setTimeout(() => { button.textContent = 'Copy'; }, 1600);
                }
            });
            pre.append(button);
        });
    }

    function renderMath(root) {
        if (!root) return;
        if (!window.renderMathInElement) {
            root.classList.add('math-fallback');
            return;
        }
        window.renderMathInElement(root, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
                { left: '\\(', right: '\\)', display: false },
                { left: '\\[', right: '\\]', display: true },
                { left: '\\begin{equation}', right: '\\end{equation}', display: true },
                { left: '\\begin{align}', right: '\\end{align}', display: true },
                { left: '\\begin{alignat}', right: '\\end{alignat}', display: true },
                { left: '\\begin{gather}', right: '\\end{gather}', display: true },
                { left: '\\begin{gathered}', right: '\\end{gathered}', display: true },
                { left: '\\begin{aligned}', right: '\\end{aligned}', display: true },
                { left: '\\begin{multline}', right: '\\end{multline}', display: true },
                { left: '\\begin{cases}', right: '\\end{cases}', display: true }
            ],
            ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
            throwOnError: false,
            strict: 'ignore',
            trust: false
        });
    }

    function render(root) {
        if (!root) return;
        if (!window.renderMathInElement) {
            root.classList.add('math-fallback');
            highlightAndAddCopy(root);
            return;
        }
        convertEquationBlocks(root);
        convertVarElements(root);
        convertRemainingSubscripts(root);
        convertPlainExpressions(root);
        renderMath(root);
        highlightAndAddCopy(root);
    }

    window.conceptLabMath = {
        render,
        setText(element, value) {
            if (!element) return;
            element.textContent = value;
            if (!window.renderMathInElement) return;
            convertPlainExpressions(element);
            renderMath(element);
        }
    };
})();
