/* COMP417 drill bank: theory MCQ + compute-the-value items. Every number here is checked. */
window.DRILLS = [
  /* ---------------- Lecture 9 — CNN theory ---------------- */
  {id:"q-cnn-1", lec:"cnn", topic:"Parameter explosion", type:"mcq",
   q:"A 224 × 224 RGB image is fed to a dense layer with 4,096 neurons. How many parameters does that first layer have?",
   options:["616,562,688","150,528","4,096 × 3 = 12,288","2,411,520"],
   answer:0, why:"(224 × 224 × 3) × 4,096 = 150,528 × 4,096 = 616,562,688 — about 617 million, for the first layer alone."},

  {id:"q-cnn-2", lec:"cnn", topic:"Parameter explosion", type:"mcq",
   q:"Those 616 million weights stored as 32-bit floats need roughly:",
   options:["2.4 GB","24 MB","240 MB","24 GB"],
   answer:0, why:"616,562,688 × 4 bytes ≈ 2.47 GB of RAM for one layer."},

  {id:"q-cnn-3", lec:"cnn", topic:"Why CNNs", type:"mcq",
   q:"Which is NOT one of the four problems of dense networks on images listed in the lecture?",
   options:["Too few learnable parameters","Massive memory requirements","Loss of spatial relationships","Severe overfitting"],
   answer:0, why:"Dense image layers have far too many parameters, not too few. The four problems are memory, overfitting, computational cost, and lost 2D structure."},

  {id:"q-cnn-4", lec:"cnn", topic:"CNN insights", type:"mcq",
   q:"'The same filter is applied at every position of the image' describes:",
   options:["Parameter sharing","Local connectivity","Spatial hierarchy","Pooling"],
   answer:0, why:"Parameter sharing is why one 3 × 3 filter costs 10 parameters no matter how large the image is."},

  {id:"q-cnn-5", lec:"cnn", topic:"CNN insights", type:"mcq",
   q:"Local connectivity means a neuron connects to:",
   options:["A small local patch (its receptive field)","Every pixel of the image","One whole channel","Only the image border"],
   answer:0, why:"Each neuron sees a local receptive field; stacking layers grows the effective field towards global features."},

  {id:"q-cnn-6", lec:"cnn", topic:"Convolution", type:"mcq",
   q:"In Z(i,j) = ΣΣ I(i+m, j+n)·W(m,n) + b, what does b represent?",
   options:["One bias per filter","The image border","The number of filters","The stride"],
   answer:0, why:"Each filter has exactly one bias, added after the dot product."},

  {id:"q-cnn-7", lec:"cnn", topic:"Convolution", type:"mcq",
   q:"A 3 × 3 filter on a 1-channel input has how many learnable parameters (bias included)?",
   options:["10","9","18","1"],
   answer:0, why:"3 × 3 × 1 = 9 weights + 1 bias = 10, shared across all positions."},

  {id:"q-cnn-8", lec:"cnn", topic:"Worked example", type:"mcq",
   q:"In the 5 × 5 example (stride 1, no padding, 3 × 3 kernel), what is the output size?",
   options:["3 × 3","5 × 5","2 × 2","4 × 4"],
   answer:0, why:"(5 − 3 + 0)/1 + 1 = 3, so a 3 × 3 feature map."},

  {id:"q-cnn-9", lec:"cnn", topic:"Worked example", type:"mcq",
   q:"The pre-activation at the top-left position of that example is −1.5. After ReLU it becomes:",
   options:["0","−1.5","1.5","0.5"],
   answer:0, why:"ReLU(x) = max(0, x), so every negative value is set to 0."},

  {id:"q-cnn-10", lec:"cnn", topic:"Hidden layers", type:"mcq",
   q:"How many output channels does a conv layer with 3 filters produce?",
   options:["3","1","3 × 3 = 9","Depends on the input channels"],
   answer:0, why:"One filter produces exactly one output channel, so 3 filters → 3 output channels."},

  {id:"q-cnn-11", lec:"cnn", topic:"Hidden layers", type:"mcq",
   q:"For a hidden conv layer, the weight tensor W has shape:",
   options:["f × f × C_in × C_out","f × f","f × f × C_out","C_in × C_out"],
   answer:0, why:"Each of the C_out filters needs f × f × C_in weights, one slice per input channel."},

  {id:"q-cnn-12", lec:"cnn", topic:"Output size", type:"mcq",
   q:"Output size formula for a conv layer:",
   options:["floor((H − K + 2P)/S) + 1","(H × K)/S","H − K + 1","floor(H/S) × K"],
   answer:0, why:"H − K + 2P over stride S, floored, plus 1."},

  {id:"q-cnn-13", lec:"cnn", topic:"Output size", type:"mcq",
   q:"28 × 28 input, K = 3, P = 1, S = 1 gives:",
   options:["28 × 28","26 × 26","27 × 27","14 × 14"],
   answer:0, why:"(28 − 3 + 2)/1 + 1 = 28 — same padding preserves the spatial size."},

  {id:"q-cnn-14", lec:"cnn", topic:"Pooling", type:"mcq",
   q:"How many learnable parameters does a max-pooling layer have?",
   options:["0","1 per window","1 per channel","2 per channel"],
   answer:0, why:"Pooling is a fixed operation (take the max); nothing is learned."},

  {id:"q-cnn-15", lec:"cnn", topic:"Pooling", type:"mcq",
   q:"A 4 × 4 map through 2 × 2 max pool with stride 2 becomes:",
   options:["2 × 2","4 × 4","8 × 8","3 × 3"],
   answer:0, why:"(4 − 2)/2 + 1 = 2 — a 75% reduction in spatial size."},

  {id:"q-cnn-16", lec:"cnn", topic:"Pooling", type:"mcq",
   q:"Pooling changes which dimension of the volume?",
   options:["Height and width only; depth stays the same","Depth only","All three","None"],
   answer:0, why:"Pooling runs independently inside each channel, so the channel count is preserved."},

  {id:"q-cnn-17", lec:"cnn", topic:"Classification", type:"mcq",
   q:"A 7 × 7 × 512 volume flattens to:",
   options:["25,088","3,584","512","49"],
   answer:0, why:"7 × 7 × 512 = 25,088 values in one vector."},

  {id:"q-cnn-18", lec:"cnn", topic:"Classification", type:"mcq",
   q:"The softmax layer's job is to:",
   options:["Turn logits into probabilities that sum to 1","Reduce spatial size","Add non-linearity","Normalise the input image"],
   answer:0, why:"softmax(z_i) = e^{z_i}/Σe^{z_j} gives a probability distribution over the classes."},

  {id:"q-cnn-19", lec:"cnn", topic:"Classification", type:"mcq",
   q:"In the AlexNet-style table, the conv layers use stride 4 in the first layer. 227 × 227 with an 11 × 11 kernel and stride 4 gives:",
   options:["55 × 55","54 × 54","217 × 217","28 × 28"],
   answer:0, why:"(227 − 11)/4 + 1 = 216/4 + 1 = 54 + 1 = 55."},

  {id:"q-cnn-20", lec:"cnn", topic:"Applications", type:"mcq",
   q:"Which pairing is correct?",
   options:["Semantic segmentation → U-Net / Mask R-CNN","Object detection → FaceNet","Face recognition → YOLO","Image classification → GRU"],
   answer:0, why:"Segmentation is U-Net / Mask R-CNN; detection is YOLO / SSD / R-CNN; face recognition is FaceNet / DeepFace."},

  {id:"q-cnn-21", lec:"cnn", topic:"Applications", type:"mcq",
   q:"1D convolutions are used in NLP for:",
   options:["Text classification and translation","Image segmentation","Face verification","Video anomaly detection"],
   answer:0, why:"The slides list text classification and translation with 1D convolutions, and spectrograms with 2D convs."},

  {id:"q-cnn-22", lec:"cnn", topic:"Practice", type:"mcq",
   q:"What do early convolutional layers typically learn?",
   options:["Simple features like edges, corners and textures","Complex objects like cars and people","Random noise patterns","High-level semantic concepts"],
   answer:0, why:"Early layers see small receptive fields and learn edges, corners and textures; depth builds the complex concepts."},

  /* ---------------- Lecture 10 — Transformers theory ---------------- */
  {id:"q-tf-1", lec:"tf", topic:"Motivation", type:"mcq",
   q:"Which paper introduced the Transformer?",
   options:["'Attention Is All You Need' (Vaswani et al., 2017)","'Deep Residual Learning' (He et al., 2015)","'BERT' (Devlin et al., 2018)","'ImageNet Classification with CNNs' (2012)"],
   answer:0, why:"Google Brain, 2017 — it dropped recurrence and convolutions entirely in favour of self-attention."},

  {id:"q-tf-2", lec:"tf", topic:"Motivation", type:"mcq",
   q:"The main reason RNNs cannot be parallelised across a sequence is:",
   options:["h_t depends on h_(t−1)","They have too many parameters","They use convolution","They have no embeddings"],
   answer:0, why:"The sequential hidden-state recurrence forces step-by-step computation, blocking parallel training."},

  {id:"q-tf-3", lec:"tf", topic:"Motivation", type:"mcq",
   q:"Path length between two distant tokens is:",
   options:["O(n) for an RNN, O(1) for a Transformer","O(1) for both","O(n²) for a Transformer","O(log n) for an RNN"],
   answer:0, why:"A Transformer links every token to every other token directly in one layer, so the path is O(1)."},

  {id:"q-tf-4", lec:"tf", topic:"Families", type:"mcq",
   q:"BERT is:",
   options:["Encoder-only, bidirectional","Decoder-only, autoregressive","Encoder-decoder","A convolutional model"],
   answer:0, why:"BERT is encoder-only: every word is compared with every other word, both directions."},

  {id:"q-tf-5", lec:"tf", topic:"Families", type:"mcq",
   q:"GPT, Gemini and DeepSeek are:",
   options:["Decoder-only with masked attention","Encoder-only","Encoder-decoder with cross-attention","Bidirectional autoencoders"],
   answer:0, why:"Decoder-only models use masked attention: each word sees only itself and the words before it."},

  {id:"q-tf-6", lec:"tf", topic:"Families", type:"mcq",
   q:"Cross-attention (Q from the decoder, K and V from the encoder) belongs to:",
   options:["Encoder-decoder models like T5","Encoder-only models like BERT","Decoder-only models like GPT","Vision Transformers"],
   answer:0, why:"The encoder-decoder family bridges the two stacks with cross-attention, as in translation."},

  {id:"q-tf-7", lec:"tf", topic:"Masking", type:"mcq",
   q:"In a causal mask, the entries above the diagonal are set to −∞ before softmax so that:",
   options:["Future tokens get exactly 0 attention weight","Past tokens are ignored","The scores become larger","The matrix becomes symmetric"],
   answer:0, why:"e^{−∞} = 0, so future positions receive zero weight and cannot leak information."},

  {id:"q-tf-8", lec:"tf", topic:"Temperature", type:"mcq",
   q:"A high temperature (T > 1) in softmax(z_i/T) makes the output:",
   options:["Flatter and more diverse","Sharper and deterministic","Identical to greedy decoding","Exactly uniform"],
   answer:0, why:"Dividing logits by a large T compresses the differences, giving a flatter, more creative distribution."},

  {id:"q-tf-9", lec:"tf", topic:"Components", type:"mcq",
   q:"Which component injects token order into the model?",
   options:["Positional encoding","Layer normalisation","Feed-forward network","Residual connection"],
   answer:0, why:"Self-attention is permutation-invariant, so positional encodings are added to the embeddings."},

  {id:"q-tf-10", lec:"tf", topic:"Components", type:"mcq",
   q:"Residual connections compute:",
   options:["x + Sublayer(x)","LayerNorm(x)","x × Sublayer(x)","Sublayer(x) − x"],
   answer:0, why:"The skip connection adds the input to the sub-layer output, giving gradients a direct path."},

  {id:"q-tf-11", lec:"tf", topic:"Components", type:"mcq",
   q:"The feed-forward network in a Transformer is applied:",
   options:["Identically and independently to each position","Only to the first token","Only after the output layer","Across the sequence dimension"],
   answer:0, why:"It is position-wise: the same two-layer MLP is applied to each token vector separately."},

  {id:"q-tf-12", lec:"tf", topic:"QKV", type:"mcq",
   q:"What does the query Q represent?",
   options:["What each token is looking for","What each token offers","The token's semantic content","The token's position"],
   answer:0, why:"Q = what a token searches for; K = what it offers to be matched against; V = the content that gets aggregated."},

  {id:"q-tf-13", lec:"tf", topic:"Attention", type:"mcq",
   q:"Why divide QKᵀ by √d_k?",
   options:["To stop large dot products from saturating the softmax gradients","To make the scores integers","To reduce the number of parameters","To apply the causal mask"],
   answer:0, why:"Scaling keeps the logits in a range where softmax still has useful gradients."},

  {id:"q-tf-14", lec:"tf", topic:"Attention", type:"mcq",
   q:"In Attention(Q,K,V) = softmax(QKᵀ/√d_k)V, the softmax is applied:",
   options:["Row by row, so each row sums to 1","Over the whole matrix at once","To the V matrix","After multiplying by V"],
   answer:0, why:"Each query row is normalised, giving that token's attention distribution over all keys."},

  {id:"q-tf-15", lec:"tf", topic:"Multi-head", type:"mcq",
   q:"With d_model = 512 and h = 8 heads, d_k is:",
   options:["64","512","8","4,096"],
   answer:0, why:"d_k = d_model / h = 512/8 = 64."},

  {id:"q-tf-16", lec:"tf", topic:"Multi-head", type:"mcq",
   q:"Multi-head attention is useful because:",
   options:["Different heads attend to different representation subspaces","It reduces the parameter count to zero","It removes the need for softmax","It replaces positional encoding"],
   answer:0, why:"Heads can specialise (syntax, coreference, semantics) and their outputs are concatenated and projected by W_O."},

  {id:"q-tf-17", lec:"tf", topic:"LayerNorm", type:"mcq",
   q:"LayerNorm normalises across:",
   options:["The d_model features of one token","The batch dimension","The sequence length","The vocabulary"],
   answer:0, why:"μ and σ² are computed over the feature vector of a single position, then scaled by γ and shifted by β."},

  {id:"q-tf-18", lec:"tf", topic:"LayerNorm", type:"mcq",
   q:"Pre-LN differs from Post-LN because it:",
   options:["Normalises before each sub-layer, leaving a clean residual path","Normalises only at the output","Removes the residual connection","Uses batch statistics"],
   answer:0, why:"Modern LLMs (GPT, Llama, Gemini) use Pre-LN; the 2017 original used Post-LN with learning-rate warmup."},

  {id:"q-tf-19", lec:"tf", topic:"ViT", type:"mcq",
   q:"A Vision Transformer turns a 224 × 224 image into tokens by:",
   options:["Splitting it into 16 × 16 patches (14 × 14 = 196 patches)","Flattening all 150,528 pixels","Applying 3 × 3 convolutions only","Pooling it to 7 × 7"],
   answer:0, why:"Patch embeddings plus positional encoding replace the conv stem, and attention gives global context from layer 1."},

  {id:"q-tf-20", lec:"tf", topic:"Complexity", type:"mcq",
   q:"Complexity of standard self-attention in sequence length n is:",
   options:["O(n²)","O(n)","O(log n)","O(1)"],
   answer:0, why:"Every token is compared with every other token, hence quadratic time and memory; FlashAttention cuts memory to O(n)."},

  {id:"q-tf-21", lec:"tf", topic:"Scale", type:"mcq",
   q:"Rule of thumb for Transformer parameter count:",
   options:["≈ 12 × N × d_model²","≈ N × d_model","≈ 2 × d_model²","≈ 12 × n × vocab"],
   answer:0, why:"With N layers and model width d_model, params ≈ 12 N d_model²."},

  {id:"q-tf-22", lec:"tf", topic:"BERT I/O", type:"mcq",
   q:"'The cat sat' → ['[CLS]','The','cat','sat','[SEP]'] with d_model = 512. The [CLS] output vector is:",
   options:["[1, 512]","[5, 512]","[512, 512]","[1, 5]"],
   answer:0, why:"The encoder outputs [5, 512]; taking position 0 gives the [1, 512] vector that feeds the classification head."},

  /* ---------------- Compute-the-value drills ---------------- */
  {id:"c-1", lec:"cnn", topic:"Output size", type:"compute", methodId:"m-conv-out",
   q:"Input 64 × 64, K = 7, P = 3, S = 2. Output size (one number for each side)?",
   answer:"32", accept:["32","32x32","32 × 32"],
   working:["64 − 7 + 6 = 63","63/2 = 31.5, floor = 31","31 + 1 = 32 → 32 × 32"]},

  {id:"c-2", lec:"cnn", topic:"Pooling", type:"compute", methodId:"m-pool-out",
   q:"27 × 27 × 96 into a 3 × 3 max pool with stride 2. Output spatial size?",
   answer:"13", accept:["13","13x13","13 × 13"],
   working:["27 − 3 = 24","24/2 = 12","12 + 1 = 13 → 13 × 13 × 96"]},

  {id:"c-3", lec:"cnn", topic:"Conv parameters", type:"compute", methodId:"m-conv-params",
   q:"Conv layer: 3 × 3 kernel, 64 input channels, 128 filters. How many parameters (biases included)?",
   answer:"73856", accept:["73856","73,856"],
   working:["3 × 3 × 64 = 576 weights per filter","+1 bias = 577","577 × 128 = 73,856"]},

  {id:"c-4", lec:"cnn", topic:"Conv parameters", type:"compute", methodId:"m-conv-params",
   q:"First AlexNet layer: 11 × 11 kernel, 3 input channels, 96 filters. Parameters?",
   answer:"34944", accept:["34944","34,944"],
   working:["11 × 11 × 3 = 363","+1 = 364","364 × 96 = 34,944"]},

  {id:"c-5", lec:"cnn", topic:"Dense parameters", type:"compute", methodId:"m-dense-params",
   q:"A 6 × 6 × 256 volume goes into a dense layer of 4,096 neurons. How many parameters?",
   answer:"37752832", accept:["37752832","37,752,832"],
   working:["Flatten: 6 × 6 × 256 = 9,216","9,216 × 4,096 = 37,748,736","+ 4,096 biases = 37,752,832"]},

  {id:"c-6", lec:"cnn", topic:"Conv value", type:"compute", methodId:"m-conv-value",
   q:"Patch [[1,2],[3,4]] with kernel [[1,0],[0,1]] and bias 1.0. Value after ReLU?",
   answer:"6", accept:["6"],
   working:["1×1 + 2×0 + 3×0 + 4×1 = 5","+ bias 1.0 = 6","ReLU(6) = 6"]},

  {id:"c-7", lec:"cnn", topic:"Receptive field", type:"compute", methodId:"m-rf",
   q:"conv 3×3 s1 → conv 3×3 s1 → conv 3×3 s1. Receptive field?",
   answer:"7", accept:["7","7x7","7 × 7"],
   working:["RF = 1 + 2 = 3","+ 2 = 5","+ 2 = 7"]},

  {id:"c-8", lec:"cnn", topic:"Flatten", type:"compute", methodId:"m-dense-params",
   q:"7 × 7 × 512 volume flattened — how many values?",
   answer:"25088", accept:["25088","25,088"],
   working:["7 × 7 = 49","49 × 512 = 25,088"]},

  {id:"c-9", lec:"tf", topic:"Head dims", type:"compute", methodId:"m-heads",
   q:"d_model = 512, h = 8, sequence length 20. What is d_k?",
   answer:"64", accept:["64"],
   working:["d_k = d_model / h = 512/8 = 64","per head (20, 64); batched (8, 20, 64)"]},

  {id:"c-10", lec:"tf", topic:"Softmax", type:"compute", methodId:"m-softmax",
   q:"Softmax of z = [3.25, 1.10, −0.10, −0.50]. Give the largest probability as a percentage (whole number).",
   answer:"85", accept:["85","85%","0.85"],
   working:["exp: 25.79, 3.004, 0.905, 0.607; sum 30.31","25.79/30.31 = 0.851","≈ 85%"]},

  {id:"c-11", lec:"tf", topic:"Softmax", type:"compute", methodId:"m-softmax",
   q:"Logits [2.5, 1.0, 0.5, 3.2, 1.8] with vocab [eat, sleep, go, run, walk]. What is P(run)? Give 3 decimals.",
   answer:"0.521", accept:["0.521",".521"],
   working:["exp(3.2) = 24.533","sum of exps = 47.132","24.533/47.132 = 0.521"]},

  {id:"c-12", lec:"tf", topic:"Positional encoding", type:"compute", methodId:"m-pe",
   q:"pos = 100, i = 5, d_model = 512. What is the denominator 10000^(2i/d_model), to 3 decimals?",
   answer:"1.197", accept:["1.197","1.197085","1.2"],
   working:["2i/d = 10/512 = 0.01953125","10000^0.01953125 = e^(0.01953125 × 9.2103)","= e^0.17989 = 1.197085"]},

  {id:"c-13", lec:"tf", topic:"LayerNorm", type:"compute", methodId:"m-layernorm",
   q:"y = [1.5, 3.5, 5.5, 7.5], γ = 1, β = 0. What is σ (the standard deviation), to 3 decimals?",
   answer:"2.236", accept:["2.236","2.2361","√5"],
   working:["μ = 18/4 = 4.5","σ² = (9 + 1 + 1 + 9)/4 = 5.0","σ = √5 = 2.236"]},

  {id:"c-14", lec:"tf", topic:"Attention", type:"compute", methodId:"m-attention",
   q:"Q[0] = [0.22, 0.28], K rows [0.22,0.28], [0.49,0.64], [0.76,1.00], [1.03,1.36]. What is the last score (token 3) before scaling?",
   answer:"0.6074", accept:["0.6074","0.607"],
   working:["0.22 × 1.03 = 0.2266","0.28 × 1.36 = 0.3808","sum = 0.6074"]},

  {id:"c-15", lec:"tf", topic:"Attention", type:"compute", methodId:"m-attention",
   q:"Scores [0.1268, 0.2870, 0.4472, 0.6074] divided by √2. Give the first scaled score to 4 decimals.",
   answer:"0.0897", accept:["0.0897","0.0896"],
   working:["√2 ≈ 1.4142","0.1268/1.4142 = 0.08966","≈ 0.0897"]},

  {id:"c-16", lec:"tf", topic:"Attention", type:"compute", methodId:"m-attention",
   q:"Attention weights [0.2093, 0.2343, 0.2625, 0.2939] and V = [[0.28,0.34],[0.64,0.79],[1.00,1.24],[1.36,1.69]]. What is the first element of the output?",
   answer:"0.871", accept:["0.871","0.8708"],
   working:["0.2093×0.28 = 0.0586","0.2343×0.64 = 0.1500","0.2625×1.00 = 0.2625","0.2939×1.36 = 0.3997","sum = 0.8708 ≈ 0.871"]},

  {id:"c-17", lec:"tf", topic:"Causal mask", type:"compute", methodId:"m-mask",
   q:"In a causal mask of length 8, how many ones are in the matrix in total?",
   answer:"36", accept:["36"],
   working:["Row i has i+1 ones","1+2+3+4+5+6+7+8 = 36"]},

  {id:"c-18", lec:"tf", topic:"Head dims", type:"compute", methodId:"m-heads",
   q:"d_model = 768, h = 12. What is d_k?",
   answer:"64", accept:["64"],
   working:["768/12 = 64","batched shape for n = 50: (12, 50, 64)"]}
];
