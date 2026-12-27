/* COMP417 — how-to-solve methods, each with numbered steps, a worked example and a practice item */
window.METHODS = [
  {
    id:"m-conv-out", lec:"cnn", title:"Convolution output size",
    use:"Any question that gives an input size, kernel size, stride and padding and asks for the output size (or the size after a stack of conv layers).",
    formula:"H_out = floor((H - K + 2P) / S) + 1",
    steps:[
      "Write down H (input height), K (kernel size), P (padding per side) and S (stride).",
      "Compute the numerator H - K + 2P.",
      "Divide by S and round DOWN (floor).",
      "Add 1. That is the output height.",
      "Repeat with W for the output width (usually the same number)."
    ],
    example:{
      given:"28 × 28 input, K = 3, P = 1, S = 1.",
      work:[
        "H - K + 2P = 28 - 3 + 2(1) = 27",
        "27 / 1 = 27, floor = 27",
        "27 + 1 = 28"
      ],
      answer:"28 × 28 — same padding keeps the size."
    },
    practice:{
      q:"Input 32 × 32, K = 5, P = 0, S = 1. Output size?",
      answer:"28 × 28",
      working:["32 - 5 + 0 = 27","27 / 1 = 27","27 + 1 = 28"]
    }
  },
  {
    id:"m-pool-out", lec:"cnn", title:"Pooling output size",
    use:"Same arithmetic as convolution, with the pooling window as K. Pooling has no padding by default (P = 0).",
    formula:"H_out = floor((H - K_pool) / S_pool) + 1",
    steps:[
      "Take the size coming into the pool layer.",
      "Use the pool window size as K (usually 2) and the pool stride as S (usually 2).",
      "Apply the same formula with P = 0.",
      "Depth (number of channels) does not change."
    ],
    example:{
      given:"24 × 24 × 96 coming into a 2 × 2 max pool with stride 2.",
      work:["24 - 2 + 0 = 22","22 / 2 = 11","11 + 1 = 12"],
      answer:"12 × 12 × 96"
    },
    practice:{
      q:"13 × 13 × 256 into a 3 × 3 max pool with stride 2. Output size?",
      answer:"6 × 6 × 256",
      working:["13 - 3 = 10","10 / 2 = 5","5 + 1 = 6"]
    }
  },
  {
    id:"m-conv-value", lec:"cnn", title:"One convolution output value (single position)",
    use:"When the question gives a small image and a small kernel and asks for the feature-map values (Lecture 9 slides 7–10).",
    formula:"Z(i,j) = sum over the patch of (input × kernel) + bias, then ReLU",
    steps:[
      "Find the patch: at output position (i,j) with stride S, the patch starts at row i·S, column j·S and is K × K.",
      "Multiply patch entries by kernel entries, position by position.",
      "Add all nine products (three for a 3 × 3 kernel).",
      "Add the bias b.",
      "Apply ReLU: max(0, Z).",
      "Move one stride to the right and repeat; wrap to the next row when the patch hits the right edge."
    ],
    example:{
      given:"5 × 5 image, 3 × 3 kernel [[1,0,-1],[2,1,0],[-1,1,-2]], bias 0.5, stride 1, no padding. Position (1,1).",
      work:[
        "Patch = [[1,2,3],[0,1,2],[2,1,0]]",
        "(1)(1)+(2)(0)+(3)(-1) = 1 + 0 - 3 = -2",
        "(0)(2)+(1)(1)+(2)(0) = 0 + 1 + 0 = 1",
        "(2)(-1)+(1)(1)+(0)(-2) = -2 + 1 + 0 = -1",
        "Sum = -2 + 1 - 1 = -2; add bias 0.5 -> Z = -1.5",
        "ReLU(-1.5) = 0"
      ],
      answer:"a(1,1) = 0. Full map after ReLU: [[0, 3.5, 10.5], [0.5, 0, 0.5], [4.5, 0.5, 0]]."
    },
    practice:{
      q:"I = [[1,2,3],[0,1,2],[1,0,1]], K = [[1,0],[-1,2]], stride 1, no padding, no bias. Give the 2 × 2 output.",
      answer:"[[3, 5], [-1, 3]]",
      working:["(1,1): 1(1)+2(0)+0(-1)+1(2) = 3","(1,2): 2(1)+3(0)+1(-1)+2(2) = 5","(2,1): 0(1)+1(0)+1(-1)+0(2) = -1","(2,2): 1(1)+2(0)+0(-1)+1(2) = 3"]
    }
  },
  {
    id:"m-multichannel", lec:"cnn", title:"Multi-channel convolution (one filter, one position)",
    use:"Hidden-layer questions where the input has several channels and each filter is f × f × C_in.",
    formula:"Z(i,j,k) = sum over channels c of (patch_c · kernel_c) + b_k",
    steps:[
      "Split the input into its channels.",
      "For each channel, do the dot product with that filter's weights for the same channel.",
      "Add the per-channel results together (do NOT average).",
      "Add the filter's bias.",
      "Apply ReLU. The result is one value of output channel k.",
      "Repeat for each filter k; C_out filters give C_out output channels."
    ],
    example:{
      given:"Two 3 × 3 input channels and filter 2 with channel-1 weights [[0,1,-1],[2,0,1],[-1,2,0]], channel-2 weights [[1,0,2],[0,1,-1],[2,0,1]], bias 0.7.",
      work:[
        "Channel 1: (0)(0)+(3.5)(1)+(10.5)(-1)+(0.5)(2)+(0)(0)+(0.5)(1)+(4.5)(-1)+(0.5)(2)+(0)(0) = -9.0",
        "Channel 2: (1.2)(1)+(0)(0)+(3.3)(2)+(0)(0)+(5.1)(1)+(0)(-1)+(2.8)(2)+(0)(0)+(1.9)(1) = +20.4",
        "Z = -9.0 + 20.4 + 0.7 = 12.1",
        "ReLU(12.1) = 12.1"
      ],
      answer:"12.1"
    },
    practice:{
      q:"2 input channels, 3 filters of 3 × 3 × 2, 5 × 5 input, stride 1, no padding. What is the output volume shape, and how many parameters does the layer have?",
      answer:"3 × 3 × 3 volume; (3×3×2 + 1) × 3 = 57 parameters",
      working:["Output spatial size: (5 - 3)/1 + 1 = 3","One output channel per filter, 3 filters -> depth 3","Parameters per filter: 3×3×2 = 18 weights + 1 bias = 19","19 × 3 filters = 57"]
    }
  },
  {
    id:"m-conv-params", lec:"cnn", title:"Parameter count of a convolutional layer",
    use:"'How many learnable parameters does this conv layer have?'",
    formula:"params = (f × f × C_in + 1) × C_out",
    steps:[
      "Multiply kernel height × kernel width × input channels.",
      "Add 1 for the bias (per filter).",
      "Multiply by the number of filters (C_out), because every filter has its own weights and bias."
    ],
    example:{
      given:"Lecture 9 layer 1: 3 × 3 kernel, 1 input channel, 1 filter, bias 0.5.",
      work:["3 × 3 × 1 = 9 weights","+ 1 bias = 10","× 1 filter = 10"],
      answer:"10 parameters, shared across all 25 positions of the 5 × 5 image."
    },
    practice:{
      q:"Conv layer with 5 × 5 kernels, 256 input channels and 384 filters. Parameters?",
      answer:"2,457,984",
      working:["5 × 5 × 256 = 6,400 weights per filter","+ 1 bias = 6,401","× 384 filters = 2,457,984"]
    }
  },
  {
    id:"m-dense-params", lec:"cnn", title:"Flatten size and dense-layer parameters",
    use:"Questions about the classifier head after the conv stack (Lecture 9 slides 25–28).",
    formula:"flatten = H × W × C · dense params = (inputs × neurons) + neurons",
    steps:[
      "Flatten: multiply the three dimensions of the last conv/pool volume.",
      "Dense weights: inputs × neurons.",
      "Add one bias per neuron.",
      "For a chain of dense layers, repeat and add the totals."
    ],
    example:{
      given:"7 × 7 × 512 volume into a 4,096-neuron dense layer.",
      work:["Flatten: 7 × 7 × 512 = 25,088","Weights: 25,088 × 4,096 = 102,760,448","Biases: 4,096","Total: 102,764,544"],
      answer:"25,088 inputs; 102,764,544 parameters."
    },
    practice:{
      q:"AlexNet-style head: 6 × 6 × 256 volume into a dense layer of 4,096 neurons. Flatten size and parameters?",
      answer:"9,216 inputs; 37,752,832 parameters",
      working:["6 × 6 × 256 = 9,216","9,216 × 4,096 = 37,748,736","+ 4,096 biases = 37,752,832"]
    }
  },
  {
    id:"m-rf", lec:"cnn", title:"Receptive field of a stack",
    use:"'How much of the original image does one neuron in this deep layer see?' Standard formula (not written on the slides, but it is the usual exam question behind the local/global discussion).",
    formula:"RF = 1 + sum over layers of [(k_i - 1) × jump_i], with jump_1 = 1 and jump_{i+1} = jump_i × s_i",
    steps:[
      "Start with RF = 1 and jump = 1 (one pixel, one pixel apart).",
      "For each layer in order: RF = RF + (k - 1) × jump.",
      "Then update jump = jump × stride of that layer.",
      "Continue through every conv and pool layer.",
      "Sanity check: with all 3 × 3 stride-1 convs, each extra layer adds exactly 2."
    ],
    example:{
      given:"conv 3×3 s1 → conv 3×3 s1 → max pool 2×2 s2.",
      work:[
        "Layer 1: RF = 1 + (3-1)×1 = 3; jump = 1×1 = 1",
        "Layer 2: RF = 3 + (3-1)×1 = 5; jump = 1",
        "Pool: RF = 5 + (2-1)×1 = 6; jump = 2"
      ],
      answer:"Receptive field = 6 × 6 pixels."
    },
    practice:{
      q:"conv 5×5 s1 → conv 3×3 s1 → pool 2×2 s2. Receptive field?",
      answer:"8 × 8",
      working:["Layer 1: 1 + (5-1)×1 = 5; jump 1","Layer 2: 5 + (3-1)×1 = 7; jump 1","Pool: 7 + (2-1)×1 = 8"]
    }
  },
  {
    id:"m-attention", lec:"tf", title:"Self-attention for one token (the full pipeline)",
    use:"The core Transformer calculation: given X and the three weight matrices, compute the contextual output vector for a token (Lecture 10 slides 14–19 and Practice Exercise 1).",
    formula:"Attention(Q,K,V) = softmax(QKᵀ / √d_k) V",
    steps:[
      "Q = X W_Q, K = X W_K, V = X W_V — one row per token.",
      "Take the query row you need, Q[i].",
      "Scores: dot Q[i] with every key row K[j] (one number per token).",
      "Scale: divide every score by √d_k (√2 ≈ 1.414 when d_k = 2).",
      "Softmax: e^score for each, divide by the sum.",
      "Weighted sum: multiply each V[j] by its weight and add the vectors.",
      "That vector is the output for token i."
    ],
    example:{
      given:"X = [[0.1,0.2,0.3],[0.4,0.5,0.6],[0.7,0.8,0.9],[1.0,1.1,1.2]], W_Q = W_K = [[0.1,0.2],[0.3,0.4],[0.5,0.6]], W_V = [[0.2,0.3],[0.4,0.5],[0.6,0.7]], token 0.",
      work:[
        "Q[0] = 0.1×[0.1,0.2] + 0.2×[0.3,0.4] + 0.3×[0.5,0.6] = [0.22, 0.28]",
        "Scores with K rows: [0.1268, 0.2870, 0.4472, 0.6074]",
        "Scale by √2: [0.0897, 0.2029, 0.3162, 0.4295]",
        "exp: [1.0938, 1.2250, 1.3719, 1.5365], sum 5.2272 -> weights [0.2093, 0.2343, 0.2625, 0.2939]",
        "0.2093×[0.28,0.34] + 0.2343×[0.64,0.79] + 0.2625×[1.00,1.24] + 0.2939×[1.36,1.69]",
        "= [0.0586,0.0712] + [0.1500,0.1851] + [0.2625,0.3255] + [0.3997,0.4967]"
      ],
      answer:"Output[0] = [0.871, 1.079]"
    },
    practice:{
      q:"X = [[1,2],[3,4],[5,6]], W_Q = [[0.5,0.5],[0.5,0.5]], W_K = [[1,0],[0,1]], W_V = [[0.2,0.8],[0.8,0.2]]. Compute the self-attention output for the first token.",
      answer:"[5.771, 5.171]",
      working:[
        "Q = [[1.5,1.5],[3.5,3.5],[5.5,5.5]], K = [[1,2],[3,4],[5,6]], V = [[1.8,1.2],[3.8,3.2],[5.8,5.2]]",
        "Q[0]·K rows = [4.5, 10.5, 16.5]",
        "÷ √2 = [3.182, 7.425, 11.667]",
        "softmax = [0.0002, 0.0142, 0.9856]",
        "0.0002×[1.8,1.2] + 0.0142×[3.8,3.2] + 0.9856×[5.8,5.2] = [5.771, 5.171]"
      ]
    }
  },
  {
    id:"m-softmax", lec:"tf", title:"Softmax probabilities",
    use:"Turning logits or scaled attention scores into probabilities (attention weights, next-token distribution, CNN classifier output).",
    formula:"p_i = e^{z_i} / sum_j e^{z_j}",
    steps:[
      "Exponentiate each score.",
      "Add all the exponentials to get the denominator.",
      "Divide each exponential by that sum.",
      "Check: the probabilities sum to 1 and the largest logit keeps the largest probability."
    ],
    example:{
      given:"GPT next-token logits [2.5, 1.0, 0.5, 3.2, 1.8] for vocab [eat, sleep, go, run, walk].",
      work:[
        "exp: 12.182, 2.718, 1.649, 24.533, 6.050",
        "Sum = 47.132",
        "12.182/47.132 = 0.258 (eat); 24.533/47.132 = 0.521 (run)",
        "1.649/47.132 = 0.035 (go)"
      ],
      answer:"[0.258, 0.058, 0.035, 0.521, 0.128] — 'run' is the most likely next token."
    },
    practice:{
      q:"Softmax of z = [3.25, 1.10, -0.10, -0.50] (the CNN classifier example)?",
      answer:"[0.851, 0.099, 0.030, 0.020] ≈ 85% / 10% / 3% / 2%",
      working:["exp: 25.79, 3.004, 0.905, 0.607","sum = 30.31","25.79/30.31 = 0.851, and so on"]
    }
  },
  {
    id:"m-layernorm", lec:"tf", title:"LayerNorm (with the residual add)",
    use:"Add & Norm questions: given x and a sub-layer output, produce the normalised vector.",
    formula:"y = x + F(x); y_norm = γ ⊙ (y - μ)/√(σ² + ε) + β",
    steps:[
      "Add the residual: y = x + F(x).",
      "Mean μ = sum of y / d_model.",
      "Variance σ² = average of (y_i - μ)² (divide by d, not d-1).",
      "Std σ = √σ².",
      "Subtract μ and divide by σ for every element.",
      "With γ = 1 and β = 0 you are done; otherwise multiply by γ and add β."
    ],
    example:{
      given:"x = [0.871, 1.079, 1.305, 1.515] (already the residual sum), γ = 1, β = 0.",
      work:[
        "μ = (0.871+1.079+1.305+1.515)/4 = 4.770/4 = 1.1925",
        "deviations: -0.3215, -0.1135, 0.1125, 0.3225",
        "squares: 0.1034, 0.0129, 0.0127, 0.1040; sum 0.2331; /4 = 0.0582",
        "σ = √0.0582 = 0.2413",
        "(-0.3215)/0.2413 = -1.332, and the rest follow"
      ],
      answer:"[-1.332, -0.470, 0.466, 1.337]"
    },
    practice:{
      q:"x = [1,2,3,4], F(x) = [0.5,1.5,2.5,3.5], γ = 1, β = 0. Final output?",
      answer:"[-1.342, -0.447, 0.447, 1.342]",
      working:["y = [1.5,3.5,5.5,7.5]","μ = 18/4 = 4.5","σ² = (9+1+1+9)/4 = 5.0, σ = 2.236","(1.5-4.5)/2.236 = -1.342 ..."]
    }
  },
  {
    id:"m-pe", lec:"tf", title:"Positional encoding value",
    use:"'Compute PE(pos, i) for d_model = ...' questions.",
    formula:"PE(pos, 2i) = sin(pos / 10000^{2i/d_model}); PE(pos, 2i+1) = cos(pos / 10000^{2i/d_model})",
    steps:[
      "Compute the exponent 2i/d_model.",
      "Denominator = 10000^exponent (equivalently e^{exponent × ln 10000}).",
      "Angle = pos / denominator (in radians).",
      "Even index → sin(angle); odd index → cos(angle).",
      "Pos 0 always gives sin = 0 and cos = 1 for every i."
    ],
    example:{
      given:"pos = 100, i = 5, d_model = 512.",
      work:[
        "2i/d = 10/512 = 0.01953125",
        "10000^{0.01953125} = e^{0.01953125 × 9.2103} = e^{0.17989} = 1.197085",
        "angle = 100/1.197085 = 83.536 rad",
        "PE(100,10) = sin(83.536) = +0.960; PE(100,11) = cos(83.536) = -0.280"
      ],
      answer:"PE(100, 10) ≈ +0.960, PE(100, 11) ≈ −0.280"
    },
    practice:{
      q:"d_model = 8. Compute PE(1) for i = 0, 1, 2.",
      answer:"i=0: sin 1 = 0.841, cos 1 = 0.540 · i=1: sin 0.1 = 0.100, cos 0.1 = 0.995 · i=2: sin 0.01 = 0.010, cos 0.01 = 1.000",
      working:["i=0: 10000^{0/8} = 1, angle = 1/1 = 1","i=1: 10000^{2/8} = 10, angle = 1/10 = 0.1","i=2: 10000^{4/8} = 100, angle = 1/100 = 0.01"]
    }
  },
  {
    id:"m-heads", lec:"tf", title:"Head dimensions and tensor shapes",
    use:"'Given d_model and h, what is d_k? What shapes are Q, K, V?'",
    formula:"d_k = d_v = d_model / h; per head (n, d_k); batched (h, n, d_k)",
    steps:[
      "Divide d_model by the number of heads.",
      "Each head projects into that smaller dimension.",
      "Per-head tensors: (sequence length n, d_k).",
      "Batched: (h, n, d_k) — heads are just another batch dimension.",
      "After concatenation the output is back to (n, d_model), then projected by W_O."
    ],
    example:{
      given:"d_model = 512, h = 8, n = 20.",
      work:["d_k = 512/8 = 64","Per head: Q, K, V each (20, 64)","Batched: (8, 20, 64)"],
      answer:"d_k = 64; per head (20, 64); batched (8, 20, 64)."
    },
    practice:{
      q:"d_model = 768, h = 12, n = 50. d_k and batched shape?",
      answer:"d_k = 64; batched (12, 50, 64)",
      working:["768/12 = 64","per head (50, 64)","12 heads -> (12, 50, 64)"]
    }
  },
  {
    id:"m-mask", lec:"tf", title:"Causal (autoregressive) mask",
    use:"'Write the causal mask for sequence length n' and explaining why future tokens get zero attention.",
    formula:"M[i][j] = 1 if j <= i else 0 (then add -inf where M = 0 before softmax)",
    steps:[
      "Make an n × n matrix of zeros.",
      "Set entry (i, j) to 1 when j ≤ i (the token itself and everything before it).",
      "Leave the upper triangle as 0 (future tokens).",
      "Before softmax, replace the 0s with −∞ so e^{−∞} = 0 gives exactly zero attention weight.",
      "Row i therefore sums to 1 over the first i+1 tokens."
    ],
    example:{
      given:"n = 4.",
      work:["Row 1: [1,0,0,0]","Row 2: [1,1,0,0]","Row 3: [1,1,1,0]","Row 4: [1,1,1,1]"],
      answer:"Lower-triangular matrix — token i sees only positions j ≤ i."
    },
    practice:{
      q:"How many attention weights does the last token of a length-6 sequence get to use, and how many does the first token get?",
      answer:"Last token: 6. First token: 1 (only itself).",
      working:["Row i has i+1 ones","Row 6 -> 6 ones","Row 1 -> 1 one"]
    }
  }
];
