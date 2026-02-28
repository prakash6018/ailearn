import type { Topic } from "@/types/module";

export const computerVisionTopics: Topic[] = [
  {
    slug: "image-fundamentals",
    title: "Image Fundamentals",
    order: 1,
    sections: [
      {
        type: "explanation",
        title: "What Are Digital Images, Really?",
        content: `At its core, a digital image is nothing more than a giant grid of numbers. Each tiny square in that grid is called a **pixel** (short for "picture element"), and each pixel holds a number that represents a color.

Here are the key concepts you need to understand:

- **Pixels** — The smallest unit of an image. A 1920x1080 image has over 2 million pixels. Each one is like a single tile in a mosaic.
- **Channels** — Most color images have 3 channels: **Red, Green, and Blue (RGB)**. Each channel is a separate grid of numbers (0-255) that controls how much of that color appears. Mix them together and you get full color. A grayscale image has just 1 channel.
- **Resolution** — The number of pixels in an image, typically expressed as width x height (e.g., 1920x1080). Higher resolution means more detail but also larger file sizes.
- **Color Depth** — How many possible values each pixel can have. With 8 bits per channel, each channel ranges from 0 (none) to 255 (full intensity), giving 256 x 256 x 256 = 16.7 million possible colors.

When a computer "sees" an image, it does not see a cat or a sunset. It sees a massive spreadsheet of numbers. Computer vision is the science of teaching machines to interpret those numbers as meaningful things — objects, faces, text, and more.`,
      },
      {
        type: "daily-example",
        title: "How Your Phone Camera Works",
        content: `Every time you snap a photo on your phone, an incredible chain of image fundamentals plays out in milliseconds:

1. **Light hits the sensor** — Your camera sensor is a grid of millions of tiny light detectors (one per pixel). A 12MP camera has 12 million of them!
2. **Photons become numbers** — Each detector measures how much light it receives and converts it to a number (0 = no light, 255 = maximum light).
3. **Color filters (Bayer pattern)** — Each detector has a tiny red, green, or blue filter over it. The camera interpolates to fill in the missing colors for each pixel, creating 3 full RGB channels.
4. **Image processing pipeline** — Your phone applies auto-brightness, white balance, noise reduction, and sharpening. These are all mathematical operations on the pixel values.
5. **Compression** — The raw grid of numbers (which could be 30+ MB) gets compressed into a JPEG (typically 3-5 MB) by smartly discarding details your eyes wouldn't notice.

That "Portrait Mode" blur effect? Your phone uses computer vision to detect which pixels belong to the person (foreground) and which belong to the background, then applies a blur filter only to the background pixels. That is image segmentation in action!`,
      },
      {
        type: "diagram",
        title: "An Image as a Grid of Numbers",
        content: "How a computer represents a simple color image internally",
        metadata: {
          mermaidCode: `graph TD
    A["Digital Image<br/>(e.g., 4x4 pixels)"] --> B["Red Channel<br/>0-255 per pixel"]
    A --> C["Green Channel<br/>0-255 per pixel"]
    A --> D["Blue Channel<br/>0-255 per pixel"]
    B --> E["Grid of Red values<br/>[[255,0,0,128],<br/>[0,255,0,64],<br/>[128,0,255,0],<br/>[0,64,128,255]]"]
    C --> F["Grid of Green values<br/>[[0,255,0,64],<br/>[128,0,255,0],<br/>[0,128,0,255],<br/>[255,0,64,128]]"]
    D --> G["Grid of Blue values<br/>[[0,0,255,0],<br/>[64,128,0,255],<br/>[255,0,128,64],<br/>[0,255,0,128]]"]
    E --> H["Combined RGB<br/>= Full Color Image"]
    F --> H
    G --> H
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fef2f2,stroke:#ef4444
    style C fill:#f0fdf4,stroke:#22c55e
    style D fill:#eff6ff,stroke:#3b82f6
    style H fill:#fdf2f8,stroke:#ec4899`,
          caption:
            "A color image is composed of three separate grids (channels) for Red, Green, and Blue — each pixel is a combination of these three values",
        },
      },
      {
        type: "code-example",
        title: "Loading and Manipulating Images with Python",
        content:
          "Let's use PIL (Pillow) and OpenCV to load, inspect, and manipulate images. These are the two most popular image processing libraries in Python.",
        metadata: {
          language: "python",
          code: "from PIL import Image\nimport numpy as np\n\n# --- Loading an image with PIL ---\nimg = Image.open(\"photo.jpg\")\nprint(f\"Image size: {img.size}\")        # (width, height)\nprint(f\"Image mode: {img.mode}\")        # 'RGB', 'L' (grayscale), etc.\nprint(f\"Format: {img.format}\")          # 'JPEG', 'PNG', etc.\n\n# Convert the image to a NumPy array to see the numbers\npixels = np.array(img)\nprint(f\"Shape: {pixels.shape}\")         # (height, width, 3) for RGB\nprint(f\"Data type: {pixels.dtype}\")     # uint8 (0-255)\nprint(f\"Pixel at (0,0): {pixels[0, 0]}\")  # [R, G, B] values\n\n# --- Basic Image Manipulations ---\n# Resize the image\nresized = img.resize((224, 224))  # Common size for AI models\nresized.save(\"resized_photo.jpg\")\n\n# Convert to grayscale (3 channels -> 1 channel)\ngray = img.convert(\"L\")\ngray_pixels = np.array(gray)\nprint(f\"Grayscale shape: {gray_pixels.shape}\")  # (height, width)\ngray.save(\"gray_photo.jpg\")\n\n# Crop a region (left, upper, right, lower)\ncropped = img.crop((100, 100, 400, 400))\ncropped.save(\"cropped_photo.jpg\")\n\n# --- Using OpenCV ---\nimport cv2\n\n# OpenCV loads images in BGR format (not RGB!)\nimg_cv = cv2.imread(\"photo.jpg\")\nprint(f\"OpenCV shape: {img_cv.shape}\")  # (height, width, 3)\n\n# Convert BGR to RGB\nimg_rgb = cv2.cvtColor(img_cv, cv2.COLOR_BGR2RGB)\n\n# Apply Gaussian blur (smoothing)\nblurred = cv2.GaussianBlur(img_cv, (15, 15), 0)\ncv2.imwrite(\"blurred_photo.jpg\", blurred)\n\nprint(\"All image operations complete!\")",
          filename: "image_fundamentals.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Resize and Convert an Image",
        content: "Practice working with image fundamentals by loading, resizing, and converting an image",
        metadata: {
          prompt:
            "Write a Python script that: (1) loads any image file, (2) prints its original dimensions and number of channels, (3) resizes it to 128x128 pixels, (4) converts it to grayscale, (5) prints the min and max pixel values in the grayscale version, and (6) saves both the resized color and grayscale versions.",
          hints: [
            "Use Image.open() from PIL to load the image",
            "Use np.array(img) to convert to a NumPy array, then check .shape for dimensions",
            "img.resize((128, 128)) resizes, img.convert('L') converts to grayscale",
            "Use np.min() and np.max() on the grayscale array for min/max pixel values",
          ],
          sampleSolution: "from PIL import Image\nimport numpy as np\n\n# Step 1: Load the image\nimg = Image.open(\"sample.jpg\")\n\n# Step 2: Print original info\npixels = np.array(img)\nprint(f\"Original size: {img.size}\")\nprint(f\"Dimensions: {pixels.shape}\")\nprint(f\"Channels: {pixels.shape[2] if len(pixels.shape) == 3 else 1}\")\n\n# Step 3: Resize to 128x128\nresized = img.resize((128, 128))\nresized.save(\"resized_128.jpg\")\nprint(f\"Resized to: {resized.size}\")\n\n# Step 4: Convert to grayscale\ngray = resized.convert(\"L\")\ngray.save(\"grayscale_128.jpg\")\n\n# Step 5: Print min and max pixel values\ngray_array = np.array(gray)\nprint(f\"Min pixel value: {np.min(gray_array)}\")\nprint(f\"Max pixel value: {np.max(gray_array)}\")\nprint(f\"Mean pixel value: {np.mean(gray_array):.1f}\")\n\nprint(\"Done! Saved resized_128.jpg and grayscale_128.jpg\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Image Processing at Instagram",
        content: `**Instagram** processes billions of images and relies heavily on image fundamentals:

- **Filters** — Every Instagram filter is a mathematical transformation on pixel values. "Clarendon" boosts brightness and saturation by multiplying channel values. "Juno" shifts the color balance by adjusting individual RGB channels. These are not magic — they are matrix operations on the pixel grid.
- **Image Compression** — Instagram reduces image file sizes by 70-80% before storing them, using smart algorithms that discard visual information humans can't perceive. This saves petabytes of storage.
- **Thumbnail Generation** — When you scroll your feed, Instagram shows low-resolution thumbnails (fewer pixels) and only loads the full-resolution image when you tap. This saves bandwidth and makes scrolling fast.
- **Content-Aware Cropping** — Instagram uses computer vision to find the most "interesting" region of a photo and automatically crops it for the square preview. It analyzes pixel patterns to find faces, objects, or high-contrast areas.
- **Image Quality Assessment** — Before processing, Instagram analyzes the pixel values to determine brightness, contrast, and sharpness, then suggests automatic enhancements.

All of this starts with the fundamentals: every photo is a grid of numbers, and every operation is math performed on those numbers.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "cv-fundamentals-q1",
          question:
            "A color image has dimensions 1920x1080 with 3 channels (RGB). How many total values does the computer store for this image?",
          options: [
            { id: "a", text: "1,920 values" },
            { id: "b", text: "2,073,600 values (1920 x 1080)" },
            { id: "c", text: "6,220,800 values (1920 x 1080 x 3)" },
            { id: "d", text: "1,080 values" },
          ],
          correctOptionId: "c",
          explanation:
            "Each pixel has 3 values (one per RGB channel), so the total is width x height x channels = 1920 x 1080 x 3 = 6,220,800 individual numbers. This is why images require significant memory!",
        },
        {
          id: "cv-fundamentals-q2",
          question:
            "What is the difference between a grayscale image and an RGB image?",
          options: [
            { id: "a", text: "Grayscale images have higher resolution" },
            {
              id: "b",
              text: "A grayscale image has 1 channel (brightness only), while RGB has 3 channels (red, green, blue)",
            },
            {
              id: "c",
              text: "RGB images can only show red, green, or blue colors",
            },
            {
              id: "d",
              text: "There is no difference, they store the same data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "A grayscale image uses a single channel where each pixel value (0-255) represents brightness from black to white. An RGB image uses three separate channels to represent color, giving each pixel three values that combine to produce any color.",
        },
        {
          id: "cv-fundamentals-q3",
          question:
            "Why does OpenCV load images in BGR format instead of RGB?",
          options: [
            { id: "a", text: "BGR produces better image quality" },
            {
              id: "b",
              text: "It is a historical convention from early camera hardware; you must convert to RGB when needed",
            },
            { id: "c", text: "BGR uses less memory than RGB" },
            { id: "d", text: "BGR is the internet standard for images" },
          ],
          correctOptionId: "b",
          explanation:
            "OpenCV uses BGR as a historical convention inherited from early camera and display hardware. It does not affect image quality, but you need to remember to convert (cv2.cvtColor) when mixing OpenCV with other libraries like PIL or Matplotlib that expect RGB order.",
        },
      ],
    },
  },
  {
    slug: "image-classification",
    title: "Image Classification",
    order: 2,
    relatedDemoSlug: "cnn-classifier",
    sections: [
      {
        type: "explanation",
        title: "Teaching Computers to Recognize Objects",
        content: `Image classification is the task of assigning a label to an entire image. Given a photo, the model answers: "What is this a picture of?"

Here is how it works at a high level:

1. **Input** — A raw image (grid of pixel numbers) is fed into the model.
2. **Feature Extraction** — The model learns to detect patterns. Early layers detect simple features like edges and corners. Deeper layers combine these into complex features like eyes, wheels, or fur textures.
3. **Classification** — The final layer compares the detected features to learned patterns and outputs a probability for each possible class. For example: 92% cat, 5% dog, 3% rabbit.

**Convolutional Neural Networks (CNNs)** are the workhorses of image classification. They use special filters (called kernels) that slide across the image to detect patterns:

- **Convolutional layers** — Slide small filters across the image to detect features like edges, textures, and shapes. Each filter produces a "feature map" highlighting where that pattern appears.
- **Pooling layers** — Shrink the feature maps by keeping only the strongest signals, making the model more efficient and robust to small position changes.
- **Fully connected layers** — Take all the detected features and combine them to make the final classification decision.

The beauty of CNNs is that they learn WHAT to look for automatically. You do not hand-code "look for pointy ears to find cats." Instead, you show the model thousands of labeled examples, and it figures out the important features on its own through training.`,
      },
      {
        type: "daily-example",
        title: "Google Photos Auto-Tagging Your Pictures",
        content: `Open Google Photos and search for "beach" or "dog" — it finds matching photos even though you never tagged them. That is image classification at work!

Here is what happens behind the scenes:

1. **You upload a photo** — Google's servers receive the raw pixel data.
2. **The CNN processes it** — A deep neural network analyzes the image through dozens of layers, detecting low-level features (edges, colors) and building up to high-level concepts (sand, waves, sky = beach).
3. **Multi-label classification** — Unlike simple classification (one label per image), Google Photos assigns MULTIPLE labels: "beach," "sunset," "people," "ocean." This is because one image can contain many things.
4. **Face recognition** — A specialized classifier detects and identifies faces, grouping photos of the same person together.
5. **Continuous learning** — When you correct a label ("this isn't a dog, it's a wolf"), that feedback can improve the model.

Google Photos classifies over **1.2 billion photos per day** across hundreds of categories. The same technology powers Google Lens, which can identify plants, translate text in images, and recognize products — all using image classification as the foundation.`,
      },
      {
        type: "diagram",
        title: "Image Classification Pipeline",
        content: "The step-by-step flow from raw image to predicted label",
        metadata: {
          mermaidCode: `graph LR
    A["Input Image<br/>(224x224x3)"] --> B["Conv Layer 1<br/>Detect edges & colors"]
    B --> C["Pooling<br/>Reduce size"]
    C --> D["Conv Layer 2<br/>Detect shapes & textures"]
    D --> E["Pooling<br/>Reduce size"]
    E --> F["Conv Layer 3<br/>Detect object parts"]
    F --> G["Flatten<br/>Convert to 1D"]
    G --> H["Dense Layers<br/>Combine features"]
    H --> I["Softmax Output<br/>Cat: 92%<br/>Dog: 5%<br/>Bird: 3%"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fef2f2,stroke:#ef4444
    style D fill:#fef2f2,stroke:#ef4444
    style F fill:#fef2f2,stroke:#ef4444
    style H fill:#fefce8,stroke:#eab308
    style I fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "A CNN progressively extracts higher-level features from the raw image, culminating in a classification prediction with confidence scores",
        },
      },
      {
        type: "code-example",
        title: "Building an Image Classifier with Keras",
        content:
          "Let's build a CNN image classifier using TensorFlow/Keras. This example creates a model to classify images into categories.",
        metadata: {
          language: "python",
          code: "import tensorflow as tf\nfrom tensorflow.keras import layers, models\nfrom tensorflow.keras.preprocessing.image import ImageDataGenerator\nimport numpy as np\n\n# --- Step 1: Load and preprocess data ---\n# Using CIFAR-10: 60,000 images in 10 classes\n(x_train, y_train), (x_test, y_test) = tf.keras.datasets.cifar10.load_data()\n\nclass_names = [\"airplane\", \"automobile\", \"bird\", \"cat\", \"deer\",\n               \"dog\", \"frog\", \"horse\", \"ship\", \"truck\"]\n\n# Normalize pixel values from 0-255 to 0-1\nx_train = x_train.astype(\"float32\") / 255.0\nx_test = x_test.astype(\"float32\") / 255.0\n\nprint(f\"Training images: {x_train.shape}\")  # (50000, 32, 32, 3)\nprint(f\"Test images: {x_test.shape}\")        # (10000, 32, 32, 3)\n\n# --- Step 2: Build the CNN model ---\nmodel = models.Sequential([\n    # First convolutional block\n    layers.Conv2D(32, (3, 3), activation=\"relu\", input_shape=(32, 32, 3)),\n    layers.MaxPooling2D((2, 2)),\n\n    # Second convolutional block\n    layers.Conv2D(64, (3, 3), activation=\"relu\"),\n    layers.MaxPooling2D((2, 2)),\n\n    # Third convolutional block\n    layers.Conv2D(64, (3, 3), activation=\"relu\"),\n\n    # Classification head\n    layers.Flatten(),\n    layers.Dense(64, activation=\"relu\"),\n    layers.Dropout(0.5),  # Prevent overfitting\n    layers.Dense(10, activation=\"softmax\")  # 10 classes\n])\n\nmodel.summary()\n\n# --- Step 3: Compile and train ---\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"sparse_categorical_crossentropy\",\n    metrics=[\"accuracy\"]\n)\n\nhistory = model.fit(\n    x_train, y_train,\n    epochs=10,\n    batch_size=64,\n    validation_split=0.2\n)\n\n# --- Step 4: Evaluate ---\ntest_loss, test_accuracy = model.evaluate(x_test, y_test)\nprint(f\"\\nTest accuracy: {test_accuracy:.2%}\")\n\n# --- Step 5: Make a prediction ---\nsample = x_test[0:1]  # Take one test image\nprediction = model.predict(sample)\npredicted_class = class_names[np.argmax(prediction)]\nconfidence = np.max(prediction)\nprint(f\"Predicted: {predicted_class} (confidence: {confidence:.2%})\")",
          filename: "image_classifier.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Classify Cats vs Dogs",
        content: "Build a binary image classifier to distinguish between cats and dogs",
        metadata: {
          prompt:
            "Using TensorFlow/Keras, build a CNN model that classifies images as either 'cat' or 'dog'. Your model should: (1) use at least 2 convolutional layers, (2) include pooling layers, (3) use a sigmoid activation in the output layer (binary classification), and (4) compile with binary_crossentropy loss. Print the model summary and explain each layer's purpose.",
          hints: [
            "For binary classification, use 1 output neuron with sigmoid activation instead of softmax",
            "Use binary_crossentropy as the loss function instead of sparse_categorical_crossentropy",
            "Add Dropout layers (e.g., 0.5) after Dense layers to prevent overfitting",
            "You can use tf.keras.preprocessing.image_dataset_from_directory() to load a folder of cat/dog images",
          ],
          sampleSolution: "import tensorflow as tf\nfrom tensorflow.keras import layers, models\n\n# Build binary classifier for cats vs dogs\nmodel = models.Sequential([\n    # Input: 150x150 RGB images\n    layers.Conv2D(32, (3, 3), activation=\"relu\", input_shape=(150, 150, 3)),\n    layers.MaxPooling2D((2, 2)),\n\n    layers.Conv2D(64, (3, 3), activation=\"relu\"),\n    layers.MaxPooling2D((2, 2)),\n\n    layers.Conv2D(128, (3, 3), activation=\"relu\"),\n    layers.MaxPooling2D((2, 2)),\n\n    layers.Flatten(),\n    layers.Dense(128, activation=\"relu\"),\n    layers.Dropout(0.5),\n    layers.Dense(1, activation=\"sigmoid\")  # Binary: cat or dog\n])\n\nmodel.compile(\n    optimizer=\"adam\",\n    loss=\"binary_crossentropy\",\n    metrics=[\"accuracy\"]\n)\n\nmodel.summary()\nprint(\"Model ready for cats vs dogs classification!\")\nprint(\"Output: 0 = cat, 1 = dog (or vice versa)\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Visual Search at Pinterest",
        content: `**Pinterest** uses image classification as the core of its visual search engine, processing over 300 million visual searches per month:

- **Lens Visual Search** — Point your phone camera at any object, and Pinterest classifies it to find similar pins. See a pair of shoes you like? Pinterest identifies the style, color, and brand using image classification, then searches its database of 300+ billion pins.
- **Related Pins** — When you view a pin, Pinterest's CNN classifies the image content and recommends visually similar content. If you are looking at a modern kitchen, it suggests other modern kitchen designs — not by text tags, but by understanding what the image actually contains.
- **Shopping Integration** — Pinterest classifies products in images (furniture, clothing, food) and links them to purchasable items. The image classifier identifies "mid-century modern chair" from pixels alone.
- **Content Moderation** — Image classifiers automatically detect and flag inappropriate content across billions of uploads, keeping the platform safe.
- **Taste Graph** — Pinterest builds a profile of your visual preferences using classification. It learns that you prefer minimalist design, warm colors, and outdoor settings — all from the images you interact with.

Pinterest's engineering team has said that image classification improved their recommendation relevance by over 40%, demonstrating how powerful teaching computers to "see" can be for a business.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "cv-classification-q1",
          question:
            "What is the role of convolutional layers in a CNN image classifier?",
          options: [
            {
              id: "a",
              text: "They compress the image to save storage space",
            },
            {
              id: "b",
              text: "They slide filters across the image to detect patterns like edges, textures, and shapes",
            },
            {
              id: "c",
              text: "They add color to grayscale images",
            },
            {
              id: "d",
              text: "They split the image into separate files",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Convolutional layers use small learnable filters (kernels) that slide across the image. Each filter detects a specific pattern — early layers detect simple edges, while deeper layers detect complex features like eyes or wheels. This hierarchical feature detection is what makes CNNs so powerful for image understanding.",
        },
        {
          id: "cv-classification-q2",
          question:
            "Why do we normalize pixel values from 0-255 to 0-1 before training?",
          options: [
            { id: "a", text: "It makes the images look better" },
            {
              id: "b",
              text: "It reduces the file size of the images",
            },
            {
              id: "c",
              text: "It helps the neural network train faster and more stably by keeping values in a small range",
            },
            {
              id: "d",
              text: "It is required by law for image processing",
            },
          ],
          correctOptionId: "c",
          explanation:
            "Neural networks learn using gradient descent, which works best when input values are small and in a similar range. Values of 0-255 can cause very large gradients that make training unstable or slow. Normalizing to 0-1 keeps the math well-behaved and helps the model converge faster.",
        },
        {
          id: "cv-classification-q3",
          question:
            "What is the difference between image classification and multi-label classification?",
          options: [
            {
              id: "a",
              text: "There is no difference; they are the same thing",
            },
            {
              id: "b",
              text: "Image classification assigns ONE label per image; multi-label assigns MULTIPLE labels to the same image",
            },
            {
              id: "c",
              text: "Multi-label classification only works with text, not images",
            },
            {
              id: "d",
              text: "Image classification is more accurate than multi-label classification",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Standard image classification picks the single best label (e.g., 'cat'). Multi-label classification can assign several labels to one image (e.g., 'beach,' 'sunset,' 'people'). Google Photos uses multi-label classification because photos typically contain multiple things worth tagging.",
        },
      ],
    },
  },
  {
    slug: "object-detection",
    title: "Object Detection",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "Finding AND Locating Objects in Images",
        content: `Object detection goes beyond classification. While classification answers "What is in this image?", object detection answers "What objects are in this image AND where exactly are they?"

For each object found, a detector outputs:

- **Class label** — What the object is (car, person, traffic light)
- **Bounding box** — The rectangle coordinates (x, y, width, height) that tightly surrounds the object
- **Confidence score** — How sure the model is about the detection (e.g., 0.95 = 95% confident)

There are two main approaches to object detection:

**Two-stage detectors** (e.g., R-CNN family):
1. First, propose regions that might contain objects
2. Then, classify each proposed region
3. More accurate but slower

**Single-stage detectors** (e.g., YOLO, SSD):
1. Divide the image into a grid
2. Each grid cell predicts objects and their bounding boxes simultaneously
3. Faster but traditionally slightly less accurate (though modern YOLO versions are highly accurate)

**YOLO (You Only Look Once)** is the most popular object detector because of its speed. It processes the entire image in a single pass through the network:

1. The image is divided into an S x S grid (e.g., 13x13)
2. Each grid cell predicts B bounding boxes with confidence scores
3. Each grid cell also predicts class probabilities
4. Non-maximum suppression removes duplicate detections

YOLO can process 30-60+ frames per second, making it fast enough for real-time applications like self-driving cars and security cameras.`,
      },
      {
        type: "daily-example",
        title: "Self-Driving Cars Seeing Pedestrians",
        content: `When a self-driving car navigates a busy intersection, object detection is running continuously to keep everyone safe:

1. **Cameras capture the scene** — Multiple cameras around the car capture images 30-60 times per second.
2. **YOLO processes each frame** — In under 30 milliseconds, the detector identifies every object: pedestrians, other cars, cyclists, traffic lights, stop signs, lane markings.
3. **Bounding boxes localize everything** — The system does not just know "there is a pedestrian." It knows the pedestrian is at coordinates (450, 200) to (520, 400) in the image, which translates to "15 meters ahead, 2 meters to the left."
4. **Tracking across frames** — The system links detections across time. "Pedestrian #7 was at position X in frame 1, position Y in frame 2, so they are walking left at 3 mph."
5. **Decision making** — Based on detections: "Pedestrian is entering the crosswalk, reduce speed and prepare to stop."

The remarkable thing is that this entire pipeline — from raw pixels to safety decisions — happens in real time, dozens of times per second. A single missed detection could have serious consequences, which is why object detection models for autonomous vehicles undergo extremely rigorous testing with millions of test images.`,
      },
      {
        type: "diagram",
        title: "YOLO Detection Pipeline",
        content: "How YOLO processes an image in a single pass to detect all objects",
        metadata: {
          mermaidCode: `graph TD
    A["Input Image<br/>(416x416)"] --> B["CNN Backbone<br/>Extract features"]
    B --> C["Divide into<br/>13x13 Grid"]
    C --> D["Each Cell Predicts:<br/>- Bounding boxes<br/>- Confidence scores<br/>- Class probabilities"]
    D --> E["Raw Predictions<br/>(many overlapping boxes)"]
    E --> F["Non-Maximum<br/>Suppression<br/>Remove duplicates"]
    F --> G["Final Detections<br/>Car: 0.97 at (120,80)<br/>Person: 0.94 at (350,150)<br/>Dog: 0.88 at (200,300)"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fef2f2,stroke:#ef4444
    style C fill:#fefce8,stroke:#eab308
    style D fill:#fdf2f8,stroke:#ec4899
    style F fill:#f0fdf4,stroke:#22c55e
    style G fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "YOLO divides the image into a grid, predicts bounding boxes and classes per cell, then applies non-maximum suppression to produce clean final detections",
        },
      },
      {
        type: "code-example",
        title: "Object Detection with YOLO",
        content:
          "Let's use the Ultralytics YOLOv8 library to perform object detection on an image. This is one of the easiest ways to get started with real object detection.",
        metadata: {
          language: "python",
          code: "from ultralytics import YOLO\nimport cv2\nimport numpy as np\n\n# --- Step 1: Load a pre-trained YOLO model ---\n# YOLOv8n is the 'nano' version - fast and lightweight\nmodel = YOLO(\"yolov8n.pt\")  # Downloads automatically\n\n# --- Step 2: Run detection on an image ---\nresults = model(\"street_scene.jpg\")\n\n# --- Step 3: Parse the results ---\nfor result in results:\n    boxes = result.boxes  # Bounding box coordinates\n    for box in boxes:\n        # Get bounding box coordinates\n        x1, y1, x2, y2 = box.xyxy[0].tolist()\n\n        # Get confidence score\n        confidence = box.conf[0].item()\n\n        # Get class name\n        class_id = int(box.cls[0].item())\n        class_name = model.names[class_id]\n\n        print(f\"Detected: {class_name}\")\n        print(f\"  Confidence: {confidence:.2%}\")\n        print(f\"  Location: ({x1:.0f}, {y1:.0f}) to ({x2:.0f}, {y2:.0f})\")\n        print()\n\n# --- Step 4: Visualize detections ---\n# YOLO has built-in visualization\nresult_image = results[0].plot()  # Draws boxes on the image\ncv2.imwrite(\"detections.jpg\", result_image)\n\n# --- Step 5: Detection on video (real-time) ---\ncap = cv2.VideoCapture(\"traffic.mp4\")\nwhile cap.isOpened():\n    ret, frame = cap.read()\n    if not ret:\n        break\n\n    # Run detection on each frame\n    results = model(frame)\n    annotated = results[0].plot()\n\n    cv2.imshow(\"YOLO Detection\", annotated)\n    if cv2.waitKey(1) & 0xFF == ord(\"q\"):\n        break\n\ncap.release()\ncv2.destroyAllWindows()\nprint(\"Detection complete!\")",
          filename: "yolo_detection.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Detect Objects in a Street Scene",
        content: "Use a pre-trained YOLO model to detect and count objects in a street scene",
        metadata: {
          prompt:
            "Using YOLOv8, write a script that: (1) loads a pre-trained model, (2) runs detection on an image, (3) counts how many objects of each class were detected, (4) filters to show only detections with confidence above 0.5, and (5) prints a summary of detected objects sorted by count.",
          hints: [
            "Use collections.Counter to count class occurrences",
            "Access box.conf[0].item() for confidence and box.cls[0].item() for class ID",
            "model.names is a dictionary mapping class IDs to names",
            "Filter boxes with: if box.conf[0].item() > 0.5",
          ],
          sampleSolution: "from ultralytics import YOLO\nfrom collections import Counter\n\n# Load model and run detection\nmodel = YOLO(\"yolov8n.pt\")\nresults = model(\"street_scene.jpg\")\n\n# Count objects with confidence > 0.5\nobject_counts = Counter()\nhigh_conf_detections = []\n\nfor result in results:\n    for box in result.boxes:\n        confidence = box.conf[0].item()\n        if confidence > 0.5:\n            class_name = model.names[int(box.cls[0].item())]\n            object_counts[class_name] += 1\n            high_conf_detections.append((class_name, confidence))\n\n# Print summary sorted by count\nprint(\"=== Detection Summary ===\")\nprint(f\"Total objects found: {len(high_conf_detections)}\")\nprint(\"\\nObjects by count:\")\nfor obj, count in object_counts.most_common():\n    print(f\"  {obj}: {count}\")\n\nprint(\"\\nAll detections:\")\nfor name, conf in high_conf_detections:\n    print(f\"  {name}: {conf:.2%} confidence\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Object Detection at Tesla Autopilot",
        content: `**Tesla Autopilot** relies on object detection as a critical component of its self-driving system, processing data from 8 cameras simultaneously:

- **Multi-Camera Fusion** — Tesla's "HydraNet" architecture runs object detection on all 8 camera feeds at once, using a shared backbone network for efficiency. It detects vehicles, pedestrians, cyclists, traffic signs, lane lines, and road markings across all views simultaneously.
- **3D Object Detection** — Unlike basic 2D bounding boxes, Tesla's system predicts 3D bounding boxes, estimating each object's distance, size, and orientation in the real world from camera images alone (no LIDAR).
- **Temporal Tracking** — The system links detections across video frames to track objects over time. It predicts where each car and pedestrian will be in the next few seconds, enabling proactive rather than reactive driving.
- **Edge Cases** — Tesla has accumulated billions of miles of driving data to train their detectors on rare scenarios: a ball bouncing into the road (a child might follow), emergency vehicles with lights on, partially occluded pedestrians behind parked cars.
- **Over-the-Air Updates** — When the object detection model improves, Tesla pushes updates to the entire fleet wirelessly. Every Tesla on the road gets smarter simultaneously.

Tesla processes over 2,000 frames per second across all cameras, making real-time object detection one of the most demanding computer vision applications in production today. The stakes are life and death, demanding detection accuracy above 99.99%.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "cv-detection-q1",
          question:
            "What does an object detector output that an image classifier does not?",
          options: [
            { id: "a", text: "A class label for the image" },
            {
              id: "b",
              text: "Bounding box coordinates showing WHERE each object is located in the image",
            },
            { id: "c", text: "The color of the object" },
            { id: "d", text: "The file size of the image" },
          ],
          correctOptionId: "b",
          explanation:
            "Image classification only outputs a label (e.g., 'cat'). Object detection outputs both the label AND the bounding box coordinates (x, y, width, height) for every object found. This spatial information is critical for applications like self-driving cars that need to know WHERE things are.",
        },
        {
          id: "cv-detection-q2",
          question: "What does 'YOLO' stand for and why is it significant?",
          options: [
            {
              id: "a",
              text: "Your Organized Learning Output — it organizes detection results",
            },
            {
              id: "b",
              text: "You Only Look Once — it processes the entire image in a single pass, enabling real-time detection",
            },
            {
              id: "c",
              text: "Yielding Optimal Local Objects — it finds the best local detections",
            },
            {
              id: "d",
              text: "Yellow Object Location Operator — it specializes in finding yellow objects",
            },
          ],
          correctOptionId: "b",
          explanation:
            "YOLO stands for 'You Only Look Once.' Unlike two-stage detectors that first propose regions then classify them, YOLO processes the entire image in a single forward pass through the network. This makes it extremely fast (30-60+ FPS), enabling real-time applications like video surveillance and autonomous driving.",
        },
        {
          id: "cv-detection-q3",
          question: "What is the purpose of Non-Maximum Suppression (NMS)?",
          options: [
            {
              id: "a",
              text: "To increase the resolution of detected objects",
            },
            {
              id: "b",
              text: "To remove duplicate bounding boxes by keeping only the highest-confidence detection for each object",
            },
            {
              id: "c",
              text: "To add more bounding boxes for better coverage",
            },
            {
              id: "d",
              text: "To convert bounding boxes from 2D to 3D",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Object detectors often produce multiple overlapping bounding boxes for the same object. NMS compares overlapping boxes and keeps only the one with the highest confidence score, removing the duplicates. Without NMS, you might see 10 boxes around a single car instead of just one clean detection.",
        },
      ],
    },
  },
  {
    slug: "image-segmentation",
    title: "Image Segmentation",
    order: 4,
    sections: [
      {
        type: "explanation",
        title: "Pixel-Level Understanding of Images",
        content: `Image segmentation takes computer vision to its most detailed level. While classification labels the whole image and detection draws boxes around objects, segmentation classifies every single pixel — painting a complete map of what is where.

There are three main types of image segmentation:

**1. Semantic Segmentation**
- Labels every pixel with a class (sky, road, car, person)
- Does NOT distinguish between different instances of the same class
- Example: All cars are labeled "car" — you cannot tell how many individual cars there are
- Architecture: FCN, U-Net, DeepLab

**2. Instance Segmentation**
- Labels every pixel AND distinguishes between different objects of the same class
- Example: Car #1 is blue, Car #2 is green, Car #3 is red (different colors for different instances)
- Architecture: Mask R-CNN

**3. Panoptic Segmentation**
- Combines semantic and instance segmentation
- "Stuff" classes (sky, road, grass) get semantic labels
- "Thing" classes (cars, people, dogs) get instance labels
- The complete picture of the scene

**How does segmentation work?** The most popular architecture is the **encoder-decoder** design:

- **Encoder** — Compresses the image to understand WHAT is in the scene (like classification)
- **Decoder** — Expands the compressed representation back to full resolution, assigning a class to every pixel
- **Skip connections** — Connect encoder layers to decoder layers so fine details (edges, boundaries) are preserved during reconstruction

The result is a "segmentation mask" — an image where each pixel's color represents its class. This is the most information-rich output any vision model can produce.`,
      },
      {
        type: "daily-example",
        title: "Zoom Virtual Backgrounds",
        content: `Every time you use a virtual background on Zoom, Google Meet, or Microsoft Teams, image segmentation is running in real time on your device:

1. **Real-time segmentation** — The camera captures video at 30 frames per second. For EACH frame, a segmentation model classifies every pixel as either "person" or "background."
2. **Pixel-perfect masking** — The model creates a binary mask: white pixels where you are, black pixels where the background is. This mask must be incredibly precise — even around your hair, fingers, and the edges of your glasses.
3. **Background replacement** — The app replaces all "background" pixels with your chosen image (that beach in Bali) or blur effect, while keeping all "person" pixels from the original camera feed.
4. **Edge refinement** — Raw segmentation can be jagged at the boundaries. The app applies smoothing algorithms to blend the edges naturally so it does not look like a bad cutout.
5. **Running on YOUR device** — This segmentation runs locally on your laptop or phone (not in the cloud), typically using a lightweight model optimized for speed over accuracy. It needs to process each frame in under 33 milliseconds.

The challenges are significant: the model must handle varied lighting, different skin tones, moving hands, pets walking behind you, and the fact that hair is partially transparent. Modern segmentation models handle all of these cases remarkably well, which is why virtual backgrounds have become so seamless.`,
      },
      {
        type: "diagram",
        title: "Types of Image Segmentation",
        content: "Comparing semantic, instance, and panoptic segmentation approaches",
        metadata: {
          mermaidCode: `graph TD
    A["Input Image<br/>(Street scene with<br/>2 cars and 3 people)"] --> B["Semantic Segmentation"]
    A --> C["Instance Segmentation"]
    A --> D["Panoptic Segmentation"]
    B --> E["Every pixel labeled:<br/>- All cars = same color<br/>- All people = same color<br/>- Road = one color<br/>- Sky = one color"]
    C --> F["Every pixel labeled:<br/>- Car 1 = blue<br/>- Car 2 = green<br/>- Person 1 = red<br/>- Person 2 = yellow<br/>- Person 3 = purple"]
    D --> G["Combined:<br/>- Road, Sky = semantic<br/>- Car 1, Car 2 = instances<br/>- Person 1, 2, 3 = instances<br/>Most complete output"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fef2f2,stroke:#ef4444
    style C fill:#fefce8,stroke:#eab308
    style D fill:#f0fdf4,stroke:#22c55e
    style E fill:#fef2f2,stroke:#ef4444
    style F fill:#fefce8,stroke:#eab308
    style G fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Semantic segmentation groups pixels by class, instance segmentation identifies individual objects, and panoptic segmentation combines both for the most complete scene understanding",
        },
      },
      {
        type: "code-example",
        title: "Semantic Segmentation with a Pre-Trained Model",
        content:
          "Let's use a pre-trained DeepLabV3 model from PyTorch to perform semantic segmentation. This model can segment 21 different classes including people, cars, and animals.",
        metadata: {
          language: "python",
          code: "import torch\nimport torchvision.transforms as T\nfrom torchvision.models.segmentation import deeplabv3_resnet101\nfrom PIL import Image\nimport numpy as np\n\n# --- Step 1: Load pre-trained DeepLabV3 ---\nmodel = deeplabv3_resnet101(pretrained=True)\nmodel.eval()  # Set to evaluation mode\n\n# Class names for Pascal VOC dataset (21 classes)\nCLASSES = [\n    \"background\", \"aeroplane\", \"bicycle\", \"bird\", \"boat\",\n    \"bottle\", \"bus\", \"car\", \"cat\", \"chair\", \"cow\",\n    \"dining table\", \"dog\", \"horse\", \"motorbike\", \"person\",\n    \"potted plant\", \"sheep\", \"sofa\", \"train\", \"tv/monitor\"\n]\n\n# --- Step 2: Preprocess the image ---\nimg = Image.open(\"street_photo.jpg\")\n\ntransform = T.Compose([\n    T.Resize(520),\n    T.ToTensor(),\n    T.Normalize(\n        mean=[0.485, 0.456, 0.406],\n        std=[0.229, 0.224, 0.225]\n    )\n])\n\ninput_tensor = transform(img).unsqueeze(0)  # Add batch dimension\n\n# --- Step 3: Run segmentation ---\nwith torch.no_grad():  # No gradients needed for inference\n    output = model(input_tensor)[\"out\"]\n\n# Get the predicted class for each pixel\npredictions = output.argmax(1).squeeze().numpy()\n\nprint(f\"Segmentation mask shape: {predictions.shape}\")\nprint(f\"Unique classes found: {np.unique(predictions)}\")\n\n# --- Step 4: Analyze results ---\nfor class_id in np.unique(predictions):\n    pixel_count = np.sum(predictions == class_id)\n    total_pixels = predictions.size\n    percentage = (pixel_count / total_pixels) * 100\n    print(f\"  {CLASSES[class_id]}: {percentage:.1f}% of image\")\n\n# --- Step 5: Create a colored segmentation mask ---\n# Assign a unique color to each class\nnp.random.seed(42)\ncolors = np.random.randint(0, 255, size=(len(CLASSES), 3))\ncolors[0] = [0, 0, 0]  # Background = black\n\nseg_mask = colors[predictions]  # Map class IDs to colors\nseg_image = Image.fromarray(seg_mask.astype(np.uint8))\nseg_image.save(\"segmentation_result.png\")\nprint(\"\\nSegmentation mask saved to segmentation_result.png\")",
          filename: "semantic_segmentation.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Segment a Simple Image",
        content: "Apply image segmentation and analyze the pixel-level predictions",
        metadata: {
          prompt:
            "Using a pre-trained segmentation model (DeepLabV3 or similar), write a script that: (1) loads an image containing at least one person, (2) runs semantic segmentation, (3) creates a binary mask isolating just the person(s) from the background, (4) calculates what percentage of the image is occupied by people, and (5) saves both the binary mask and an overlay showing the person highlighted on the original image.",
          hints: [
            "The 'person' class in Pascal VOC is class ID 15",
            "Create a binary mask: person_mask = (predictions == 15)",
            "To overlay: blend the original image with a colored mask using np.where or PIL's Image.blend()",
            "Calculate percentage: np.sum(person_mask) / person_mask.size * 100",
          ],
          sampleSolution: "import torch\nimport torchvision.transforms as T\nfrom torchvision.models.segmentation import deeplabv3_resnet101\nfrom PIL import Image\nimport numpy as np\n\n# Load model\nmodel = deeplabv3_resnet101(pretrained=True)\nmodel.eval()\n\n# Load and preprocess image\nimg = Image.open(\"photo_with_person.jpg\")\ntransform = T.Compose([\n    T.Resize(520),\n    T.ToTensor(),\n    T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])\n])\ninput_tensor = transform(img).unsqueeze(0)\n\n# Run segmentation\nwith torch.no_grad():\n    output = model(input_tensor)[\"out\"]\npredictions = output.argmax(1).squeeze().numpy()\n\n# Create binary mask for person (class 15)\nperson_mask = (predictions == 15).astype(np.uint8)\n\n# Calculate percentage\nperson_percentage = np.sum(person_mask) / person_mask.size * 100\nprint(f\"Person occupies {person_percentage:.1f}% of the image\")\n\n# Save binary mask\nmask_image = Image.fromarray(person_mask * 255)\nmask_image = mask_image.resize(img.size)\nmask_image.save(\"person_mask.png\")\n\n# Create overlay\nimg_array = np.array(img)\nmask_resized = np.array(mask_image.convert(\"L\")) > 0\noverlay = img_array.copy()\noverlay[~mask_resized] = overlay[~mask_resized] // 3  # Darken background\nImage.fromarray(overlay).save(\"person_overlay.png\")\nprint(\"Saved person_mask.png and person_overlay.png\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Medical Image Segmentation for Tumor Detection",
        content: `**Medical imaging** is one of the most impactful applications of image segmentation, where pixel-level precision can literally save lives:

- **Tumor Boundary Detection** — Radiologists use AI segmentation to precisely outline tumor boundaries in MRI and CT scans. The U-Net architecture (originally designed for medical imaging) segments tumors with accuracy that matches or exceeds human experts. This precise boundary is critical for surgical planning — surgeons need to know exactly where healthy tissue ends and the tumor begins.
- **Organ Segmentation** — Before surgery, AI segments individual organs in 3D CT scans, creating a complete anatomical map. This helps surgeons plan their approach and avoid critical structures. A single CT scan can contain hundreds of 2D slices that the AI segments and reconstructs into a 3D model.
- **Retinal Disease Detection** — In ophthalmology, segmentation models identify and measure fluid buildup, lesions, and tissue layers in retinal OCT scans. This enables early detection of conditions like diabetic retinopathy and macular degeneration that could lead to blindness.
- **Cancer Cell Quantification** — Pathologists analyze tissue biopsies under microscopes. Segmentation models count and classify individual cancer cells in histopathology slides, quantifying cancer severity in minutes instead of hours.
- **Treatment Monitoring** — By segmenting tumors across scans taken weeks apart, AI precisely measures whether a tumor is shrinking in response to treatment, enabling faster adjustments to therapy.

Companies like PathAI, Tempus, and Viz.ai are deploying medical segmentation at scale. The FDA has approved over 500 AI/ML medical devices, many of which use image segmentation as their core technology. These tools do not replace doctors — they give doctors superhuman precision and speed.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "cv-segmentation-q1",
          question:
            "What is the key difference between semantic segmentation and instance segmentation?",
          options: [
            {
              id: "a",
              text: "Semantic segmentation is faster than instance segmentation",
            },
            {
              id: "b",
              text: "Semantic segmentation labels every pixel by class but does not distinguish between different objects of the same class; instance segmentation identifies each individual object separately",
            },
            {
              id: "c",
              text: "Instance segmentation only works on medical images",
            },
            {
              id: "d",
              text: "There is no difference; they produce the same output",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Semantic segmentation groups all pixels of the same class together (all 'car' pixels are the same). Instance segmentation goes further by identifying individual objects — 'car #1,' 'car #2,' 'car #3' — each with its own unique mask. Instance segmentation is needed when you need to count objects or track them individually.",
        },
        {
          id: "cv-segmentation-q2",
          question:
            "Why is the encoder-decoder architecture well-suited for segmentation?",
          options: [
            {
              id: "a",
              text: "Because it makes the model smaller and faster",
            },
            {
              id: "b",
              text: "The encoder understands WHAT is in the image by compressing features, and the decoder reconstructs WHERE each class is at full pixel resolution",
            },
            {
              id: "c",
              text: "It is the only architecture that can process images",
            },
            {
              id: "d",
              text: "Encoder-decoder is only used for text, not images",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Segmentation needs both global understanding (what objects exist) and local precision (exactly which pixels belong to each object). The encoder compresses the image to build a global understanding, while the decoder expands it back to full resolution for pixel-level predictions. Skip connections between the two preserve fine details like edges.",
        },
        {
          id: "cv-segmentation-q3",
          question:
            "How does Zoom's virtual background feature use image segmentation?",
          options: [
            {
              id: "a",
              text: "It uses object detection to draw a box around the person",
            },
            {
              id: "b",
              text: "It classifies every pixel in each video frame as either 'person' or 'background,' then replaces the background pixels with the virtual image",
            },
            {
              id: "c",
              text: "It requires a physical green screen to work",
            },
            {
              id: "d",
              text: "It simply overlays the background image on top of everything",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Zoom runs a real-time semantic segmentation model that classifies each pixel as 'person' or 'background' at 30 FPS. Person pixels are kept from the camera feed, while background pixels are replaced with the chosen virtual background. This pixel-level precision is why the effect works even around complex edges like hair.",
        },
      ],
    },
  },
];
