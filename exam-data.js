/* COMP417 final exam model (Sept 6 2026) - retyped questions and recomputed answers.
   Every number on the page is produced by exam.js from the raw data below,
   not copied from the department key. */
var EXAM = {
  meta: {
    course: "COMP417 Neural Networks",
    university: "Cairo University, Faculty of Science, Mathematics Department",
    sitting: "Final theoretical exam, fourth year",
    date: "September 6, 2026",
    time: "2 hours",
    pages: 10,
    marks: 60
  },

  /* ---------------- Question 1: single-layer perceptron, two outputs, delta rule ---------------- */
  q1: {
    eta: 0.2,
    init: {
      w11: -0.2, w21: -0.2, wb1: -0.2, T1: 0.1,
      w12:  0.1, w22: -0.2, wb2: -0.2, T2: 0.2
    },
    data: [
      { x: [0, 0], t: [1, 1] },
      { x: [0, 1], t: [1, 0] },
      { x: [1, 0], t: [0, 1] },
      { x: [1, 1], t: [1, 1] }
    ]
  },

  /* ---------------- Question 2: convolution, stride 2, no padding, ReLU ---------------- */
  q2: {
    X: [
      [1, 3, 0, 2, 1, 0, 2],
      [2, 1, 1, 0, 3, 2, 1],
      [0, 2, 3, 1, 0, 1, 2],
      [1, 0, 2, 3, 1, 2, 0],
      [3, 1, 0, 2, 2, 0, 1],
      [2, 2, 1, 0, 1, 3, 2],
      [0, 1, 2, 1, 3, 0, 2]
    ],
    K: [
      [1, 0, -1],
      [2, 1, 0],
      [0, -1, 2]
    ],
    stride: 2,
    padding: 0
  },

  mcq: []
};

