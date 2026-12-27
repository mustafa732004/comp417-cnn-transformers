/* Lecture 9 — Convolutional Neural Networks (Dr. Hend Dawood) — theory cards */
window.THEORY_CNN = [
  {topic:"1. Why CNNs", term:"Parameter explosion (formula)",
   meaning:"A dense layer on an image costs (W × H × C) × N parameters: every pixel is connected to every neuron.",
   detail:"W, H = image width and height in pixels · C = channels (3 for RGB) · N = neurons in the first hidden layer."},

  {topic:"1. Why CNNs", term:"Parameter explosion (numbers)",
   meaning:"224 × 224 RGB image = 150,528 input values. With 4,096 first-layer neurons: 150,528 × 4,096 = 616,562,688 ≈ 617 million parameters — for the first layer alone.",
   detail:"Memory for those weights in 32-bit floats is about 2.4 GB (616,562,688 × 4 bytes ≈ 2.47 GB)."},

  {topic:"1. Why CNNs", term:"The four problems of a dense network on images",
   meaning:"1) Massive memory (2.4 GB for one layer) 2) Severe overfitting (parameters memorise noise) 3) Computational intractability (billions of multiply-adds per pass) 4) Loss of spatial relationships (flattening destroys the 2D neighbourhood)."},

  {topic:"1. Why CNNs", term:"CNN insight 1 — local connectivity",
   meaning:"A neuron connects only to a small local patch of the input (its receptive field), not to every pixel."},

  {topic:"1. Why CNNs", term:"CNN insight 2 — parameter sharing",
   meaning:"The same filter (the same weights) is applied at every position of the image, so one filter costs the same no matter how big the image is."},

  {topic:"1. Why CNNs", term:"CNN insight 3 — spatial hierarchy",
   meaning:"Stacking layers builds features from local to global: edges → parts → objects."},

  {topic:"2. Convolution", term:"Convolution definition",
   meaning:"A small filter slides across the image and computes a dot product at every position: Z(i,j) = ΣΣ I(i+m, j+n) × W(m,n) + b.",
   detail:"Z(i,j) = output at position (i,j) · I = input image · W = K × K kernel · b = one bias per filter · the double sum multiplies the kernel with the image patch and adds it all up."},

  {topic:"2. Convolution", term:"Unified forward-pass equation (all layers)",
   meaning:"Z[l](i,j,k) = Σ_m Σ_n Σ_c a[l−1](i+m, j+n, c) × W[l](m,n,c,k) + b[l]k, then a[l] = ReLU(Z[l]).",
   detail:"a[l−1] = previous layer output (or the image when l = 1) · f = kernel size · C_in = input channels · (i,j) = output position · k = filter index. The same equation works for the first layer and every hidden layer."},

  {topic:"3. Worked example", term:"First conv layer — the setup",
   meaning:"5 × 5 grayscale image, 3 × 3 kernel, stride 1, no padding, bias b = 0.5. Output is 3 × 3.",
   detail:"The top-left 3 × 3 patch of the image is the first receptive field and produces output position (1,1)."},

  {topic:"3. Worked example", term:"Filter parameter count",
   meaning:"A 3 × 3 filter on 1 input channel has (3 × 3 × 1) + 1 bias = 10 learnable parameters, shared across every position of the image.",
   detail:"General rule: parameters per filter = f × f × C_in, plus 1 bias."},

  {topic:"3. Worked example", term:"Top-left output value",
   meaning:"Patch [[1,2,3],[0,1,2],[2,1,0]] ⊙ kernel [[1,0,−1],[2,1,0],[−1,1,−2]] = 1 + 0 − 3 + 0 + 1 + 0 − 2 + 1 + 0 = −2, plus bias 0.5 → Z = −1.5, and ReLU(−1.5) = 0."},

  {topic:"3. Worked example", term:"The full feature map after ReLU",
   meaning:"Raw Z = [[−1.5, 3.5, 10.5], [0.5, −2.5, 0.5], [4.5, 0.5, −0.5]]; after ReLU = [[0, 3.5, 10.5], [0.5, 0, 0.5], [4.5, 0.5, 0]].",
   detail:"Negative pre-activations become 0; strong positive responses (10.5, 4.5) survive — that is the pattern the kernel detects."},

  {topic:"4. Hidden layers", term:"Multi-channel convolution",
   meaning:"Z(i,j,k) = Σ over input channels c of (a[l−1] channel c ∗ filter k channel c) at (i,j), plus bias b_k.",
   detail:"Now C_in > 1 and W becomes a 4D tensor f × f × C_in × C_out. Everything else is identical to the first layer."},

  {topic:"4. Hidden layers", term:"2-channel example — one output value",
   meaning:"Channel 1 dot product = −9.0, channel 2 dot product = +20.4, bias 0.7 → Z = 12.1 → ReLU = 12.1.",
   detail:"−9.0 comes from (0)(0)+(3.5)(1)+(10.5)(−1)+(0.5)(2)+(0)(0)+(0.5)(1)+(4.5)(−1)+(0.5)(2)+(0)(0). +20.4 comes from (1.2)(1)+(0)(0)+(3.3)(2)+(0)(0)+(5.1)(1)+(0)(−1)+(2.8)(2)+(0)(0)+(1.9)(1)."},

  {topic:"4. Hidden layers", term:"One filter = one output channel",
   meaning:"Each filter combines ALL input channels and produces exactly one output channel. C_out filters give a C_out-channel output volume.",
   detail:"Example: input 5 × 5 × 2 with 3 filters of 3 × 3 × 2 → output 3 × 3 × 3."},

  {topic:"4. Hidden layers", term:"Filter 2 example (pairs of weights)",
   meaning:"Channel 1 sum = 2, channel 2 sum = 10, bias 0.2 → Z = 12.2 → ReLU = 12.2.",
   detail:"Each kernel entry is a pair (channel-1 weight, channel-2 weight): (0,1), (1,0), (−1,1) in the first row of filter 2."},

  {topic:"4. Output size", term:"Output size formula",
   meaning:"H_out = ⌊(H − K + 2P) / S⌋ + 1, and the same for width.",
   detail:"H = input height, K = kernel size, P = padding per side, S = stride, ⌊·⌋ = floor."},

  {topic:"4. Output size", term:"Same padding example",
   meaning:"28 × 28 input, K = 3, P = 1, S = 1 → ⌊(28 − 3 + 2)/1⌋ + 1 = 27 + 1 = 28. Output stays 28 × 28.",
   detail:"That is what 'same padding' means: the output keeps the input's spatial size."},

  {topic:"4. Output size", term:"Stride",
   meaning:"Stride S is how many pixels the filter jumps between positions. A larger stride gives a smaller output map.",
   detail:"S = 2 roughly halves each spatial dimension (28 → 14 with K = 2 or same padding)."},

  {topic:"4. Output size", term:"Padding",
   meaning:"Padding P adds P rows/columns of zeros around the input border, so the filter can also cover the edges and the spatial size can be preserved."},

  {topic:"5. Pooling", term:"Max pooling definition",
   meaning:"a[l](i,j,k) = max over the pooling window R(i,j) of a[l−1] values; the channel index k is untouched (depth preserved).",
   detail:"Take a local region (e.g. 2 × 2), keep its maximum, move by the stride (usually 2), repeat independently for every channel."},

  {topic:"5. Pooling", term:"Pooling parameter count",
   meaning:"Zero learnable parameters — pooling is a fixed operation, not something the network learns."},

  {topic:"5. Pooling", term:"Pooling example numbers",
   meaning:"4 × 4 input, 2 × 2 pool, stride 2 → 2 × 2 output: top-left max{3.5, 10.5, 8.5, 2.3} = 10.5; top-right max{2.1, 0, 0, 6.5} = 6.5; bottom-left max{0, 6.5, 2.5, 0} = 6.5; bottom-right max{4.5, 1.2, 3.3, 7.8} = 7.8.",
   detail:"4 × 4 → 2 × 2 is a 75% reduction in spatial size while keeping the strongest features."},

  {topic:"6. Classification", term:"Flattening",
   meaning:"x_flat = Flatten(a[L_conv]): a 3D volume is reshaped into a 1D vector. A 7 × 7 × 512 volume becomes 7 × 7 × 512 = 25,088 values."},

  {topic:"6. Classification", term:"Fully connected layer",
   meaning:"z[FC] = W[FC] x_flat + b[FC], then a[FC] = ReLU(z[FC]). Every neuron connects to ALL flattened inputs.",
   detail:"Example shapes: W[FC] is 4,096 × 25,088 and b[FC] is 4,096 × 1 — that is 102,764,544 parameters."},

  {topic:"6. Classification", term:"Softmax output layer",
   meaning:"ŷ = softmax(z[out]) where softmax(z_i) = e^{z_i} / Σ_j e^{z_j}; the outputs are probabilities that sum to 1."},

  {topic:"6. Classification", term:"Softmax example numbers",
   meaning:"Logits 3.25, 1.10, −0.10, −0.50 map to about 85% (cat), 10% (dog), 3% (car), 2% (other)."},

  {topic:"6. Classification", term:"AlexNet-style shapes",
   meaning:"227×227×3 → conv 11×11/96 → 55×55×96 → pool 3×3 → 27×27×96 → conv 5×5/256 → 27×27×256 → pool → 13×13×256 → convs 3×3 → 13×13×256 → pool → 6×6×256 → flatten 9,216 → FC 4,096 → FC 4,096 → 1,000 classes.",
   detail:"Volume sizes in the deck: 154,587 → 290,400 → 69,984 → 186,624 → 43,264 → 64,896 → 64,896 → 43,264 → 9,216."},

  {topic:"7. Applications", term:"Computer-vision applications",
   meaning:"Image classification (AlexNet, VGG, ResNet) · object detection (YOLO, SSD, R-CNN) · semantic segmentation (U-Net, Mask R-CNN) · face recognition (FaceNet, DeepFace)."},

  {topic:"7. Applications", term:"Beyond images",
   meaning:"NLP text classification and translation with 1D convolutions · speech recognition on spectrograms · medical imaging · autonomous driving · video action recognition with 3D CNNs."},

  {topic:"8. Practice", term:"Early vs deep layers",
   meaning:"Early convolutional layers learn simple features (edges, corners, basic textures); deeper layers combine them into complex objects and semantic concepts."},

  {topic:"8. Practice", term:"Bias + ReLU drill result",
   meaning:"Z = [[−1.5, 3.2], [0.7, −2.8]] with b = 0.5 gives Z_biased = [[−1.0, 3.7], [1.2, −2.3]] and A = [[0, 3.7], [1.2, 0]]."},

  {topic:"8. Practice", term:"Conv then pool drill result",
   meaning:"28 × 28 input, 5 × 5 conv (S = 1, P = 0) → 24 × 24; then 2 × 2 max pool (S = 2) → 12 × 12."}
];
