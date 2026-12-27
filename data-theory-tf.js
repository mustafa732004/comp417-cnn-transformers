/* Lecture 10 — Transformers (Dr. Hend Dawood) — theory cards */
window.THEORY_TF = [
  {topic:"0. Big picture", term:"Why the name 'Transformer'?",
   meaning:"It transforms word representations — and the relationships between them — across layers using attention, turning raw word vectors into progressively richer, context-aware representations.",
   detail:"Introduced by a Google research team in 'Attention Is All You Need' (Vaswani et al., 2017)."},

  {topic:"0. Big picture", term:"CNN vs RNN vs Transformer (one line each)",
   meaning:"CNN: in one layer sees only a local kernel window; distant links need many stacked layers. RNN: processes tokens one by one, struggles on long text (memory decay, slow training). Transformer: processes all tokens in parallel and links every token directly to every other token by attention."},

  {topic:"0. Big picture", term:"Three transformer families",
   meaning:"Encoder-only (BERT): bidirectional, every word compared with every other word. Encoder-decoder (T5, Google Translate): encoder analyses the source, decoder generates the target. Decoder-only (GPT, Gemini, DeepSeek): masked attention, each word only sees itself and what came before."},

  {topic:"0. Big picture", term:"Tasks per family",
   meaning:"Encoder-only: classification, question answering, extractive summarisation. Encoder-decoder: summarisation and analysis (encoder), machine translation (decoder), sequence transformation. Decoder-only: generative AI (stories, code), prefix → continuation, conversational assistants."},

  {topic:"0. Big picture", term:"Attention weight matrix meaning",
   meaning:"softmax(QKᵀ/√d_k) gives an n × n matrix: rows are queries ('what attention this word is searching for'), columns are keys ('each word's ID card'), each row sums to 1."},

  {topic:"0. Big picture", term:"Causal mask matrix",
   meaning:"Each word may attend only to itself and to earlier words: row i has 1s up to column i and 0s after it. Future positions are set to −∞ before softmax, so they get exactly 0 attention."},

  {topic:"0. Big picture", term:"Temperature",
   meaning:"softmax(z_i / T) reshapes the distribution: low T (→0⁺) is sharp, deterministic and focused; high T (>1) is flatter, more creative and diverse."},

  {topic:"1. Pre-transformer era", term:"Sequential hidden-state recurrence",
   meaning:"h_t = f(h_{t−1}, x_t): RNNs, LSTMs and GRUs compute one hidden state at a time, each depending on the previous one."},

  {topic:"1. Pre-transformer era", term:"The three constraints of RNNs",
   meaning:"1) Sequential bottleneck — h_t needs h_{t−1}, so no parallelisation inside an example. 2) Long-range dependencies — signals travel O(n) sequential steps, causing vanishing/exploding gradients. 3) No hardware parallelism — training cannot be spread over GPU/TPU cores."},

  {topic:"1. Pre-transformer era", term:"The 2017 breakthrough",
   meaning:"Vaswani et al. (Google Brain, 2017) removed recurrence and convolutions entirely and used only self-attention: full parallelisation, O(1) path length between any two tokens, and stable gradients via residual connections."},

  {topic:"1. Pre-transformer era", term:"Path length",
   meaning:"RNN: O(n) sequential hops between distant tokens. Transformer: O(1) — every token attends directly to every other token in a single layer."},

  {topic:"2. Components", term:"Input embeddings",
   meaning:"Discrete token IDs → dense vectors: input [n] integers, output [n, d_model]."},

  {topic:"2. Components", term:"Positional encoding",
   meaning:"Adds token-order information to the embeddings: [n, d_model] → [n, d_model] by element-wise addition."},

  {topic:"2. Components", term:"Multi-head self-attention",
   meaning:"Computes contextual token-to-token relationships inside encoder/decoder layers: [n, d_model] → [n, d_model]."},

  {topic:"2. Components", term:"Feed-forward network",
   meaning:"Position-wise non-linear transformation applied identically to each token: [n, d_model] → [n, d_model]."},

  {topic:"2. Components", term:"Layer normalisation",
   meaning:"Stabilises activations across the feature dimension; applied after (Post-LN) or before (Pre-LN) each sub-layer: [n, d_model] → [n, d_model]."},

  {topic:"2. Components", term:"Residual connections",
   meaning:"Output = x + Sublayer(x): a gradient superhighway around each sub-layer that lets very deep stacks train."},

  {topic:"2. Components", term:"Output layer (decoder)",
   meaning:"Projects hidden states to vocabulary logits: [n, d_model] → [n, vocab_size]."},

  {topic:"3. Math step 1", term:"Tokenisation and embeddings",
   meaning:"'I have to go' with d_model = 3 becomes X ∈ ℝ^{4×3}: I = [0.1,0.2,0.3], have = [0.4,0.5,0.6], to = [0.7,0.8,0.9], go = [1.0,1.1,1.2]."},

  {topic:"3. Math step 2", term:"Positional encoding formulas",
   meaning:"PE(pos, 2i) = sin(pos / 10000^{2i/d_model}) and PE(pos, 2i+1) = cos(pos / 10000^{2i/d_model}), then X_final = X + PE."},

  {topic:"3. Math step 2", term:"PE worked values (d_model = 8)",
   meaning:"PE(0) = [0, 1, 0, 1, 0, 1, 0, 1]. PE(1) = [0.841, 0.540, 0.100, 0.995, 0.010, 1.000, 0.001, 1.000].",
   detail:"For pos = 0 every sin term is 0 and every cos term is 1. For pos = 1: sin(1) ≈ 0.841, sin(1/10) ≈ 0.100, sin(1/100) ≈ 0.010, sin(1/1000) ≈ 0.001."},

  {topic:"3. Math step 2", term:"PE(100, i = 5, d_model = 512)",
   meaning:"Exponent 2i/d = 10/512 = 0.01953125 → denominator 10000^{0.01953125} ≈ 1.197085 → angle 100 / 1.197085 ≈ 83.536 rad → PE(100,10) = sin(83.536) ≈ +0.960 and PE(100,11) = cos(83.536) ≈ −0.280."},

  {topic:"3. Math step 3", term:"Q, K, V projections",
   meaning:"Q = X W_Q, K = X W_K, V = X W_V, with W_Q, W_K ∈ ℝ^{d_model × d_k} and W_V ∈ ℝ^{d_model × d_v}; usually d_v = d_k = d_model / h."},

  {topic:"3. Math step 3", term:"What Q, K, V mean",
   meaning:"Q (query) = what each token is looking for. K (key) = what each token offers to be matched against. V (value) = the semantic content that gets aggregated."},

  {topic:"3. Math step 3", term:"Projection numbers (X 4×3, d_k = 2)",
   meaning:"Q = [[0.22,0.28],[0.49,0.64],[0.76,1.00],[1.03,1.36]]; K = Q because W_K = W_Q; V = [[0.28,0.34],[0.64,0.79],[1.00,1.24],[1.36,1.69]].",
   detail:"Q[0] = 0.1×[0.1,0.2] + 0.2×[0.3,0.4] + 0.3×[0.5,0.6] = [0.22, 0.28]."},

  {topic:"3. Math step 4", term:"Scaled dot-product attention",
   meaning:"Attention(Q,K,V) = softmax(QKᵀ / √d_k) V.",
   detail:"QKᵀ = pairwise similarity scores (n × n) · √d_k scaling stops big dot products from saturating softmax · softmax normalises each row to sum 1 · V is combined by weighted sum."},

  {topic:"3. Math step 4", term:"Attention numbers for token 0",
   meaning:"Scores [0.1268, 0.2870, 0.4472, 0.6074] → ÷ 1.4142 → [0.0897, 0.2029, 0.3162, 0.4295] → softmax [0.2093, 0.2343, 0.2625, 0.2939].",
   detail:"exp values: 1.0938, 1.2250, 1.3719, 1.5365; sum 5.2272."},

  {topic:"3. Math step 4", term:"Weighted sum result",
   meaning:"Output[0] = 0.2093×[0.28,0.34] + 0.2343×[0.64,0.79] + 0.2625×[1.00,1.24] + 0.2939×[1.36,1.69] = [0.871, 1.079]."},

  {topic:"3. Math step 5", term:"Multi-head attention formula",
   meaning:"MultiHead(Q,K,V) = Concat(head_1, …, head_h) W_O, with head_i = Attention(Q W_i^Q, K W_i^K, V W_i^V).",
   detail:"h = number of parallel heads (8, 12, 32 …) · W_i projections map d_model → d_k · W_O maps h·d_v → d_model. Heads let the model attend to different subspaces at once (syntax, coreference, semantics)."},

  {topic:"3. Math step 5", term:"2-head example numbers",
   meaning:"Head 1 output for token 0 = [0.871, 1.079]. Head 2: Q2[0] = [0.28, 0.34], scores [0.1568, 0.3548, 0.5528, 0.7508], scaled [0.1109, 0.2509, 0.3909, 0.5309], softmax [0.200, 0.230, 0.265, 0.305], output [1.305, 1.515].",
   detail:"With W_O = I₄ the final concatenated output is [0.871, 1.079, 1.305, 1.515]."},

  {topic:"3. Math step 6", term:"Add & Norm",
   meaning:"Output = LayerNorm(x + Sublayer(x)), with LayerNorm(x) = γ ⊙ (x − μ)/√(σ² + ε) + β.",
   detail:"μ and σ² are computed across the d_model features · γ, β are learnable (start at 1 and 0) · ε ≈ 10⁻⁵ keeps the division stable."},

  {topic:"3. Math step 6", term:"LayerNorm numbers",
   meaning:"x = [0.871, 1.079, 1.305, 1.515] → μ = 1.1925, σ² = 0.0582, σ ≈ 0.2413 → output (γ = 1, β = 0) = [−1.332, −0.470, 0.466, 1.337]."},

  {topic:"3. Math step 7", term:"Feed-forward network",
   meaning:"FFN(x) = ReLU(x W₁ + b₁) W₂ + b₂, applied identically and independently at each position.",
   detail:"W₁: d_model → d_ff (expands, typically d_ff = 4 × d_model) · W₂: d_ff → d_model (compresses back) · modern LLMs often use GELU or SwiGLU."},

  {topic:"3. Math step 7", term:"FFN numbers",
   meaning:"x = [−1.332, −0.470, 0.466, 1.337], W₁ with rows [0.1…0.4] to [0.4…0.7], b₁ = [0.1,0.2,0.3,0.4] → pre-activation [0.547, 0.648, 0.748, 0.848]; all positive, so ReLU leaves them unchanged."},

  {topic:"3. Math step 8", term:"Post-LN vs Pre-LN",
   meaning:"Post-LN (original 2017): LayerNorm after each residual addition; needs careful learning-rate warmup. Pre-LN (modern LLMs: GPT, Llama, Gemini): LayerNorm before each sub-layer, leaving a clean gradient path through the residual stream."},

  {topic:"4. Variants", term:"Encoder-only (BERT) essentials",
   meaning:"Deep bidirectional understanding with full sequence visibility; input example ['[CLS]', 'The', 'cat', 'sat', 'on', 'the', 'mat', '[SEP]']; [CLS] aggregates the sequence for classification, [SEP] separates segments; output is [n, d_model] contextual embeddings."},

  {topic:"4. Variants", term:"BERT I/O answer",
   meaning:"Sentence 'The cat sat' with d_model = 512 → encoder output [5, 512]; the [CLS] vector is [1, 512], which goes to a linear classification head."},

  {topic:"4. Variants", term:"Decoder-only (GPT) essentials",
   meaning:"Autoregressive generation with causal masking: token at position i attends only to positions j ≤ i, so no future information leaks; output is a next-token probability distribution over the vocabulary, sampled and appended repeatedly until <EOS>."},

  {topic:"4. Variants", term:"GPT generation numbers",
   meaning:"Logits [2.5, 1.0, 0.5, 3.2, 1.8] → exp [12.182, 2.718, 1.649, 24.533, 6.050], sum 47.132 → probabilities [0.258, 0.058, 0.035, 0.521, 0.128]; 'run' wins with 0.521."},

  {topic:"4. Variants", term:"Encoder-decoder (T5) essentials",
   meaning:"Sequence-to-sequence transduction: the encoder reads the source (e.g. ['Hello','world','!']) and the decoder generates the target prefix with causal masking; cross-attention takes Q from the decoder and K, V from the encoder."},

  {topic:"5. ViT & complexity", term:"Vision Transformer",
   meaning:"224×224×3 image → split into 16×16 patches (14×14 = 196 patches) → flatten + positional embedding → self-attention. Global context from layer 1; scales very well with large datasets."},

  {topic:"5. ViT & complexity", term:"CNN vs Transformer complexity",
   meaning:"CNN scales linearly, O(n · k); standard self-attention is quadratic, O(n²) in time and memory. FlashAttention keeps exact attention but cuts memory to O(n), enabling million-token contexts."},

  {topic:"6. LLMs", term:"Parameter-count rule of thumb",
   meaning:"Params ≈ 12 × N × d_model², where N is the number of layers."},

  {topic:"6. LLMs", term:"Model timeline",
   meaning:"2017 Transformer (65M) → 2018 BERT-base 110M / GPT-1 117M → 2020 GPT-3 175B & ViT → 2022-23 ChatGPT/GPT-4 (MoE, RLHF) → 2024 Llama 3.1 405B / Gemini 1.5 → 2024-25 o1 / DeepSeek-R1 (671B, 37B active) → 2025-26 Gemini 2.5-3 / GPT-5 / Claude 4 (native multimodal MoE)."},

  {topic:"7. Practice", term:"Practice 1 — attention output",
   meaning:"X = [[1,2],[3,4],[5,6]], W_Q = 0.5s, W_K = I, W_V = [[0.2,0.8],[0.8,0.2]]: Q = [[1.5,1.5],[3.5,3.5],[5.5,5.5]], K = [[1,2],[3,4],[5,6]], V = [[1.8,1.2],[3.8,3.2],[5.8,5.2]]; scores [4.5, 10.5, 16.5] → scaled [3.182, 7.425, 11.667] → softmax [0.0002, 0.0142, 0.9856] → output [5.771, 5.171]."},

  {topic:"7. Practice", term:"Practice 2 — head dimensions",
   meaning:"d_model = 512, h = 8 → d_k = 64. Sequence length 20: per head Q, K, V are (20, 64); batched they are (8, 20, 64)."},

  {topic:"7. Practice", term:"Practice 3 — causal mask (length 4)",
   meaning:"Lower-triangular: [[1,0,0,0],[1,1,0,0],[1,1,1,0],[1,1,1,1]]. Zeros above the diagonal become −∞ before softmax, so future tokens get 0 attention."},

  {topic:"7. Practice", term:"Practice 5 — residual + LayerNorm",
   meaning:"x = [1,2,3,4], F(x) = [0.5,1.5,2.5,3.5] → y = [1.5,3.5,5.5,7.5]; μ = 4.5, σ² = 5.0, σ ≈ 2.236 → output [−1.342, −0.447, 0.447, 1.342]."}
];