EXAM.mcq = [
{
  n: 1,
  q: "A perceptron has weights w1 = 0.6, w2 = -0.4 and bias weight wb = 0.1 (bias input = 1), with threshold T = 0.5. The input is x1 = 0.5, and the perceptron outputs 1 whenever net >= T. The output is 1 for:",
  opts: ["x2 <= -0.25", "x2 >= -0.25", "x2 >= 0.25", "x2 <= 0.25"],
  ans: 0,
  sol: `<p>Write the net input and substitute the known values:</p>
<div class="work">net = w1*x1 + w2*x2 + wb*1
    = 0.6(0.5) + (-0.4)x2 + 0.1(1)
    = 0.3 + 0.1 - 0.4x2
    = 0.4 - 0.4x2</div>
<p>The neuron fires when net >= 0.5:</p>
<div class="work">0.4 - 0.4x2 >= 0.5
      -0.4x2 >= 0.5 - 0.4 = 0.1
           x2 <= 0.1 / (-0.4)          (dividing by a negative flips the inequality)
           x2 <= -0.25</div>
<p>Check: x2 = -0.25 gives net = 0.4 - 0.4(-0.25) = 0.4 + 0.1 = 0.5, exactly the threshold, so it fires. x2 = 0 gives net = 0.4 &lt; 0.5, so it does not.</p>`,
  why: [
    "Correct: the algebra gives x2 <= -0.25, and the boundary value -0.25 lands exactly on net = 0.5.",
    "Wrong direction. It keeps the correct number -0.25 but reverses the inequality: at x2 = 0, which satisfies x2 >= -0.25, the net is 0.4 and the neuron stays silent.",
    "Wrong number and wrong direction. The 0.25 comes from moving 0.1 across without dividing by the negative coefficient -0.4.",
    "Right magnitude, wrong direction. x2 = 0 satisfies x2 <= 0.25, but net = 0.4 < 0.5, so the neuron does not fire."
  ]
},
{
  n: 2,
  q: "A perceptron with zero-threshold activation (fires iff net > 0) has w1 = 1, w2 = -1 and bias weight wb = -0.5. For binary inputs (x1, x2) in {0,1} squared, the Boolean function it computes is:",
  opts: ["x1 OR NOT x2", "x1 AND NOT x2", "NOT x1 AND x2", "NOT(x1 XOR x2)"],
  ans: 1,
  sol: `<p>The net input is net = x1 - x2 - 0.5. Evaluate all four binary inputs:</p>
<table>
<tr><th>x1</th><th>x2</th><th>net = x1 - x2 - 0.5</th><th>fires (net &gt; 0)?</th></tr>
<tr><td>0</td><td>0</td><td class="num">-0.5</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td class="num">-1.5</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td class="num">+0.5</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td class="num">-0.5</td><td>0</td></tr>
</table>
<p>Only the row (1,0) fires. "x1 is 1 and x2 is 0" is exactly x1 AND NOT x2.</p>`,
  why: [
    "Wrong: x1 OR NOT x2 fires on three rows, including (0,0) and (0,1). This neuron fires only once, because the negative weight on x2 cancels the positive weight on x1 whenever x2 = 1.",
    "Correct: the truth table of the neuron is 0, 0, 1, 0, which is x1 AND NOT x2.",
    "Wrong: NOT x1 AND x2 fires only on (0,1), the one row where this neuron gives net = -1.5.",
    "Wrong: NOT(x1 XOR x2) fires on (0,0) and (1,1), the two rows where the net is -0.5 here."
  ]
},
{
  n: 3,
  q: "Consider the 2-D points. Class +1: (1,1), (2,2), (3,3). Class -1: (1,2), (2,1). Which statement is TRUE?",
  opts: ["Linearly separable: the line y = x separates the classes", "Linearly separable: the line x + y = 3 separates the classes", "Not linearly separable", "None of the above"],
  ans: 2,
  sol: `<p><b>The paper's key marks (A) here. That answer is wrong, and this is the one place on the paper where the key disagrees with the correct solution.</b></p>
<p>Test the line y = x by looking at the sign of y - x for every point:</p>
<div class="work">Class +1:  (1,1): y - x = 0    (2,2): y - x = 0    (3,3): y - x = 0
Class -1:  (1,2): y - x = +1   (2,1): y - x = -1</div>
<p>The two negative points fall on opposite sides of y = x, so that line puts one class on both sides. It cannot separate them.</p>
<p>No other line works either. The positive points are collinear, so their convex hull is the segment from (1,1) to (3,3). The negative hull is the segment from (1,2) to (2,1). Those two segments cross at (1.5,1.5), which is a point of both hulls:</p>
<div class="work">positive segment: (1,1) + s(2,2), s in [0,1]   -> (1.5,1.5) at s = 0.25
negative segment: (1,2) + t(1,-1), t in [0,1]   -> (1.5,1.5) at t = 0.5</div>
<p>When two convex hulls overlap, no straight line can put one class strictly on each side, so the classes are not linearly separable. The numeric check agrees: over 3,600 candidate line directions, the best achievable gap between the closest positive point and the farthest negative point is negative (-0.707).</p>
<p>This is the same geometry as XOR: one class sits on the diagonal, the other straddles it. A single perceptron cannot do it; a hidden layer can.</p>`,
  why: [
    "Marked correct by the paper's key, but false: (1,2) gives y - x = +1 and (2,1) gives y - x = -1, so the negatives are on both sides of y = x.",
    "False: x + y = 3 also splits the positives, since (1,1) gives 2 &lt; 3 while (3,3) gives 6 &gt; 3. Both lines cut through one of the classes.",
    "Correct, and this is the answer the key should have marked: the convex hulls overlap at (1.5,1.5), so no line separates the classes.",
    "Wrong, because (C) is a true statement about these points."
  ]
},
{
  n: 4,
  q: "During training, a perceptron has current weights w1 = 0.5, w2 = -0.3, wb = 0.1, threshold T = 0 (fires iff net > 0), and learning rate eta = 0.5. The pattern x = (1,1) with target t = 0 is presented. After applying the perceptron learning rule dw = eta(t - y)x (bias input = 1), the weights (w1, w2, wb) become:",
  opts: ["(0, -0.8, -0.4)", "(1, 0.2, 0.6)", "(0, -0.8, 0.1)", "unchanged: (0.5, -0.3, 0.1)"],
  ans: 0,
  sol: `<p>Step 1, the current output:</p>
<div class="work">net = 0.5(1) + (-0.3)(1) + 0.1(1) = 0.5 - 0.3 + 0.1 = 0.3
y = 1  (net = 0.3 &gt; 0)</div>
<p>Step 2, the error. The target is 0 and the output is 1:</p>
<div class="work">e = t - y = 0 - 1 = -1</div>
<p>Step 3, the three updates, each one eta * e * input:</p>
<div class="work">dw1 = 0.5(-1)(1) = -0.5   ->  w1 = 0.5 - 0.5 = 0.0
dw2 = 0.5(-1)(1) = -0.5   ->  w2 = -0.3 - 0.5 = -0.8
dwb = 0.5(-1)(1) = -0.5   ->  wb = 0.1 - 0.5 = -0.4</div>
<p>New weights: (0, -0.8, -0.4). Check the next presentation of the same pattern: net = 0(1) + (-0.8)(1) + (-0.4)(1) = -1.2, so the neuron now outputs 0, the required target.</p>`,
  why: [
    "Correct: the error is -1, so all three weights move down by 0.5, the bias included.",
    "Wrong sign: this is the update for an error of +1 (an output of 0 with target 1). Here the neuron over-fires, so the weights must decrease.",
    "Partial: w1 and w2 are right but the bias is left alone. The bias has its own weight and its input is 1, so it is updated too.",
    "Wrong: the output was 1 while the target was 0, so an update is required; nothing stays unchanged."
  ]
},
{
  n: 5,
  q: "A 32x32 input feature map is convolved with a 5x5 kernel, stride 2, padding 2. The output spatial size is:",
  opts: ["30x30", "14x14", "15x15", "16x16"],
  ans: 3,
  sol: `<p>The output size of a convolution is</p>
<div class="work">O = floor((N + 2P - F) / S) + 1</div>
<p>with N = 32, P = 2, F = 5, S = 2:</p>
<div class="work">O = floor((32 + 2(2) - 5) / 2) + 1
  = floor((32 + 4 - 5) / 2) + 1
  = floor(31 / 2) + 1
  = floor(15.5) + 1
  = 15 + 1
  = 16</div>
<p>The floor matters: the kernel cannot start at position 31 and still fit inside the padded map, so that last partial window is dropped. Output: 16x16.</p>`,
  why: [
    "Wrong: 30 = 32 + 2 - 5 + 1 counts the padding on one side only and ignores the stride completely.",
    "Wrong: 14 = 32/2 - 2 is the size you get by halving and then subtracting the kernel radius; it mixes the stride and the kernel as if they were one step.",
    "Wrong: 15 = 32/2 - 1 ignores the padding entirely, which here adds a full ring of zeros and one more valid window position.",
    "Correct: floor(31/2) + 1 = 16."
  ]
},
{
  n: 6,
  q: "A convolutional layer maps a 16-channel input to 32 output feature maps using 3x3 kernels, with biases. The total number of learnable parameters is:",
  opts: ["4608", "1536", "4640", "9216"],
  ans: 2,
  sol: `<p>Each output feature map is one 3x3x16 filter plus one bias:</p>
<div class="work">one filter      = 3 * 3 * 16 = 144 weights
one map         = 144 + 1 bias = 145 parameters
32 maps         = 32 * 145 = 4640 parameters</div>
<p>The spatial size of the input does not enter the count: the same filter slides over every position, which is the whole point of weight sharing.</p>`,
  why: [
    "Wrong: 4608 = 32 * 144 forgets the 32 biases, one per output map.",
    "Wrong: 1536 = 16 * 32 * 3 counts only one row of the 3x3 kernel.",
    "Correct: 32 * (3*3*16 + 1) = 32 * 145 = 4640.",
    "Wrong: 9216 = 2 * 32 * 144 double counts the weights, as if each filter were used twice."
  ]
},
{
  n: 7,
  q: "2x2 max pooling with stride 2 is applied to a 4x4 feature map: row 1 = 1 3 2 4, row 2 = 5 6 1 2, row 3 = 0 1 2 3, row 4 = 4 2 1 5. The output is:",
  opts: ["[[6, 4], [5, 5]]", "[[6, 2], [4, 5]]", "[[6, 4], [4, 5]]", "[[5, 4], [4, 3]]"],
  ans: 2,
  sol: `<p>Stride 2 with a 2x2 window gives four non-overlapping blocks:</p>
<div class="work">top-left     rows 1-2, cols 1-2:  1 3 / 5 6   -> max = 6
top-right    rows 1-2, cols 3-4:  2 4 / 1 2   -> max = 4
bottom-left  rows 3-4, cols 1-2:  0 1 / 4 2   -> max = 4
bottom-right rows 3-4, cols 3-4:  2 3 / 1 5   -> max = 5</div>
<p>Output: [[6, 4], [4, 5]].</p>`,
  why: [
    "Wrong: the bottom-left block is 0 1 / 4 2, whose maximum is 4, not 5.",
    "Wrong: 2 is a raw value from the map, not the maximum of the top-right block, which is 4.",
    "Correct: 6, 4, 4, 5.",
    "Wrong: these are neither the maxima of the blocks nor their minima; the top-left block alone reaches 6, which this option misses."
  ]
},
{
  n: 8,
  q: "An MLP has 4 inputs, one hidden layer of 6 sigmoid neurons, and 3 sigmoid output neurons. Including all biases, the total number of learnable parameters is:",
  opts: ["42", "45", "24", "51"],
  ans: 3,
  sol: `<p>Count the two layers separately, weights then biases:</p>
<div class="work">input -> hidden:   4 * 6 = 24 weights,  + 6 biases  = 30
hidden -> output:  6 * 3 = 18 weights,  + 3 biases  = 21
total             = 30 + 21 = 51</div>`,
  why: [
    "Wrong: 24 + 18 = 42 leaves out every bias.",
    "Wrong: 45 = 24 + 18 + 3 counts both weight sets but only the three output biases, dropping the six hidden biases.",
    "Wrong: 24 is only the input-to-hidden weights, one layer of the network.",
    "Correct: (4*6 + 6) + (6*3 + 3) = 30 + 21 = 51."
  ]
}
];

