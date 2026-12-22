(function () {
    const bodies = {
        'linear-algebra-ml': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Read vectors and matrices as data and transformations, calculate a dot product and a matrix-vector product, and explain why dimensions and scaling matter in ML.</p></aside>
    <h2>Why linear algebra sits under machine learning</h2>
    <p>Machine-learning data usually arrives as numbers arranged in rows and columns: rows are examples, columns are features. A model combines those values many times. Linear algebra gives compact notation for those combinations and fast routines for carrying them out.</p>
    <h2>Prerequisites and notation</h2><p>A scalar is one number; a vector is an ordered list; a matrix is a rectangular grid. We write a feature vector as <var>x</var>∈ℝ<sup>d</sup> and a matrix as <var>A</var>∈ℝ<sup>m×d</sup>. The product <var>Ax</var> is defined when A has d columns and x has d entries, and it returns m values. The dot product <var>a·x</var>=Σ<sub>j</sub>a<sub>j</sub>x<sub>j</sub> measures a weighted combination; if both vectors are unit length, it also equals the cosine of the angle between them.</p>
    <h2>Worked example: a tiny prediction</h2><div class="worked-example"><p><strong>Given.</strong> Feature vector <var>x</var> = (2, 1) and matrix <var>A</var>:</p><p class="nn-equation">A = \\begin{bmatrix}1 &amp; 2 \\\\ 2 &amp; -1\\end{bmatrix}, &nbsp; x = \\begin{bmatrix}2 \\\\ 1\\end{bmatrix}</p><p><strong>Compute each row's dot product with the vector.</strong></p><p class="nn-equation">y<sub>1</sub> = 1(2) + 2(1) = 4<br>y<sub>2</sub> = 2(2) − 1(1) = 3</p><p><strong>Result.</strong> <var>Ax</var> = (4, 3). Each output is one row of <var>A</var> dotted with <var>x</var>. In linear regression, coefficients <var>w</var> produce <var>ŷ = w·x + b</var>; a batch is computed together as <var>Xw + b</var>.</p></div>
    <section class="nn-demo" aria-labelledby="la-demo-title"><h3 id="la-demo-title">Change a matrix and transform a vector</h3><p>Each output row is a dot product. Sliders change A and x; the plane shows the input and transformed vector using the same coordinate scale.</p>
        <div class="nn-control-grid la-controls"><label>A₁₁ <output id="la-a11-value">1</output><input id="la-a11" type="range" min="-3" max="3" value="1" step="1"></label><label>A₁₂ <output id="la-a12-value">2</output><input id="la-a12" type="range" min="-3" max="3" value="2" step="1"></label><label>A₂₁ <output id="la-a21-value">2</output><input id="la-a21" type="range" min="-3" max="3" value="2" step="1"></label><label>A₂₂ <output id="la-a22-value">−1</output><input id="la-a22" type="range" min="-3" max="3" value="-1" step="1"></label><label>x₁ <output id="la-x1-value">2</output><input id="la-x1" type="range" min="-3" max="3" value="2" step="1"></label><label>x₂ <output id="la-x2-value">1</output><input id="la-x2" type="range" min="-3" max="3" value="1" step="1"></label></div>
        <svg id="la-plane" class="math-plot" viewBox="0 0 360 260" role="img" aria-label="Coordinate plane with input and transformed vectors"><line class="plot-axis" x1="35" y1="130" x2="325" y2="130"/><line class="plot-axis" x1="180" y1="20" x2="180" y2="240"/><line id="la-input-vector" class="vector-input" x1="180" y1="130" x2="238" y2="101"/><line id="la-output-vector" class="vector-output" x1="180" y1="130" x2="296" y2="43"/><circle id="la-output-point" r="5" cx="296" cy="43"/></svg><p class="nn-legend"><span class="la-key-input">Input x</span><span class="la-key-output">Output Ax</span></p>
        <p id="la-result" class="nn-live-result" aria-live="polite"></p>
    </section>
    <h2>Geometry: linear maps and projections</h2><p>A matrix can rotate, stretch, reflect, shear, or collapse directions. Its columns tell where the coordinate basis vectors go. A dot product can also project one vector onto another: the scalar projection onto a unit direction u is x·u. This is useful when a model asks how strongly data aligns with a learned direction.</p>
    <h2>Practical Python and cost</h2><pre><code class="language-python">import numpy as np

X = np.array([[2.0, 1.0], [0.0, 3.0]])  # 2 examples, 2 features
w = np.array([1.0, 2.0])
b = 0.5
predictions = X @ w + b
print(predictions)  # [4.5 6.5]</code></pre><p>For n examples and d features, a dense matrix-vector product takes O(nd) multiply-adds. Storing the matrix takes O(nd) numbers. Shape checks are essential: X has shape (n,d), w has shape (d,), and the result has shape (n,). NumPy's <code>@</code> performs matrix multiplication; <code>*</code> is element-wise multiplication.</p>
    <h2>Applications and misconceptions</h2><p>Linear algebra underlies linear models, embeddings, neural-network layers, least squares, and dimensionality reduction. A matrix product is not automatically a neural network: without nonlinear operations, stacked linear maps still compose to one linear map. Scaling a feature changes the geometry and can change optimization behavior, so units and preprocessing matter.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What does A∈ℝ<sup>m×d</sup> tell you?</summary><p>A has m rows and d columns. It can multiply a d-entry vector and returns an m-entry vector.</p></details><details><summary>2. Compute (3,−1)·(2,4).</summary><p>3×2+(−1)×4=6−4=2.</p></details><details><summary>3. Why is a feature vector often a column vector?</summary><p>Then a d×d transformation A multiplies it on the left, producing another column vector. Software libraries may store batches as rows, so notation and shapes should be stated explicitly.</p></details><details><summary>4. Does a dot product always measure similarity?</summary><p>It is a weighted alignment. Its size depends on vector lengths; cosine similarity normalizes by both lengths.</p></details><details><summary>5. Why can standardizing features help an optimizer?</summary><p>Features on very different scales can create elongated loss contours and poorly balanced gradient steps. Scaling can improve conditioning, though the best preprocessing depends on the model and meaning of the data.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. For A=[[2,1],[0,−1]] and x=(3,2), find Ax.</summary><p>First row: 2×3+1×2=8. Second row: 0×3−1×2=−2. Thus Ax=(8,−2).</p></details><details><summary>2. What shape results from multiplying a 5×3 matrix by a 3-entry vector?</summary><p>A 5-entry vector. The inner dimensions 3 match; the remaining outer dimension is 5.</p></details><details><summary>3. Coding exercise: replace the fixed w in the Python snippet with w=(−1, 0.5). What are predictions?</summary><p>For rows (2,1) and (0,3), dot products are −1.5 and 1.5. Adding b=0.5 gives [−1.0, 2.0].</p></details></div>
    <h2>Key takeaways</h2><ul><li>Vectors represent examples or parameters; matrices represent data batches or transformations.</li><li>Dimensions reveal whether an operation is defined and what shape it returns.</li><li>Dot products form weighted sums; matrix products apply many of them efficiently.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>University course:</b> MIT OpenCourseWare 18.06SC, <i>Linear Algebra</i>, Gilbert Strang's course with lecture notes and exercises. <a href="https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/" target="_blank" rel="noopener noreferrer">Open the course</a>.</li><li><b>Official documentation:</b> NumPy <code>dot</code> and matrix multiplication semantics. <a href="https://numpy.org/doc/stable/reference/generated/numpy.dot.html" target="_blank" rel="noopener noreferrer">Read the API reference</a>.</li><li><b>University text:</b> Gilbert Strang, <i>Linear Algebra and Learning from Data</i>, MIT materials connecting matrix methods with data analysis and ML. <a href="https://math.mit.edu/~gs/learningfromdata/" target="_blank" rel="noopener noreferrer">Browse the book and course resources</a>.</li></ol>
</div>`,

        'logistic-regression': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Turn a linear score into a probability with the sigmoid, compute binary cross-entropy, move a decision threshold, and distinguish probability estimates from class decisions.</p></aside>
    <h2>Why use logistic regression for classification?</h2><p>A linear score can be any real number, but a binary probability must lie in [0,1]. Logistic regression applies a sigmoid to a linear combination of features. Despite its name, it is a classification model; it estimates a probability and then a threshold can turn that into a label.</p>
    <h2>Prerequisites and equations</h2><p>For features x, coefficients w, and intercept b, the logit is z=wᵀx+b. The sigmoid is σ(z)=1/(1+e<sup>−z</sup>) and p=P(Y=1|x)=σ(z). Equivalently, log(p/(1−p))=z, so features add linearly to log-odds. With threshold τ, predict 1 when p≥τ. A threshold of 0.5 is a default, not a law.</p>
    <h2>Worked probability and loss</h2><div class="worked-example"><p><strong>Given.</strong> One feature <var>x</var> = 1, coefficient <var>w</var> = 1, bias <var>b</var> = −1, and positive target <var>y</var> = 1.</p><p><strong>Compute the logit and probability.</strong></p><p class="nn-equation">z = wx + b = 1(1) − 1 = 0<br>p = σ(0) = 1/(1 + e<sup>0</sup>) = 0.5</p><p><strong>Compute cross-entropy and gradient.</strong></p><p class="nn-equation">L = −[y log(p) + (1 − y)log(1 − p)] = −log(0.5) ≈ 0.693<br>∂L/∂w = (p − y)x = (0.5 − 1)(1) = −0.5</p><p><strong>Interpretation.</strong> Since the gradient is negative, gradient descent increases <var>w</var>. With the bias held fixed, that raises this example's positive-class probability.</p></div>
    <section class="nn-demo" aria-labelledby="logit-title"><h3 id="logit-title">Move the sigmoid and decision threshold</h3><div class="nn-control-grid"><label>Weight w <output id="logit-w-value">1.0</output><input id="logit-w" type="range" min="-4" max="4" value="1" step="0.1"></label><label>Bias b <output id="logit-b-value">0.0</output><input id="logit-b" type="range" min="-4" max="4" value="0" step="0.1"></label><label>Input x <output id="logit-x-value">0.0</output><input id="logit-x" type="range" min="-4" max="4" value="0" step="0.1"></label><label>Decision threshold τ <output id="logit-t-value">0.50</output><input id="logit-t" type="range" min="0.1" max="0.9" value="0.5" step="0.05"></label></div><svg id="logit-chart" class="math-plot" viewBox="0 0 420 280" role="img" aria-label="Sigmoid probability curve and classification threshold"><line class="plot-axis" x1="40" y1="235" x2="400" y2="235"/><line class="plot-axis" x1="40" y1="25" x2="40" y2="235"/><line id="logit-threshold" class="plot-threshold" x1="40" y1="130" x2="400" y2="130"/><path id="logit-curve" class="plot-fit" d=""/><line id="logit-marker" class="plot-marker" x1="220" y1="130" x2="220" y2="235"/><circle id="logit-point" class="plot-point" cx="220" cy="130" r="5"/></svg><p id="logit-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Fit the parameters</h2><p>For observations (xᵢ,yᵢ), maximum likelihood under a Bernoulli model is equivalent to minimizing average binary cross-entropy. The objective is convex in coefficients for ordinary logistic regression (with a linear score), unlike a multilayer neural network objective. Regularization is often added to control coefficient size.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.linear_model import LogisticRegression

X = np.array([[0], [1], [2], [3]], dtype=float)
y = np.array([0, 0, 1, 1])
model = LogisticRegression().fit(X, y)
probability = model.predict_proba([[1.5]])[0, 1]
label = int(probability >= 0.5)
print(round(probability, 3), label)</code></pre><p>For n examples and d features, one full gradient evaluation costs O(nd); iterative fitting uses memory O(nd) for dense X, with iteration count depending on conditioning and solver settings.</p>
    <h2>Applications and limitations</h2><p>It is used for risk scoring, binary event prediction, and interpretable baselines. A linear decision boundary may miss complex structure. Probabilities can be poorly calibrated under distribution shift or misspecification. Class imbalance and unequal costs may call for a different threshold or metric. Feature coefficients are not causal effects without additional assumptions.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What range does the sigmoid return?</summary><p>Strictly between 0 and 1 for finite z, making it suitable as a Bernoulli probability.</p></details><details><summary>2. What does a positive coefficient mean in a one-feature model?</summary><p>Holding other features fixed, increasing that feature raises the log-odds of class 1. It does not guarantee causation.</p></details><details><summary>3. Does threshold 0.5 minimize every application's cost?</summary><p>No. The right threshold depends on error costs, prevalence, and the goal. A different threshold changes labels without changing fitted probabilities.</p></details><details><summary>4. Why is cross-entropy used instead of squared error here?</summary><p>It is the negative log-likelihood for Bernoulli outcomes and strongly penalizes confident wrong probabilities.</p></details><details><summary>5. Is the decision boundary itself probabilistic?</summary><p>The model produces probabilities; a threshold creates a decision boundary for a chosen classification rule.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. If z=ln(3), what probability does sigmoid(z) produce?</summary><p>σ(z)=1/(1+e<sup>−ln3</sup>)=1/(1+1/3)=0.75.</p></details><details><summary>2. For y=0 and p=0.2, find binary cross-entropy.</summary><p>−[0·log(0.2)+1·log(0.8)]=−log(0.8)≈0.223.</p></details><details><summary>3. If a model gives p=0.62, what label results at thresholds 0.5 and 0.7?</summary><p>At τ=0.5 predict 1; at τ=0.7 predict 0. The underlying probability remains 0.62.</p></details></div>
    <h2>Key takeaways</h2><ul><li>A linear score becomes a probability through the sigmoid.</li><li>Cross-entropy fits Bernoulli targets; a threshold is a separate decision choice.</li><li>Calibration, class balance, costs, and model assumptions matter in deployment.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>Official documentation:</b> scikit-learn's linear models guide documents logistic regression, likelihood, and regularization. <a href="https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>Official API:</b> scikit-learn <code>LogisticRegression</code> covers multiclass strategies, solvers, and penalties. <a href="https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html" target="_blank" rel="noopener noreferrer">Read the API reference</a>.</li><li><b>University text:</b> James, Witten, Hastie, and Tibshirani, <i>An Introduction to Statistical Learning</i>, logistic regression chapter and companion PDFs. <a href="https://www.statlearning.com/" target="_blank" rel="noopener noreferrer">Official book site</a>.</li></ol>
</div>`,

        'bias-variance': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Explain bias, variance, and irreducible noise; read the squared-error decomposition; and use model complexity and resampling to reason about generalization.</p></aside>
    <h2>Why training fit is not enough</h2><p>A flexible model can fit its sample closely and still predict new examples poorly. The bias-variance framework explains two sources of expected prediction error: systematic error from an overly restrictive learner and sensitivity to which training sample happened to be observed.</p>
    <h2>Prerequisites and decomposition</h2><p>Assume Y=f(x)+ε with E[ε|x]=0 and Var(ε|x)=σ². For a fitted predictor f̂ trained on a random dataset, expected squared prediction error at x decomposes as E[(Y−f̂(x))²]=Bias[f̂(x)]²+Var[f̂(x)]+σ². Bias is the average predictor's distance from f(x); variance is how much predictions change across training samples; noise cannot be eliminated by fitting this model.</p>
    <h2>Numerical intuition</h2><p>Suppose a simple model has squared bias 4, variance 1, and noise 2 at a point: expected error is 7. A more flexible model might reduce bias to 1 while raising variance to 3, giving 6. If variance instead rises to 6, total error becomes 9. Complexity helps only when the bias reduction outweighs added variance.</p>
    <section class="nn-demo" aria-labelledby="bv-title"><h3 id="bv-title">Explore a schematic complexity tradeoff</h3><p>These curves are an illustrative model, not measured universal laws: complexity k is 1–10, bias²=8/(k+1), variance=0.2k, and irreducible noise=0.4. Their sum is shown as expected test error.</p><label class="nn-range-label">Model complexity <output id="bv-k-value">4</output><input id="bv-k" type="range" min="1" max="10" value="4" step="1"></label><svg id="bv-chart" class="math-plot" viewBox="0 0 420 280" role="img" aria-label="Schematic bias variance and test error curves"><line class="plot-axis" x1="42" y1="238" x2="400" y2="238"/><line class="plot-axis" x1="42" y1="25" x2="42" y2="238"/><path id="bv-bias-curve" class="plot-bias" d=""/><path id="bv-var-curve" class="plot-variance" d=""/><path id="bv-test-curve" class="plot-fit" d=""/><circle id="bv-point" class="plot-point" r="5" cx="0" cy="0"/></svg><p id="bv-result" class="nn-live-result" aria-live="polite"></p><p class="nn-legend"><span class="bv-bias-key">Bias²</span><span class="bv-var-key">Variance</span><span class="bv-test-key">Expected test error</span></p></section>
    <h2>How to use the idea</h2><p>Training error often falls as flexibility grows. Validation error may fall, flatten, or rise depending on data, model, regularization, and sample size. Use validation curves or cross-validation rather than choosing complexity from training fit alone. The decomposition is a conceptual expectation under squared loss; classification and other losses need related but different analyses.</p>
    <pre><code class="language-python"># Assume X contains training features and y contains numeric targets.
# Compare model complexity using repeated validation splits
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import Ridge

for degree in (1, 2, 3, 5):
    model = make_pipeline(PolynomialFeatures(degree), StandardScaler(), Ridge(alpha=1.0))
    scores = cross_val_score(model, X, y, cv=5, scoring="neg_mean_squared_error")
    print(degree, -scores.mean())</code></pre><p>With k-fold validation, the model is fit k times for each candidate complexity; total compute is about k times the fitting cost, plus candidate search. Reuse the same folds when comparing candidates to reduce split noise.</p>
    <h2>Applications and misconceptions</h2><p>The framework helps choose polynomial degree, tree depth, regularization, and training duration. It is not a claim that every training/test curve is a perfect U. High variance can be reduced with more representative data, regularization, ensembling, or simpler models; high bias may need richer features or a more flexible model.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What does high bias look like?</summary><p>The learned predictor remains systematically far from the target relationship, often because the model is too restrictive or poorly specified.</p></details><details><summary>2. What does high variance mean?</summary><p>Predictions change substantially when the training sample changes, often indicating sensitivity to sample-specific details.</p></details><details><summary>3. Can more data reduce irreducible noise?</summary><p>Not the noise inherent in Y at a fixed x under the assumed data-generating process. More data can improve estimation and reduce variance.</p></details><details><summary>4. Does test error always rise after a single minimum?</summary><p>No. The U-shaped sketch is an intuition. Real curves can be noisy, flat, or non-monotone; measure with suitable validation.</p></details><details><summary>5. Is this decomposition exact for every metric?</summary><p>The stated identity is for expected squared prediction error under its assumptions. Other losses require different analyses.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. If bias²=2, variance=3, and irreducible noise=1.5, what is expected squared error?</summary><p>Add the three terms: 2+3+1.5=6.5.</p></details><details><summary>2. A model change reduces bias² by 2 but increases variance by 0.5. What happens to expected error if noise is unchanged?</summary><p>It falls by 1.5 because the net change is −2+0.5=−1.5.</p></details><details><summary>3. Scenario: training error is very low but cross-validation error is high. Name two possible responses.</summary><p>Try stronger regularization or a simpler model; gather more representative training data; inspect leakage, split strategy, and distribution shift. Diagnose before changing blindly.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Under squared loss, expected error separates into squared bias, variance, and irreducible noise.</li><li>Complexity can trade bias for variance; neither component alone decides validation quality.</li><li>Use held-out evaluation and resampling to test the tradeoff on the real task.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>University textbook:</b> James, Witten, Hastie, and Tibshirani, <i>An Introduction to Statistical Learning</i>, includes accessible chapters on model complexity, bias and variance, and model selection. <a href="https://www.statlearning.com/" target="_blank" rel="noopener noreferrer">Official site and free materials</a>.</li><li><b>Official documentation:</b> scikit-learn validation curves compare training and validation scores over model parameters. <a href="https://scikit-learn.org/stable/modules/learning_curve.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>University course:</b> Stanford CS229's open lecture notes discuss generalization, model complexity, and the bias-variance tradeoff. <a href="https://cs229.stanford.edu/summer2023/cs229-notes4.pdf" target="_blank" rel="noopener noreferrer">Open the lecture notes PDF</a>.</li></ol>
</div>`,

        'model-evaluation': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Choose metrics that match error costs, compute confusion-matrix measures, use cross-validation correctly, and keep a final test set independent.</p></aside>
    <h2>Why evaluation is part of modeling</h2><p>A fitted model is useful only if its performance on future data is acceptable. Reusing training data for evaluation produces an optimistic estimate. Metric choice also expresses what errors matter, so evaluation needs both a sound split and a meaningful score.</p>
    <h2>Prerequisites: held-out predictions</h2><p>For binary classification, true positives (TP), false positives (FP), false negatives (FN), and true negatives (TN) summarize predictions at a chosen threshold. Accuracy=(TP+TN)/N. Precision=TP/(TP+FP) asks how often predicted positives are correct; recall=TP/(TP+FN) asks how many actual positives are found. F1=2·precision·recall/(precision+recall) is their harmonic mean.</p>
    <section class="nn-demo" aria-labelledby="eval-title"><h3 id="eval-title">Change a confusion matrix and inspect metrics</h3><div class="nn-control-grid"><label>True positives <output id="eval-tp-value">40</output><input id="eval-tp" type="range" min="0" max="100" value="40" step="1"></label><label>False positives <output id="eval-fp-value">10</output><input id="eval-fp" type="range" min="0" max="100" value="10" step="1"></label><label>False negatives <output id="eval-fn-value">20</output><input id="eval-fn" type="range" min="0" max="100" value="20" step="1"></label><label>True negatives <output id="eval-tn-value">80</output><input id="eval-tn" type="range" min="0" max="100" value="80" step="1"></label></div><div id="eval-matrix" class="eval-matrix"></div><p id="eval-result" class="nn-live-result" aria-live="polite"></p><h4>Cross-validation fold view</h4><label class="nn-select-label">Number of folds k <select id="eval-folds"><option value="3">3 folds</option><option value="4">4 folds</option><option value="6">6 folds</option></select></label><div class="nn-button-row"><button id="eval-fold-next" class="nn-demo-button primary" type="button">Show next validation fold</button><button id="eval-fold-reset" class="nn-demo-button" type="button">Reset folds</button></div><div id="eval-fold-grid" class="eval-fold-grid" aria-live="polite"></div></section>
    <h2>Cross-validation workflow</h2><p>In k-fold CV, partition training data into k folds. Fit on k−1 folds, validate on the remaining fold, and repeat until each fold has served once. Report mean and spread across folds. Keep the final test set untouched until model and hyperparameters are selected. Put learned preprocessing inside each fold's pipeline to avoid leakage.</p><p>For grouped or time-ordered data, ordinary random folds can leak related observations or future information. Use group-aware or time-aware splits that reflect deployment. If many choices are repeatedly tested against the same validation set, that set itself becomes part of model selection.</p>
    <pre><code class="language-python">from sklearn.model_selection import cross_validate, StratifiedKFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=7)
model = make_pipeline(StandardScaler(), LogisticRegression())
scores = cross_validate(model, X_train, y_train, cv=cv,
                        scoring=["accuracy", "precision", "recall", "f1"])
print(scores["test_f1"].mean(), scores["test_f1"].std())</code></pre><p>CV fits k models, so compute is about k times one fit. Metric calculation is O(n) once predictions are available. The uncertainty across folds is not a formal confidence interval in every setting because folds overlap in training data.</p>
    <h2>Regression and probability metrics</h2><p>For numeric targets, MAE averages absolute error and RMSE square-roots MSE, giving target units while penalizing large misses more. R² compares residual error with predicting the mean and can be negative on held-out data. For probabilities, log loss and calibration assess quality beyond thresholded labels. Metric selection should follow costs and use case.</p>
    <h2>Applications and misconceptions</h2><p>Evaluation compares models, sets operating thresholds, monitors drift, and supports release decisions. Accuracy can be high when a rare class is ignored. A high CV score does not prove future stability. Cross-validation is not a substitute for a final untouched test set, and repeatedly tuning to the test set invalidates its role.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What does precision measure?</summary><p>Among examples predicted positive, the fraction that are truly positive: TP/(TP+FP).</p></details><details><summary>2. What does recall measure?</summary><p>Among all actual positives, the fraction correctly found: TP/(TP+FN).</p></details><details><summary>3. Why keep a final test set after CV?</summary><p>CV helps select a model using training data. An untouched test set provides a final estimate after those choices are complete.</p></details><details><summary>4. Why use group-aware splitting for multiple visits from one person?</summary><p>Putting visits from the same person in train and validation can make the validation set unrealistically similar to training data.</p></details><details><summary>5. Does a large fold-to-fold standard deviation measure all deployment uncertainty?</summary><p>No. It reflects variation under the chosen split procedure; distribution shift, sampling design, and repeated dependence may add other uncertainty.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. For TP=40, FP=10, FN=20, TN=80, compute accuracy, precision, and recall.</summary><p>N=150. Accuracy=120/150=0.80. Precision=40/50=0.80. Recall=40/60≈0.667.</p></details><details><summary>2. Find F1 for those counts.</summary><p>F1=2×0.8×(2/3)/(0.8+2/3)≈0.727. Equivalently, 2TP/(2TP+FP+FN)=80/110≈0.727.</p></details><details><summary>3. Scenario: fraud is rare and missing fraud is costly. Which metric deserves attention beyond accuracy?</summary><p>Recall or a cost-weighted metric is important, alongside precision and the precision-recall tradeoff. Choose a threshold based on operational costs and verify on representative held-out data.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Use held-out predictions and choose metrics that reflect actual error costs.</li><li>Cross-validation estimates performance across training-data splits; preserve a final test set.</li><li>Split groups and time according to the deployment setting, and prevent preprocessing leakage.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>Official documentation:</b> scikit-learn <i>Cross-validation: evaluating estimator performance</i> explains folds, splitters, and leakage-safe pipelines. <a href="https://scikit-learn.org/stable/modules/cross_validation.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>Official documentation:</b> scikit-learn metrics and scoring reference covers classification and regression measures. <a href="https://scikit-learn.org/stable/modules/model_evaluation.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>University text:</b> James, Witten, Hastie, and Tibshirani, <i>An Introduction to Statistical Learning</i>, resampling and model assessment chapters. <a href="https://www.statlearning.com/" target="_blank" rel="noopener noreferrer">Official site and downloads</a>.</li></ol>
</div>`,

        'regularization': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Diagnose underfitting and overfitting, derive the role of L1/L2 penalties, interpret validation curves, and fit a regularized model without leaking held-out data.</p></aside>
    <h2>Why fit can become too good</h2><p>Underfitting occurs when a model misses structure in training and future data. Overfitting occurs when it adapts to sample-specific noise and performs worse on new data. Regularization constrains the effective model, trading a little training fit for potentially better generalization.</p>
    <h2>Prerequisites and objective</h2><p>Let L(w) be training loss. Ridge (L2) minimizes L(w)+λ||w||²₂; lasso (L1) minimizes L(w)+λ||w||₁. The λ≥0 hyperparameter controls penalty strength, usually excluding the intercept. Larger λ shrinks coefficients; L1 can set some exactly to zero. These penalties encode a preference for simpler parameter values, not a universal guarantee of better test performance.</p>
    <h2>Worked one-parameter ridge example</h2><div class="worked-example"><p><strong>Given.</strong> Training loss <var>L(w) = 10(w − 3)²</var>; ridge adds penalty <var>λw²</var>.</p><p><strong>Set the derivative of the objective to zero.</strong></p><p class="nn-equation">J(w) = 10(w − 3)² + λw²<br>J′(w) = 20(w − 3) + 2λw = 0</p><p><strong>Solve and substitute.</strong></p><p class="nn-equation">20w − 60 + 2λw = 0<br>ŵ = 60/(20 + 2λ) = 30/(10 + λ)<br>λ = 0: ŵ = 3 &nbsp; · &nbsp; λ = 10: ŵ = 1.5</p><p><strong>Interpretation.</strong> The penalty pulls the fitted coefficient toward zero. This may reduce sensitivity while adding bias; it does not guarantee lower test error for every dataset.</p></div>
    <section class="nn-demo" aria-labelledby="reg-title"><h3 id="reg-title">Fit a polynomial, then regularize its coefficients</h3><p>The simulator fits polynomial features to deterministic noisy samples of sin(1.2x). It solves the ridge normal equations, excludes the intercept from the penalty, and compares training with validation error.</p><div class="nn-control-grid"><label>Polynomial degree <output id="reg-degree-value">3</output><input id="reg-degree" type="range" min="1" max="8" value="3" step="1"></label><label>Ridge strength λ <output id="reg-lambda-value">0.10</output><input id="reg-lambda" type="range" min="0" max="10" value="0.1" step="0.1"></label></div><svg id="reg-chart" class="math-plot" viewBox="0 0 420 280" role="img" aria-label="Polynomial fit with training and validation observations"><line class="plot-axis" x1="40" y1="238" x2="400" y2="238"/><line class="plot-axis" x1="40" y1="25" x2="40" y2="238"/><path id="reg-fit" class="plot-fit" d=""/><g id="reg-train-points"></g><g id="reg-test-points"></g></svg><p id="reg-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Validation, not training loss</h2><p>Increasing degree can only improve the best achievable training fit for nested polynomial features, but held-out error can rise. Compare choices with validation or cross-validation and retain a final untouched test set. Scale features within each training fold, since a penalty is sensitive to feature units. Select λ without consulting the final test labels.</p>
    <pre><code class="language-python">from sklearn.linear_model import Ridge
from sklearn.model_selection import GridSearchCV, KFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

pipeline = make_pipeline(PolynomialFeatures(include_bias=False),
                         StandardScaler(), Ridge())
search = GridSearchCV(pipeline, {"polynomialfeatures__degree": [1, 2, 3, 5],
                                "ridge__alpha": [0.01, 0.1, 1, 10]},
                      cv=KFold(5, shuffle=True, random_state=4),
                      scoring="neg_mean_squared_error")
search.fit(X_train, y_train)
test_prediction = search.predict(X_test)</code></pre><p>For a dense n×d design, a direct ridge solve has roughly the same asymptotic cost as least squares; CV multiplies fitting cost by folds and hyperparameter candidates. Strong regularization does not reduce input-storage cost, though sparse L1 solutions can simplify the final model.</p>
    <h2>Applications and misconceptions</h2><p>Regularization is used in linear models, neural networks, feature selection, and inverse problems. Early stopping is another form of effective capacity control. L2 usually shrinks without selecting features; L1 can select, but correlated features may be chosen unstably. “More regularization is safer” is false: excessive penalty underfits. Train/validation curves help distinguish causes.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What happens to the ridge penalty as ||w|| grows?</summary><p>λ||w||² grows quadratically and makes large coefficients more costly in the objective.</p></details><details><summary>2. How does L1 differ from L2 in coefficient behavior?</summary><p>L1's sharp corner at zero can yield exact zeros; L2 generally shrinks coefficients continuously toward zero.</p></details><details><summary>3. Why standardize before a coefficient penalty?</summary><p>Otherwise a one-unit change in one feature may represent a very different scale than another, so equal coefficient penalties have unequal effects. Fit scaling only on training folds.</p></details><details><summary>4. What pattern suggests underfitting?</summary><p>Both training and validation performance are poor or losses remain high; try more useful features, capacity, or a better objective.</p></details><details><summary>5. Can λ be selected on the final test set?</summary><p>No. Repeatedly selecting λ using test results turns the test set into validation data and biases its final estimate.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. For L(w)=10(w−3)²+λw², derive the minimizer at λ=10.</summary><p>Differentiate: 20(w−3)+20w=0, so 40w=60 and ŵ=1.5.</p></details><details><summary>2. A model's training MSE is 0.2 and validation MSE is 2.8. What should you investigate?</summary><p>The gap suggests possible overfitting or a split mismatch. Check leakage, sample representativeness, model complexity, and regularization; do not assume one cause without diagnosis.</p></details><details><summary>3. Coding exercise: add λ=100 to the grid. What risk comes with blindly choosing it?</summary><p>It may shrink coefficients excessively and underfit. Compare candidates using training-only CV, then evaluate the selected procedure once on held-out test data.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Regularization adds a penalty that changes the objective and controls parameter size.</li><li>Underfitting and overfitting are judged on both training and held-out data.</li><li>Select complexity and penalty within training data; protect the final test set.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>Official documentation:</b> scikit-learn linear models guide discusses Ridge, Lasso, and coefficient penalties. <a href="https://scikit-learn.org/stable/modules/linear_model.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>University textbook:</b> James, Witten, Hastie, and Tibshirani, <i>An Introduction to Statistical Learning</i>, includes linear methods, shrinkage, and free chapter PDFs. <a href="https://www.statlearning.com/" target="_blank" rel="noopener noreferrer">Official book site and downloads</a>.</li><li><b>Official documentation:</b> scikit-learn pipelines and composite estimators explain leakage-safe preprocessing and model selection. <a href="https://scikit-learn.org/stable/modules/compose.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li></ol>
</div>`,

        'learning-paradigms': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Compare supervised, unsupervised, and reinforcement learning by the feedback each receives, the objective it optimizes, and the situations each suits.</p></aside>
    <h2>Why distinguish learning paradigms?</h2><p>A learning algorithm needs a feedback signal. The form of that signal changes the task, data collection process, objective, and evaluation. The three broad paradigms below are useful families, not strict boxes: real systems can combine them.</p>
    <h2>Prerequisites: examples, features, and feedback</h2><p>Represent an example by features x. Supervised learning also provides a target y. Unsupervised learning has x without a target. Reinforcement learning (RL) observes states, chooses actions, and receives rewards over time. All three learn patterns, but their evidence and objective differ.</p>
    <section class="nn-demo" aria-labelledby="paradigm-title"><h3 id="paradigm-title">Choose the feedback you have</h3><div class="nn-button-row"><button type="button" class="nn-demo-button" data-paradigm="supervised" aria-pressed="true">Labeled examples</button><button type="button" class="nn-demo-button" data-paradigm="unsupervised" aria-pressed="false">Unlabeled data</button><button type="button" class="nn-demo-button" data-paradigm="reinforcement" aria-pressed="false">Actions + reward</button></div><div id="paradigm-scene" class="paradigm-scene" aria-live="polite"></div><p id="paradigm-result" class="nn-live-result"></p></section>
    <h2>Supervised learning</h2><p>Given training pairs {(xᵢ,yᵢ)}, choose f<sub>θ</sub> to reduce a loss such as squared error for a numeric target or cross-entropy for a class. Regression predicts a quantity; classification predicts a category or class probabilities. Labels may be expensive, noisy, biased, or only proxies for the goal.</p>
    <h2>Unsupervised learning</h2><p>Given x₁,…,xₙ without y, discover structure or produce useful representations. Clustering groups observations under a chosen similarity; dimensionality reduction compresses variation. There is no single universally correct answer: a cluster depends on features and distance, and a representation is judged by its intended use.</p>
    <h2>Reinforcement learning</h2><p>An agent observes state S<sub>t</sub>, chooses action A<sub>t</sub>, receives reward R<sub>t+1</sub>, and transitions to S<sub>t+1</sub>. A policy π(a|s) maps states to action probabilities. The goal is often to maximize expected discounted return G<sub>t</sub>=Σ<sub>k≥0</sub>γ<sup>k</sup>R<sub>t+k+1</sub>, where γ∈[0,1] controls the weight of delayed reward. Exploration gathers information; exploitation uses what has been learned.</p>
    <h2>Practical workflow and evaluation</h2><p>For supervised tasks, split data before fitting transformations and compare with a simple baseline. For unsupervised tasks, validate stability and usefulness rather than treating an algorithm's score as truth. For RL, evaluate over many seeds and separate training reward from held-out scenarios; one lucky trajectory is weak evidence.</p><pre><code class="language-python"># Supervised: features X and known labels y
from sklearn.linear_model import LogisticRegression
model = LogisticRegression().fit(X_train, y_train)
probabilities = model.predict_proba(X_test)

# Unsupervised: structure without labels
from sklearn.cluster import KMeans
cluster_ids = KMeans(n_clusters=3, random_state=0, n_init="auto").fit_predict(X)
# RL requires an environment loop: state -> action -> reward/next state.</code></pre><p>Supervised fitting scales with the model and data; unsupervised cost depends strongly on the objective (for example, one k-means pass costs O(nkd)); RL cost includes interaction and repeated policy/value updates. Compare wall-clock and sample costs for the actual algorithm.</p>
    <h2>Applications, limitations, and misconceptions</h2><p>Spam filtering and demand prediction are supervised; customer grouping can be unsupervised; robotic control and game play can be RL. RL is not simply “unsupervised learning”: reward is a feedback signal. Unsupervised does not mean no assumptions or no objective. Supervised accuracy can hide class imbalance or a mismatch between labels and real outcomes.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. Which paradigm uses explicit target labels for each training example?</summary><p>Supervised learning. It optimizes predictions against targets using a loss.</p></details><details><summary>2. Is clustering a supervised task if the user selects the number of groups?</summary><p>It remains unsupervised with respect to example labels. Selecting k is a modeling choice, not a target label per row.</p></details><details><summary>3. What makes RL feedback different from a class label?</summary><p>Reward can be delayed and depends on an action and subsequent state. The agent's choices affect which data it later observes.</p></details><details><summary>4. Why can supervised accuracy be misleading?</summary><p>It may ignore rare but important classes, probability calibration, unequal error costs, or differences between the recorded label and the deployment goal.</p></details><details><summary>5. Can a system combine paradigms?</summary><p>Yes. A model can use self-supervised pretraining followed by supervised tuning, while an RL policy may use learned representations from unlabeled observations.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. A warehouse robot gets a +1 reward for safe delivery and −0.1 for each step. What behavior does this objective encourage?</summary><p>It favors successful delivery while discouraging unnecessarily long routes. The delayed +1 can justify short-term costs if the expected discounted return is larger.</p></details><details><summary>2. A dataset contains customer features but no target. Name a suitable first exploration task and one limitation.</summary><p>Clustering or dimensionality reduction can reveal structure. A discovered group is not automatically a meaningful customer segment; it must be checked for stability and domain usefulness.</p></details><details><summary>3. Scenario: an analyst has labeled loan repayment outcomes and wants risk estimates. Which paradigm fits, and what must evaluation consider?</summary><p>Supervised classification or probability estimation fits. Evaluation should use held-out future-like data, class-appropriate metrics, calibration, and the consequences of errors.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Supervised learning uses targets, unsupervised learning seeks structure, and RL learns from action-dependent rewards.</li><li>The feedback signal defines what can be learned and what “good” means.</li><li>Evaluate each paradigm with data and metrics that reflect its deployment setting.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>Official documentation:</b> scikit-learn user guide covers supervised estimators, unsupervised methods, model fitting, and evaluation. <a href="https://scikit-learn.org/stable/user_guide.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>Open university text:</b> Richard S. Sutton and Andrew G. Barto, <i>Reinforcement Learning: An Introduction</i>, 2nd edition, explains agents, rewards, returns, and policies. The authors identify this as a complete draft and make it available openly. <a href="https://www.incompleteideas.net/book/bookdraft2018mar21.pdf" target="_blank" rel="noopener noreferrer">Open the PDF</a>.</li><li><b>University course:</b> Stanford Engineering Everywhere's CS229 archive includes public lecture videos and notes on supervised and unsupervised learning. <a href="https://see.stanford.edu/Course/CS229" target="_blank" rel="noopener noreferrer">Browse the course archive</a>.</li></ol>
</div>`,

        'data-preprocessing': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Handle missing, numeric, and categorical features; distinguish scaling methods; and prevent preprocessing leakage across training and validation data.</p></aside>
    <h2>Why preprocessing is part of the model</h2><p>Raw records are rarely ready for an estimator. Units vary, categories are symbolic, and values can be missing. A transformation defines the feature space the estimator sees, so it is part of the fitted prediction procedure and must be reproduced at inference.</p>
    <h2>Prerequisites and a safe sequence</h2><p>Rows are examples and columns are features. First split data into training and held-out sets. Fit imputers, scalers, category vocabularies, and feature selectors only on training data; then apply the learned transformations to validation/test data. Otherwise information from the evaluation data leaks into training.</p>
    <h2>Common transformations</h2><ul><li><b>Missing values:</b> impute using a training statistic or a domain rule, and consider adding a missingness indicator.</li><li><b>Scaling:</b> standardization uses z=(x−μ<sub>train</sub>)/s<sub>train</sub>; min-max scaling maps a training range to a chosen interval. Scaling affects distance-based and gradient-based models, but tree splits usually do not need it.</li><li><b>Categories:</b> one-hot encoding creates indicator columns. Ordinal codes imply order and spacing, so use them only when that meaning is valid.</li><li><b>Skew/outliers:</b> inspect distributions; robust or log transforms may help when justified, but can change interpretation.</li></ul>
    <section class="nn-demo" aria-labelledby="prep-title"><h3 id="prep-title">Apply a small training-fitted pipeline</h3><p>Training ages are [20, 30, missing], incomes are [20, 40, 60], and cities are [North, South, North]. Toggle transformations. The mean and scale below are learned from the training rows only.</p><div class="nn-control-grid"><label class="prep-check"><input id="prep-impute" type="checkbox" checked> Impute missing age with training mean</label><label class="prep-check"><input id="prep-scale" type="checkbox" checked> Standardize income</label><label class="prep-check"><input id="prep-onehot" type="checkbox" checked> One-hot encode city</label></div><div id="prep-table" class="table-scroll"></div><p id="prep-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Numerical example and workflow</h2><div class="worked-example"><p><strong>Given.</strong> Training ages <code>[20, 30, missing]</code> and incomes <code>[20, 40, 60]</code>.</p><p><strong>Fit statistics on training rows.</strong></p><p class="nn-equation">age mean = (20 + 30)/2 = 25<br>income mean = (20 + 40 + 60)/3 = 40<br>population standard deviation = √(800/3) ≈ 16.33</p><p><strong>Transform.</strong> Impute the missing age with 25 and standardize income using <var>z = (x − μ)/σ</var>:</p><p class="nn-equation">income z-scores ≈ [−1.225, 0, 1.225]</p><p><strong>Apply safely.</strong> Fit each transformation on training rows, then call <code>transform</code> on held-out rows. A pipeline preserves this order and refits preprocessing inside each cross-validation fold.</p></div>
    <pre><code class="language-python">from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression

numeric = make_pipeline(SimpleImputer(strategy="mean"), StandardScaler())
prep = ColumnTransformer([
    ("numeric", numeric, ["age", "income"]),
    ("city", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = make_pipeline(prep, LogisticRegression())
model.fit(train_frame, y_train)  # fit transforms on training data only
predictions = model.predict(test_frame)</code></pre><p>The transformation usually costs O(np) for n rows and p features; storing a dense one-hot matrix may be O(nq) for q categories, while sparse output can be much smaller. Validate unknown categories, units, and missingness at inference.</p>
    <h2>Applications and misconceptions</h2><p>Preprocessing appears in medical records, text, sensors, and business tables. “Normalize” can mean different operations; name the formula. Scaling does not make data normal. Imputation does not recover the true missing value. Fitting a scaler before splitting can bias evaluation even if targets are never used.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. Why split before fitting a scaler?</summary><p>The scaler's mean and standard deviation are learned from data. Including held-out rows lets the evaluation distribution influence training-time preprocessing.</p></details><details><summary>2. Does standardization guarantee a Gaussian feature?</summary><p>No. It recenters and rescales using mean and standard deviation; it does not change an arbitrary distribution into a normal one.</p></details><details><summary>3. Why can ordinal encoding mislead a linear model?</summary><p>Codes such as North=0 and South=1 impose an order and a one-unit distance that may have no real meaning.</p></details><details><summary>4. What should an encoder do with a category not seen during training?</summary><p>The deployment policy should be explicit. OneHotEncoder(handle_unknown="ignore") avoids an exception but maps the unseen value to all-zero indicators for that feature.</p></details><details><summary>5. Why put preprocessing in a pipeline for cross-validation?</summary><p>Each fold then fits its own transformation from only that fold's training subset and applies it to that fold's validation subset.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. Training values are [2,4,6]. Compute the standardized value of 6 using population standard deviation.</summary><p>Mean=4. Population variance=((−2)²+0²+2²)/3=8/3, so standard deviation≈1.633. z=(6−4)/1.633≈1.225.</p></details><details><summary>2. A test row has a category absent from training. Should you refit the encoder on train+test?</summary><p>No. That leaks held-out feature distribution into the fitted preprocessing. Use a defined unknown-category policy and keep the test set out of fitting.</p></details><details><summary>3. Coding exercise: why is SimpleImputer inside the pipeline instead of run once on all rows?</summary><p>Cross-validation clones and fits the pipeline separately in each fold, keeping validation-fold statistics out of the imputer's learned fill value.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Preprocessing is part of the model and must be fitted only on training data.</li><li>Choose transformations based on feature meaning and estimator behavior.</li><li>Pipelines help keep training, cross-validation, and inference transformations consistent.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>Official documentation:</b> scikit-learn <i>Preprocessing data</i> explains scaling, imputation, encoding, and transformations. <a href="https://scikit-learn.org/stable/modules/preprocessing.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>Official documentation:</b> scikit-learn <i>Common pitfalls and recommended practices</i> covers leakage and pipelines. <a href="https://scikit-learn.org/stable/common_pitfalls.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>Official API:</b> <code>ColumnTransformer</code> applies different transformations to named feature columns. <a href="https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html" target="_blank" rel="noopener noreferrer">Read the reference</a>.</li></ol>
</div>`,

        'linear-regression': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Derive the line model, compute predictions and mean squared error, interpret least-squares fitting, and recognize assumptions and extrapolation limits.</p></aside>
    <h2>What linear regression does</h2><p>Linear regression predicts a numeric target as a weighted sum of features. It is a strong baseline because its parameters and residuals are inspectable, and it gives a clear objective to optimize. “Linear” refers to linearity in coefficients; transformed features can make the relationship nonlinear in x.</p>
    <h2>Prerequisites and notation</h2><p>For example i, features are xᵢ∈ℝ<sup>d</sup>, target yᵢ∈ℝ, coefficients w, and intercept b. Prediction is ŷᵢ=wᵀxᵢ+b. Ordinary least squares (OLS) minimizes the residual sum of squares Σ(yᵢ−ŷᵢ)²; MSE divides that sum by n. The residual rᵢ=yᵢ−ŷᵢ is observed minus predicted.</p>
    <h2>Step-by-step numerical example</h2><div class="worked-example"><p><strong>Given.</strong> Observations <var>(0,1), (1,2), (2,2), (3,4)</var>; fit <var>ŷ = wx + b</var>.</p><p><strong>Compute the sample means.</strong></p><p class="nn-equation">x̄ = (0 + 1 + 2 + 3)/4 = 1.5 &nbsp;&nbsp; ȳ = (1 + 2 + 2 + 4)/4 = 2.25</p><p><strong>Compute slope and intercept.</strong> The centered cross-product sum is 4.5 and the centered square sum for <var>x</var> is 5:</p><p class="nn-equation">w = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)² = 4.5/5 = 0.9<br>b = ȳ − wx̄ = 2.25 − 0.9(1.5) = 0.9</p><p><strong>Check predictions and error.</strong></p><p class="nn-equation">ŷ = [0.9, 1.8, 2.7, 3.6]<br>squared errors = [0.01, 0.04, 0.49, 0.16]<br>MSE = (0.01 + 0.04 + 0.49 + 0.16)/4 = 0.175</p><p><strong>Interpretation.</strong> The fitted line is <var>ŷ = 0.9x + 0.9</var>; the mean squared residual on these four points is 0.175.</p></div>
    <section class="nn-demo" aria-labelledby="linreg-title"><h3 id="linreg-title">Tune the line and watch its squared error</h3><p>These four fixed points are the example above. Change slope and intercept to see predictions and mean squared error update.</p><div class="nn-control-grid"><label>Slope w <output id="lr-slope-value">0.9</output><input id="lr-slope" type="range" min="-1" max="2" value="0.9" step="0.05"></label><label>Intercept b <output id="lr-intercept-value">0.9</output><input id="lr-intercept" type="range" min="-1" max="3" value="0.9" step="0.05"></label></div><svg id="lr-chart" class="math-plot" viewBox="0 0 420 280" role="img" aria-label="Scatter plot with adjustable regression line"><line class="plot-axis" x1="42" y1="238" x2="400" y2="238"/><line class="plot-axis" x1="42" y1="20" x2="42" y2="238"/><line id="lr-line" class="plot-fit" x1="42" y1="200" x2="400" y2="100"/><g id="lr-points"></g></svg><p id="lr-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Matrix form and fitting</h2><p>Stack examples into design matrix X and targets into y. Then OLS solves ŵ=argmin<sub>w</sub>||Xw−y||². If X has full column rank, the normal-equation solution is (XᵀX)<sup>−1</sup>Xᵀy, but production solvers generally use more numerically stable QR or SVD methods rather than explicitly inverting XᵀX. An intercept can be represented by a column of ones.</p>
    <pre><code class="language-python">import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

X = np.array([[0], [1], [2], [3]], dtype=float)
y = np.array([1, 2, 2, 4], dtype=float)
model = LinearRegression().fit(X, y)
prediction = model.predict(X)
print(model.coef_[0], model.intercept_)  # 0.9, 0.9
print(mean_squared_error(y, prediction))  # 0.175</code></pre>
    <h2>Complexity and assumptions</h2><p>For n rows and d features, one prediction pass costs O(nd). Dense least squares by SVD costs roughly O(max(n,d)·min(n,d)²), with memory O(nd), though exact solver cost and sparse methods vary. For classical statistical inference, assumptions such as mean structure, independence, and error variance matter; for prediction, held-out performance is central. Correlated features can make coefficients unstable even when predictions remain reasonable.</p>
    <h2>Applications and limits</h2><p>Use it for trend estimation, forecasting baselines, effect summaries, and numeric outcomes. A fitted line does not prove causality. Outliers can dominate squared loss, extrapolation can be unreliable, and a straight relationship may be misspecified. Polynomial terms and interactions remain linear in their coefficients but need careful validation.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What does the intercept b represent?</summary><p>The predicted target when all input features are zero. Whether that is meaningful depends on the feature origin and scaling.</p></details><details><summary>2. Why square residuals in OLS?</summary><p>Squared residuals penalize large errors more and form a smooth convex objective. This choice is not automatically robust to outliers.</p></details><details><summary>3. Does a high R² establish a causal relationship?</summary><p>No. R² describes fit relative to a baseline on the evaluated data; causal claims need a design and assumptions about confounding.</p></details><details><summary>4. Why can correlated columns make coefficients unstable?</summary><p>Several coefficient combinations can produce similar predictions. Small data changes can then cause large coefficient changes.</p></details><details><summary>5. What does “linear” mean in polynomial regression?</summary><p>The prediction is linear in fitted coefficients, even though features such as x² make the curve nonlinear in x.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. For yhat=2x+1, find the prediction and residual for x=3,y=8.</summary><p>Prediction=2×3+1=7. Residual=y−yhat=8−7=1.</p></details><details><summary>2. Actual values are [2,4] and predictions [1,6]. Find MSE.</summary><p>Squared errors are 1 and 4, so MSE=(1+4)/2=2.5.</p></details><details><summary>3. Coding exercise: add a second feature to the sklearn example and describe the new coefficient meaning.</summary><p>Make X shape (n,2), such as columns for x and x². Each coefficient is the fitted change per unit of its feature, holding the other included feature fixed; interpretation depends on units and correlation.</p></details></div>
    <h2>Key takeaways</h2><ul><li>OLS chooses coefficients to minimize squared residuals.</li><li>Matrix notation scales the same weighted-sum idea to batches and many features.</li><li>Good fit is not causality, and unstable coefficients or extrapolation require caution.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>Official documentation:</b> scikit-learn <code>LinearRegression</code> solves ordinary least squares and documents coefficients and intercepts. <a href="https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html" target="_blank" rel="noopener noreferrer">Read the API reference</a>.</li><li><b>University text:</b> James, Witten, Hastie, and Tibshirani, <i>An Introduction to Statistical Learning</i>, free textbook with chapters on linear regression, model assessment, and regularization. <a href="https://www.statlearning.com/" target="_blank" rel="noopener noreferrer">Official book site and PDFs</a>.</li><li><b>University course notes:</b> Andrew Ng's Stanford CS229 notes derive supervised learning, linear regression, least squares, and gradient descent. <a href="https://cs229.stanford.edu/summer2023/cs229-notes1.pdf" target="_blank" rel="noopener noreferrer">Open the lecture notes PDF</a>.</li></ol>
</div>`,

        'probability-statistics': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Distinguish probability from observed frequency, calculate expectation and variance, apply Bayes' rule, and explain uncertainty in a model's data.</p></aside>
    <h2>Why machine learning needs probability</h2><p>Data are noisy, incomplete, and sampled from changing populations. Probability gives a language for uncertainty; statistics uses observed samples to estimate patterns and quantify how uncertain those estimates may be.</p>
    <h2>Prerequisites: events and random variables</h2><p>An event is a set of outcomes. A random variable <var>X</var> assigns a number to an outcome. For a discrete variable, a probability mass function p(x) sums to 1. For a continuous variable, a density integrates to 1; density height itself is not a probability. The cumulative distribution F(x)=P(X≤x) is a probability.</p>
    <h2>Expectation, variance, and samples</h2><p>The expected value μ=E[X] is a probability-weighted average, not necessarily a value that occurs. Variance Var(X)=E[(X−μ)²] measures squared spread; standard deviation σ is its square root and returns to the variable's units. For observations x₁,…,xₙ, the sample mean is x̄=(1/n)Σxᵢ. Sample variance commonly uses denominator n−1 when estimating population variance because the mean was estimated from the same sample.</p>
    <div class="worked-example"><p><strong>Given.</strong> Let <var>X</var> be the face of a fair six-sided die, so each value 1 through 6 has probability <var>1/6</var>.</p><p><strong>Find the expected value.</strong></p><p class="nn-equation">E[X] = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5</p><p><strong>Find the variance.</strong> Average the squared distance from the mean:</p><p class="nn-equation">Var(X) = [(1 − 3.5)² + (2 − 3.5)² + (3 − 3.5)² + (4 − 3.5)² + (5 − 3.5)² + (6 − 3.5)²]/6 = 35/12 ≈ 2.92</p><p><strong>Interpretation.</strong> A single roll is never 3.5. The expectation describes the long-run average over repeated rolls.</p></div>
    <h2>Conditional probability and Bayes' rule</h2><p>Conditional probability asks how likely <var>A</var> is among outcomes where <var>B</var> has happened. Bayes' rule reverses the conditioning; the base rate <var>P(D)</var> matters even when a test is accurate.</p><p class="nn-equation">P(A|B) = P(A∩B)/P(B), &nbsp; P(B) &gt; 0<br>P(D|+) = P(+|D)P(D)/P(+)</p>
    <section class="nn-demo" aria-labelledby="bayes-demo-title"><h3 id="bayes-demo-title">Why a positive test is not certainty</h3><p>Move prevalence, sensitivity, and false-positive rate. The simulation counts a population of 1,000 and applies Bayes' rule.</p><div class="nn-control-grid"><label>Prevalence P(D) <output id="bayes-prev-value">1%</output><input id="bayes-prev" type="range" min="1" max="50" value="1" step="1"></label><label>Sensitivity P(+|D) <output id="bayes-sens-value">99%</output><input id="bayes-sens" type="range" min="50" max="100" value="99" step="1"></label><label>False-positive rate P(+|not D) <output id="bayes-fpr-value">5%</output><input id="bayes-fpr" type="range" min="0" max="30" value="5" step="1"></label></div><div id="bayes-bars" class="bayes-bars" aria-label="Positive test results divided into true and false positives"></div><p id="bayes-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Statistics for ML</h2><p>Training rows form a sample, not the whole future population. Parameters are estimated from this sample; a validation set helps estimate generalization. Independence assumptions often fail for repeated measurements, households, users, or time series. A random split can then make evaluation too optimistic unless the split respects groups or time.</p>
    <pre><code class="language-python">import numpy as np

observations = np.array([2.0, 4.0, 4.0, 6.0])
mean = observations.mean()                 # 4.0
sample_variance = observations.var(ddof=1) # 2.67
print(mean, sample_variance)</code></pre><p>Use population variance (<code>ddof=0</code>) when describing the observed set itself; use a sample correction when estimating an unknown population variance under the usual assumptions.</p>
    <h2>Applications, limits, and misconceptions</h2><p>Probability supports calibrated predictions, uncertainty intervals, Bayesian reasoning, and generative models. A probability estimate is only as meaningful as its model and data. “99% accurate test” is ambiguous: sensitivity, specificity, and overall accuracy differ. Correlation describes association; it does not establish causation.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. Can a continuous random variable have positive density at x=2 while P(X=2)=0?</summary><p>Yes. Probability is area over an interval. For an ordinary continuous distribution, any single point has zero width and therefore zero probability.</p></details><details><summary>2. What does variance measure?</summary><p>The expected squared distance from the mean. Taking its square root gives standard deviation in the original units.</p></details><details><summary>3. Why does prevalence affect P(D|+)?</summary><p>The positive pool contains true positives and false positives. When disease is rare, even a small false-positive rate can create many more false positives than true positives.</p></details><details><summary>4. Is a sample mean guaranteed to equal the population mean?</summary><p>No. It varies from sample to sample. Under independent sampling with finite expectation it is an unbiased estimator, but finite samples still fluctuate.</p></details><details><summary>5. Why can random train/test splitting fail for patient records?</summary><p>Records from the same patient can appear in both sets, letting patient-specific patterns leak across the split. Split by patient or another deployment-relevant group.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. A rare condition affects 1% of 1,000 people. A test has 99% sensitivity and 5% false-positive rate. About how many true and false positives occur?</summary><p>There are 10 affected people, so about 9.9 true positives. Of 990 unaffected people, 0.05×990=49.5 are false positives.</p></details><details><summary>2. Using those counts, estimate P(D|+).</summary><p>9.9/(9.9+49.5)=9.9/59.4≈0.167, or about 16.7%. This is why the base rate matters.</p></details><details><summary>3. Data exercise: for [2,4,4,6], find the mean and sample variance.</summary><p>The mean is 4. Deviations are −2,0,0,2; squared deviations sum to 8. Divide by n−1=3, giving 8/3≈2.67.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Probability models uncertainty; statistics estimates from finite samples.</li><li>Expectation and variance summarize a distribution but do not describe every outcome.</li><li>Bayes' rule combines test evidence with base rates; evaluation must respect the data-generating process.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>University course:</b> Harvard Statistics 110, Joe Blitzstein, <i>Probability</i>, covering conditioning, Bayes' rule, random variables, expectation, and variance. <a href="https://stat110.hsites.harvard.edu/" target="_blank" rel="noopener noreferrer">Course materials and links to the free online companion text</a>.</li><li><b>Official documentation:</b> SciPy probability distributions and statistical functions. <a href="https://docs.scipy.org/doc/scipy/reference/stats.html" target="_blank" rel="noopener noreferrer">Read the reference</a>.</li><li><b>University textbook:</b> OpenIntro Statistics offers a free, openly licensed textbook with probability and inference foundations. <a href="https://www.openintro.org/book/os/" target="_blank" rel="noopener noreferrer">Read or download the book</a>.</li></ol>
</div>`,

        'calculus-gradients': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Interpret partial derivatives and gradients, apply the chain rule, estimate a derivative numerically, and connect gradients to model training.</p></aside>
    <h2>Why calculus appears in learning algorithms</h2><p>A model has adjustable parameters. To improve it, we need to know how a small parameter change affects a prediction or loss. Derivatives describe local change; gradients collect those derivatives for many parameters.</p>
    <h2>Prerequisites and notation</h2><p>For f:ℝ→ℝ, f′(x) is the limiting rate of change. For f(x,y), the partial derivative ∂f/∂x changes x while holding y fixed. The gradient ∇f=(∂f/∂x,∂f/∂y) points in the direction of steepest local increase under the ordinary Euclidean metric. Therefore −∇f points locally downhill. A directional derivative in unit direction u is ∇f·u.</p>
    <h2>Worked example: a two-parameter loss</h2><div class="worked-example"><p><strong>Define the objective.</strong> <var>f(x,y) = x² + 2y²</var>. Differentiate one variable at a time, holding the other fixed:</p><p class="nn-equation">∂f/∂x = 2x &nbsp;&nbsp; ∂f/∂y = 4y<br>∇f(x,y) = (2x, 4y)</p><p><strong>Evaluate at (1, −1).</strong></p><p class="nn-equation">f(1, −1) = 1² + 2(−1)² = 3<br>∇f(1, −1) = (2, −4)</p><p><strong>Interpretation.</strong> A small step <var>ε</var> in unit direction <var>u</var> changes the objective approximately by <var>ε∇f·u</var>. Along the negative gradient, the directional derivative is <var>∇f·(−∇f) = −||∇f||²</var>, which is negative unless the gradient is zero.</p></div>
    <section class="nn-demo" aria-labelledby="grad-demo-title"><h3 id="grad-demo-title">Explore a gradient on an elliptical loss surface</h3><p>The contour lines are f(x,y)=x²+2y². Drag x and y to move the point; the arrow shows ∇f at that point.</p><div class="nn-control-grid"><label>x <output id="grad-x-value">1.0</output><input id="grad-x" type="range" min="-2" max="2" value="1" step="0.1"></label><label>y <output id="grad-y-value">−1.0</output><input id="grad-y" type="range" min="-2" max="2" value="-1" step="0.1"></label></div><svg id="grad-plane" class="math-plot" viewBox="0 0 360 260" role="img" aria-label="Elliptical loss contours and gradient vector"><line class="plot-axis" x1="35" y1="130" x2="325" y2="130"/><line class="plot-axis" x1="180" y1="20" x2="180" y2="240"/><ellipse class="contour" cx="180" cy="130" rx="30" ry="21"/><ellipse class="contour" cx="180" cy="130" rx="60" ry="42"/><ellipse class="contour" cx="180" cy="130" rx="90" ry="63"/><line id="grad-arrow" class="vector-output" x1="180" y1="130" x2="210" y2="172"/><circle id="grad-point" r="5" cx="210" cy="172"/></svg><p id="grad-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Chain rule and computational graphs</h2><p>If z=g(y) and y=f(x), then dz/dx=(dz/dy)(dy/dx). For a chain of operations, gradients flow backward by multiplying local derivatives. With vectors, Jacobian matrices represent these derivatives; implementations usually use Jacobian-vector or vector-Jacobian products without forming a huge matrix. This is the calculus behind backpropagation.</p>
    <h2>Finite differences and Python</h2><p>A central finite-difference estimate is f′(x)≈[f(x+h)−f(x−h)]/(2h). It is useful as a small numerical check, though rounding and the choice of h matter.</p><pre><code class="language-python">def loss(x, y):
    return x * x + 2 * y * y

x, y, h = 1.0, -1.0, 1e-5
dx = (loss(x + h, y) - loss(x - h, y)) / (2 * h)
dy = (loss(x, y + h) - loss(x, y - h)) / (2 * h)
print(round(dx, 4), round(dy, 4))  # 2.0 -4.0</code></pre><p>For a computational graph with P scalar parameters, reverse-mode differentiation computes the gradient of one scalar loss with work proportional to the graph's operations, commonly within a small constant factor of a forward evaluation.</p>
    <h2>Applications and limitations</h2><p>Gradients drive neural-network learning, logistic regression, and continuous optimization. A derivative is local: it does not promise the step is globally best. At nondifferentiable points, models may use subgradients or piecewise derivatives. Discrete decisions and black-box systems need other estimators or methods.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What is held fixed in ∂f/∂x for f(x,y)?</summary><p>All other inputs, including y. It measures the local change from varying x alone.</p></details><details><summary>2. For f=x²+2y² at (1,−1), what is the gradient?</summary><p>(2x,4y)=(2,−4).</p></details><details><summary>3. Why does the negative gradient initially decrease a differentiable function?</summary><p>The directional derivative along −∇f is −||∇f||², which is negative wherever the gradient is nonzero.</p></details><details><summary>4. Does a zero gradient always mean a global minimum?</summary><p>No. It can be a local maximum, saddle point, or flat stationary point; global convexity provides stronger guarantees.</p></details><details><summary>5. Why use reverse-mode differentiation for a neural network loss?</summary><p>There is usually one scalar loss and many parameters. Reverse mode efficiently computes derivatives of that scalar with respect to all intermediate values and parameters.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. For f(x,y)=3x²+y, find both partial derivatives at (2,5).</summary><p>∂f/∂x=6x=12 and ∂f/∂y=1. The gradient is (12,1).</p></details><details><summary>2. Estimate the central difference for f(x)=x² at x=3 with h=0.01.</summary><p>[(3.01)²−(2.99)²]/0.02=(9.0601−8.9401)/0.02=6, matching the exact derivative 2x=6.</p></details><details><summary>3. If ∇f=(3,4), what is the directional derivative along u=(0.6,0.8)?</summary><p>u has unit length. ∇f·u=3(0.6)+4(0.8)=1.8+3.2=5, so f increases at rate 5 per unit distance in that direction.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Partial derivatives measure coordinate-wise local change; the gradient collects them.</li><li>The chain rule lets gradients pass through compositions of operations.</li><li>Gradients provide local directions, while step size and loss geometry determine optimization behavior.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>University course:</b> MIT OpenCourseWare, <i>Calculus Revisited: Multivariable Calculus</i>, guides to partial derivatives, gradients, and directional derivatives. <a href="https://ocw.mit.edu/courses/res-18-007-calculus-revisited-multivariable-calculus-fall-2011/pages/study-materials/" target="_blank" rel="noopener noreferrer">Open study materials</a>.</li><li><b>Official documentation:</b> PyTorch automatic differentiation notes explain autograd and gradient computation. <a href="https://docs.pytorch.org/docs/stable/notes/autograd.html" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li><li><b>University textbook:</b> Stephen Boyd and Lieven Vandenberghe, <i>Convex Optimization</i>, freely available from Stanford and UCLA; Chapters 3–4 cover gradients and optimality. <a href="https://web.stanford.edu/~boyd/cvxbook/" target="_blank" rel="noopener noreferrer">Book, PDF, and slides</a>.</li></ol>
</div>`,

        'mathematical-optimization': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Translate fitting into an optimization problem, read a gradient-descent update, diagnose step-size behavior, and distinguish a local solution from a global guarantee.</p></aside>
    <h2>What optimization solves</h2><p>A learning problem chooses parameters θ to minimize an objective J(θ), often the average training loss plus a penalty. Optimization is the procedure that searches parameter space. The objective, constraints, initialization, and optimizer together determine the result.</p>
    <h2>Prerequisites and notation</h2><p>For an unconstrained differentiable objective, a stationary point satisfies ∇J(θ)=0. Gradient descent updates θ<sub>t+1</sub>=θ<sub>t</sub>−η∇J(θ<sub>t</sub>), where η&gt;0 is the learning rate. This is a local first-order step. Convexity means every local minimum is global; neural-network objectives are generally nonconvex, although useful solutions can still be found.</p>
    <h2>Worked numerical step</h2><div class="worked-example"><p><strong>Objective and gradient.</strong></p><p class="nn-equation">J(x,y) = (x − 2)² + 4(y + 1)²<br>∇J(x,y) = (2(x − 2), 8(y + 1))</p><p><strong>Start and substitute.</strong> At <var>(x₀,y₀) = (−3,3)</var> with <var>η = 0.05</var>:</p><p class="nn-equation">J(−3,3) = 25 + 64 = 89<br>∇J(−3,3) = (−10, 32)<br>(x₁,y₁) = (−3,3) − 0.05(−10,32) = (−2.5, 1.4)</p><p><strong>Check the new loss.</strong></p><p class="nn-equation">J(−2.5,1.4) = (−4.5)² + 4(2.4)² = 20.25 + 23.04 = 43.29</p><p><strong>Interpretation.</strong> This update lowers the objective from 89 to 43.29. The check compares the actual objective values before and after the step.</p></div>
    <section class="nn-demo" aria-labelledby="opt-demo-title"><h3 id="opt-demo-title">Walk downhill on a quadratic surface</h3><p>The contours show J(x,y). Adjust η, then step or run several updates. This quadratic's largest Hessian eigenvalue is 8; constant-step descent converges for this example when 0&lt;η&lt;2/8=0.25.</p><div class="nn-control-grid"><label>Learning rate η <output id="opt-rate-value">0.05</output><input id="opt-rate" type="range" min="0.01" max="0.30" value="0.05" step="0.01"></label></div><div class="nn-button-row"><button id="opt-step" class="nn-demo-button primary" type="button">One gradient step</button><button id="opt-run" class="nn-demo-button" type="button">Run 8 steps</button><button id="opt-reset" class="nn-demo-button" type="button">Reset</button></div><svg id="opt-plane" class="math-plot" viewBox="0 0 360 260" role="img" aria-label="Optimization trajectory on elliptical quadratic contours"><line class="plot-axis" x1="35" y1="130" x2="325" y2="130"/><line class="plot-axis" x1="180" y1="20" x2="180" y2="240"/><ellipse class="contour" cx="238" cy="101" rx="24" ry="15"/><ellipse class="contour" cx="238" cy="101" rx="48" ry="30"/><ellipse class="contour" cx="238" cy="101" rx="72" ry="45"/><polyline id="opt-trail" class="plot-trail" points=""/><circle id="opt-point" class="plot-point" r="5" cx="0" cy="0"/></svg><p id="opt-result" class="nn-live-result" aria-live="polite"></p></section>
    <h2>Objective, constraints, and regularization</h2><p>Empirical risk is J(θ)=(1/n)Σ<sub>i</sub>ℓ(f<sub>θ</sub>(x<sub>i</sub>),y<sub>i</sub>). A regularized objective adds Ω(θ), for example J(θ)+λ||θ||². Constraints restrict allowable θ, such as probabilities summing to one. The optimizer minimizes the written objective; it does not know whether the chosen data or objective captures the real goal.</p>
    <h2>Beyond vanilla gradient descent</h2><p>Stochastic gradient descent estimates gradients from subsets of examples; momentum accumulates a smoothed direction. Adaptive methods scale coordinates using past gradient statistics. Line search selects a step using function evaluations, while second-order methods also use curvature. These methods trade computation, memory, noise, and robustness; none is universally best.</p>
    <pre><code class="language-python">def objective(x, y):
    return (x - 2) ** 2 + 4 * (y + 1) ** 2

def gradient(x, y):
    return 2 * (x - 2), 8 * (y + 1)

x, y, rate = -3.0, 3.0, 0.05
gx, gy = gradient(x, y)
x, y = x - rate * gx, y - rate * gy
print(round(x, 2), round(y, 2), round(objective(x, y), 2))
# -2.5 1.4 43.29</code></pre><p>For a dense model with P parameters, storing the parameter and gradient vectors takes O(P) memory; evaluating the objective and gradient costs depend on the model, typically proportional to its forward/backward computation. Each iteration repeats that cost.</p>
    <h2>Applications and limitations</h2><p>Optimization fits regression, classifiers, neural networks, and constrained resource plans. A large learning rate can overshoot or diverge; a tiny one can make progress slowly. Flat regions, saddle points, noisy gradients, poor scaling, and local minima complicate nonconvex problems. Training loss decreasing does not guarantee good validation performance.</p>
    <h2>Check your understanding</h2><div class="nn-questions"><details><summary>1. What role does η play in gradient descent?</summary><p>It scales the gradient step. It is not the gradient itself and does not have a universally correct value.</p></details><details><summary>2. Why does −∇J point downhill locally?</summary><p>The directional derivative along the negative gradient is −||∇J||², negative at nonstationary differentiable points.</p></details><details><summary>3. Why is a stationary point not automatically a minimum?</summary><p>Its gradient is zero, but curvature may make it a maximum or saddle. A convex objective gives stronger global guarantees.</p></details><details><summary>4. What changes when training uses a mini-batch?</summary><p>The gradient is computed from a subset of examples, reducing work per step and adding sampling noise relative to the full-data gradient.</p></details><details><summary>5. Does the optimizer decide which metric matters?</summary><p>No. It minimizes the objective supplied to it. Evaluation metrics and deployment goals must be selected separately.</p></details></div>
    <h2>Practice problems</h2><div class="nn-questions"><details><summary>1. For J(w)=(w−3)², start at w=0 with η=0.1. Find one update.</summary><p>J′(w)=2(w−3), so J′(0)=−6. Then w₁=0−0.1(−6)=0.6.</p></details><details><summary>2. For the article's quadratic, compute J at (−2.5,1.4).</summary><p>(−2.5−2)²+4(1.4+1)²=20.25+4(5.76)=43.29.</p></details><details><summary>3. If the gradient is zero at a point, what extra fact would let you call it a global minimum?</summary><p>For a differentiable convex objective, any stationary point is a global minimizer. Without convexity, more analysis is needed.</p></details></div>
    <h2>Key takeaways</h2><ul><li>Optimization searches for parameters that minimize an explicitly defined objective.</li><li>Gradient descent uses local slope information and a chosen step size.</li><li>Convexity creates global guarantees; real ML objectives and generalization require additional reasoning.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references"><li><b>University textbook:</b> Stephen Boyd and Lieven Vandenberghe, <i>Convex Optimization</i> (2004), a foundational treatment of convex objectives, gradients, constraints, and optimality; the authors provide the book openly online. <a href="https://web.stanford.edu/~boyd/cvxbook/" target="_blank" rel="noopener noreferrer">Official book page and PDF</a>.</li><li><b>Official documentation:</b> SciPy <code>optimize</code> provides practical algorithms for unconstrained and constrained optimization. <a href="https://docs.scipy.org/doc/scipy/reference/optimize.html" target="_blank" rel="noopener noreferrer">Read the API guide</a>.</li><li><b>University course:</b> Stanford EE364A materials on convex optimization and algorithms. <a href="https://web.stanford.edu/class/ee364a/" target="_blank" rel="noopener noreferrer">Browse the course</a>.</li></ol>
</div>`,

    };

    const $ = (root, selector) => root.querySelector(selector);
    const number = (value, places = 2) => Number(value).toFixed(places).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');

    function mountLinearAlgebra(root) {
        const names = ['a11', 'a12', 'a21', 'a22', 'x1', 'x2'];
        const inputs = Object.fromEntries(names.map(name => [name, $(root, `#la-${name}`)]));
        const outputs = Object.fromEntries(names.map(name => [name, $(root, `#la-${name}-value`)]));
        const inputVector = $(root, '#la-input-vector'), outputVector = $(root, '#la-output-vector'), point = $(root, '#la-output-point'), result = $(root, '#la-result');
        function render() {
            const v = Object.fromEntries(names.map(name => [name, Number(inputs[name].value)]));
            names.forEach(name => outputs[name].textContent = number(v[name], 0));
            const y1 = v.a11 * v.x1 + v.a12 * v.x2, y2 = v.a21 * v.x1 + v.a22 * v.x2;
            const max = Math.max(1, Math.abs(v.x1), Math.abs(v.x2), Math.abs(y1), Math.abs(y2));
            const scale = Math.min(28, 125 / max), sx = 180 + v.x1 * scale, sy = 130 - v.x2 * scale, tx = 180 + y1 * scale, ty = 130 - y2 * scale;
            inputVector.setAttribute('x2', sx); inputVector.setAttribute('y2', sy);
            outputVector.setAttribute('x2', tx); outputVector.setAttribute('y2', ty);
            point.setAttribute('cx', tx); point.setAttribute('cy', ty);
            window.conceptLabMath.setText(result, `Row 1: ${v.a11}×${v.x1} + ${v.a12}×${v.x2} = ${y1}. Row 2: ${v.a21}×${v.x1} + ${v.a22}×${v.x2} = ${y2}. Therefore Ax = (${number(y1)}, ${number(y2)}).`);
            root.querySelector('#la-plane').setAttribute('aria-label', `Input vector (${v.x1}, ${v.x2}) maps to (${number(y1)}, ${number(y2)}).`);
        }
        names.forEach(name => inputs[name].addEventListener('input', render));
        render();
    }

    function mountBayes(root) {
        const prev = $(root, '#bayes-prev'), sens = $(root, '#bayes-sens'), fpr = $(root, '#bayes-fpr');
        const prevValue = $(root, '#bayes-prev-value'), sensValue = $(root, '#bayes-sens-value'), fprValue = $(root, '#bayes-fpr-value');
        const bars = $(root, '#bayes-bars'), result = $(root, '#bayes-result');
        function render() {
            const prevalence = Number(prev.value) / 100, sensitivity = Number(sens.value) / 100, falsePositive = Number(fpr.value) / 100;
            const diseased = 1000 * prevalence, healthy = 1000 - diseased, truePositive = diseased * sensitivity, falsePositiveCount = healthy * falsePositive;
            const positiveTotal = truePositive + falsePositiveCount, posterior = positiveTotal ? truePositive / positiveTotal : 0;
            prevValue.textContent = `${prev.value}%`; sensValue.textContent = `${sens.value}%`; fprValue.textContent = `${fpr.value}%`;
            const trueWidth = positiveTotal ? truePositive / positiveTotal * 100 : 0;
            bars.innerHTML = `<span class="bayes-true" style="width:${trueWidth}%">True positives ${number(truePositive, 1)}</span><span class="bayes-false" style="width:${100 - trueWidth}%">False positives ${number(falsePositiveCount, 1)}</span>`;
            bars.setAttribute('aria-label', `${number(truePositive, 1)} true positives and ${number(falsePositiveCount, 1)} false positives among positive tests.`);
            window.conceptLabMath.setText(result, `Among 1,000 people: ${number(diseased, 1)} have the condition; ${number(truePositive, 1)} test positive. Of ${number(healthy, 1)} without it, ${number(falsePositiveCount, 1)} test positive. P(condition | positive) = ${number(truePositive, 1)} ÷ ${number(positiveTotal, 1)} = ${(posterior * 100).toFixed(1)}%.`);
        }
        [prev, sens, fpr].forEach(input => input.addEventListener('input', render));
        render();
    }

    function mountGradient(root) {
        const x = $(root, '#grad-x'), y = $(root, '#grad-y'), xValue = $(root, '#grad-x-value'), yValue = $(root, '#grad-y-value');
        const point = $(root, '#grad-point'), arrow = $(root, '#grad-arrow'), result = $(root, '#grad-result');
        function render() {
            const xv = Number(x.value), yv = Number(y.value), loss = xv * xv + 2 * yv * yv, gx = 2 * xv, gy = 4 * yv;
            const px = 180 + xv * 45, py = 130 - yv * 45, factor = 12;
            xValue.textContent = number(xv, 1); yValue.textContent = number(yv, 1);
            point.setAttribute('cx', px); point.setAttribute('cy', py);
            arrow.setAttribute('x1', px); arrow.setAttribute('y1', py); arrow.setAttribute('x2', px + gx * factor); arrow.setAttribute('y2', py - gy * factor);
            window.conceptLabMath.setText(result, `At (${number(xv, 1)}, ${number(yv, 1)}), f=${number(loss)}, ∇f=(${number(gx)}, ${number(gy)}). A small move in the arrow direction raises f; the negative-gradient direction lowers it locally.`);
        }
        [x, y].forEach(input => input.addEventListener('input', render));
        render();
    }

    function mountOptimization(root) {
        const rate = $(root, '#opt-rate'), rateValue = $(root, '#opt-rate-value'), trail = $(root, '#opt-trail'), point = $(root, '#opt-point'), result = $(root, '#opt-result');
        let x = -3, y = 3, history = [[x, y]], step = 0, previousLoss = 89;
        const objective = (a, b) => (a - 2) ** 2 + 4 * (b + 1) ** 2;
        function render() {
            const loss = objective(x, y), scale = 15, px = 238 + (x - 2) * scale, py = 101 - (y + 1) * scale;
            rateValue.textContent = Number(rate.value).toFixed(2);
            trail.setAttribute('points', history.map(([hx, hy]) => `${238 + (hx - 2) * scale},${101 - (hy + 1) * scale}`).join(' '));
            point.setAttribute('cx', px); point.setAttribute('cy', py);
            const status = rate.value >= 0.25 && step ? (loss > previousLoss ? ' The current step is outside this quadratic\'s stable constant-rate range.' : '') : '';
            window.conceptLabMath.setText(result, `Step ${step}: (x,y)=(${number(x)}, ${number(y)}), J=${number(loss)}. Learning rate η=${Number(rate.value).toFixed(2)}.${status}`);
            $(root, '#opt-plane').setAttribute('aria-label', `Optimization at step ${step}, x ${number(x)}, y ${number(y)}, loss ${number(loss)}.`);
        }
        function takeStep() { const eta = Number(rate.value), gx = 2 * (x - 2), gy = 8 * (y + 1); previousLoss = objective(x, y); x -= eta * gx; y -= eta * gy; step++; history.push([x, y]); render(); }
        function reset() { x = -3; y = 3; history = [[x, y]]; step = 0; previousLoss = objective(x, y); render(); }
        $(root, '#opt-step').addEventListener('click', takeStep);
        $(root, '#opt-run').addEventListener('click', () => { for (let i = 0; i < 8; i++) takeStep(); });
        $(root, '#opt-reset').addEventListener('click', reset);
        rate.addEventListener('input', render);
        render();
    }

    function mountParadigms(root) {
        const descriptions = {
            supervised: ['Labeled examples', 'Input + known target → fit a predictor → predict a target for a new input.', 'Example: learn from historical messages labeled spam/not spam.'],
            unsupervised: ['Unlabeled observations', 'Input only → find a useful structure or representation → inspect whether it serves the task.', 'Example: group similar customers for exploration.'],
            reinforcement: ['Actions and rewards', 'State → choose action → receive reward and next state → improve a policy over repeated interaction.', 'Example: learn a control policy from simulated robot experience.']
        };
        const scene = $(root, '#paradigm-scene'), result = $(root, '#paradigm-result');
        function render(kind) {
            const [label, workflow, example] = descriptions[kind];
            scene.innerHTML = `<b>${label}</b><div class="paradigm-flow">${workflow.split(' → ').map((step, index) => `<span>${index + 1}. ${step}</span>`).join('')}</div>`;
            window.conceptLabMath.setText(result, example);
            root.querySelectorAll('[data-paradigm]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.paradigm === kind)));
        }
        root.querySelectorAll('[data-paradigm]').forEach(button => button.addEventListener('click', () => render(button.dataset.paradigm)));
        render('supervised');
    }

    function mountPreprocessing(root) {
        const impute = $(root, '#prep-impute'), scale = $(root, '#prep-scale'), onehot = $(root, '#prep-onehot');
        const table = $(root, '#prep-table'), result = $(root, '#prep-result');
        const rows = [{ id: 'A', age: 20, income: 20, city: 'North' }, { id: 'B', age: 30, income: 40, city: 'South' }, { id: 'C', age: null, income: 60, city: 'North' }];
        function render() {
            const headers = ['row', 'age', 'income', ...(onehot.checked ? ['city_North', 'city_South'] : ['city'])];
            const transformed = rows.map(row => {
                const age = row.age === null && impute.checked ? '25 (imputed)' : row.age === null ? 'missing' : row.age;
                const income = scale.checked ? number((row.income - 40) / Math.sqrt(800 / 3)) : row.income;
                return [row.id, age, income, ...(onehot.checked ? [Number(row.city === 'North'), Number(row.city === 'South')] : [row.city])];
            });
            table.innerHTML = `<table><thead><tr>${headers.map(header => `<th scope="col">${header}</th>`).join('')}</tr></thead><tbody>${transformed.map(row => `<tr>${row.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
            window.conceptLabMath.setText(result, `Transforms enabled: ${[impute.checked && 'mean imputation (25)', scale.checked && 'z-score scaling (train mean 40, σ≈16.33)', onehot.checked && 'one-hot city encoding'].filter(Boolean).join('; ') || 'none'}. These statistics come only from this training sample.`);
        }
        [impute, scale, onehot].forEach(control => control.addEventListener('change', render));
        render();
    }

    function mountLinearRegression(root) {
        const slope = $(root, '#lr-slope'), intercept = $(root, '#lr-intercept'), slopeValue = $(root, '#lr-slope-value'), interceptValue = $(root, '#lr-intercept-value');
        const line = $(root, '#lr-line'), points = $(root, '#lr-points'), result = $(root, '#lr-result');
        const data = [[0, 1], [1, 2], [2, 2], [3, 4]];
        const px = x => 42 + x / 3 * 358, py = y => 238 - (y + 2) / 12 * 218;
        points.innerHTML = data.map(([x, y]) => `<circle class="data-point" cx="${px(x)}" cy="${py(y)}" r="5" aria-label="(${x}, ${y})"/>`).join('');
        function render() {
            const w = Number(slope.value), b = Number(intercept.value);
            const losses = data.map(([x, y]) => (y - (w * x + b)) ** 2), mse = losses.reduce((sum, value) => sum + value, 0) / data.length;
            slopeValue.textContent = w.toFixed(2); interceptValue.textContent = b.toFixed(2);
            line.setAttribute('x1', px(0)); line.setAttribute('y1', py(b)); line.setAttribute('x2', px(3)); line.setAttribute('y2', py(3 * w + b));
            window.conceptLabMath.setText(result, `ŷ=${number(w)}x+${number(b)}. Squared residuals: ${losses.map(value => number(value)).join(', ')}. MSE=${number(mse, 3)}.`);
        }
        [slope, intercept].forEach(input => input.addEventListener('input', render));
        render();
    }

    function mountLogistic(root) {
        const w = $(root, '#logit-w'), b = $(root, '#logit-b'), x = $(root, '#logit-x'), threshold = $(root, '#logit-t');
        const values = ['w', 'b', 'x', 't'].map(key => $(root, `#logit-${key}-value`));
        const curve = $(root, '#logit-curve'), thresholdLine = $(root, '#logit-threshold'), marker = $(root, '#logit-marker'), point = $(root, '#logit-point'), result = $(root, '#logit-result');
        const sigmoid = value => 1 / (1 + Math.exp(-value)), px = value => 40 + (value + 4) / 8 * 360, py = probability => 235 - probability * 210;
        function render() {
            const weight = Number(w.value), bias = Number(b.value), input = Number(x.value), tau = Number(threshold.value), probability = sigmoid(weight * input + bias), label = probability >= tau ? 1 : 0;
            values[0].textContent = weight.toFixed(1); values[1].textContent = bias.toFixed(1); values[2].textContent = input.toFixed(1); values[3].textContent = tau.toFixed(2);
            const coords = [];
            for (let i = 0; i <= 80; i++) { const xv = -4 + i / 10; coords.push(`${i ? 'L' : 'M'}${px(xv)},${py(sigmoid(weight * xv + bias))}`); }
            curve.setAttribute('d', coords.join(' '));
            thresholdLine.setAttribute('y1', py(tau)); thresholdLine.setAttribute('y2', py(tau));
            marker.setAttribute('x1', px(input)); marker.setAttribute('x2', px(input)); marker.setAttribute('y1', py(probability)); marker.setAttribute('y2', 235);
            point.setAttribute('cx', px(input)); point.setAttribute('cy', py(probability));
            const boundary = weight ? number((Math.log(tau / (1 - tau)) - bias) / weight) : 'no finite boundary when w=0';
            window.conceptLabMath.setText(result, `z=wx+b=${number(weight * input + bias)}; p=σ(z)=${number(probability, 3)}. At τ=${tau.toFixed(2)}, predict class ${label}. The scalar threshold boundary is x=${boundary}.`);
        }
        [w, b, x, threshold].forEach(control => control.addEventListener('input', render));
        render();
    }

    function mountBiasVariance(root) {
        const input = $(root, '#bv-k'), value = $(root, '#bv-k-value'), biasPath = $(root, '#bv-bias-curve'), variancePath = $(root, '#bv-var-curve'), testPath = $(root, '#bv-test-curve'), point = $(root, '#bv-point'), result = $(root, '#bv-result');
        const px = k => 42 + (k - 1) / 9 * 358, py = loss => 238 - loss / 10 * 213;
        const bias2 = k => 8 / (k + 1), variance = k => 0.2 * k, noise = 0.4;
        function path(fn) { return Array.from({ length: 10 }, (_, i) => `${i ? 'L' : 'M'}${px(i + 1)},${py(fn(i + 1))}`).join(' '); }
        function render() {
            const complexity = Number(input.value), bias = bias2(complexity), varianceValue = variance(complexity), total = bias + varianceValue + noise;
            value.textContent = String(complexity);
            biasPath.setAttribute('d', path(bias2)); variancePath.setAttribute('d', path(variance)); testPath.setAttribute('d', path(k => bias2(k) + variance(k) + noise));
            point.setAttribute('cx', px(complexity)); point.setAttribute('cy', py(total));
            window.conceptLabMath.setText(result, `At complexity ${complexity}: bias²=${number(bias)}, variance=${number(varianceValue)}, noise=${number(noise)}, schematic expected test error=${number(total)}.`);
        }
        input.addEventListener('input', render); render();
    }

    function mountEvaluation(root) {
        const names = ['tp', 'fp', 'fn', 'tn'], inputs = Object.fromEntries(names.map(name => [name, $(root, `#eval-${name}`)]));
        const outputs = Object.fromEntries(names.map(name => [name, $(root, `#eval-${name}-value`)]));
        const matrix = $(root, '#eval-matrix'), result = $(root, '#eval-result'), folds = $(root, '#eval-folds'), foldGrid = $(root, '#eval-fold-grid');
        let currentFold = 0;
        function renderMetrics() {
            const count = Object.fromEntries(names.map(name => [name, Number(inputs[name].value)]));
            names.forEach(name => outputs[name].textContent = String(count[name]));
            const total = count.tp + count.fp + count.fn + count.tn;
            const accuracy = total ? (count.tp + count.tn) / total : null;
            const precision = count.tp + count.fp ? count.tp / (count.tp + count.fp) : null;
            const recall = count.tp + count.fn ? count.tp / (count.tp + count.fn) : null;
            const f1 = precision !== null && recall !== null && precision + recall ? 2 * precision * recall / (precision + recall) : null;
            matrix.innerHTML = `<table><thead><tr><th></th><th>Predicted +</th><th>Predicted −</th></tr></thead><tbody><tr><th scope="row">Actual +</th><td>TP ${count.tp}</td><td>FN ${count.fn}</td></tr><tr><th scope="row">Actual −</th><td>FP ${count.fp}</td><td>TN ${count.tn}</td></tr></tbody></table>`;
            window.conceptLabMath.setText(result, `N=${total}. Accuracy=${accuracy === null ? '—' : number(accuracy, 3)}; precision=${precision === null ? 'undefined (no predicted positives)' : number(precision, 3)}; recall=${recall === null ? 'undefined (no actual positives)' : number(recall, 3)}; F1=${f1 === null ? 'undefined' : number(f1, 3)}.`);
        }
        function renderFolds() {
            const k = Number(folds.value), perFold = 12 / k;
            currentFold %= k;
            foldGrid.innerHTML = Array.from({ length: k }, (_, fold) => `<div class="eval-fold"><b>Fold ${fold + 1}</b><div>${Array.from({ length: 12 }, (_, row) => `<span class="${Math.floor(row / perFold) === fold ? 'validation' : 'training'}" title="Example ${row + 1}: ${Math.floor(row / perFold) === fold ? 'validation' : 'training'}">${row + 1}</span>`).join('')}</div></div>`).join('');
            foldGrid.setAttribute('aria-label', `${k}-fold cross-validation. Fold ${currentFold + 1} is the current validation fold.`);
            foldGrid.querySelectorAll('.eval-fold')[currentFold]?.classList.add('current');
        }
        [folds, ...Object.values(inputs)].forEach(control => control.addEventListener('input', renderMetrics));
        folds.addEventListener('change', () => { currentFold = 0; renderFolds(); });
        $(root, '#eval-fold-next').addEventListener('click', () => { currentFold = (currentFold + 1) % Number(folds.value); renderFolds(); });
        $(root, '#eval-fold-reset').addEventListener('click', () => { currentFold = 0; renderFolds(); });
        renderMetrics(); renderFolds();
    }

    function mountRegularization(root) {
        const degreeInput = $(root, '#reg-degree'), lambdaInput = $(root, '#reg-lambda'), degreeValue = $(root, '#reg-degree-value'), lambdaValue = $(root, '#reg-lambda-value');
        const fitPath = $(root, '#reg-fit'), trainPoints = $(root, '#reg-train-points'), testPoints = $(root, '#reg-test-points'), result = $(root, '#reg-result');
        const xTrain = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];
        const xValidation = [-1.75, -1.25, -0.75, -0.25, 0.25, 0.75, 1.25, 1.75];
        const trainY = x => Math.sin(1.2 * x) + 0.12 * Math.cos(6.5 * x);
        const validationY = x => Math.sin(1.2 * x) + 0.12 * Math.cos(6.5 * x + 0.7);
        const px = x => 40 + (x + 2.2) / 4.4 * 360, py = y => 238 - (y + 1.5) / 3 * 213;
        function solve(matrix, vector) {
            const a = matrix.map((row, index) => [...row, vector[index]]), n = vector.length;
            for (let col = 0; col < n; col++) {
                let pivot = col;
                for (let row = col + 1; row < n; row++) if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
                [a[col], a[pivot]] = [a[pivot], a[col]];
                if (Math.abs(a[col][col]) < 1e-12) throw new Error('The design matrix is singular at this degree.');
                const scale = a[col][col];
                for (let j = col; j <= n; j++) a[col][j] /= scale;
                for (let row = 0; row < n; row++) if (row !== col) { const factor = a[row][col]; for (let j = col; j <= n; j++) a[row][j] -= factor * a[col][j]; }
            }
            return a.map(row => row[n]);
        }
        function render() {
            const degree = Number(degreeInput.value), lambda = Number(lambdaInput.value), width = degree + 1;
            degreeValue.textContent = String(degree); lambdaValue.textContent = lambda.toFixed(1);
            const rows = xTrain.map(x => Array.from({ length: width }, (_, j) => (x / 2) ** j)), gram = Array.from({ length: width }, (_, i) => Array.from({ length: width }, (_, j) => rows.reduce((sum, row) => sum + row[i] * row[j], 0)));
            const rhs = Array.from({ length: width }, (_, j) => rows.reduce((sum, row, index) => sum + row[j] * trainY(xTrain[index]), 0));
            for (let i = 1; i < width; i++) gram[i][i] += lambda;
            const beta = solve(gram, rhs), predict = x => beta.reduce((sum, coefficient, j) => sum + coefficient * (x / 2) ** j, 0);
            const trainMse = xTrain.reduce((sum, x) => sum + (predict(x) - trainY(x)) ** 2, 0) / xTrain.length;
            const validationMse = xValidation.reduce((sum, x) => sum + (predict(x) - validationY(x)) ** 2, 0) / xValidation.length;
            const coords = [];
            for (let i = 0; i <= 100; i++) { const x = -2.2 + i * 4.4 / 100; coords.push(`${i ? 'L' : 'M'}${px(x)},${py(predict(x))}`); }
            fitPath.setAttribute('d', coords.join(' '));
            trainPoints.innerHTML = xTrain.map(x => `<circle class="data-point" cx="${px(x)}" cy="${py(trainY(x))}" r="4"/>`).join('');
            testPoints.innerHTML = xValidation.map(x => `<rect class="test-point" x="${px(x) - 3}" y="${py(validationY(x)) - 3}" width="6" height="6"/>`).join('');
            window.conceptLabMath.setText(result, `Degree ${degree}, λ=${lambda.toFixed(1)}. Training MSE=${number(trainMse, 4)}; validation MSE=${number(validationMse, 4)}. Squares mark validation observations; training points are circles. Keep a separate final test set for an unbiased final estimate.`);
        }
        [degreeInput, lambdaInput].forEach(control => control.addEventListener('input', render));
        render();
    }

    const related = {
        'linear-algebra-ml': [['Related', 'calculus-gradients'], ['Related', 'linear-regression']],
        'probability-statistics': [['Related', 'learning-paradigms'], ['Related', 'model-evaluation']],
        'calculus-gradients': [['Prerequisite', 'linear-algebra-ml'], ['Related', 'mathematical-optimization']],
        'mathematical-optimization': [['Prerequisite', 'calculus-gradients'], ['Related', 'linear-regression']],
        'learning-paradigms': [['Prerequisite', 'probability-statistics'], ['Related', 'data-preprocessing']],
        'data-preprocessing': [['Prerequisite', 'probability-statistics'], ['Related', 'model-evaluation']],
        'linear-regression': [['Prerequisite', 'linear-algebra-ml'], ['Related', 'bias-variance'], ['Related', 'regularization']],
        'logistic-regression': [['Prerequisite', 'probability-statistics'], ['Related', 'linear-regression'], ['Related', 'model-evaluation']],
        'bias-variance': [['Prerequisite', 'probability-statistics'], ['Related', 'regularization'], ['Related', 'model-evaluation']],
        'model-evaluation': [['Prerequisite', 'probability-statistics'], ['Related', 'data-preprocessing'], ['Related', 'regularization']],
        regularization: [['Prerequisite', 'linear-regression'], ['Related', 'bias-variance'], ['Related', 'mathematical-optimization']]
    };
    const titles = {
        'linear-algebra-ml': 'Linear Algebra for Machine Learning',
        'probability-statistics': 'Probability and Statistics',
        'calculus-gradients': 'Calculus, Partial Derivatives and Gradients',
        'mathematical-optimization': 'Mathematical Optimization',
        'learning-paradigms': 'Supervised, Unsupervised and Reinforcement Learning',
        'data-preprocessing': 'Data Preprocessing and Feature Engineering',
        'linear-regression': 'Linear Regression',
        'logistic-regression': 'Logistic Regression',
        'bias-variance': 'Bias-Variance Tradeoff',
        'model-evaluation': 'Model Evaluation and Cross-Validation',
        regularization: 'Overfitting, Underfitting and Regularization'
    };
    for (const [id, links] of Object.entries(related)) {
        const nav = `<nav class="lesson-links" aria-label="Prerequisites and related articles"><strong>Prerequisites and related articles</strong><div>${links.map(([kind, target]) => `<button type="button" data-open="${target}"><span>${kind}</span>${titles[target]}</button>`).join('')}</div></nav>`;
        bodies[id] = bodies[id].replace('\n</div>', `\n${nav}\n</div>`);
    }
    const mounts = {
        'linear-algebra-ml': mountLinearAlgebra,
        'probability-statistics': mountBayes,
        'calculus-gradients': mountGradient,
        'mathematical-optimization': mountOptimization,
        'learning-paradigms': mountParadigms,
        'data-preprocessing': mountPreprocessing,
        'linear-regression': mountLinearRegression,
        'logistic-regression': mountLogistic,
        'bias-variance': mountBiasVariance,
        'model-evaluation': mountEvaluation,
        regularization: mountRegularization
    };
    window.conceptLabMlCurriculum = { bodies, mount: (id, root) => mounts[id]?.(root) };
})();
