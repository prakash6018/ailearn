import type { Topic } from "@/types/module";

export const deepLearningTopics: Topic[] = [
  {
    slug: "neural-networks",
    title: "Neural Networks Fundamentals",
    order: 1,
    relatedDemoSlug: "neural-network",
    sections: [
      {
        type: "explanation",
        title: "What Are Neural Networks?",
        content: `A neural network is a computing system loosely inspired by the human brain. It's made up of layers of tiny decision-makers called **neurons** (also called nodes), and each one does something incredibly simple: it takes in numbers, multiplies them by weights, adds them up, and decides whether to "fire" (activate) or stay quiet.

Here's the key insight: **a single neuron is dumb**. It can only draw a straight line to separate things. But when you stack hundreds or thousands of neurons into layers, they can learn astonishingly complex patterns — from recognizing faces to translating languages.

**The three types of layers:**

- **Input Layer** — Receives the raw data (pixels of an image, words of a sentence, numbers from a spreadsheet)
- **Hidden Layers** — The "thinking" layers where patterns are discovered. More hidden layers = deeper network = "deep learning"
- **Output Layer** — Produces the final answer (is it a cat? what's the sentiment? what's the price?)

**How a single neuron works:**

1. **Receive inputs** — Numbers come in (e.g., pixel brightness values)
2. **Multiply by weights** — Each input gets multiplied by a weight (importance factor)
3. **Sum everything up** — Add all the weighted inputs together, plus a bias term
4. **Apply activation function** — Pass the sum through a function (like ReLU or Sigmoid) that decides the output

The magic is in the **weights**. During training, the network adjusts these weights millions of times until it finds the combination that produces correct predictions. This is how the network "learns".`,
      },
      {
        type: "daily-example",
        title: "Your Brain Recognizing Faces",
        content: `Every time you recognize a friend's face in a crowd, your brain is running a biological neural network with about 86 billion neurons. Here's how it works — and how artificial neural networks do the same:

**Your brain:**
1. Your eyes send raw pixel-like signals (light patterns) to your visual cortex
2. The first layer of neurons detects simple things: edges, brightness changes
3. The next layer combines edges into shapes: curves, lines, circles
4. Deeper layers recognize features: "that's a nose," "those are eyes"
5. The final layer puts it all together: "That's my friend Sarah!"

**An artificial neural network does the same thing:**
1. Input layer receives pixel values from a photo
2. First hidden layer detects edges and color gradients
3. Middle hidden layers detect shapes and textures
4. Deeper hidden layers detect facial features
5. Output layer says: "95% confident this is Sarah"

The remarkable thing? Nobody programs these layers to look for noses or eyes. The network **discovers** these features on its own by seeing thousands of examples. That's what makes neural networks so powerful — they figure out what matters without being told.

This is exactly how your phone unlocks with Face ID. Apple's neural network learned to recognize your face from multiple angles, lighting conditions, and even with glasses or a hat.`,
      },
      {
        type: "diagram",
        title: "Simple Neural Network Architecture",
        content: "A basic neural network with input, hidden, and output layers",
        metadata: {
          mermaidCode: `graph LR
    I1["Input 1<br/>(Pixel 1)"] --> H1["Neuron 1<br/>ReLU"]
    I1 --> H2["Neuron 2<br/>ReLU"]
    I1 --> H3["Neuron 3<br/>ReLU"]
    I2["Input 2<br/>(Pixel 2)"] --> H1
    I2 --> H2
    I2 --> H3
    I3["Input 3<br/>(Pixel 3)"] --> H1
    I3 --> H2
    I3 --> H3
    H1 --> O1["Output<br/>(Cat: 0.92)"]
    H2 --> O1
    H3 --> O1
    H1 --> O2["Output<br/>(Dog: 0.08)"]
    H2 --> O2
    H3 --> O2
    style I1 fill:#dbeafe,stroke:#3b82f6
    style I2 fill:#dbeafe,stroke:#3b82f6
    style I3 fill:#dbeafe,stroke:#3b82f6
    style H1 fill:#fef9c3,stroke:#eab308
    style H2 fill:#fef9c3,stroke:#eab308
    style H3 fill:#fef9c3,stroke:#eab308
    style O1 fill:#dcfce7,stroke:#22c55e
    style O2 fill:#dcfce7,stroke:#22c55e`,
          caption:
            "Every input connects to every hidden neuron (fully connected), and every hidden neuron connects to every output. The weights on these connections are what the network learns.",
        },
      },
      {
        type: "code-example",
        title: "Building Your First Neural Network with Keras",
        content:
          "Let's build a simple neural network that classifies handwritten digits using TensorFlow/Keras:",
        metadata: {
          language: "python",
          code: "import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\n\n# Step 1: Load the MNIST dataset (handwritten digits 0-9)\n# This is the \"Hello World\" of neural networks!\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\n\n# Step 2: Preprocess the data\n# Flatten 28x28 images into 784-length vectors\nx_train = x_train.reshape(-1, 784).astype(\"float32\") / 255.0\nx_test = x_test.reshape(-1, 784).astype(\"float32\") / 255.0\n\nprint(f\"Training samples: {x_train.shape[0]}\")\nprint(f\"Test samples: {x_test.shape[0]}\")\nprint(f\"Input shape: {x_train.shape[1]} pixels per image\")\n\n# Step 3: Build the neural network\nmodel = keras.Sequential([\n    # Input layer: 784 pixels\n    keras.layers.Dense(128, activation=\"relu\", input_shape=(784,)),\n    # Hidden layer: 64 neurons\n    keras.layers.Dense(64, activation=\"relu\"),\n    # Output layer: 10 classes (digits 0-9)\n    keras.layers.Dense(10, activation=\"softmax\")\n])\n\n# Step 4: Compile — tell it HOW to learn\nmodel.compile(\n    optimizer=\"adam\",               # How to update weights\n    loss=\"sparse_categorical_crossentropy\",  # How to measure errors\n    metrics=[\"accuracy\"]            # What we care about\n)\n\n# Step 5: Train the network\nprint(\"\\nTraining the neural network...\")\nhistory = model.fit(x_train, y_train, epochs=5, batch_size=32,\n                    validation_split=0.2, verbose=1)\n\n# Step 6: Evaluate on test data\ntest_loss, test_accuracy = model.evaluate(x_test, y_test, verbose=0)\nprint(f\"\\nTest accuracy: {test_accuracy:.4f}\")\nprint(f\"The network correctly identifies {test_accuracy*100:.1f}% of digits!\")",
          filename: "first_neural_network.py",
        },
      },
      {
        type: "exercise",
        title: "Build a XOR Neural Network",
        content: "Solve the classic XOR problem that single neurons cannot solve",
        metadata: {
          prompt:
            "The XOR problem is famous because a single neuron (perceptron) cannot solve it. XOR returns 1 when inputs are different, and 0 when they're the same: (0,0)->0, (0,1)->1, (1,0)->1, (1,1)->0. Build a neural network with at least one hidden layer that learns the XOR pattern. Train it and verify it produces the correct outputs for all four input combinations.",
          hints: [
            "You need at least one hidden layer with 2+ neurons — a single layer cannot solve XOR",
            "Use numpy arrays: X = np.array([[0,0],[0,1],[1,0],[1,1]]) and y = np.array([[0],[1],[1],[0]])",
            "Try a hidden layer with 4-8 neurons and 'relu' activation, with 'sigmoid' on the output",
            "You may need 1000+ epochs for this small dataset to converge properly",
          ],
          sampleSolution: "import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\n\n# XOR input and output data\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)\ny = np.array([[0], [1], [1], [0]], dtype=np.float32)\n\n# Build network with a hidden layer\nmodel = keras.Sequential([\n    keras.layers.Dense(8, activation=\"relu\", input_shape=(2,)),\n    keras.layers.Dense(1, activation=\"sigmoid\")\n])\n\nmodel.compile(optimizer=\"adam\", loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n\n# Train for enough epochs\nmodel.fit(X, y, epochs=1000, verbose=0)\n\n# Test predictions\npredictions = model.predict(X)\nprint(\"XOR Neural Network Results:\")\nfor i in range(len(X)):\n    print(f\"Input: {X[i]} -> Predicted: {predictions[i][0]:.4f} (Expected: {y[i][0]})\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Neural Networks at Google Search",
        content: `**Google** uses massive neural networks to power its search engine, processing over 8.5 billion searches per day:

- **RankBrain** — Google's first AI-powered search ranking system (launched 2015). It uses neural networks to understand the *meaning* behind search queries, not just match keywords. When you search "the green fruit that looks like a dinosaur egg," RankBrain understands you mean kiwi.

- **BERT (Bidirectional Encoder Representations from Transformers)** — A deep neural network that reads your entire query at once to understand context. Before BERT, searching "can you get medicine for someone pharmacy" would miss the nuance. BERT understands you're asking about picking up prescriptions for another person.

- **MUM (Multitask Unified Model)** — 1000x more powerful than BERT. It can understand information across 75 languages and multiple formats (text, images, video) simultaneously.

**The scale is staggering:**
- Google's neural networks process queries in under 200 milliseconds
- They analyze over 200 ranking factors per search result
- The models have billions of parameters (weights)
- They retrain models continuously as new content appears

Every time you Google something and the first result is exactly what you need, that's a neural network in action — trained on trillions of data points to predict what answer will satisfy your query.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "dl-nn-q1",
          question:
            "What is the key difference between a single neuron and a deep neural network?",
          options: [
            {
              id: "a",
              text: "A single neuron is faster than a deep network",
            },
            {
              id: "b",
              text: "A single neuron can only learn linear patterns, while deep networks can learn complex non-linear patterns",
            },
            {
              id: "c",
              text: "A single neuron doesn't use weights",
            },
            {
              id: "d",
              text: "Deep networks don't use activation functions",
            },
          ],
          correctOptionId: "b",
          explanation:
            "A single neuron (perceptron) can only draw a straight line to separate data. By stacking neurons into layers (deep network), the network can learn complex, non-linear decision boundaries. This is why deep learning is so powerful — and why you need hidden layers for problems like XOR.",
        },
        {
          id: "dl-nn-q2",
          question: "What does the 'softmax' activation function do in the output layer?",
          options: [
            {
              id: "a",
              text: "It makes the network train faster",
            },
            {
              id: "b",
              text: "It converts outputs into probabilities that sum to 1.0",
            },
            {
              id: "c",
              text: "It removes negative values",
            },
            {
              id: "d",
              text: "It reduces the number of neurons needed",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Softmax converts raw output values into a probability distribution where all values are between 0 and 1, and they sum to 1.0. For example, for digit classification: [0.02, 0.01, 0.05, 0.85, 0.02, 0.01, 0.01, 0.01, 0.01, 0.01] means 85% confidence it's the digit '3'.",
        },
        {
          id: "dl-nn-q3",
          question:
            "Why do we normalize input data (e.g., dividing pixel values by 255)?",
          options: [
            {
              id: "a",
              text: "To make images look better",
            },
            {
              id: "b",
              text: "To reduce the file size of the dataset",
            },
            {
              id: "c",
              text: "To scale values to a 0-1 range, which helps the network learn faster and more stably",
            },
            {
              id: "d",
              text: "It is purely optional and has no real effect",
            },
          ],
          correctOptionId: "c",
          explanation:
            "Normalizing inputs to a 0-1 range (or similar small range) helps gradient-based optimization converge faster and more reliably. Without normalization, large input values can cause unstable weight updates, making training slow or even preventing the network from learning at all.",
        },
      ],
    },
  },
  {
    slug: "backpropagation",
    title: "Backpropagation & Training",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "How Neural Networks Learn: Backpropagation",
        content: `Backpropagation (short for "backward propagation of errors") is the algorithm that makes neural networks learn. It's the secret sauce that adjusts all those weights we talked about.

Think of it like **adjusting a recipe after tasting the food**:

1. **Forward Pass (Cooking)** — You follow the recipe: combine ingredients (inputs), apply heat (activation functions), and produce a dish (prediction)
2. **Calculate Loss (Tasting)** — You taste the dish and compare it to what you wanted. Too salty? Not sweet enough? The difference between "what you got" and "what you wanted" is the **loss** (error)
3. **Backward Pass (Adjusting)** — You trace back through the recipe to figure out what to change. Too salty? Reduce salt. Not sweet enough? Add sugar. Backpropagation figures out **how much each ingredient (weight) contributed to the error**
4. **Update Weights (New Recipe)** — Adjust each ingredient by a small amount in the right direction

**The math behind it: Chain Rule of Calculus**

Backpropagation uses the chain rule to compute **gradients** — the direction and magnitude each weight should change. If you have layers A -> B -> C:
- How does changing a weight in layer A affect the final output at layer C?
- The chain rule says: multiply the local gradients at each step along the path

**Key concepts:**

- **Gradient** — A vector pointing in the direction of steepest increase in the loss. We go in the *opposite* direction to reduce the loss
- **Learning Rate** — How big a step we take in the gradient direction. Too big = overshoot, too small = painfully slow
- **Epoch** — One complete pass through the entire training dataset
- **Loss Function** — The "taste test" that measures how wrong the prediction is (e.g., Mean Squared Error, Cross-Entropy)

After thousands of forward-backward cycles, the weights converge to values that produce accurate predictions. The network has "learned" from its mistakes.`,
      },
      {
        type: "daily-example",
        title: "Learning to Throw a Basketball",
        content: `Backpropagation works exactly like learning to shoot a basketball:

**Your first shot (Forward Pass):**
- You hold the ball, pick an angle and force (these are your "weights")
- You throw the ball (forward pass through the network)
- The ball hits the backboard and misses badly (prediction)

**Evaluating the miss (Loss Calculation):**
- You see the ball missed 2 feet to the left and 1 foot too high
- That "miss distance" is your **loss** — the gap between where the ball went and where the hoop is

**Figuring out what went wrong (Backward Pass):**
- Your brain traces back: "The ball went left because my wrist was angled wrong. It went too high because I used too much force."
- This is backpropagation — figuring out **which adjustments** (angle, force, release point) caused the error

**Adjusting for the next shot (Weight Update):**
- You angle your wrist slightly more to the right (adjust weight #1)
- You use a bit less force (adjust weight #2)
- The amount you adjust is your **learning rate** — too much and you'll overcorrect!

**After 1000 shots (Training Epochs):**
- Your muscle memory has "learned" the right combination of angle, force, and timing
- You can now make shots consistently — your "weights" have converged!

This is exactly how backpropagation works. Each training example is one shot, the loss function measures the miss, and gradient descent tells you how to adjust.`,
      },
      {
        type: "diagram",
        title: "Forward Pass and Backward Pass",
        content: "How data flows forward and errors flow backward through the network",
        metadata: {
          mermaidCode: `graph TD
    subgraph Forward["Forward Pass (Prediction)"]
        A["Input Data<br/>x = [0.5, 0.8]"] --> B["Hidden Layer<br/>z = wx + b"]
        B --> C["Activation<br/>a = ReLU(z)"]
        C --> D["Output Layer<br/>prediction = 0.72"]
    end
    subgraph Loss["Loss Calculation"]
        D --> E["Compare to Target<br/>actual = 1.0"]
        E --> F["Loss = (1.0 - 0.72)^2<br/>= 0.0784"]
    end
    subgraph Backward["Backward Pass (Learning)"]
        F --> G["Compute Gradients<br/>dL/dw for each weight"]
        G --> H["Update Weights<br/>w = w - lr * gradient"]
        H --> I["Repeat Until<br/>Loss is Minimized"]
    end
    style A fill:#dbeafe,stroke:#3b82f6
    style D fill:#fef9c3,stroke:#eab308
    style F fill:#fee2e2,stroke:#ef4444
    style H fill:#dcfce7,stroke:#22c55e
    style I fill:#f3e8ff,stroke:#a855f7`,
          caption:
            "Data flows forward to make a prediction, then the error flows backward to update weights. This cycle repeats thousands of times until the network learns.",
        },
      },
      {
        type: "code-example",
        title: "Backpropagation Step by Step",
        content:
          "Let's implement a simple forward and backward pass from scratch to see exactly how gradients are computed:",
        metadata: {
          language: "python",
          code: "import numpy as np\n\n# A tiny neural network: 2 inputs -> 2 hidden -> 1 output\n# We'll do ONE forward + backward pass manually\n\n# --- Setup ---\nnp.random.seed(42)\nlearning_rate = 0.1\n\n# Input and target\nx = np.array([0.5, 0.8])     # Two input features\ny_true = 1.0                   # Target value\n\n# Random initial weights\nw_hidden = np.random.randn(2, 2) * 0.5  # 2 inputs -> 2 hidden neurons\nb_hidden = np.zeros(2)\nw_output = np.random.randn(2) * 0.5     # 2 hidden -> 1 output\nb_output = 0.0\n\n# --- FORWARD PASS ---\nprint(\"=== FORWARD PASS ===\")\n# Hidden layer\nz_hidden = np.dot(x, w_hidden) + b_hidden\na_hidden = np.maximum(0, z_hidden)  # ReLU activation\nprint(f\"Hidden layer input (z): {z_hidden}\")\nprint(f\"Hidden layer output (a): {a_hidden}\")\n\n# Output layer\nz_output = np.dot(a_hidden, w_output) + b_output\ny_pred = z_output  # Linear output for regression\nprint(f\"Prediction: {y_pred:.4f}\")\nprint(f\"Target: {y_true}\")\n\n# --- LOSS CALCULATION ---\nloss = (y_pred - y_true) ** 2  # Mean Squared Error\nprint(f\"\\nLoss (MSE): {loss:.4f}\")\n\n# --- BACKWARD PASS ---\nprint(\"\\n=== BACKWARD PASS ===\")\n\n# Gradient of loss w.r.t. prediction\ndL_dy = 2 * (y_pred - y_true)\nprint(f\"dL/dy_pred: {dL_dy:.4f}\")\n\n# Gradient for output weights\ndL_dw_output = dL_dy * a_hidden\nprint(f\"Gradients for output weights: {dL_dw_output}\")\n\n# Gradient flowing back through output layer\ndL_da_hidden = dL_dy * w_output\n\n# Gradient through ReLU (0 if input was negative, 1 otherwise)\ndL_dz_hidden = dL_da_hidden * (z_hidden > 0).astype(float)\n\n# Gradient for hidden weights\ndL_dw_hidden = np.outer(x, dL_dz_hidden)\nprint(f\"Gradients for hidden weights:\\n{dL_dw_hidden}\")\n\n# --- WEIGHT UPDATE ---\nprint(\"\\n=== WEIGHT UPDATE ===\")\nprint(f\"Output weights before: {w_output}\")\nw_output -= learning_rate * dL_dw_output\nprint(f\"Output weights after:  {w_output}\")\n\nprint(f\"\\nHidden weights before:\\n{w_hidden}\")\nw_hidden -= learning_rate * dL_dw_hidden\nprint(f\"Hidden weights after:\\n{w_hidden}\")\n\nprint(\"\\nThis is ONE step of backpropagation!\")\nprint(\"Repeat thousands of times = trained network\")",
          filename: "backpropagation_manual.py",
        },
      },
      {
        type: "exercise",
        title: "Manual Gradient Calculation",
        content: "Compute gradients by hand for a simple network",
        metadata: {
          prompt:
            "Given a single neuron with weight w=0.5, bias b=0.1, input x=2.0, and target y=1.0, using the sigmoid activation and MSE loss: (1) Compute the forward pass output, (2) Calculate the loss, (3) Compute the gradient dL/dw using the chain rule, and (4) Update the weight with learning rate 0.1. You can use numpy for the sigmoid function.",
          hints: [
            "Sigmoid function: sigmoid(z) = 1 / (1 + exp(-z))",
            "z = w*x + b = 0.5*2.0 + 0.1 = 1.1",
            "The chain rule: dL/dw = dL/da * da/dz * dz/dw, where a = sigmoid(z)",
            "Derivative of sigmoid: sigmoid(z) * (1 - sigmoid(z))",
          ],
          sampleSolution: "import numpy as np\n\n# Given values\nw = 0.5\nb = 0.1\nx = 2.0\ny_true = 1.0\nlr = 0.1\n\n# Forward pass\nz = w * x + b  # z = 1.1\na = 1 / (1 + np.exp(-z))  # sigmoid(1.1)\nprint(f\"z = {z}\")\nprint(f\"a (prediction) = {a:.4f}\")\n\n# Loss (MSE)\nloss = (a - y_true) ** 2\nprint(f\"Loss = {loss:.4f}\")\n\n# Backward pass (chain rule)\ndL_da = 2 * (a - y_true)           # dL/da\nda_dz = a * (1 - a)                 # sigmoid derivative\ndz_dw = x                           # dz/dw = x\n\ndL_dw = dL_da * da_dz * dz_dw      # chain rule\nprint(f\"\\nGradient dL/dw = {dL_dw:.4f}\")\n\n# Weight update\nw_new = w - lr * dL_dw\nprint(f\"Weight: {w} -> {w_new:.4f}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Backpropagation Powers Self-Driving Cars",
        content: `**Tesla, Waymo, and other self-driving car companies** rely on backpropagation to train the neural networks that keep you safe on the road:

- **Learning from mistakes** — When a self-driving car makes a wrong decision in simulation (e.g., braking too late), backpropagation computes exactly how much each weight in the neural network contributed to that error, then adjusts them
- **Scale of training** — Tesla's neural networks are trained on billions of video frames from their fleet of vehicles. Each frame produces gradients that flow backward through networks with hundreds of millions of parameters
- **Continuous improvement** — When edge cases occur (unusual road conditions, weird lighting), engineers add these to the training set. Backpropagation ensures the network learns from these new examples without forgetting old ones

**How the training loop works:**

1. Show the network a dashcam frame (forward pass)
2. The network predicts: "Turn left 5 degrees, maintain speed"
3. Compare to what a human driver actually did: "Turn left 8 degrees, brake slightly"
4. Backpropagation computes gradients for all 300+ million weights
5. Optimizer updates weights to reduce the gap
6. Repeat for billions of frames across thousands of GPUs

**Why backpropagation matters here:** Without efficient gradient computation, training these networks would be impossible. A single gradient computation for a self-driving model involves billions of multiply-and-add operations — and this happens millions of times during training.

The same fundamental algorithm you just learned (forward pass, compute loss, backward pass, update weights) is what makes autonomous vehicles possible. The only difference is scale.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "dl-bp-q1",
          question:
            "What happens during the backward pass of backpropagation?",
          options: [
            {
              id: "a",
              text: "The network makes a prediction",
            },
            {
              id: "b",
              text: "Gradients are computed for each weight, showing how to reduce the error",
            },
            {
              id: "c",
              text: "The input data is shuffled",
            },
            {
              id: "d",
              text: "The network architecture is redesigned",
            },
          ],
          correctOptionId: "b",
          explanation:
            "During the backward pass, the chain rule of calculus is used to compute the gradient (partial derivative) of the loss with respect to every weight in the network. These gradients indicate the direction and magnitude to adjust each weight to reduce the error.",
        },
        {
          id: "dl-bp-q2",
          question:
            "What happens if the learning rate is set too high?",
          options: [
            {
              id: "a",
              text: "The network learns faster and converges to the best solution",
            },
            {
              id: "b",
              text: "The network never makes any updates",
            },
            {
              id: "c",
              text: "The weight updates overshoot the optimal values, causing unstable training or divergence",
            },
            {
              id: "d",
              text: "The loss function changes automatically",
            },
          ],
          correctOptionId: "c",
          explanation:
            "A learning rate that's too high causes the optimizer to take steps that are too large, overshooting the minimum of the loss function. This can cause the loss to oscillate wildly or even increase (diverge). It's like overcorrecting when steering — you end up swerving back and forth instead of driving straight.",
        },
        {
          id: "dl-bp-q3",
          question:
            "Why is the chain rule essential for backpropagation?",
          options: [
            {
              id: "a",
              text: "It helps shuffle the training data",
            },
            {
              id: "b",
              text: "It allows us to compute how the loss changes with respect to weights in earlier layers by multiplying local gradients through the network",
            },
            {
              id: "c",
              text: "It removes the need for activation functions",
            },
            {
              id: "d",
              text: "It makes the network smaller",
            },
          ],
          correctOptionId: "b",
          explanation:
            "The chain rule lets us decompose a complex derivative (how does changing a weight in layer 1 affect the final loss?) into a product of simpler local derivatives at each layer. Without it, we'd have no efficient way to compute gradients for weights deep in the network.",
        },
      ],
    },
  },
  {
    slug: "cnns",
    title: "Convolutional Neural Networks",
    order: 3,
    relatedDemoSlug: "cnn-classifier",
    sections: [
      {
        type: "explanation",
        title: "How CNNs See Images",
        content: `A Convolutional Neural Network (CNN) is a special type of neural network designed specifically for processing images. While a regular neural network sees an image as a flat list of pixels, a CNN understands the **spatial structure** — it knows that nearby pixels are related.

**The key idea: Filters (Kernels) that scan images**

Imagine you're scrolling through Instagram and you apply a filter to your photo. That filter scans across the entire image, modifying pixels based on their neighbors. CNNs work the same way, but instead of making photos look vintage, the filters detect **features**:

- **Edge filters** detect boundaries (where one object ends and another begins)
- **Corner filters** find corners and intersections
- **Texture filters** detect patterns like stripes, spots, or gradients
- **Shape filters** recognize circles, rectangles, curves

**The three building blocks of a CNN:**

1. **Convolutional Layer** — Applies multiple filters to the image. Each filter slides (convolves) across the image, producing a "feature map" that highlights where that feature was found. A single layer might have 32 or 64 different filters, each looking for different patterns.

2. **Pooling Layer** — Shrinks the feature maps by keeping only the most important information. Max Pooling takes a 2x2 region and keeps only the highest value. This reduces computation and makes the network invariant to small shifts in position.

3. **Fully Connected Layer** — After several conv+pool layers have extracted features, fully connected layers combine those features to make a final classification. "I see whiskers + pointed ears + fur = it's a cat!"

**Why CNNs are brilliant:**

- **Parameter sharing** — The same filter is applied across the entire image, so a "vertical edge detector" learned in one corner works everywhere
- **Translation invariance** — A cat in the top-left is still recognized as a cat in the bottom-right
- **Hierarchical features** — Early layers detect edges, middle layers detect shapes, deep layers detect objects`,
      },
      {
        type: "daily-example",
        title: "How Your Phone Camera Applies Filters",
        content: `Every time you take a photo on your phone, CNNs are working behind the scenes. Here's what's happening:

**When you open your camera app:**
- A CNN runs in real-time to detect faces (that's how you get the face-tracking boxes)
- Another CNN estimates depth to create portrait mode blur
- Scene recognition CNNs detect "sunset," "food," "document" to auto-adjust settings

**The Instagram filter analogy:**

Think about applying a "Sharpen" filter in any photo app:
1. A small 3x3 grid (kernel) slides across every pixel of your image
2. At each position, it multiplies neighboring pixels by its values and sums them up
3. This produces a new image where edges are enhanced

A CNN does exactly this, but instead of one hand-designed filter, it learns **hundreds of filters automatically**:

| Layer | What It Detects | Human Analogy |
|-------|----------------|---------------|
| Conv Layer 1 | Edges, gradients | Noticing outlines |
| Conv Layer 2 | Corners, textures | Seeing shapes |
| Conv Layer 3 | Parts of objects | Recognizing "that's an ear" |
| Conv Layer 4+ | Whole objects | "That's a golden retriever!" |

**Fun fact:** When Apple introduced Face ID, the CNN in the iPhone's neural engine processes a 3D map of your face with 30,000 invisible dots. The convolutional layers detect the unique geometry of YOUR face — distinct from 7 billion other humans — in under 200 milliseconds.`,
      },
      {
        type: "diagram",
        title: "CNN Architecture: From Pixels to Prediction",
        content: "How data flows through the convolutional, pooling, and fully connected layers",
        metadata: {
          mermaidCode: `graph LR
    A["Input Image<br/>28x28x1"] --> B["Conv Layer 1<br/>32 filters, 3x3"]
    B --> C["ReLU<br/>Activation"]
    C --> D["Max Pool<br/>2x2"]
    D --> E["Conv Layer 2<br/>64 filters, 3x3"]
    E --> F["ReLU<br/>Activation"]
    F --> G["Max Pool<br/>2x2"]
    G --> H["Flatten<br/>to 1D vector"]
    H --> I["Dense Layer<br/>128 neurons"]
    I --> J["Output<br/>10 classes"]
    style A fill:#dbeafe,stroke:#3b82f6
    style B fill:#fef9c3,stroke:#eab308
    style D fill:#fce7f3,stroke:#ec4899
    style E fill:#fef9c3,stroke:#eab308
    style G fill:#fce7f3,stroke:#ec4899
    style H fill:#e0e7ff,stroke:#6366f1
    style I fill:#dcfce7,stroke:#22c55e
    style J fill:#f3e8ff,stroke:#a855f7`,
          caption:
            "The image passes through alternating Conv and Pool layers to extract features, then Dense layers classify based on those features. Each Conv layer detects increasingly complex patterns.",
        },
      },
      {
        type: "code-example",
        title: "Building a CNN with Keras",
        content:
          "Let's build a CNN that classifies handwritten digits from the MNIST dataset:",
        metadata: {
          language: "python",
          code: "import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\n\n# Step 1: Load MNIST data\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\n\n# Step 2: Preprocess — CNNs expect 4D input: (samples, height, width, channels)\nx_train = x_train.reshape(-1, 28, 28, 1).astype(\"float32\") / 255.0\nx_test = x_test.reshape(-1, 28, 28, 1).astype(\"float32\") / 255.0\n\nprint(f\"Training data shape: {x_train.shape}\")\nprint(f\"Each image: 28x28 pixels, 1 channel (grayscale)\")\n\n# Step 3: Build the CNN\nmodel = keras.Sequential([\n    # First Convolutional Block\n    keras.layers.Conv2D(32, (3, 3), activation=\"relu\", input_shape=(28, 28, 1)),\n    keras.layers.MaxPooling2D((2, 2)),\n\n    # Second Convolutional Block\n    keras.layers.Conv2D(64, (3, 3), activation=\"relu\"),\n    keras.layers.MaxPooling2D((2, 2)),\n\n    # Third Convolutional Block\n    keras.layers.Conv2D(64, (3, 3), activation=\"relu\"),\n\n    # Classification Head\n    keras.layers.Flatten(),\n    keras.layers.Dense(64, activation=\"relu\"),\n    keras.layers.Dropout(0.5),  # Prevent overfitting\n    keras.layers.Dense(10, activation=\"softmax\")  # 10 digit classes\n])\n\n# Step 4: Display architecture\nmodel.summary()\n\n# Step 5: Compile and train\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"sparse_categorical_crossentropy\",\n    metrics=[\"accuracy\"]\n)\n\nhistory = model.fit(\n    x_train, y_train,\n    epochs=5,\n    batch_size=64,\n    validation_split=0.1\n)\n\n# Step 6: Evaluate\ntest_loss, test_acc = model.evaluate(x_test, y_test, verbose=0)\nprint(f\"\\nCNN Test Accuracy: {test_acc:.4f}\")\nprint(f\"That's {test_acc*100:.1f}% — much better than a plain neural network!\")\n\n# Step 7: Make a prediction on a single image\nsample = x_test[0:1]\nprediction = model.predict(sample, verbose=0)\npredicted_digit = np.argmax(prediction)\nactual_digit = y_test[0]\nprint(f\"\\nPredicted: {predicted_digit}, Actual: {actual_digit}\")\nprint(f\"Confidence: {prediction[0][predicted_digit]*100:.1f}%\")",
          filename: "cnn_mnist.py",
        },
      },
      {
        type: "exercise",
        title: "Classify Handwritten Digits with a CNN",
        content: "Build and train your own CNN for digit classification",
        metadata: {
          prompt:
            "Build a CNN that achieves at least 98% accuracy on the MNIST test set. Your network should have: (1) At least 2 convolutional layers with increasing filter counts, (2) Max pooling after each conv layer, (3) A dropout layer to prevent overfitting, (4) A softmax output layer with 10 classes. Train for at least 5 epochs and print the final test accuracy.",
          hints: [
            "Start with 32 filters in the first Conv2D, then 64 in the second — more filters = more features detected",
            "Use kernel size (3, 3) and MaxPooling2D((2, 2)) after each conv layer",
            "Add Dropout(0.25) after pooling and Dropout(0.5) before the output layer to fight overfitting",
            "The Flatten() layer must come between the conv layers and Dense layers to convert 2D feature maps to 1D",
          ],
          sampleSolution: "import tensorflow as tf\nfrom tensorflow import keras\n\n# Load and preprocess\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\nx_train = x_train.reshape(-1, 28, 28, 1).astype(\"float32\") / 255.0\nx_test = x_test.reshape(-1, 28, 28, 1).astype(\"float32\") / 255.0\n\n# Build CNN\nmodel = keras.Sequential([\n    keras.layers.Conv2D(32, (3, 3), activation=\"relu\", input_shape=(28, 28, 1)),\n    keras.layers.MaxPooling2D((2, 2)),\n    keras.layers.Dropout(0.25),\n    keras.layers.Conv2D(64, (3, 3), activation=\"relu\"),\n    keras.layers.MaxPooling2D((2, 2)),\n    keras.layers.Dropout(0.25),\n    keras.layers.Flatten(),\n    keras.layers.Dense(128, activation=\"relu\"),\n    keras.layers.Dropout(0.5),\n    keras.layers.Dense(10, activation=\"softmax\")\n])\n\nmodel.compile(optimizer=\"adam\", loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(x_train, y_train, epochs=5, batch_size=64, validation_split=0.1)\n\ntest_loss, test_acc = model.evaluate(x_test, y_test, verbose=0)\nprint(f\"Test accuracy: {test_acc:.4f}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "CNNs in Medical Imaging: Saving Lives with X-Ray Analysis",
        content: `**CNNs are revolutionizing healthcare** by analyzing medical images with superhuman accuracy:

**Chest X-Ray Analysis:**
- Companies like **Qure.ai** and **Zebra Medical** use CNNs to screen chest X-rays for tuberculosis, pneumonia, lung cancer, and 20+ other conditions
- A trained radiologist takes 5-10 minutes per X-ray. A CNN processes one in under 2 seconds
- In clinical studies, CNNs matched or exceeded the accuracy of experienced radiologists for detecting certain conditions

**How it works:**
1. **Input:** A chest X-ray image (typically 1024x1024 pixels, grayscale)
2. **Conv Layers 1-3:** Detect edges, textures, and density variations in the lung tissue
3. **Conv Layers 4-8:** Identify suspicious patterns — cloudy regions (pneumonia), masses (tumors), fractures
4. **Dense Layers:** Combine all features to classify: "85% probability of right lower lobe pneumonia"

**Real-world impact:**
- **CheXNet** (Stanford, 2017) — A 121-layer CNN that detects pneumonia from chest X-rays better than the average of 4 radiologists
- **Google Health** — Developed CNNs for detecting diabetic retinopathy from eye scans, deployed in clinics across India and Thailand
- **COVID-19** — During the pandemic, CNNs were rapidly trained to detect COVID-19 patterns in chest CTs, helping overwhelmed hospitals triage patients

**The life-saving advantage:** In developing countries with few radiologists, CNN-powered screening systems can analyze thousands of X-rays per day, catching diseases that might otherwise go undetected. A single GPU running a CNN can do the work of dozens of specialists.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "dl-cnn-q1",
          question:
            "What is the primary advantage of a CNN over a regular neural network for image tasks?",
          options: [
            {
              id: "a",
              text: "CNNs use fewer layers",
            },
            {
              id: "b",
              text: "CNNs preserve spatial relationships between pixels through local filter operations",
            },
            {
              id: "c",
              text: "CNNs don't need training data",
            },
            {
              id: "d",
              text: "CNNs can only process color images",
            },
          ],
          correctOptionId: "b",
          explanation:
            "A regular (fully connected) neural network flattens an image into a 1D list, losing spatial information. CNNs use convolutional filters that operate on local neighborhoods of pixels, preserving the 2D spatial structure. This is why a CNN knows that pixels near each other form edges, textures, and shapes.",
        },
        {
          id: "dl-cnn-q2",
          question: "What does a Max Pooling layer do?",
          options: [
            {
              id: "a",
              text: "It adds more filters to detect features",
            },
            {
              id: "b",
              text: "It reduces the spatial dimensions by keeping only the maximum value in each region",
            },
            {
              id: "c",
              text: "It increases the resolution of the image",
            },
            {
              id: "d",
              text: "It normalizes the pixel values",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Max Pooling takes a small region (e.g., 2x2) and keeps only the highest value, effectively reducing the feature map size by half in each dimension. This reduces computation, provides a small degree of translation invariance, and forces the network to focus on the most prominent features.",
        },
        {
          id: "dl-cnn-q3",
          question:
            "Why do deeper CNN layers detect more complex features than early layers?",
          options: [
            {
              id: "a",
              text: "They have bigger filters",
            },
            {
              id: "b",
              text: "They have more neurons",
            },
            {
              id: "c",
              text: "Each layer combines features from the previous layer, building increasingly abstract representations",
            },
            {
              id: "d",
              text: "They process more data",
            },
          ],
          correctOptionId: "c",
          explanation:
            "CNNs build features hierarchically. Layer 1 detects edges from raw pixels. Layer 2 combines edges into corners and curves. Layer 3 combines those into textures and parts. Deeper layers combine parts into recognizable objects. Each layer's 'receptive field' grows, allowing it to see larger portions of the image.",
        },
      ],
    },
  },
  {
    slug: "rnns-and-lstms",
    title: "RNNs and LSTMs",
    order: 4,
    sections: [
      {
        type: "explanation",
        title: "Networks That Remember: RNNs and LSTMs",
        content: `Regular neural networks have no memory. They process each input independently, like a goldfish seeing every moment for the first time. But what if the data is **sequential** — where the order matters?

That's where **Recurrent Neural Networks (RNNs)** come in. They're neural networks with a loop that allows information to persist from one step to the next.

**RNN: The Network with a Notepad**

Think of an RNN as a person reading a book one word at a time, but they have a notepad where they jot down important context:

1. Read word "The" -> notepad: "starting a sentence"
2. Read word "cat" -> notepad: "talking about a cat"
3. Read word "sat" -> notepad: "cat is sitting"
4. Read word "on" -> notepad: "sitting on something"
5. Read word "the" -> notepad: "about to learn where"
6. Read word "mat" -> notepad: "cat is on a mat"

At each step, the RNN uses both the current word AND its notepad (hidden state) to update its understanding.

**The Problem: Vanishing Gradients**

Simple RNNs have a fatal flaw: they forget quickly. After about 10-20 steps, earlier information fades away. It's like trying to remember the first sentence of a long paragraph — by the end, you've forgotten how it started. Mathematically, gradients shrink exponentially as they flow backward through many time steps.

**LSTM: Long Short-Term Memory — The Solution**

LSTMs (invented in 1997 by Hochreiter and Schmidhuber) solve this by adding a sophisticated memory system with **gates**:

- **Forget Gate** — Decides what to erase from memory. "The topic changed, forget the old subject."
- **Input Gate** — Decides what new information to store. "This new character name is important, remember it."
- **Output Gate** — Decides what to output based on memory. "Given everything I remember, the next word should be..."

The cell state acts like a conveyor belt running through the entire sequence, allowing information to flow unchanged for hundreds of steps. Gates selectively add or remove information from this conveyor belt.

**Where sequence models shine:**
- Text generation and language models
- Speech recognition and synthesis
- Music composition
- Time series forecasting (weather, stocks)
- Video understanding (sequences of frames)`,
      },
      {
        type: "daily-example",
        title: "Autocomplete on Your Phone",
        content: `Every time you type a message, your phone's keyboard is running a sequence model (originally RNN/LSTM, now transformer-based) to predict your next word:

**Try this mental exercise:** Type "I'm running late because..."

Your brain immediately suggests plausible completions:
- "...of traffic"
- "...my alarm didn't go off"
- "...the meeting ran over"

**Your phone does the same thing, and here's how:**

1. **"I'm"** -> Hidden state remembers: first person, present tense
2. **"running"** -> Combines with "I'm" to understand: continuous action
3. **"late"** -> Now understands: negative situation, needs explanation
4. **"because"** -> Triggers: reason-giving mode, expects a cause

At step 4, the model has built up a rich hidden state encoding: "The user is explaining why they're late." Its top predictions will all be reasons for being late.

**Notice the memory aspect:**
- The model needs to remember "running late" when it sees "because" — these words are 2 steps apart
- In a longer sentence like "I told Sarah that I would be running late because..." the model must remember across 10+ words
- This is exactly what LSTMs excel at — maintaining relevant context across long sequences

**The evolution of phone keyboards:**
- 2010s: Statistical models (n-grams) — only looked at the last 2-3 words
- Mid 2010s: LSTM models — could consider 20-50 previous words
- 2020s: Transformer models — can consider hundreds of words of context

Each generation understood more context, making predictions increasingly accurate and personalized.`,
      },
      {
        type: "diagram",
        title: "Unrolled RNN: Processing a Sequence Step by Step",
        content: "How an RNN processes sequential data by passing hidden state through time",
        metadata: {
          mermaidCode: `graph LR
    X0["x0<br/>(The)"] --> R0["RNN Cell<br/>h0"]
    X1["x1<br/>(cat)"] --> R1["RNN Cell<br/>h1"]
    X2["x2<br/>(sat)"] --> R2["RNN Cell<br/>h2"]
    X3["x3<br/>(on)"] --> R3["RNN Cell<br/>h3"]
    R0 -->|"hidden state"| R1
    R1 -->|"hidden state"| R2
    R2 -->|"hidden state"| R3
    R0 --> Y0["y0<br/>(cat)"]
    R1 --> Y1["y1<br/>(sat)"]
    R2 --> Y2["y2<br/>(on)"]
    R3 --> Y3["y3<br/>(the)"]
    style X0 fill:#dbeafe,stroke:#3b82f6
    style X1 fill:#dbeafe,stroke:#3b82f6
    style X2 fill:#dbeafe,stroke:#3b82f6
    style X3 fill:#dbeafe,stroke:#3b82f6
    style R0 fill:#fef9c3,stroke:#eab308
    style R1 fill:#fef9c3,stroke:#eab308
    style R2 fill:#fef9c3,stroke:#eab308
    style R3 fill:#fef9c3,stroke:#eab308
    style Y0 fill:#dcfce7,stroke:#22c55e
    style Y1 fill:#dcfce7,stroke:#22c55e
    style Y2 fill:#dcfce7,stroke:#22c55e
    style Y3 fill:#dcfce7,stroke:#22c55e`,
          caption:
            "When unrolled through time, you can see how the RNN passes its hidden state from one step to the next. Each cell receives the current input AND the previous hidden state, allowing information to flow across the sequence.",
        },
      },
      {
        type: "code-example",
        title: "Text Generation with an LSTM",
        content:
          "Let's build an LSTM that learns to generate text character by character:",
        metadata: {
          language: "python",
          code: "import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\n\n# Step 1: Prepare text data\ntext = \"\"\"To be or not to be that is the question.\nWhether tis nobler in the mind to suffer\nthe slings and arrows of outrageous fortune\nor to take arms against a sea of troubles.\"\"\"\n\n# Create character mappings\nchars = sorted(set(text))\nchar_to_idx = {c: i for i, c in enumerate(chars)}\nidx_to_char = {i: c for i, c in enumerate(chars)}\nprint(f\"Unique characters: {len(chars)}\")\nprint(f\"Text length: {len(text)}\")\n\n# Step 2: Create training sequences\nseq_length = 40\nsequences = []\nnext_chars = []\nfor i in range(len(text) - seq_length):\n    sequences.append(text[i:i + seq_length])\n    next_chars.append(text[i + seq_length])\n\nprint(f\"Training sequences: {len(sequences)}\")\n\n# Step 3: Encode data\nX = np.zeros((len(sequences), seq_length, len(chars)), dtype=np.float32)\ny = np.zeros((len(sequences), len(chars)), dtype=np.float32)\n\nfor i, seq in enumerate(sequences):\n    for t, char in enumerate(seq):\n        X[i, t, char_to_idx[char]] = 1.0\n    y[i, char_to_idx[next_chars[i]]] = 1.0\n\nprint(f\"Input shape: {X.shape}  (samples, timesteps, features)\")\n\n# Step 4: Build LSTM model\nmodel = keras.Sequential([\n    keras.layers.LSTM(128, input_shape=(seq_length, len(chars)),\n                      return_sequences=True),\n    keras.layers.Dropout(0.2),\n    keras.layers.LSTM(64),\n    keras.layers.Dropout(0.2),\n    keras.layers.Dense(len(chars), activation=\"softmax\")\n])\n\nmodel.compile(optimizer=\"adam\", loss=\"categorical_crossentropy\")\nmodel.summary()\n\n# Step 5: Train\nprint(\"\\nTraining LSTM...\")\nmodel.fit(X, y, epochs=50, batch_size=32, verbose=1)\n\n# Step 6: Generate text\ndef generate_text(model, seed_text, length=100):\n    generated = seed_text\n    for _ in range(length):\n        # Encode the current sequence\n        x_pred = np.zeros((1, seq_length, len(chars)))\n        for t, char in enumerate(seed_text):\n            if char in char_to_idx:\n                x_pred[0, t, char_to_idx[char]] = 1.0\n        # Predict next character\n        preds = model.predict(x_pred, verbose=0)[0]\n        next_idx = np.random.choice(len(chars), p=preds)\n        next_char = idx_to_char[next_idx]\n        generated += next_char\n        seed_text = seed_text[1:] + next_char\n    return generated\n\nprint(\"\\n--- Generated Text ---\")\nprint(generate_text(model, text[:seq_length], length=200))",
          filename: "lstm_text_generation.py",
        },
      },
      {
        type: "exercise",
        title: "Predict the Next Word",
        content: "Build an LSTM model for next-word prediction",
        metadata: {
          prompt:
            "Build a word-level LSTM that predicts the next word in a sentence. Use a simple corpus of at least 5 sentences about a topic of your choice. Steps: (1) Tokenize the text into words, (2) Create input sequences of 3 words to predict the 4th word, (3) Build an LSTM model with an Embedding layer, (4) Train the model, (5) Given an input of 3 words, predict the most likely next word.",
          hints: [
            "Use keras.preprocessing.text.Tokenizer to convert words to numbers",
            "Create sequences using a sliding window: for every 4 consecutive words, first 3 are input, last is target",
            "Add an Embedding layer before the LSTM to learn word representations: Embedding(vocab_size, 32, input_length=3)",
            "Use 'sparse_categorical_crossentropy' as loss since targets are integer class labels",
          ],
          sampleSolution: "import numpy as np\nfrom tensorflow import keras\nfrom tensorflow.keras.preprocessing.text import Tokenizer\n\n# Simple corpus\ncorpus = [\n    \"the cat sat on the mat\",\n    \"the dog sat on the rug\",\n    \"the cat chased the dog\",\n    \"the dog chased the cat\",\n    \"the cat and dog played\"\n]\n\n# Tokenize\ntokenizer = Tokenizer()\ntokenizer.fit_on_texts(corpus)\nvocab_size = len(tokenizer.word_index) + 1\n\n# Create sequences of 4 words\nsequences = []\nfor sentence in corpus:\n    tokens = tokenizer.texts_to_sequences([sentence])[0]\n    for i in range(len(tokens) - 3):\n        sequences.append(tokens[i:i+4])\n\nsequences = np.array(sequences)\nX = sequences[:, :3]  # First 3 words\ny = sequences[:, 3]   # 4th word\n\n# Build model\nmodel = keras.Sequential([\n    keras.layers.Embedding(vocab_size, 32, input_length=3),\n    keras.layers.LSTM(64),\n    keras.layers.Dense(vocab_size, activation=\"softmax\")\n])\n\nmodel.compile(optimizer=\"adam\", loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X, y, epochs=200, verbose=0)\n\n# Predict next word\ntest_input = tokenizer.texts_to_sequences([\"the cat sat\"])[0]\ntest_input = np.array([test_input])\npred = model.predict(test_input, verbose=0)\npredicted_word = list(tokenizer.word_index.keys())[np.argmax(pred) - 1]\nprint(f\"Input: 'the cat sat' -> Next word: '{predicted_word}'\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "LSTMs in Stock Market Prediction",
        content: `**Hedge funds and fintech companies** use LSTM networks extensively for financial time series prediction:

**Why LSTMs work well for stock data:**
- Stock prices are sequential — today's price depends on yesterday's, last week's, and last month's
- LSTMs can capture both short-term patterns (daily fluctuations) and long-term trends (seasonal cycles, multi-month momentum)
- The forget gate naturally handles regime changes — when market conditions shift, the LSTM can "forget" outdated patterns

**How firms use LSTM-based models:**

1. **Price Prediction** — Feed in the last 60 days of OHLCV data (Open, High, Low, Close, Volume) to predict the next day's closing price or direction
2. **Sentiment Analysis** — Process sequences of news headlines and social media posts to gauge market sentiment over time
3. **Risk Assessment** — Analyze sequences of portfolio metrics to predict upcoming volatility spikes
4. **Algorithmic Trading** — LSTMs generate buy/sell signals based on historical pattern recognition

**Real examples:**
- **Two Sigma** (a leading quant fund) uses deep learning including LSTMs on alternative data sources like satellite imagery sequences and shipping data
- **JPMorgan's LOXM** — An AI system that uses recurrent networks to execute large trades with minimal market impact
- **Bloomberg Terminal** — Incorporates LSTM-based models for earnings prediction and financial text analysis

**Important caveat:** Stock market prediction is inherently uncertain. No LSTM (or any model) can perfectly predict prices because markets are influenced by unpredictable events. The best models aim to be right slightly more than 50% of the time — but at scale, even a 51% accuracy edge is worth billions.

**The evolution:** While LSTMs were the go-to for financial time series from 2015-2020, many firms are now transitioning to Transformer-based models which can process longer sequences and capture more complex dependencies.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "dl-rnn-q1",
          question:
            "What is the main limitation of simple (vanilla) RNNs?",
          options: [
            {
              id: "a",
              text: "They can only process images, not text",
            },
            {
              id: "b",
              text: "They suffer from the vanishing gradient problem, making it hard to learn long-range dependencies",
            },
            {
              id: "c",
              text: "They require too much training data",
            },
            {
              id: "d",
              text: "They can only predict one output per sequence",
            },
          ],
          correctOptionId: "b",
          explanation:
            "In vanilla RNNs, gradients are multiplied at each time step during backpropagation through time. If these gradients are less than 1 (which is common), they shrink exponentially over many steps — a phenomenon called vanishing gradients. This means the network effectively 'forgets' information from more than 10-20 steps ago.",
        },
        {
          id: "dl-rnn-q2",
          question:
            "How do LSTMs solve the vanishing gradient problem?",
          options: [
            {
              id: "a",
              text: "By using larger learning rates",
            },
            {
              id: "b",
              text: "By removing the hidden state entirely",
            },
            {
              id: "c",
              text: "By using a cell state with gates that control what information to keep, forget, and output",
            },
            {
              id: "d",
              text: "By processing the sequence in reverse order",
            },
          ],
          correctOptionId: "c",
          explanation:
            "LSTMs introduce a cell state (a memory highway) and three gates: forget gate (what to erase), input gate (what to add), and output gate (what to reveal). The cell state allows gradients to flow across many time steps with minimal decay, enabling the network to learn dependencies spanning hundreds of steps.",
        },
        {
          id: "dl-rnn-q3",
          question:
            "Why are RNNs/LSTMs well-suited for text and language tasks?",
          options: [
            {
              id: "a",
              text: "Because text is always short",
            },
            {
              id: "b",
              text: "Because language is sequential — the meaning of a word depends on the words that came before it",
            },
            {
              id: "c",
              text: "Because they can process images and text simultaneously",
            },
            {
              id: "d",
              text: "Because they don't need to be trained",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Language is inherently sequential. The word 'bank' means something different in 'river bank' vs. 'bank account.' RNNs and LSTMs process words one at a time while maintaining a hidden state that captures context from previous words. This allows them to understand meaning that depends on word order and surrounding context.",
        },
      ],
    },
  },
  {
    slug: "training-techniques",
    title: "Training Techniques & Optimization",
    order: 5,
    sections: [
      {
        type: "explanation",
        title: "Mastering Neural Network Training",
        content: `Building a neural network architecture is only half the battle. The other half — and often the harder part — is **training it well**. Think of it this way: designing the network is like building a race car, but training techniques are the driving skills that determine whether you win or crash.

**The Three Pillars of Training:**

**1. Batch Size — How many examples to learn from at once**

- **Full Batch (all data)** — Look at every example before making one weight update. Accurate gradients but very slow, and requires huge memory
- **Stochastic (batch size = 1)** — Update weights after every single example. Very noisy gradients but fast updates
- **Mini-Batch (typical: 32-256)** — The sweet spot. Look at a small batch, update, repeat. Good balance of speed and accuracy

**2. Learning Rate — How big a step to take**

The learning rate is the single most important hyperparameter:
- **Too high (e.g., 1.0)** — Updates overshoot, loss explodes, network never learns
- **Too low (e.g., 0.00001)** — Learning is painfully slow, may get stuck in a bad spot
- **Just right (e.g., 0.001)** — Smooth convergence to a good solution

Many practitioners use **learning rate schedules** that start high and decay over time, or **warmup** strategies that start low and increase.

**3. Regularization — Preventing overfitting**

Overfitting is when the network memorizes the training data instead of learning general patterns. It's like a student who memorizes answers to practice exams but can't solve new problems.

Common regularization techniques:
- **Dropout** — Randomly "turn off" neurons during training (typically 20-50%). Forces the network to not rely on any single neuron
- **L2 Regularization (Weight Decay)** — Penalizes large weights, encouraging simpler models
- **Data Augmentation** — Create variations of training data (flip images, add noise) to increase diversity
- **Early Stopping** — Stop training when validation performance starts to decline
- **Batch Normalization** — Normalize layer outputs to stabilize training and allow higher learning rates

**Optimizers — Smarter ways to update weights:**

- **SGD (Stochastic Gradient Descent)** — The basic approach: move in the direction of the negative gradient
- **SGD + Momentum** — Like a ball rolling downhill — it builds up speed in consistent directions and dampens oscillations
- **Adam (Adaptive Moment Estimation)** — The most popular optimizer. It adapts the learning rate for each parameter individually. Great default choice
- **AdamW** — Adam with proper weight decay. The current go-to for training large models`,
      },
      {
        type: "daily-example",
        title: "Studying for Exams: Cramming vs. Spaced Practice",
        content: `Training a neural network is remarkably similar to studying for exams. Every training mistake has a studying equivalent:

**Batch Size = Study Session Size**
- **Reviewing all notes at once (full batch):** You read through everything before making any changes to your understanding. Thorough but exhausting and slow
- **Studying one flashcard at a time (batch=1):** Quick feedback but jumpy — you might overcorrect based on a single tricky question
- **Studying in groups of 20 flashcards (mini-batch):** The sweet spot — enough variety to get a good signal without being overwhelmed

**Learning Rate = How Much You Adjust**
- **Changing everything after one mistake (high LR):** After getting one history question wrong, you throw out all your history notes and start over. Unstable!
- **Barely changing anything (low LR):** You keep making the same mistakes because you're too cautious to adjust your understanding
- **Gradual, measured adjustment (good LR):** "I missed that date. Let me review that specific chapter and adjust my notes slightly."

**Overfitting = Memorizing Without Understanding**
- **The memorizer student:** Memorizes every practice question word-for-word. Gets 100% on practice tests but 60% on the real exam because the questions are slightly different
- **The understanding student:** Learns the underlying concepts and can apply them to new questions. Gets 85% on practice tests and 85% on the real exam

**Regularization = Smart Study Habits**
- **Dropout = Study groups with random absences:** When your study partner is absent, you're forced to learn the material yourself instead of relying on them
- **Early stopping = Knowing when to stop studying:** Studying past midnight leads to diminishing returns. Stop when you notice you're not improving
- **Data augmentation = Practice with variations:** Don't just practice the same problems — try different versions, rephrase questions, change the numbers

**The best students (and best neural networks) aren't the ones that memorize the most — they're the ones that generalize the best.**`,
      },
      {
        type: "diagram",
        title: "The Complete Training Pipeline",
        content: "How data flows through the training loop with all optimization components",
        metadata: {
          mermaidCode: `graph TD
    A["Training Data"] --> B["Shuffle & Split<br/>into Mini-Batches"]
    B --> C["Forward Pass<br/>Make Predictions"]
    C --> D["Compute Loss<br/>How Wrong?"]
    D --> E["Backward Pass<br/>Compute Gradients"]
    E --> F["Optimizer<br/>(SGD/Adam)"]
    F --> G["Update Weights<br/>w = w - lr * grad"]
    G --> H{"More Batches<br/>in Epoch?"}
    H -->|"Yes"| B
    H -->|"No"| I["Validate on<br/>Held-Out Data"]
    I --> J{"Validation Loss<br/>Improving?"}
    J -->|"Yes"| K["Next Epoch"]
    K --> B
    J -->|"No for N epochs"| L["Early Stopping<br/>Use Best Model"]
    style A fill:#dbeafe,stroke:#3b82f6
    style D fill:#fee2e2,stroke:#ef4444
    style F fill:#fef9c3,stroke:#eab308
    style G fill:#dcfce7,stroke:#22c55e
    style I fill:#e0e7ff,stroke:#6366f1
    style L fill:#f3e8ff,stroke:#a855f7`,
          caption:
            "The training loop: for each epoch, iterate over mini-batches, compute forward and backward passes, update weights with the optimizer, and validate. Early stopping prevents overfitting by halting when validation performance degrades.",
        },
      },
      {
        type: "code-example",
        title: "Comparing Optimizers: SGD vs. Adam",
        content:
          "Let's train the same network with different optimizers and see how they compare:",
        metadata: {
          language: "python",
          code: "import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\nimport time\n\n# Load and preprocess MNIST\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\nx_train = x_train.reshape(-1, 784).astype(\"float32\") / 255.0\nx_test = x_test.reshape(-1, 784).astype(\"float32\") / 255.0\n\ndef build_model(optimizer_name):\n    \"\"\"Build the same architecture with a different optimizer.\"\"\"\n    model = keras.Sequential([\n        keras.layers.Dense(128, activation=\"relu\", input_shape=(784,)),\n        keras.layers.Dropout(0.3),\n        keras.layers.Dense(64, activation=\"relu\"),\n        keras.layers.Dropout(0.3),\n        keras.layers.Dense(10, activation=\"softmax\")\n    ])\n    return model\n\n# Define optimizers to compare\noptimizers = {\n    \"SGD (lr=0.01)\": keras.optimizers.SGD(learning_rate=0.01),\n    \"SGD + Momentum\": keras.optimizers.SGD(learning_rate=0.01, momentum=0.9),\n    \"Adam (lr=0.001)\": keras.optimizers.Adam(learning_rate=0.001),\n}\n\nresults = {}\n\nfor name, optimizer in optimizers.items():\n    print(f\"\\n{'='*50}\")\n    print(f\"Training with: {name}\")\n    print(f\"{'='*50}\")\n\n    model = build_model(name)\n    model.compile(\n        optimizer=optimizer,\n        loss=\"sparse_categorical_crossentropy\",\n        metrics=[\"accuracy\"]\n    )\n\n    start_time = time.time()\n    history = model.fit(\n        x_train, y_train,\n        epochs=10,\n        batch_size=64,\n        validation_split=0.1,\n        verbose=0  # Silent training\n    )\n    training_time = time.time() - start_time\n\n    test_loss, test_acc = model.evaluate(x_test, y_test, verbose=0)\n\n    results[name] = {\n        \"test_accuracy\": test_acc,\n        \"final_train_loss\": history.history[\"loss\"][-1],\n        \"final_val_loss\": history.history[\"val_loss\"][-1],\n        \"time\": training_time\n    }\n\n    print(f\"Test Accuracy: {test_acc:.4f}\")\n    print(f\"Training Time: {training_time:.1f}s\")\n\n# Compare results\nprint(f\"\\n{'='*60}\")\nprint(\"OPTIMIZER COMPARISON\")\nprint(f\"{'='*60}\")\nprint(f\"{'Optimizer':<20} {'Accuracy':>10} {'Train Loss':>12} {'Val Loss':>10} {'Time':>8}\")\nprint(\"-\" * 60)\nfor name, r in results.items():\n    print(f\"{name:<20} {r['test_accuracy']:>10.4f} {r['final_train_loss']:>12.4f} {r['final_val_loss']:>10.4f} {r['time']:>7.1f}s\")\n\nprint(\"\\nKey Takeaway: Adam usually converges faster and to better\")\nprint(\"solutions, which is why it's the default choice for most tasks.\")",
          filename: "compare_optimizers.py",
        },
      },
      {
        type: "exercise",
        title: "Hyperparameter Tuning Challenge",
        content: "Find the best combination of training hyperparameters",
        metadata: {
          prompt:
            "Using the MNIST dataset, experiment with different combinations of hyperparameters to maximize test accuracy. Try at least 3 different configurations varying: (1) batch size (32, 128, 512), (2) learning rate (0.0001, 0.001, 0.01), (3) optimizer (SGD, Adam), and (4) dropout rate (0.0, 0.3, 0.5). Train each for 5 epochs, record the results, and identify the best configuration. Print a comparison table at the end.",
          hints: [
            "Use nested loops or a list of config dictionaries to systematically try combinations",
            "Keep the model architecture the same — only change the hyperparameters",
            "Track both training and validation accuracy to detect overfitting (big gap = overfitting)",
            "Common winning combo: Adam optimizer, lr=0.001, batch_size=64, dropout=0.3",
          ],
          sampleSolution: "import tensorflow as tf\nfrom tensorflow import keras\nimport numpy as np\n\n# Load data\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\nx_train = x_train.reshape(-1, 784).astype(\"float32\") / 255.0\nx_test = x_test.reshape(-1, 784).astype(\"float32\") / 255.0\n\n# Define configs to try\nconfigs = [\n    {\"batch\": 32, \"lr\": 0.001, \"opt\": \"adam\", \"dropout\": 0.3},\n    {\"batch\": 128, \"lr\": 0.01, \"opt\": \"sgd\", \"dropout\": 0.0},\n    {\"batch\": 64, \"lr\": 0.001, \"opt\": \"adam\", \"dropout\": 0.5},\n    {\"batch\": 512, \"lr\": 0.0001, \"opt\": \"adam\", \"dropout\": 0.3},\n]\n\nbest_acc = 0\nbest_config = None\n\nfor cfg in configs:\n    model = keras.Sequential([\n        keras.layers.Dense(128, activation=\"relu\", input_shape=(784,)),\n        keras.layers.Dropout(cfg[\"dropout\"]),\n        keras.layers.Dense(64, activation=\"relu\"),\n        keras.layers.Dense(10, activation=\"softmax\")\n    ])\n    opt = keras.optimizers.Adam(cfg[\"lr\"]) if cfg[\"opt\"] == \"adam\" else keras.optimizers.SGD(cfg[\"lr\"])\n    model.compile(optimizer=opt, loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(x_train, y_train, epochs=5, batch_size=cfg[\"batch\"], verbose=0)\n    _, acc = model.evaluate(x_test, y_test, verbose=0)\n    print(f\"Config {cfg} -> Accuracy: {acc:.4f}\")\n    if acc > best_acc:\n        best_acc = acc\n        best_config = cfg\n\nprint(f\"\\nBest config: {best_config} with accuracy {best_acc:.4f}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "How OpenAI Trains GPT Models",
        content: `**OpenAI's GPT models** (GPT-3, GPT-4, and beyond) represent the extreme frontier of neural network training. The training techniques you just learned are the same ones used — just at an almost incomprehensible scale.

**The numbers behind GPT-4 (estimated):**
- **Parameters:** ~1.7 trillion (weights to optimize)
- **Training data:** Trillions of tokens from books, websites, code, and more
- **Training cost:** Estimated $100+ million in compute
- **Hardware:** Thousands of NVIDIA A100/H100 GPUs running for months
- **Batch size:** Millions of tokens per batch (using gradient accumulation)

**Training techniques at scale:**

1. **Mixed Precision Training** — Use 16-bit floats instead of 32-bit for most computations. Cuts memory usage in half and doubles speed with minimal accuracy loss. Essential when your model doesn't fit in GPU memory.

2. **Gradient Accumulation** — Can't fit a large batch in memory? Process small mini-batches and accumulate gradients over several steps before updating. Achieves the effect of large batches without the memory cost.

3. **Learning Rate Warmup + Cosine Decay** — Start with a tiny learning rate, gradually increase to the target rate over the first few thousand steps (warmup), then slowly decrease following a cosine curve. This prevents early instability and ensures fine convergence later.

4. **Distributed Training** — Split the model across hundreds of GPUs using techniques like:
   - Data Parallelism: Each GPU processes different data with a copy of the model
   - Model Parallelism: Different layers live on different GPUs
   - Pipeline Parallelism: Different GPUs process different micro-batches simultaneously

5. **AdamW Optimizer** — Adam with decoupled weight decay is the standard for large language models. The weight decay acts as regularization to prevent the model from memorizing training data.

6. **Gradient Clipping** — Cap gradient magnitudes to prevent rare but catastrophic updates that could destabilize a months-long training run.

**The takeaway:** The difference between a hobby project and GPT-4 isn't the algorithms — it's the scale. The same Adam optimizer, the same backpropagation, the same dropout and batch normalization. Mastering these fundamentals is what enables engineers at OpenAI, Google, and Anthropic to train the world's most powerful AI systems.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "dl-train-q1",
          question:
            "What is the purpose of Dropout regularization?",
          options: [
            {
              id: "a",
              text: "To speed up training by removing unnecessary neurons permanently",
            },
            {
              id: "b",
              text: "To prevent overfitting by randomly deactivating neurons during training, forcing the network to learn redundant representations",
            },
            {
              id: "c",
              text: "To reduce the number of parameters in the model",
            },
            {
              id: "d",
              text: "To convert the model to a smaller size for deployment",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Dropout randomly sets a fraction of neuron outputs to zero during each training step (e.g., 30% with Dropout(0.3)). This prevents any single neuron from becoming too important (co-adaptation) and forces the network to learn robust features that work even when some neurons are missing. During inference, all neurons are used and outputs are scaled accordingly.",
        },
        {
          id: "dl-train-q2",
          question:
            "Why is mini-batch gradient descent preferred over full-batch gradient descent?",
          options: [
            {
              id: "a",
              text: "Mini-batches always produce more accurate gradients",
            },
            {
              id: "b",
              text: "Mini-batches balance computational efficiency with gradient quality, and the noise can help escape local minima",
            },
            {
              id: "c",
              text: "Full-batch gradient descent is not mathematically correct",
            },
            {
              id: "d",
              text: "Mini-batches require less total training data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Full-batch gradient descent computes the exact gradient but is slow and memory-intensive. Mini-batch (e.g., 32-256 samples) gives a reasonably accurate gradient estimate, allows frequent weight updates (faster convergence), fits in GPU memory, and the gradient noise actually helps the optimizer explore and escape poor local minima.",
        },
        {
          id: "dl-train-q3",
          question:
            "What is early stopping and when should you use it?",
          options: [
            {
              id: "a",
              text: "Stopping training after a fixed number of epochs regardless of performance",
            },
            {
              id: "b",
              text: "Halting training when the training loss reaches zero",
            },
            {
              id: "c",
              text: "Monitoring validation loss and stopping training when it starts increasing, indicating the model is beginning to overfit",
            },
            {
              id: "d",
              text: "Reducing the learning rate when training slows down",
            },
          ],
          correctOptionId: "c",
          explanation:
            "Early stopping monitors the validation loss (not training loss) during training. When validation loss stops improving for a specified number of epochs (patience), training is halted and the model weights from the best validation epoch are restored. This prevents overfitting by stopping before the model starts memorizing training data at the expense of generalization.",
        },
      ],
    },
  },
];