EXAM.mcq.push(
{
  n: 9,
  q: "A one-hidden-layer network computes h1 = x1 OR x2 and h2 = x1 AND x2 in its two hidden neurons. All neurons fire iff net >= 0. Which output-neuron weights (w1, w2, wb) make the whole network compute XOR?",
  opts: ["(1, -1, -0.5)", "(1, -1, 0)", "(1, 1, -1)", "(-1, 1, -0.5)"],
  ans: 0,
  sol: `<p>First write the hidden layer's output for each input. h1 = OR fires when x1 + x2 >= 1, h2 = AND fires when x1 + x2 >= 2:</p>
<table>
<tr><th>x1</th><th>x2</th><th>h1 (OR)</th><th>h2 (AND)</th><th>XOR wanted</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
</table>
<p>Notice that (0,1) and (1,0) give the same hidden pair (1,0), so one output value must serve both, and XOR indeed wants 1 for both. The output neuron sees only three distinct cases: (0,0), (1,0) and (1,1).</p>
<p>Test the option (1, -1, -0.5), net = h1 - h2 - 0.5:</p>
<div class="work">(0,0): net = 0 - 0 - 0.5 = -0.5  -> 0   (want 0)
(1,0): net = 1 - 0 - 0.5 = +0.5  -> 1   (want 1)
(1,1): net = 1 - 1 - 0.5 = -0.5  -> 0   (want 0)</div>
<p>All four inputs are correct, so XOR is computed.</p>`,
  why: [
    "Correct: the bias -0.5 silences the all-zero hidden state, the +1 on the OR unit fires the mixed cases, and the -1 on the AND unit cancels the OR unit when both inputs are 1.",
    "Wrong: with wb = 0 the all-zero hidden state gives net = 0, and the rule fires on net >= 0, so the network outputs 1 for (0,0), which XOR forbids.",
    "Wrong: w2 = +1 makes the two hidden units add instead of cancel, so (1,1) gives net = 1 and fires, but XOR wants 0 there.",
    "Wrong: the signs are swapped, so the mixed cases (0,1) and (1,0) give net = -1.5 and stay silent, while XOR wants 1."
  ]
},
{
  n: 10,
  q: "The softmax of the vector (2, -2) is approximately:",
  opts: ["(0.88, 0.12)", "(0.73, 0.27)", "(0.50, 0.50)", "(0.98, 0.02)"],
  ans: 3,
  sol: `<p>Softmax exponentiates each score and divides by the sum:</p>
<div class="work">e^2  = 7.389
e^-2 = 0.135
sum  = 7.389 + 0.135 = 7.524
p1 = 7.389 / 7.524 = 0.982
p2 = 0.135 / 7.524 = 0.018</div>
<p>So the answer is (0.98, 0.02). The same result comes out of the numerically stable form, subtracting the maximum first: (0, -4) gives e^0 = 1 and e^-4 = 0.0183, and 1 / 1.0183 = 0.982.</p>`,
  why: [
    "Wrong: 0.88 / 0.12 is the softmax of a much smaller gap, around (1.5, -1.5).",
    "Wrong: 0.73 / 0.27 is a ratio of about 2.7, which corresponds to a gap of about 1 between the two scores, not 4.",
    "Wrong: 0.50 / 0.50 only happens when the two scores are equal.",
    "Correct: a gap of 4 between the scores pushes almost all the mass onto the larger one, 0.982 against 0.018."
  ]
},
{
  n: 11,
  q: "A 64x64 image passes through: conv 3x3 (stride 1, padding 1) -> 2x2 max pooling (stride 2) -> conv 3x3 (stride 1, no padding). The final spatial size is:",
  opts: ["32x32", "30x30", "31x31", "28x28"],
  ans: 1,
  sol: `<p>Apply the size formula stage by stage:</p>
<div class="work">conv 3x3, P=1, S=1:  (64 + 2 - 3)/1 + 1 = 64      -> 64x64
pool 2x2, S=2:        64/2 = 32                     -> 32x32
conv 3x3, P=0, S=1:   (32 + 0 - 3)/1 + 1 = 30       -> 30x30</div>
<p>Final spatial size: 30x30.</p>`,
  why: [
    "Wrong: 32x32 is the size after the pooling layer; it forgets the last convolution, which has no padding and therefore shrinks the map.",
    "Correct: 64 -> 64 -> 32 -> 30.",
    "Wrong: 31 comes from assuming the last convolution removes only one pixel, as a stride-2 layer would; a 3x3 kernel with stride 1 removes two.",
    "Wrong: 28 subtracts the two pixels of the last convolution twice."
  ]
},
{
  n: 12,
  q: "Consider the first convolutional layer processing a 224x224x3 RGB image with 96 filters of size 11x11x3, stride 4, and padding 0. What is the output volume?",
  opts: ["224x224x3", "54x54x96", "54x54x3", "11x11x96"],
  ans: 1,
  sol: `<p>Spatial size, with N = 224, P = 0, F = 11, S = 4:</p>
<div class="work">O = floor((224 + 0 - 11)/4) + 1
  = floor(213/4) + 1
  = floor(53.25) + 1
  = 53 + 1
  = 54</div>
<p>Depth: one feature map per filter, so 96 maps. Each filter already spans all 3 input channels (11x11x3), so the 3 disappears into the filter, it does not appear in the output.</p>
<p>Output volume: 54x54x96. (This is the AlexNet first layer, and its parameter count is 96 * (11*11*3 + 1) = 34,944.)</p>`,
  why: [
    "Wrong: this is the input volume; the convolution changes both the spatial size and the depth.",
    "Correct: 54 x 54 spatial, 96 channels.",
    "Wrong: it keeps the input's 3 channels. There are 96 filters, so the output depth is 96.",
    "Wrong: 11x11 is the kernel size, not an output size."
  ]
},
{
  n: 13,
  q: "Which weight-threshold combination correctly implements the Boolean AND function?",
  opts: ["w1 = 1, w2 = 1, T = 1.5", "w1 = 1, w2 = 1, T = 0.5", "w1 = 0.5, w2 = 0.5, T = 1.5", "None of the above"],
  ans: 0,
  sol: `<p>AND must fire only on (1,1). Test each option over the four inputs, with net = w1x1 + w2x2 and firing when net >= T:</p>
<div class="work">(1, 1, 1.5):  nets 0, 1, 1, 2  ->  0, 0, 0, 1   = AND
(1, 1, 0.5):  nets 0, 1, 1, 2  ->  0, 1, 1, 1   = OR
(0.5, 0.5, 1.5): nets 0, 0.5, 0.5, 1 -> 0, 0, 0, 0 = never fires</div>
<p>The threshold has to sit above the net of the single-input cases (which is 1) and at or below the net of the double-input case (which is 2). T = 1.5 does exactly that.</p>`,
  why: [
    "Correct: T = 1.5 sits strictly between 1 and 2, so only the (1,1) input reaches the threshold.",
    "Wrong: T = 0.5 makes the neuron fire when a single input is 1, which is OR, not AND.",
    "Wrong: with weights 0.5 and 0.5 the largest possible net is 1, which never reaches 1.5, so the neuron is dead.",
    "Wrong, because the first option does implement AND."
  ]
},
{
  n: 14,
  q: "An MLP has input x = 2; one hidden neuron with weight 0.5, bias -1, and ReLU activation; one output neuron with weight -2, bias 0.5, and sigmoid activation. What is the final network output?",
  opts: ["0.269", "0.5", "0.622", "0.731"],
  ans: 2,
  sol: `<p>Forward pass, one neuron at a time:</p>
<div class="work">hidden pre-activation: z = 0.5(2) + (-1) = 1 - 1 = 0
hidden output:          h = ReLU(0) = max(0, 0) = 0
output pre-activation:  o = (-2)(0) + 0.5 = 0.5
output:                 y = sigmoid(0.5) = 1 / (1 + e^-0.5)
                          = 1 / (1 + 0.6065)
                          = 1 / 1.6065
                          = 0.6225</div>
<p>Note that the hidden neuron sits exactly at the ReLU kink: 0.5(2) - 1 = 0, so it outputs 0, and the -2 weight then contributes nothing. The whole answer comes from the output bias 0.5.</p>`,
  why: [
    "Wrong: 0.269 = sigmoid(-1), which needs an output pre-activation of -1. That happens if the -2 weight is applied to a hidden value of 0.75, or if the bias is subtracted instead of added.",
    "Wrong: 0.5 = sigmoid(0), the answer you get if the output bias 0.5 is forgotten.",
    "Correct: sigmoid(0.5) = 0.6225.",
    "Wrong: 0.731 = sigmoid(1), which would need an output pre-activation of +1, for example a hidden value of -0.25 or a bias of 1."
  ]
},
{
  n: 15,
  q: "For the XOR function of N Boolean variables, how does the required number of perceptrons scale in a deep network (pairwise XOR composition) compared to a one-hidden-layer network?",
  opts: ["Linear in N (one-hidden-layer) vs Exponential in N (deep)", "Exponential in N (one-hidden-layer) vs Linear in N (deep)", "Both require O(N squared) perceptrons", "None of the above"],
  ans: 1,
  sol: `<p>N-variable XOR, or parity, is 1 exactly when an odd number of the inputs are 1.</p>
<p>A single hidden layer has to carve the input space into the regions parity needs: with one hidden layer you need 2^(N-1) hidden units, because each hidden unit can only contribute one half-space and parity needs one region per input pattern on the checkerboard. That is exponential in N.</p>
<p>Composing pairwise XORs in depth does it in linear many units: XOR of two bits costs 3 perceptrons (an OR, an AND and a NAND-style output), and folding N inputs two at a time costs about 3(N-1) perceptrons in O(log N) layers. That is linear in N.</p>
<p>Depth is what buys the reduction: the same function that is exponentially wide in one layer is linearly deep.</p>`,
  why: [
    "Wrong way round: it is the single hidden layer that blows up exponentially, and depth that stays linear.",
    "Correct: exponential in N with one hidden layer, linear in N when composed pairwise in depth.",
    "Wrong: neither construction needs a quadratic number of perceptrons; the contrast in the paper is exponential against linear.",
    "Wrong, because the second option states the standard result."
  ]
}
);
