(function () {
    const article = `
<div class="neural-article">
    <aside class="nn-callout">
        <strong>Learning goals</strong>
        <p>By the end, you should be able to trace a small network's prediction, explain how its parameters change during training, and distinguish the simplified artificial neuron from a biological cell.</p>
    </aside>

    <h2>What is a neural network?</h2>
    <p>A neural network is a mathematical function built by composing simple parameterized operations. Given an input <var>x</var>, it computes a prediction <var>f(x; θ)</var>. The parameters <var>θ</var> are mostly weights and biases. During training, an optimization procedure adjusts them so predictions fit examples according to a chosen loss.</p>
    <p>Neural networks are useful when a task depends on many interacting features and it is difficult to write reliable rules by hand. For example, an image classifier can learn combinations of edges, textures, and shapes from labeled images. It does not learn without guidance: the data, model design, loss, and training process all shape what it can learn.</p>

    <h2>Biological and artificial neurons</h2>
    <div class="nn-comparison">
        <section><h3>Biological cell</h3><p>A real neuron has dendrites, a cell body, and an axon. It communicates through electrochemical processes that vary in time and depend on context.</p></section>
        <section><h3>Artificial unit</h3><p>An artificial neuron is a compact calculation: multiply inputs by weights, add a bias, then apply a function. The name is inspired by biology; the equation is not a faithful simulation of a brain cell.</p></section>
    </div>
    <p>For inputs <var>x</var><sub>1</sub>, …, <var>x</var><sub>n</sub>, weights <var>w</var><sub>1</sub>, …, <var>w</var><sub>n</sub>, and bias <var>b</var>, first compute the pre-activation <var>z</var>, then the activation <var>a</var>:</p>
    <p class="nn-equation"><var>z = w</var><sub>1</sub><var>x</var><sub>1</sub><var> + … + w</var><sub>n</sub><var>x</var><sub>n</sub><var> + b = w</var><sup>T</sup><var>x + b</var>; &nbsp; <var>a = φ(z)</var></p>
    <ul>
        <li><b>Weights</b> scale input signals. A positive or negative value changes the direction of that contribution; its size changes the scale.</li>
        <li><b>Bias</b> shifts the pre-activation, letting a unit respond even when its inputs are zero.</li>
        <li><b>Activation</b> transforms the pre-activation. Hidden-layer nonlinearity lets a network represent relationships that one affine transformation cannot.</li>
    </ul>

    <h2>Architecture: layers compose functions</h2>
    <p>A dense layer connects every unit in one layer to every unit in the next. The input layer holds the features, hidden layers build intermediate representations, and the output layer produces the model's prediction. A layer with <var>n</var><sub>in</sub> inputs and <var>n</var><sub>out</sub> units has a weight matrix of shape <var>n</var><sub>out</sub> × <var>n</var><sub>in</sub> and a bias vector of length <var>n</var><sub>out</sub>.</p>
    <figure class="nn-figure">
        <svg class="nn-architecture" viewBox="0 0 720 300" role="img" aria-labelledby="nn-architecture-title nn-architecture-desc">
            <title id="nn-architecture-title">A feed-forward neural network with two inputs, two hidden units, and one output</title>
            <desc id="nn-architecture-desc">Each of two input units connects to both hidden units. Both hidden units connect to one output unit. Arrows show information flowing from left to right.</desc>
            <defs><marker id="nn-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8da696"/></marker></defs>
            <text class="nn-layer-label" x="110" y="35" text-anchor="middle">Input layer</text>
            <text class="nn-layer-label" x="360" y="35" text-anchor="middle">Hidden layer</text>
            <text class="nn-layer-label" x="610" y="35" text-anchor="middle">Output layer</text>
            <g class="nn-edges" marker-end="url(#nn-arrow)">
                <path d="M140 100 L330 100"/><path d="M140 100 L330 200"/>
                <path d="M140 200 L330 100"/><path d="M140 200 L330 200"/>
                <path d="M390 100 L580 150"/><path d="M390 200 L580 150"/>
            </g>
            <g class="nn-node"><circle cx="110" cy="100" r="28"/><text x="110" y="105" text-anchor="middle">x₁</text></g>
            <g class="nn-node"><circle cx="110" cy="200" r="28"/><text x="110" y="205" text-anchor="middle">x₂</text></g>
            <g class="nn-node nn-hidden"><circle cx="360" cy="100" r="28"/><text x="360" y="105" text-anchor="middle">h₁</text></g>
            <g class="nn-node nn-hidden"><circle cx="360" cy="200" r="28"/><text x="360" y="205" text-anchor="middle">h₂</text></g>
            <g class="nn-node nn-output"><circle cx="610" cy="150" r="30"/><text x="610" y="155" text-anchor="middle">ŷ</text></g>
            <text class="nn-small-label" x="110" y="258" text-anchor="middle">features</text>
            <text class="nn-small-label" x="360" y="258" text-anchor="middle">learned representation</text>
            <text class="nn-small-label" x="610" y="258" text-anchor="middle">prediction</text>
        </svg>
        <figcaption>Arrows represent learned weights. This diagram shows connectivity, not a claim that each unit has a human-readable meaning.</figcaption>
    </figure>
    <p>For layer <var>l</var>, using <var>a</var><sup>(0)</sup> = <var>x</var>, a common notation is:</p>
    <p class="nn-equation"><var>z</var><sup>(l)</sup> = <var>W</var><sup>(l)</sup><var>a</var><sup>(l−1)</sup> + <var>b</var><sup>(l)</sup>; &nbsp; <var>a</var><sup>(l)</sup> = <var>φ</var><sup>(l)</sup>(<var>z</var><sup>(l)</sup>)</p>
    <p>The superscript <var>(l)</var> names a layer; it is not an exponent. A sequence of affine maps alone is still affine. Applying nonlinear activations between layers changes that: the network can bend decision boundaries and construct new features.</p>

    <h2>Explore a single artificial neuron</h2>
    <p>Adjust each input, weight, or the bias. The simulator recomputes <var>z = w</var><sub>1</sub><var>x</var><sub>1</sub><var> + w</var><sub>2</sub><var>x</var><sub>2</sub><var> + b</var> and applies ReLU.</p>
    <section class="nn-demo" aria-labelledby="neuron-demo-title">
        <h3 id="neuron-demo-title">Neuron simulator</h3>
        <div class="nn-control-grid">
            <label>Input x₁ <output id="nn-x1-value">2.0</output><input id="nn-x1" type="range" min="-3" max="3" step="0.1" value="2" aria-label="Input x one"></label>
            <label>Weight w₁ <output id="nn-w1-value">0.5</output><input id="nn-w1" type="range" min="-3" max="3" step="0.1" value="0.5" aria-label="Weight w one"></label>
            <label>Input x₂ <output id="nn-x2-value">3.0</output><input id="nn-x2" type="range" min="-3" max="3" step="0.1" value="3" aria-label="Input x two"></label>
            <label>Weight w₂ <output id="nn-w2-value">−1.0</output><input id="nn-w2" type="range" min="-3" max="3" step="0.1" value="-1" aria-label="Weight w two"></label>
            <label class="nn-bias-control">Bias b <output id="nn-b-value">1.0</output><input id="nn-b" type="range" min="-3" max="3" step="0.1" value="1" aria-label="Bias"></label>
        </div>
        <p id="nn-neuron-result" class="nn-live-result" aria-live="polite">z = 2(0.5) + 3(−1) + 1 = −1; ReLU(z) = 0</p>
    </section>

    <h2>Activation functions shape the signal</h2>
    <p>Sigmoid maps values into (0, 1), tanh into (−1, 1), and ReLU returns zero for negative inputs and the input otherwise. Their ranges and gradients differ. A sigmoid output can represent a binary probability when paired with an appropriate loss; ReLU is commonly used in hidden layers. No activation is best for every layer and task.</p>
    <section class="nn-demo" aria-labelledby="activation-demo-title">
        <h3 id="activation-demo-title">Compare activation functions</h3>
        <div class="nn-button-row" role="group" aria-label="Choose activation function">
            <button class="nn-demo-button" type="button" data-activation="sigmoid" aria-pressed="true">Sigmoid</button>
            <button class="nn-demo-button" type="button" data-activation="tanh" aria-pressed="false">Tanh</button>
            <button class="nn-demo-button" type="button" data-activation="relu" aria-pressed="false">ReLU</button>
        </div>
        <label class="nn-range-label">Input z <output id="nn-activation-x-value">1.5</output><input id="nn-activation-x" type="range" min="-5" max="5" step="0.1" value="1.5" aria-label="Activation input z"></label>
        <svg id="nn-activation-chart" class="nn-chart" viewBox="0 0 480 250" role="img" aria-label="Graph of the sigmoid activation function with a point at the selected input">
            <line class="nn-axis" x1="48" y1="181.1" x2="458" y2="181.1"/><line class="nn-axis" x1="253" y1="20" x2="253" y2="225"/>
            <text class="nn-axis-label" x="452" y="216">z</text><text class="nn-axis-label" x="265" y="27">φ(z)</text>
            <path id="nn-activation-path" class="nn-curve" d=""/><circle id="nn-activation-point" class="nn-point" cx="0" cy="0" r="6"/>
        </svg>
        <p id="nn-activation-result" class="nn-live-result" aria-live="polite">Sigmoid(1.5) = 0.818</p>
    </section>

    <h2>Forward propagation: from input to prediction</h2>
    <p>Forward propagation evaluates the layers in order. For a hand-checkable network, define two hidden ReLU units as <var>h</var><sub>1</sub> = ReLU(<var>x</var><sub>1</sub> − <var>x</var><sub>2</sub>) and <var>h</var><sub>2</sub> = ReLU(<var>x</var><sub>2</sub> − <var>x</var><sub>1</sub>), then output <var>ŷ</var> = <var>h</var><sub>1</sub> + <var>h</var><sub>2</sub>. For binary inputs, this small hand-designed network computes XOR: the output is one when exactly one input is one. It illustrates representation; it has not been learned by training.</p>
    <section class="nn-demo" aria-labelledby="forward-demo-title">
        <h3 id="forward-demo-title">Step through the forward pass</h3>
        <label class="nn-select-label">Choose binary input
            <select id="nn-forward-input" aria-label="Choose an input pair for the forward pass">
                <option value="0,0">x = (0, 0), target 0</option><option value="0,1">x = (0, 1), target 1</option>
                <option value="1,0">x = (1, 0), target 1</option><option value="1,1">x = (1, 1), target 0</option>
            </select>
        </label>
        <div class="nn-button-row"><button id="nn-forward-step" class="nn-demo-button primary" type="button">Show hidden sums</button><button id="nn-forward-reset" class="nn-demo-button" type="button">Reset</button></div>
        <p id="nn-forward-result" class="nn-live-result" aria-live="polite">Start with the selected input, then reveal each calculation in order.</p>
    </section>
    <h3>A numerical forward pass</h3>
    <div class="worked-example"><p><strong>Given.</strong> Inputs <var>x</var> = (2, 3), weights <var>w</var> = (0.5, −1), and bias <var>b</var> = 1.</p><p><strong>Compute the weighted sum, then apply ReLU.</strong></p><p class="nn-equation"><var>z</var> = 2(0.5) + 3(−1) + 1 = −1<br><var>a</var> = max(0, −1) = 0</p><p><strong>Interpretation.</strong> This is inference for one unit. It computes an output but does not update the parameters.</p></div>

    <h2>Loss: measure the prediction error</h2>
    <p>A loss function turns a prediction and target into a number that an optimizer can try to reduce. For a regression target, mean squared error is common. For binary classification, binary cross-entropy is commonly paired with a sigmoid probability. For multiple classes, a softmax output is commonly paired with categorical cross-entropy. Choose the output and loss together; a low training loss alone does not guarantee useful predictions on new data.</p>
    <p>For one scalar prediction with squared error, <var>L = ½(ŷ − y)²</var>. The factor ½ makes the derivative simpler; it does not change which prediction minimizes the loss.</p>

    <h2>Backpropagation and gradient descent</h2>
    <p>Backpropagation applies the chain rule to compute how the loss changes with each weight and bias. It sends derivatives from the output toward earlier layers, reusing intermediate results from the forward pass. Backpropagation computes gradients; it is not itself the parameter-update rule.</p>
    <p>Gradient descent changes parameters in the direction that locally reduces the loss: <var>θ</var><sub>new</sub> = <var>θ</var><sub>old</sub> − <var>η∇</var><sub>θ</sub><var>L</var>. Here <var>η</var> is the learning rate. If it is too large, updates can overshoot; if too small, learning can be slow. Modern optimizers may adapt update scales, but they still use gradients.</p>
    <h3>One weight update by hand</h3>
    <div class="worked-example"><p><strong>Given.</strong> <var>x</var> = (2, 3), <var>w</var> = (0.5, −0.2), <var>b</var> = −0.1, target <var>y</var> = 1, and learning rate <var>η</var> = 0.1. Use ReLU and squared error <var>L = ½(ŷ − y)²</var>.</p><p><strong>Forward pass and loss.</strong></p><p class="nn-equation"><var>z</var> = 0.5(2) − 0.2(3) − 0.1 = 0.3<br><var>ŷ</var> = ReLU(0.3) = 0.3<br><var>L</var> = ½(0.3 − 1)² = 0.245</p><p><strong>Gradient and update.</strong> The unit is active, so the ReLU derivative is 1. Hold the other parameters fixed:</p><p class="nn-equation">∂L/∂w<sub>1</sub> = (ŷ − y)x<sub>1</sub> = (0.3 − 1)(2) = −1.4<br>w<sub>1,new</sub> = 0.5 − 0.1(−1.4) = 0.64</p><p><strong>Check the result.</strong> The new prediction is 0.58 and the loss is ½(0.58 − 1)² = 0.0882. A batch update would combine gradients from multiple examples.</p></div>
    <pre><code class="language-python"># One gradient-descent step for y_hat = w * x
xs = [1.0, 2.0, 3.0]
ys = [2.0, 4.0, 6.0]
w = 0.0
learning_rate = 0.1

# L = (1 / 2m) * sum((w*x - y)**2)
gradient = sum((w*x - y)*x for x, y in zip(xs, ys)) / len(xs)
w -= learning_rate * gradient
print(round(gradient, 2), round(w, 3))  # -9.33, 0.933</code></pre>
    <p>The example uses a linear model with no bias and a mean half-squared-error loss. It isolates the update rule; a neural network repeats the same chain-rule calculation through multiple layers.</p>
    <h3>Train a tiny network on XOR in plain Python</h3>
    <p>This two-hidden-unit network has input-to-hidden weights <var>W</var><sub>1</sub> with shape 2 × 2 and hidden-to-output weights <var>W</var><sub>2</sub> with shape 2 × 1. It uses sigmoid units and binary cross-entropy. The final-layer error term is prediction minus target; the hidden-layer error multiplies by the connecting weight and the sigmoid derivative. Gradients are averaged across the four training examples, then all parameters are updated together. This is educational code for a tiny dataset, not a recommended production training implementation.</p>
    <pre><code class="language-python">import math
import random

examples = [(0., 0.), (0., 1.), (1., 0.), (1., 1.)]
targets = [0., 1., 1., 0.]  # XOR
rng = random.Random(1)
w1 = [[rng.uniform(-1, 1) for _ in range(2)] for _ in range(2)]
b1 = [rng.uniform(-1, 1) for _ in range(2)]
w2 = [rng.uniform(-1, 1) for _ in range(2)]
b2 = rng.uniform(-1, 1)

def sigmoid(z):
    if z >= 0:
        return 1 / (1 + math.exp(-z))
    e = math.exp(z)
    return e / (1 + e)

for epoch in range(10_000):
    dw1 = [[0., 0.], [0., 0.]]
    db1, dw2, db2 = [0., 0.], [0., 0.], 0.
    for x, target in zip(examples, targets):
        z1 = [x[0]*w1[0][j] + x[1]*w1[1][j] + b1[j]
              for j in range(2)]
        hidden = [sigmoid(z) for z in z1]
        prediction = sigmoid(hidden[0]*w2[0] + hidden[1]*w2[1] + b2)
        delta_out = (prediction - target) / len(examples)
        for j in range(2):
            dw2[j] += delta_out * hidden[j]
            delta_hidden = delta_out * w2[j] * hidden[j] * (1 - hidden[j])
            dw1[0][j] += delta_hidden * x[0]
            dw1[1][j] += delta_hidden * x[1]
            db1[j] += delta_hidden
        db2 += delta_out
    rate = 2.0
    for i in range(2):
        for j in range(2):
            w1[i][j] -= rate * dw1[i][j]
    for j in range(2):
        b1[j] -= rate * db1[j]
        w2[j] -= rate * dw2[j]
    b2 -= rate * db2

def predict(x):
    hidden = [sigmoid(x[0]*w1[0][j] + x[1]*w1[1][j] + b1[j])
              for j in range(2)]
    return sigmoid(hidden[0]*w2[0] + hidden[1]*w2[1] + b2)

print([round(predict(x), 3) for x in examples])
# approximately [0, 1, 1, 0]</code></pre>
    <p>Binary cross-entropy is <var>−[y log(p) + (1 − y)log(1 − p)]</var>. For sigmoid output and this loss, the derivative with respect to the output pre-activation simplifies to <var>p − y</var>, which is the <code>delta_out</code> used above. The fixed seed makes the small example repeatable.</p>

    <section class="nn-demo" aria-labelledby="gradient-demo-title">
        <h3 id="gradient-demo-title">Watch gradient descent lower a loss</h3>
        <p>Fit <var>ŷ = wx</var> to the fixed examples (1, 2), (2, 4), and (3, 6). The displayed loss is <var>L(w) = ½m⁻¹Σ(wx − y)² = ⁷⁄₃(w − 2)²</var>. Use a learning rate below 6/14 (about 0.429) for stable steps on this quadratic.</p>
        <div class="nn-control-grid nn-gradient-controls">
            <label>Starting/current weight w <output id="nn-gd-weight-value">0.00</output><input id="nn-gd-weight" type="range" min="-1" max="5" step="0.001" value="0" aria-label="Starting weight"></label>
            <label>Learning rate η <output id="nn-gd-rate-value">0.10</output><input id="nn-gd-rate" type="range" min="0.01" max="0.40" step="0.01" value="0.10" aria-label="Learning rate"></label>
        </div>
        <div class="nn-button-row"><button id="nn-gd-step" class="nn-demo-button primary" type="button">Take one step</button><button id="nn-gd-run" class="nn-demo-button" type="button">Run 10 steps</button><button id="nn-gd-reset" class="nn-demo-button" type="button">Reset</button></div>
        <svg id="nn-gd-chart" class="nn-chart nn-loss-chart" viewBox="0 0 520 280" role="img" aria-label="Quadratic loss curve with the current weight marked on the curve">
            <line class="nn-axis" x1="55" y1="235" x2="500" y2="235"/><line class="nn-axis" x1="55" y1="20" x2="55" y2="235"/>
            <text class="nn-axis-label" x="492" y="258">weight w</text><text class="nn-axis-label" x="8" y="27">loss</text>
            <path id="nn-gd-curve" class="nn-curve" d=""/><polyline id="nn-gd-trail" class="nn-trail" points=""/><circle id="nn-gd-point" class="nn-point" cx="0" cy="0" r="7"/>
        </svg>
        <p id="nn-gd-result" class="nn-live-result" aria-live="polite">Step 0 · w = 0.000 · loss = 9.333 · gradient = −9.333</p>
    </section>

    <h2>Training and inference</h2>
    <p><b>Training</b> repeatedly runs examples through the network, measures loss, computes gradients, and updates parameters. Data is commonly processed in batches over multiple epochs. A validation set helps choose settings and detect overfitting; a separate test set estimates final performance.</p>
    <p><b>Inference</b> uses the learned, fixed parameters to make predictions for new inputs. It normally runs a forward pass without computing gradients or updating weights. A model can memorize training examples and still perform poorly at inference, especially when data is limited, noisy, biased, or different from deployment conditions.</p>

    <h2>Applications and limitations</h2>
    <ul>
        <li><b>Applications:</b> image and speech recognition, language processing, forecasting, recommendation, and scientific modeling. Different tasks use architectures and output/loss choices suited to their data.</li>
        <li><b>Strength:</b> networks can learn layered representations for complex input-output relationships when enough relevant data and computation are available.</li>
        <li><b>Limitations:</b> results depend on data quality and distribution; training can be costly; models can overfit; and internal parameters are not automatically interpretable as human concepts.</li>
        <li><b>Misconception:</b> more layers or units do not guarantee better results. Capacity, optimization, regularization, data, and evaluation all matter.</li>
    </ul>

    <h2>Check your understanding</h2>
    <div class="nn-questions">
        <details><summary>1. In what way is an artificial neuron different from a biological neuron?</summary><p>An artificial neuron is a simplified weighted-sum-and-activation calculation. A biological neuron is a living electrochemical system with temporal, structural, and chemical behavior that this model does not reproduce.</p></details>
        <details><summary>2. What can a bias change if every input is zero?</summary><p>It still shifts the pre-activation z. That changes whether and how strongly the activation function responds, so a unit need not be forced through the origin.</p></details>
        <details><summary>3. Why do hidden layers need nonlinear activations to add expressive power?</summary><p>A composition of affine functions is still affine. A nonlinear activation between layers breaks that equivalence and lets the network represent nonlinear relationships such as XOR.</p></details>
        <details><summary>4. What does backpropagation calculate, and what does gradient descent do with that result?</summary><p>Backpropagation calculates derivatives of the loss with respect to parameters using the chain rule. Gradient descent uses those derivatives to choose parameter updates.</p></details>
        <details><summary>5. How does inference differ from training?</summary><p>Training computes loss and gradients and updates parameters. Inference uses fixed learned parameters for a forward prediction.</p></details>
        <details><summary>6. Why can low training loss coexist with poor performance on new data?</summary><p>The model may have overfit or the new data may differ from the training distribution. Validation and test data help measure generalization.</p></details>
    </div>

    <h2>Numerical practice</h2>
    <div class="nn-questions">
        <details><summary>Problem 1: A neuron receives x = (2, 3), w = (0.5, −1), and b = 1. Find z and the ReLU output.</summary><p>z = 2(0.5) + 3(−1) + 1 = −1. ReLU(z) = max(0, −1) = 0.</p></details>
        <details><summary>Problem 2: For x = (1, 0), calculate h₁ = ReLU(x₁ − x₂), h₂ = ReLU(x₂ − x₁), and y_hat = h₁ + h₂.</summary><p>h₁ = ReLU(1) = 1, h₂ = ReLU(−1) = 0, so y_hat = 1. This is the XOR target for (1, 0).</p></details>
        <details><summary>Problem 3: For x values [1, 2, 3], targets [2, 4, 6], model y_hat = wx, and L = (1/2m)Σ(wx − y)², find the gradient and new w after one step from w = 0 with η = 0.1.</summary><p>At w = 0, the gradient is (1/3)[(−2)(1) + (−4)(2) + (−6)(3)] = −28/3 ≈ −9.333. Thus w_new = 0 − 0.1(−9.333) ≈ 0.933.</p></details>
    </div>

    <h2>Key takeaways</h2>
    <ul>
        <li>A neural network composes parameterized functions to map inputs to predictions.</li>
        <li>Weights scale inputs, biases shift them, and nonlinear activations let layers build richer functions.</li>
        <li>Forward propagation predicts; the loss measures error; backpropagation computes gradients; an optimizer updates parameters.</li>
        <li>Training changes parameters. Inference uses them. Generalization must be measured on data the model did not train on.</li>
    </ul>

    <h2>References and further reading</h2>
    <ol class="nn-references">
        <li><b>University course notes:</b> Stanford CS231n, <i>Neural Networks Part 1: Setting up the architecture</i>. A practical explanation of layers, activations, and the forward computation. <a href="https://cs231n.github.io/neural-networks-1/" target="_blank" rel="noopener noreferrer">Read the Stanford notes</a>.</li>
        <li><b>Open textbook:</b> Ian Goodfellow, Yoshua Bengio, and Aaron Courville, <i>Deep Learning</i> (MIT Press, 2016), Chapter 6. Covers feed-forward networks, XOR, gradient-based learning, and backpropagation. <a href="https://www.deeplearningbook.org/contents/mlp.html" target="_blank" rel="noopener noreferrer">Read Chapter 6</a>.</li>
        <li><b>Official documentation:</b> PyTorch, <i>Automatic Differentiation with torch.autograd</i>. Shows how automatic differentiation computes gradients in a small network. <a href="https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html" target="_blank" rel="noopener noreferrer">Read the tutorial</a>.</li>
        <li><b>Original research:</b> David E. Rumelhart, Geoffrey E. Hinton, and Ronald J. Williams, “Learning representations by back-propagating errors,” <i>Nature</i> 323, 533–536 (1986), DOI <a href="https://doi.org/10.1038/323533a0" target="_blank" rel="noopener noreferrer">10.1038/323533a0</a>. The paper describes adjusting network weights by backpropagating prediction error and learning useful hidden representations. The publisher record is linked; no open PDF is included here because a legitimate open copy was not verified.</li>
        <li><b>Open research paper:</b> Xavier Glorot and Yoshua Bengio, “Understanding the difficulty of training deep feedforward neural networks,” <i>Proceedings of AISTATS</i>, PMLR 9:249–256 (2010). It studies activation and gradient behavior across layers and proposes an initialization scheme that improved convergence in their experiments. <a href="https://proceedings.mlr.press/v9/glorot10a" target="_blank" rel="noopener noreferrer">Official PMLR record</a> · <a href="https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf" target="_blank" rel="noopener noreferrer">Open-access PDF</a>.</li>
    </ol>
    <p class="summary">A network is not magic: it is a sequence of calculations whose parameters are adjusted against examples. Understanding those calculations makes larger models easier to reason about.</p>
</div>`;

    const activationFunctions = {
        sigmoid: value => 1 / (1 + Math.exp(-value)),
        tanh: value => Math.tanh(value),
        relu: value => Math.max(0, value)
    };

    const activationNames = { sigmoid: 'Sigmoid', tanh: 'Tanh', relu: 'ReLU' };

    function format(value, digits = 2) {
        const rounded = Number(value).toFixed(digits);
        return rounded.replace('-', '−');
    }

    function mount(root) {
        mountNeuron(root);
        mountActivation(root);
        mountForwardPass(root);
        mountGradientDescent(root);
    }

    function mountNeuron(root) {
        const ids = ['x1', 'x2', 'w1', 'w2', 'b'];
        const inputs = Object.fromEntries(ids.map(id => [id, root.querySelector('#nn-' + id)]));
        const valueLabels = Object.fromEntries(ids.map(id => [id, root.querySelector('#nn-' + id + '-value')]));
        const result = root.querySelector('#nn-neuron-result');
        const render = () => {
            const values = Object.fromEntries(ids.map(id => [id, Number(inputs[id].value)]));
            ids.forEach(id => { valueLabels[id].textContent = format(values[id], 1); });
            const z = values.x1 * values.w1 + values.x2 * values.w2 + values.b;
            window.conceptLabMath.setText(result, `z = ${format(values.x1, 1)}(${format(values.w1, 1)}) + ${format(values.x2, 1)}(${format(values.w2, 1)}) + ${format(values.b, 1)} = ${format(z)}; ReLU(z) = ${format(Math.max(0, z))}`);
        };
        ids.forEach(id => inputs[id].addEventListener('input', render));
        render();
    }

    function mountActivation(root) {
        const chart = root.querySelector('#nn-activation-chart');
        const path = root.querySelector('#nn-activation-path');
        const point = root.querySelector('#nn-activation-point');
        const input = root.querySelector('#nn-activation-x');
        const inputValue = root.querySelector('#nn-activation-x-value');
        const result = root.querySelector('#nn-activation-result');
        const buttons = [...root.querySelectorAll('[data-activation]')];
        let selected = 'sigmoid';
        const plot = { left: 48, right: 458, top: 20, bottom: 225, minX: -5, maxX: 5, minY: -1.5, maxY: 5.5 };
        const xPosition = value => plot.left + (value - plot.minX) / (plot.maxX - plot.minX) * (plot.right - plot.left);
        const yPosition = value => plot.bottom - (value - plot.minY) / (plot.maxY - plot.minY) * (plot.bottom - plot.top);
        function render() {
            const fn = activationFunctions[selected];
            const points = [];
            for (let index = 0; index <= 100; index++) {
                const x = plot.minX + index / 100 * (plot.maxX - plot.minX);
                points.push(`${index ? 'L' : 'M'}${xPosition(x).toFixed(1)},${yPosition(fn(x)).toFixed(1)}`);
            }
            path.setAttribute('d', points.join(' '));
            const value = Number(input.value);
            const output = fn(value);
            point.setAttribute('cx', xPosition(value).toFixed(1));
            point.setAttribute('cy', yPosition(output).toFixed(1));
            inputValue.textContent = format(value, 1);
            window.conceptLabMath.setText(result, `${activationNames[selected]}(${format(value, 1)}) = ${format(output, 3)}`);
            chart.setAttribute('aria-label', `Graph of the ${activationNames[selected]} activation function. At input ${format(value, 1)}, output is ${format(output, 3)}.`);
            buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.activation === selected)));
        }
        buttons.forEach(button => button.addEventListener('click', () => { selected = button.dataset.activation; render(); }));
        input.addEventListener('input', render);
        render();
    }

    function mountForwardPass(root) {
        const input = root.querySelector('#nn-forward-input');
        const stepButton = root.querySelector('#nn-forward-step');
        const resetButton = root.querySelector('#nn-forward-reset');
        const result = root.querySelector('#nn-forward-result');
        let stage = 0;
        let values = [0, 0];
        let hidden = [0, 0];
        let sums = [0, 0];
        const formatPair = pair => `(${format(pair[0], 1)}, ${format(pair[1], 1)})`;
        function reset() {
            values = input.value.split(',').map(Number);
            sums = [values[0] - values[1], values[1] - values[0]];
            hidden = [Math.max(0, sums[0]), Math.max(0, sums[1])];
            stage = 0;
            stepButton.disabled = false;
            stepButton.textContent = 'Show hidden sums';
            window.conceptLabMath.setText(result, `Input x = ${formatPair(values)}. The hidden units use z₁ = x₁ − x₂ and z₂ = x₂ − x₁.`);
        }
        stepButton.addEventListener('click', () => {
            if (stage === 0) {
                window.conceptLabMath.setText(result, `Hidden pre-activations: z₁ = ${format(values[0], 1)} − ${format(values[1], 1)} = ${format(sums[0], 1)}; z₂ = ${format(values[1], 1)} − ${format(values[0], 1)} = ${format(sums[1], 1)}.`);
                stepButton.textContent = 'Apply ReLU';
            } else if (stage === 1) {
                window.conceptLabMath.setText(result, `Apply ReLU: h₁ = max(0, ${format(sums[0], 1)}) = ${format(hidden[0], 1)}; h₂ = max(0, ${format(sums[1], 1)}) = ${format(hidden[1], 1)}.`);
                stepButton.textContent = 'Compute output';
            } else {
                window.conceptLabMath.setText(result, `Output ŷ = h₁ + h₂ = ${format(hidden[0], 1)} + ${format(hidden[1], 1)} = ${format(hidden[0] + hidden[1], 1)}. For these binary inputs, this equals XOR.`);
                stepButton.textContent = 'Forward pass complete';
                stepButton.disabled = true;
            }
            stage += 1;
        });
        input.addEventListener('change', reset);
        resetButton.addEventListener('click', reset);
        reset();
    }

    function mountGradientDescent(root) {
        const weightInput = root.querySelector('#nn-gd-weight');
        const rateInput = root.querySelector('#nn-gd-rate');
        const weightValue = root.querySelector('#nn-gd-weight-value');
        const rateValue = root.querySelector('#nn-gd-rate-value');
        const stepButton = root.querySelector('#nn-gd-step');
        const runButton = root.querySelector('#nn-gd-run');
        const resetButton = root.querySelector('#nn-gd-reset');
        const result = root.querySelector('#nn-gd-result');
        const chartElement = root.querySelector('#nn-gd-chart');
        const curve = root.querySelector('#nn-gd-curve');
        const trail = root.querySelector('#nn-gd-trail');
        const point = root.querySelector('#nn-gd-point');
        const plot = { left: 55, right: 500, top: 20, bottom: 235, minW: -1, maxW: 5, minL: 0, maxL: 22 };
        const xPosition = weight => plot.left + (weight - plot.minW) / (plot.maxW - plot.minW) * (plot.right - plot.left);
        const yPosition = loss => plot.bottom - (loss - plot.minL) / (plot.maxL - plot.minL) * (plot.bottom - plot.top);
        const lossAt = weight => (7 / 3) * (weight - 2) ** 2;
        const gradientAt = weight => (14 / 3) * (weight - 2);
        let weight = 0;
        let step = 0;
        let history = [];

        function renderCurve() {
            const points = [];
            for (let index = 0; index <= 100; index++) {
                const value = plot.minW + index / 100 * (plot.maxW - plot.minW);
                points.push(`${index ? 'L' : 'M'}${xPosition(value).toFixed(1)},${yPosition(lossAt(value)).toFixed(1)}`);
            }
            curve.setAttribute('d', points.join(' '));
        }
        function render() {
            const loss = lossAt(weight);
            const gradient = gradientAt(weight);
            weightInput.value = String(weight);
            weightValue.textContent = format(weight, 2);
            rateValue.textContent = format(Number(rateInput.value), 2);
            point.setAttribute('cx', xPosition(weight).toFixed(1));
            point.setAttribute('cy', yPosition(loss).toFixed(1));
            trail.setAttribute('points', history.map(item => `${xPosition(item).toFixed(1)},${yPosition(lossAt(item)).toFixed(1)}`).join(' '));
            window.conceptLabMath.setText(result, `Step ${step} · w = ${format(weight, 3)} · loss = ${format(loss, 3)} · gradient = ${format(gradient, 3)}`);
            chartElement.setAttribute('aria-label', `Quadratic loss curve. Current weight ${format(weight, 3)} has loss ${format(loss, 3)} at step ${step}.`);
        }
        function takeStep() {
            weight -= Number(rateInput.value) * gradientAt(weight);
            step += 1;
            history.push(weight);
            render();
        }
        function reset() {
            weight = Number(weightInput.value);
            step = 0;
            history = [weight];
            render();
        }
        weightInput.addEventListener('input', reset);
        rateInput.addEventListener('input', render);
        stepButton.addEventListener('click', takeStep);
        runButton.addEventListener('click', () => { for (let index = 0; index < 10; index++) takeStep(); });
        resetButton.addEventListener('click', () => { weightInput.value = '0'; reset(); });
        renderCurve();
        reset();
    }

    window.conceptLabNeuralNetwork = { body: article, mount };
})();
