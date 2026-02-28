import type { Topic } from "@/types/module";

export const llmsTopics: Topic[] = [
  {
    slug: "gpt-architecture",
    title: "GPT Architecture & How LLMs Work",
    order: 1,
    sections: [
      {
        type: "explanation",
        title: "How Large Language Models Actually Work",
        content: `A Large Language Model (LLM) like GPT is, at its core, a **next-token prediction machine**. Given a sequence of words, it predicts the most likely next word. That's it. But this simple idea, scaled to billions of parameters and trillions of training examples, produces something that feels like intelligence.

Here's the key idea broken down:

**Next-Token Prediction:**
- Input: "The cat sat on the"
- Model predicts: "mat" (highest probability), "roof" (second), "floor" (third)
- The model doesn't "understand" cats or mats — it has learned statistical patterns from billions of text examples

**The Transformer Architecture (the "T" in GPT):**
- **Self-Attention** — The model looks at ALL previous words simultaneously to understand context. In "The bank of the river," attention helps the model know "bank" means riverbank, not a financial institution
- **Feed-Forward Layers** — Process the attention output to make predictions
- **Stacking Layers** — GPT-4 has ~120 layers, each refining the understanding

**What GPT stands for:**
- **G**enerative — It generates new text
- **P**re-trained — Trained on massive internet text before being fine-tuned
- **T**ransformer — Uses the Transformer architecture

The breakthrough insight: by training a model to predict the next word on the entire internet, it implicitly learns grammar, facts, reasoning, and even some common sense.`,
      },
      {
        type: "daily-example",
        title: "Autocomplete on Steroids",
        content: `You already use a tiny version of LLMs every day: **your phone's autocomplete**.

When you type "Let's meet at" your phone suggests "the", "noon", or "Starbucks". That's next-token prediction at a small scale.

Now imagine autocomplete that:
- Has read **the entire internet** (books, Wikipedia, code, conversations)
- Can remember **thousands of words** of context (not just the last few)
- Has **175 billion parameters** (GPT-3) to store patterns
- Can generate **entire paragraphs**, not just single words

That's what GPT is — autocomplete on steroids.

Here's the mind-bending part: GPT doesn't "know" anything in the way humans do. When you ask "What's the capital of France?" it doesn't look up a fact. It predicts that after the text "The capital of France is", the most statistically likely next token is "Paris" — because it saw that pattern thousands of times during training.

This is why LLMs can sometimes be confidently wrong (hallucinate) — they're predicting what text *looks right*, not what *is right*.`,
      },
      {
        type: "diagram",
        title: "GPT Architecture Overview",
        content: "The building blocks of a GPT-style language model",
        metadata: {
          mermaidCode: `graph TD
    A["📝 Input Text<br/>'The cat sat on the'"] --> B["Tokenizer<br/>Split into tokens"]
    B --> C["Token Embeddings<br/>Convert to vectors"]
    C --> D["Positional Encoding<br/>Add position info"]
    D --> E["Transformer Block 1"]
    E --> F["Transformer Block 2"]
    F --> G["... N Blocks"]
    G --> H["Output Layer<br/>Vocabulary probabilities"]
    H --> I["🎯 Predicted Token<br/>'mat' (0.65), 'roof' (0.12)"]
    E -.-> J["Self-Attention<br/>Which words matter?"]
    E -.-> K["Feed-Forward<br/>Process patterns"]
    style A fill:#eff6ff,stroke:#3b82f6
    style E fill:#fefce8,stroke:#eab308
    style H fill:#fdf2f8,stroke:#ec4899
    style I fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "GPT processes text through multiple transformer blocks, each with self-attention and feed-forward layers, to predict the next token",
        },
      },
      {
        type: "code-example",
        title: "Understanding LLMs Through the OpenAI API",
        content:
          "Let's explore how LLMs work conceptually by using the OpenAI API to see next-token prediction and temperature in action:",
        metadata: {
          language: "python",
          code: "# Conceptual code showing how LLMs work\n# (Requires: pip install openai)\n\n# === CONCEPT 1: Next-Token Prediction ===\n# The model predicts the most likely next word\nprompt = \"The capital of France is\"\n# LLM internally computes:\n# \"Paris\" -> probability 0.92\n# \"a\" -> probability 0.03\n# \"located\" -> probability 0.02\n# It picks the highest probability token!\n\n# === CONCEPT 2: Temperature Controls Randomness ===\n# Temperature = 0: Always picks the most likely token (deterministic)\n# Temperature = 1: Samples from the probability distribution (creative)\n# Temperature = 2: Very random, might produce nonsense\n\nimport openai  # pip install openai\n\ndef demonstrate_temperature(prompt, temperatures=[0, 0.5, 1.0]):\n    \"\"\"Show how temperature affects LLM output.\"\"\"\n    print(f\"Prompt: '{prompt}'\\n\")\n    for temp in temperatures:\n        # NOTE: In production, use your actual API key\n        response = openai.chat.completions.create(\n            model=\"gpt-3.5-turbo\",\n            messages=[{\"role\": \"user\", \"content\": prompt}],\n            temperature=temp,\n            max_tokens=50,\n        )\n        text = response.choices[0].message.content\n        print(f\"Temperature {temp}: {text}\")\n        print()\n\n# === CONCEPT 3: Tokens != Words ===\n# LLMs don't see words, they see TOKENS\n# \"Hello world\" -> [\"Hello\", \" world\"] (2 tokens)\n# \"unhappiness\" -> [\"un\", \"happiness\"] (2 tokens)\n# \"ChatGPT\" -> [\"Chat\", \"G\", \"PT\"] (3 tokens)\nimport tiktoken\n\ndef show_tokens(text):\n    \"\"\"Show how text is broken into tokens.\"\"\"\n    encoder = tiktoken.encoding_for_model(\"gpt-3.5-turbo\")\n    tokens = encoder.encode(text)\n    print(f\"Text: '{text}'\")\n    print(f\"Number of tokens: {len(tokens)}\")\n    print(f\"Tokens: {[encoder.decode([t]) for t in tokens]}\")\n\nshow_tokens(\"Hello, how are you?\")\nshow_tokens(\"Artificial Intelligence is amazing!\")\nshow_tokens(\"supercalifragilisticexpialidocious\")",
          filename: "llm_concepts.py",
        },
      },
      {
        type: "exercise",
        title: "Analyze Token Probabilities",
        content: "Understand how LLMs make predictions",
        metadata: {
          prompt:
            "Without running any API, simulate a simple next-token predictor: (1) Create a dictionary of word frequencies from a small corpus of sentences. (2) Given a word, predict the most likely next word based on frequency. (3) Generate a short sentence by repeatedly predicting the next word.",
          hints: [
            "Use a dictionary where keys are words and values are dictionaries of next-word counts",
            "For example, after processing 'the cat sat', store: {'the': {'cat': 1}, 'cat': {'sat': 1}}",
            "To predict, look up the current word and find the next word with the highest count",
            "To generate text, start with a seed word and keep predicting until you hit a stopping point",
          ],
          sampleSolution: "import random\nfrom collections import defaultdict\n\n# Step 1: Build a simple language model from a corpus\ncorpus = [\n    \"the cat sat on the mat\",\n    \"the dog sat on the rug\",\n    \"the cat chased the dog\",\n    \"the dog chased the cat\",\n    \"the cat sat on the rug\",\n]\n\n# Build bigram (word-pair) frequency table\nbigrams = defaultdict(lambda: defaultdict(int))\nfor sentence in corpus:\n    words = sentence.split()\n    for i in range(len(words) - 1):\n        bigrams[words[i]][words[i+1]] += 1\n\n# Show the learned patterns\nprint(\"Learned patterns:\")\nfor word, next_words in bigrams.items():\n    total = sum(next_words.values())\n    probs = {w: count/total for w, count in next_words.items()}\n    print(f\"  After '{word}': {dict(probs)}\")\n\n# Step 2: Predict most likely next word\ndef predict_next(word):\n    if word not in bigrams:\n        return None\n    next_words = bigrams[word]\n    return max(next_words, key=next_words.get)\n\nprint(f\"\\nAfter 'the' -> '{predict_next('the')}'\")\nprint(f\"After 'cat' -> '{predict_next('cat')}'\")\n\n# Step 3: Generate a sentence\ndef generate(seed, length=8):\n    result = [seed]\n    current = seed\n    for _ in range(length):\n        next_word = predict_next(current)\n        if next_word is None:\n            break\n        result.append(next_word)\n        current = next_word\n    return \" \".join(result)\n\nprint(f\"\\nGenerated: {generate('the')}\")\nprint(f\"Generated: {generate('cat')}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "GitHub Copilot: Your AI Pair Programmer",
        content: `**GitHub Copilot** is one of the most successful applications of LLM technology, used by millions of developers daily:

- **How it works** — Copilot is powered by OpenAI Codex, a GPT model fine-tuned on billions of lines of code from GitHub repositories
- **Next-token prediction for code** — When you type a function name and comment, Copilot predicts the most likely code that follows, just like GPT predicts the next word
- **Context window** — Copilot reads your current file, open tabs, and even your comments to understand what you're building

Real impact:

- **55% faster** task completion for developers using Copilot
- **46% of code** is now written by Copilot for developers who use it
- Supports **dozens of languages** — Python, JavaScript, TypeScript, Go, Ruby, and more
- Can generate entire functions, write tests, explain code, and fix bugs

The key insight: Copilot doesn't "understand" programming. It has seen so many code patterns during training that it can predict what code logically follows your prompt. It's autocomplete for code, powered by the same next-token prediction that runs ChatGPT.

This is why it sometimes writes plausible-looking but incorrect code — it predicts what *looks right* based on patterns, not what *is right* based on logic.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "llms-gpt-q1",
          question:
            "What is the fundamental operation that GPT performs?",
          options: [
            {
              id: "a",
              text: "Looking up answers in a database",
            },
            {
              id: "b",
              text: "Predicting the most likely next token given the previous tokens",
            },
            {
              id: "c",
              text: "Understanding the meaning of text like a human",
            },
            {
              id: "d",
              text: "Searching the internet for answers",
            },
          ],
          correctOptionId: "b",
          explanation:
            "GPT is fundamentally a next-token prediction model. Given a sequence of tokens, it predicts the probability distribution over what the next token should be. It doesn't search the internet or truly 'understand' — it generates text based on statistical patterns learned during training.",
        },
        {
          id: "llms-gpt-q2",
          question:
            "What does the 'temperature' parameter control in LLM generation?",
          options: [
            {
              id: "a",
              text: "How fast the model generates text",
            },
            {
              id: "b",
              text: "The randomness/creativity of the output — low temperature is more deterministic, high is more random",
            },
            {
              id: "c",
              text: "The physical temperature of the GPU",
            },
            {
              id: "d",
              text: "How many tokens to generate",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Temperature controls the randomness of token selection. At temperature 0, the model always picks the most likely token (deterministic). At higher temperatures, it's more likely to pick less probable tokens, leading to more creative but potentially less coherent output.",
        },
        {
          id: "llms-gpt-q3",
          question: "Why do LLMs sometimes 'hallucinate' (generate false information)?",
          options: [
            {
              id: "a",
              text: "They are deliberately lying",
            },
            {
              id: "b",
              text: "Their internet connection is bad",
            },
            {
              id: "c",
              text: "They predict what text looks statistically plausible, not what is factually true",
            },
            {
              id: "d",
              text: "They run out of memory",
            },
          ],
          correctOptionId: "c",
          explanation:
            "LLMs predict tokens based on statistical patterns from training data. They generate text that 'looks right' — but they have no mechanism to verify facts. If a plausible-sounding but incorrect answer has a high probability, the model will confidently output it. This is called hallucination.",
        },
      ],
    },
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "The Art and Science of Talking to AI",
        content: `Prompt engineering is the skill of **crafting inputs to get the best possible outputs** from an LLM. Think of it as learning to ask the right questions — because with AI, how you ask is just as important as what you ask.

Why does this matter? LLMs are incredibly capable but also incredibly literal. A vague prompt gets a vague answer. A precise, well-structured prompt gets a precise, useful answer.

**Key Prompt Engineering Techniques:**

1. **Be Specific** — Instead of "Write about dogs," say "Write a 200-word beginner's guide to training a Labrador puppy, including 3 practical tips"
2. **Provide Context** — "You are an experienced Python developer. Review this code for bugs..."
3. **Use Examples (Few-Shot)** — Show the model what you want:
   - "Convert to formal: 'hey wanna hang?' -> 'Would you like to spend some time together?'"
   - "Convert to formal: 'lol thats crazy' -> ?"
4. **Chain of Thought** — "Think step by step before answering"
5. **Set Output Format** — "Respond in JSON format with keys: name, age, city"
6. **Role Assignment** — "Act as a data scientist explaining to a non-technical CEO"

The best prompt engineers understand that **you're not programming the AI — you're communicating with it**. The clearer your communication, the better the results.`,
      },
      {
        type: "daily-example",
        title: "Asking a Librarian the Right Question",
        content: `Prompt engineering is exactly like asking a librarian for help. The quality of help you get depends entirely on how you ask.

**Bad prompt (vague question to librarian):**
- You: "Do you have any books?"
- Librarian: "...We have millions. Can you be more specific?"

**Better prompt (some context):**
- You: "I'm looking for a science fiction book."
- Librarian: "Here are our most popular sci-fi titles..."

**Great prompt (specific + context + constraints):**
- You: "I'm a college student who loved Dune and The Expanse. I want a sci-fi book published in the last 5 years, under 400 pages, that focuses on space exploration. What do you recommend?"
- Librarian: "Perfect! Here are three books that match exactly..."

The same principle applies to AI:
- **Bad:** "Tell me about Python" (too vague)
- **Better:** "Explain Python for data science" (some context)
- **Great:** "Explain 5 essential Python libraries for data science to a beginner, with one real-world example per library, formatted as a numbered list" (specific, audience-aware, formatted)

The key takeaway: the more context, constraints, and clarity you provide, the more useful the AI's response will be.`,
      },
      {
        type: "diagram",
        title: "Prompt to Response Pipeline",
        content: "How a prompt flows through the LLM to produce a response",
        metadata: {
          mermaidCode: `graph TD
    A["👤 User Prompt"] --> B["Prompt Engineering<br/>Techniques Applied"]
    B --> C["System Prompt<br/>(Role & Context)"]
    B --> D["Few-Shot Examples<br/>(Show desired format)"]
    B --> E["Instructions<br/>(Specific constraints)"]
    C --> F["📦 Combined Prompt"]
    D --> F
    E --> F
    F --> G["🤖 LLM Processing<br/>(Token-by-token generation)"]
    G --> H["Raw Output"]
    H --> I["Output Parsing<br/>(Extract structured data)"]
    I --> J["🎯 Final Response"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fefce8,stroke:#eab308
    style G fill:#fdf2f8,stroke:#ec4899
    style J fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "A well-engineered prompt combines system context, examples, and clear instructions before being sent to the LLM",
        },
      },
      {
        type: "code-example",
        title: "Prompt Templates and Techniques",
        content:
          "Here are practical prompt engineering patterns you can use with any LLM:",
        metadata: {
          language: "python",
          code: "# Prompt Engineering Techniques in Python\n# These patterns work with any LLM API\n\n# === TECHNIQUE 1: Role + Context + Task ===\nrole_prompt = (\n    \"You are an experienced data scientist at a Fortune 500 company. \"\n    \"Explain the following concept to a non-technical executive \"\n    \"in 3 bullet points, using business analogies.\\n\\n\"\n    \"Concept: Overfitting in machine learning\"\n)\nprint(\"=== Role Prompt ===\")\nprint(role_prompt)\n\n# === TECHNIQUE 2: Few-Shot Learning (Show by example) ===\nfew_shot_prompt = (\n    \"Convert informal text to formal business language.\\n\\n\"\n    \"Informal: hey can we push the meeting to tmrw?\\n\"\n    \"Formal: Could we please reschedule the meeting to tomorrow?\\n\\n\"\n    \"Informal: the numbers look kinda bad this quarter lol\\n\"\n    \"Formal: The quarterly figures indicate underperformance.\\n\\n\"\n    \"Informal: gonna need more ppl on this project asap\\n\"\n    \"Formal:\"\n)\nprint(\"\\n=== Few-Shot Prompt ===\")\nprint(few_shot_prompt)\n\n# === TECHNIQUE 3: Chain of Thought ===\ncot_prompt = (\n    \"A store sells apples for $2 each. A customer buys 3 apples \"\n    \"and pays with a $10 bill. How much change do they get?\\n\\n\"\n    \"Think through this step by step:\\n\"\n    \"Step 1: Calculate the total cost\\n\"\n    \"Step 2: Calculate the change\\n\"\n    \"Step 3: State the final answer\"\n)\nprint(\"\\n=== Chain of Thought Prompt ===\")\nprint(cot_prompt)\n\n# === TECHNIQUE 4: Output Format Control ===\nformat_prompt = (\n    \"Extract the following information from the text below \"\n    \"and return it as JSON.\\n\\n\"\n    \"Text: John Smith is a 35-year-old software engineer \"\n    \"living in San Francisco who works at Google.\\n\\n\"\n    \"Return JSON with keys: name, age, occupation, city, company\"\n)\nprint(\"\\n=== Format Control Prompt ===\")\nprint(format_prompt)\n\n# === TECHNIQUE 5: Building a Reusable Prompt Template ===\ndef create_analysis_prompt(topic, audience, length):\n    \"\"\"Build a structured prompt for any analysis task.\"\"\"\n    prompt = (\n        \"You are an expert analyst. \"\n        \"Write a clear, engaging explanation of the following topic.\\n\\n\"\n        \"Topic: \" + topic + \"\\n\"\n        \"Target Audience: \" + audience + \"\\n\"\n        \"Length: \" + length + \"\\n\\n\"\n        \"Requirements:\\n\"\n        \"- Use at least one real-world analogy\\n\"\n        \"- Include one concrete example\\n\"\n        \"- End with a key takeaway\"\n    )\n    return prompt\n\nresult = create_analysis_prompt(\n    topic=\"Neural Networks\",\n    audience=\"High school students\",\n    length=\"200 words\"\n)\nprint(\"\\n=== Template Result ===\")\nprint(result)",
          filename: "prompt_engineering.py",
        },
      },
      {
        type: "exercise",
        title: "Write Effective Prompts",
        content: "Practice crafting prompts that get better results",
        metadata: {
          prompt:
            "Write three versions of a prompt asking an LLM to explain 'gradient descent' in machine learning: (1) a BAD prompt that would give a vague or overly technical response, (2) a GOOD prompt with specific context, and (3) an EXCELLENT prompt using role assignment, examples, and output format. Then write a reusable Python function that generates structured prompts given a topic, audience, and format.",
          hints: [
            "A bad prompt is vague: 'explain gradient descent'",
            "A good prompt adds context: who the audience is and what level of detail",
            "An excellent prompt uses role, audience, format, examples, and constraints",
            "The Python function should accept parameters and return a well-structured prompt string",
          ],
          sampleSolution: "# Three versions of the same prompt\n\n# BAD: Vague, no context\nbad_prompt = \"explain gradient descent\"\n\n# GOOD: Adds audience and specificity\ngood_prompt = (\n    \"Explain gradient descent in machine learning \"\n    \"to someone who understands basic math but has \"\n    \"never studied ML. Use a simple analogy.\"\n)\n\n# EXCELLENT: Role + audience + format + constraints\nexcellent_prompt = (\n    \"You are a patient ML instructor teaching a beginner.\\n\\n\"\n    \"Explain gradient descent using this structure:\\n\"\n    \"1. A real-life analogy (like walking downhill in fog)\\n\"\n    \"2. The actual ML concept in 2-3 sentences\\n\"\n    \"3. A simple numerical example\\n\"\n    \"4. Why it matters (one sentence)\\n\\n\"\n    \"Rules:\\n\"\n    \"- No jargon without explanation\\n\"\n    \"- Keep it under 200 words\\n\"\n    \"- Use markdown formatting\"\n)\n\n# Reusable prompt generator\ndef generate_prompt(topic, audience, output_format, constraints=None):\n    prompt = (\n        \"You are an expert educator.\\n\\n\"\n        \"Topic: \" + topic + \"\\n\"\n        \"Audience: \" + audience + \"\\n\"\n        \"Format: \" + output_format + \"\\n\"\n    )\n    if constraints:\n        prompt += \"\\nConstraints:\\n\"\n        for c in constraints:\n            prompt += \"- \" + c + \"\\n\"\n    return prompt\n\n# Example usage\nresult = generate_prompt(\n    topic=\"Gradient Descent\",\n    audience=\"High school math students\",\n    output_format=\"3 bullet points with an analogy\",\n    constraints=[\"No calculus\", \"Under 150 words\", \"Include a diagram description\"]\n)\nprint(result)",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Customer Service Chatbots: Prompt Engineering at Scale",
        content: `Major companies use **prompt engineering** to power customer service chatbots that handle millions of conversations:

**How it works in production:**

- **System Prompt** — A carefully crafted prompt defines the chatbot's personality, knowledge boundaries, and behavior rules
- **Few-Shot Examples** — Real customer conversations are included as examples so the LLM knows the expected format
- **Guardrails** — Prompts include strict rules: "Never share personal data," "Always suggest speaking to a human for billing disputes"
- **Dynamic Context** — Customer details (order history, account status) are injected into the prompt in real time

**Real-world examples:**

- **Klarna** — Their AI assistant handles 2/3 of customer chats, equivalent to 700 full-time agents, saving $40 million per year
- **Intercom** — Uses prompt engineering to create "Fin," an AI agent that resolves 50% of support queries instantly
- **Bank of America** — "Erica" handles 1.5 billion interactions, using carefully engineered prompts to stay within regulatory guidelines

**The prompt engineering challenge at scale:**
A single word change in a system prompt can affect millions of conversations. Companies employ dedicated prompt engineers who A/B test different prompts, measuring response quality, customer satisfaction, and resolution rates.

This is why prompt engineering is one of the most in-demand AI skills today — it's the interface between human intent and AI capability.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "llms-prompt-q1",
          question:
            "What is 'few-shot prompting'?",
          options: [
            {
              id: "a",
              text: "Using very short prompts",
            },
            {
              id: "b",
              text: "Providing a few examples of the desired input-output format in the prompt",
            },
            {
              id: "c",
              text: "Only sending a few requests to the API",
            },
            {
              id: "d",
              text: "Training the model on a few data points",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Few-shot prompting means including a few examples of the desired behavior directly in the prompt. For example, showing 2-3 examples of informal-to-formal text conversion helps the model understand exactly what format and style you want, without any retraining.",
        },
        {
          id: "llms-prompt-q2",
          question:
            "Why does 'Chain of Thought' prompting improve LLM performance on reasoning tasks?",
          options: [
            { id: "a", text: "It makes the model think faster" },
            {
              id: "b",
              text: "It forces the model to generate intermediate steps, reducing errors in final answers",
            },
            {
              id: "c",
              text: "It uses less tokens and is cheaper",
            },
            {
              id: "d",
              text: "It connects the model to a calculator",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Chain of Thought (CoT) prompting asks the model to 'think step by step.' This works because LLMs generate text sequentially — when they produce intermediate reasoning steps, each step conditions the next. Breaking a complex problem into steps makes each individual prediction easier and more accurate.",
        },
        {
          id: "llms-prompt-q3",
          question:
            "Which is the most effective prompt for extracting structured data?",
          options: [
            {
              id: "a",
              text: "Give me info about this text",
            },
            {
              id: "b",
              text: "Extract name, age, and city from the following text. Return as JSON with keys: name, age, city.",
            },
            {
              id: "c",
              text: "Read this text carefully",
            },
            {
              id: "d",
              text: "What does this text say?",
            },
          ],
          correctOptionId: "b",
          explanation:
            "The best prompts for data extraction are specific about what to extract AND what format to return. Specifying 'JSON with keys: name, age, city' tells the model exactly what structure you need, making the output predictable and easy to parse in your code.",
        },
      ],
    },
  },
  {
    slug: "fine-tuning",
    title: "Fine-Tuning LLMs",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "What is Fine-Tuning?",
        content: `Fine-tuning is the process of **taking a pre-trained LLM and training it further on a specific dataset** to make it better at a particular task. Think of it as specialization — turning a generalist into an expert.

**The medical school analogy:**
- **Pre-training** = Medical school (broad knowledge of all medicine)
- **Fine-tuning** = Residency (specializing in cardiology, neurology, etc.)
- The model doesn't forget its general knowledge — it builds on top of it

**Why fine-tune instead of just prompting?**

| Approach | Best For | Limitation |
|----------|----------|------------|
| Prompting | Quick tasks, general queries | Limited by prompt length, inconsistent |
| Fine-tuning | Specialized domains, consistent style, proprietary knowledge | Requires training data and compute |

**Types of fine-tuning:**

1. **Full Fine-Tuning** — Update ALL model parameters. Expensive but thorough
2. **LoRA (Low-Rank Adaptation)** — Only update a small set of additional parameters. Much cheaper, nearly as effective
3. **QLoRA** — LoRA on a quantized (compressed) model. Train a 70B model on a single GPU!
4. **Instruction Tuning** — Fine-tune on instruction-following examples to make the model better at following directions

**When to fine-tune:**
- You need consistent output in a specific format or style
- You're working in a specialized domain (legal, medical, financial)
- You have proprietary data that the base model hasn't seen
- Prompt engineering alone isn't getting reliable enough results`,
      },
      {
        type: "daily-example",
        title: "From General Doctor to Brain Surgeon",
        content: `Imagine you need brain surgery. Would you want:

**Option A:** A general doctor who has read every medical textbook (like a base LLM)
**Option B:** A neurosurgeon who did general medical training AND then spent years specializing in brain surgery (like a fine-tuned LLM)

Obviously Option B! That's exactly what fine-tuning does.

**The learning journey:**

1. **Medical School (Pre-training):** The doctor studies everything — cardiology, dermatology, neurology, pediatrics. They have broad knowledge but aren't an expert in anything specific.

2. **Residency (Fine-tuning):** They pick a specialty. For 3-5 years, they focus intensely on brain surgery. They learn the specific terminology, techniques, and edge cases.

3. **Practice (Deployment):** The neurosurgeon still remembers general medicine (they won't forget how the heart works), but now they're exceptional at brain surgery.

**In AI terms:**
- GPT-4 is like the medical school graduate — knows a lot about everything
- A fine-tuned GPT-4 for legal contracts is like a corporate lawyer — it speaks the language, knows the format, and catches edge cases that a generalist would miss
- The fine-tuned model is still capable of general tasks, but it excels at its specialty`,
      },
      {
        type: "diagram",
        title: "The Fine-Tuning Pipeline",
        content: "How a base model is fine-tuned for a specific task",
        metadata: {
          mermaidCode: `graph TD
    A["🌐 Base LLM<br/>(GPT, LLaMA, Mistral)"] --> B["Prepare Training Data<br/>(Task-specific examples)"]
    B --> C["Choose Fine-Tuning Method"]
    C --> D["Full Fine-Tuning<br/>Update all parameters"]
    C --> E["LoRA / QLoRA<br/>Update small adapters"]
    D --> F["Training Loop<br/>(Forward + Backward Pass)"]
    E --> F
    F --> G["Evaluate on<br/>Validation Set"]
    G --> H{Good Enough?}
    H -->|No| I["Adjust Hyperparameters<br/>or Add More Data"]
    I --> F
    H -->|Yes| J["🎯 Fine-Tuned Model<br/>(Domain Expert)"]
    style A fill:#eff6ff,stroke:#3b82f6
    style C fill:#fefce8,stroke:#eab308
    style F fill:#fdf2f8,stroke:#ec4899
    style J fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Fine-tuning takes a pre-trained base model and trains it further on domain-specific data to create a specialized expert",
        },
      },
      {
        type: "code-example",
        title: "LoRA Fine-Tuning Concept",
        content:
          "Here's a conceptual overview of how LoRA fine-tuning works, showing the key ideas behind adapting a large model efficiently:",
        metadata: {
          language: "python",
          code: "# LoRA Fine-Tuning: Conceptual Overview\n# LoRA = Low-Rank Adaptation\n# Instead of updating ALL parameters, we add small trainable matrices\n\nimport numpy as np\n\n# === THE CORE IDEA OF LoRA ===\n\n# Imagine a weight matrix in a large model (simplified)\n# Original: 1000 x 1000 = 1,000,000 parameters\noriginal_weights = np.random.randn(1000, 1000)\nprint(f\"Original model parameters: {original_weights.size:,}\")\n\n# Full fine-tuning: update all 1M parameters (expensive!)\n# LoRA: add two small matrices that approximate the change\nrank = 8  # LoRA rank (typically 4-64)\nlora_A = np.random.randn(1000, rank)   # 1000 x 8 = 8,000 params\nlora_B = np.random.randn(rank, 1000)   # 8 x 1000 = 8,000 params\n\nprint(f\"LoRA parameters: {lora_A.size + lora_B.size:,}\")\nprint(f\"Reduction: {original_weights.size / (lora_A.size + lora_B.size):.0f}x fewer parameters!\")\n\n# During fine-tuning, only lora_A and lora_B are trained\n# The effective weight becomes:\n# new_weights = original_weights + (lora_A @ lora_B)\nnew_weights = original_weights + (lora_A @ lora_B)\nprint(f\"\\nOriginal weights are FROZEN (not updated)\")\nprint(f\"Only LoRA matrices are trained\")\nprint(f\"This saves massive amounts of GPU memory!\")\n\n# === PRACTICAL EXAMPLE: Fine-tuning setup with Hugging Face ===\n# (Conceptual - shows the key configuration)\n\nfine_tuning_config = {\n    \"base_model\": \"meta-llama/Llama-2-7b\",\n    \"method\": \"LoRA\",\n    \"lora_rank\": 16,\n    \"lora_alpha\": 32,\n    \"target_modules\": [\"q_proj\", \"v_proj\"],  # Which layers to adapt\n    \"learning_rate\": 2e-4,\n    \"num_epochs\": 3,\n    \"batch_size\": 4,\n}\n\nprint(\"\\n=== Fine-Tuning Configuration ===\")\nfor key, value in fine_tuning_config.items():\n    print(f\"  {key}: {value}\")\n\n# === TRAINING DATA FORMAT ===\n# Fine-tuning data is typically instruction-response pairs\ntraining_examples = [\n    {\n        \"instruction\": \"Summarize this legal clause in plain English\",\n        \"input\": \"The indemnifying party shall hold harmless...\",\n        \"output\": \"If something goes wrong, the responsible party pays for damages...\",\n    },\n    {\n        \"instruction\": \"Identify risks in this contract\",\n        \"input\": \"The vendor reserves the right to modify pricing...\",\n        \"output\": \"Risk: The vendor can change prices without your agreement...\",\n    },\n]\n\nprint(\"\\n=== Training Data Format ===\")\nfor i, ex in enumerate(training_examples):\n    print(f\"\\nExample {i+1}:\")\n    print(f\"  Instruction: {ex['instruction']}\")\n    print(f\"  Input: {ex['input'][:50]}...\")\n    print(f\"  Output: {ex['output'][:50]}...\")",
          filename: "lora_fine_tuning.py",
        },
      },
      {
        type: "exercise",
        title: "Design a Fine-Tuning Strategy",
        content: "Plan a fine-tuning approach for a real-world scenario",
        metadata: {
          prompt:
            "You're building a customer support chatbot for an e-commerce company. Design a fine-tuning strategy: (1) What base model would you choose and why? (2) What training data would you need (give 5 example instruction-response pairs)? (3) Would you use full fine-tuning or LoRA, and why? (4) How would you evaluate the fine-tuned model? Write Python code that structures your training data and evaluation plan.",
          hints: [
            "Consider an open-source base model like LLaMA 2 or Mistral for cost efficiency",
            "Training data should cover common customer queries: order status, returns, product questions",
            "LoRA is usually preferred for cost and speed — full fine-tuning is rarely needed",
            "Evaluation should include automated metrics (accuracy on test set) and human evaluation (quality ratings)",
          ],
          sampleSolution: "# Fine-Tuning Strategy for E-Commerce Customer Support Bot\n\n# Step 1: Base model selection\nstrategy = {\n    \"base_model\": \"mistralai/Mistral-7B-Instruct-v0.2\",\n    \"reason\": \"Strong instruction-following, open-source, runs on single GPU\",\n    \"method\": \"LoRA\",\n    \"method_reason\": \"80% cheaper than full fine-tuning, nearly same quality\",\n}\n\n# Step 2: Training data (instruction-response pairs)\ntraining_data = [\n    {\n        \"instruction\": \"Customer asks about order status\",\n        \"input\": \"Where is my order #12345?\",\n        \"output\": \"Let me look up order #12345 for you. I can see it was shipped on Monday and is currently in transit. Expected delivery is Thursday.\",\n    },\n    {\n        \"instruction\": \"Customer wants to return an item\",\n        \"input\": \"I want to return the shoes I bought last week.\",\n        \"output\": \"I can help with that return. Our policy allows returns within 30 days. I will email you a prepaid return label. Once we receive the item, your refund will process in 3-5 business days.\",\n    },\n    {\n        \"instruction\": \"Customer has a product question\",\n        \"input\": \"Does this jacket come in size XL?\",\n        \"output\": \"Yes, the jacket is available in sizes S through XXL. The XL is currently in stock in black and navy. Would you like me to help you place an order?\",\n    },\n    {\n        \"instruction\": \"Customer reports a damaged item\",\n        \"input\": \"My package arrived and the item is broken.\",\n        \"output\": \"I am sorry about the damaged item. I will send a replacement right away at no charge. You do not need to return the damaged one. The new item should arrive in 2-3 business days.\",\n    },\n    {\n        \"instruction\": \"Customer asks about a promotion\",\n        \"input\": \"Is there a discount code for first-time buyers?\",\n        \"output\": \"Welcome! Yes, new customers get 15% off with code WELCOME15 at checkout. This applies to your entire first order with no minimum purchase.\",\n    },\n]\n\n# Step 3: Evaluation plan\nevaluation = {\n    \"test_set_size\": 200,\n    \"metrics\": [\"accuracy\", \"response_relevance\", \"tone_consistency\"],\n    \"human_eval\": \"Rate 50 responses on helpfulness (1-5 scale)\",\n    \"baseline\": \"Compare against base model with prompt engineering\",\n}\n\nprint(\"=== Fine-Tuning Strategy ===\")\nfor k, v in strategy.items():\n    print(f\"  {k}: {v}\")\nprint(f\"\\nTraining examples: {len(training_data)}\")\nprint(f\"Evaluation: {evaluation['metrics']}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "BloombergGPT: A Financial LLM",
        content: `**Bloomberg** built **BloombergGPT**, a 50-billion parameter LLM specifically trained for the financial domain — demonstrating the power of domain-specific fine-tuning at scale.

**The approach:**
- Started with general language data (like standard LLM training)
- Added a massive **financial corpus**: 40+ years of Bloomberg financial data, news, filings, reports, and market data
- The result: a model that understands financial language, regulations, and market concepts far better than general-purpose LLMs

**What BloombergGPT can do that GPT-4 struggles with:**
- Parse complex SEC filings and extract key financial metrics
- Understand financial jargon ("the stock is trading at 15x forward earnings" means something very specific)
- Generate financial analysis with proper terminology and formatting
- Classify financial sentiment with higher accuracy (is a news article bullish or bearish?)

**Key results:**
- **Outperformed GPT-3 by 20-30%** on financial NLP tasks
- **Maintained strong general performance** — it didn't forget how to answer non-financial questions
- **Faster than prompting** — no need for long financial context in every prompt

**The lesson for the industry:**
Bloomberg proved that fine-tuning on domain data creates models that significantly outperform general LLMs for specialized tasks. This has inspired similar efforts in healthcare (Med-PaLM), law (Harvey AI), and science (Galactica).

Fine-tuning is how companies create their competitive moat — their proprietary data becomes the model's superpower.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "llms-finetune-q1",
          question:
            "What is the main advantage of LoRA over full fine-tuning?",
          options: [
            {
              id: "a",
              text: "LoRA always produces better results",
            },
            {
              id: "b",
              text: "LoRA trains only a small number of additional parameters, making it much cheaper and faster while achieving similar quality",
            },
            {
              id: "c",
              text: "LoRA doesn't require any training data",
            },
            {
              id: "d",
              text: "LoRA works only with GPT models",
            },
          ],
          correctOptionId: "b",
          explanation:
            "LoRA (Low-Rank Adaptation) adds small trainable matrices to the frozen base model, reducing the number of trainable parameters by 100x or more. This means you can fine-tune a 7B parameter model on a single consumer GPU instead of needing expensive multi-GPU setups.",
        },
        {
          id: "llms-finetune-q2",
          question:
            "When should you fine-tune instead of just using prompt engineering?",
          options: [
            { id: "a", text: "Always — fine-tuning is always better" },
            {
              id: "b",
              text: "When you need consistent, domain-specific behavior that prompt engineering alone can't reliably achieve",
            },
            {
              id: "c",
              text: "Only when you have millions of training examples",
            },
            {
              id: "d",
              text: "Never — prompt engineering is always sufficient",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Fine-tuning is worth the effort when you need reliable, consistent output in a specific domain or format that prompt engineering struggles to achieve consistently. If prompting works well enough, there's no need to fine-tune — it's about finding the right trade-off between effort and result quality.",
        },
        {
          id: "llms-finetune-q3",
          question:
            "What happens to a model's general knowledge when you fine-tune it?",
          options: [
            {
              id: "a",
              text: "It completely forgets everything it learned during pre-training",
            },
            {
              id: "b",
              text: "It retains general knowledge while gaining specialized expertise, though some catastrophic forgetting can occur if not done carefully",
            },
            {
              id: "c",
              text: "General knowledge is permanently locked and cannot change",
            },
            {
              id: "d",
              text: "It doubles its general knowledge",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Fine-tuning builds on top of pre-trained knowledge — like a doctor specializing while still remembering general medicine. However, aggressive fine-tuning can cause 'catastrophic forgetting' where the model loses some general abilities. Techniques like LoRA help prevent this by keeping original weights frozen.",
        },
      ],
    },
  },
  {
    slug: "rag",
    title: "RAG — Retrieval Augmented Generation",
    order: 4,
    sections: [
      {
        type: "explanation",
        title: "What is RAG (Retrieval Augmented Generation)?",
        content: `RAG is a technique that gives LLMs access to **external knowledge** at query time, so they don't have to rely solely on what they memorized during training. Think of it as giving the AI an open book during an exam.

**The problem RAG solves:**
- LLMs have a **knowledge cutoff** — they don't know about events after their training date
- LLMs can **hallucinate** — confidently state incorrect facts
- LLMs don't know about **your private data** — company documents, internal wikis, personal files

**How RAG works (3 steps):**

1. **Retrieve** — When a user asks a question, search a knowledge base (documents, databases, APIs) for relevant information
2. **Augment** — Add the retrieved information to the prompt as context
3. **Generate** — The LLM generates an answer based on both the question AND the retrieved context

**Why RAG instead of fine-tuning?**

| RAG | Fine-tuning |
|-----|-------------|
| No training needed | Requires training compute |
| Data can be updated instantly | Need to retrain for new data |
| Source citations are easy | Hard to trace where info came from |
| Works with any LLM | Model-specific |

RAG is often the **first approach to try** when you want an LLM to work with custom knowledge. It's simpler, cheaper, and more transparent than fine-tuning.`,
      },
      {
        type: "daily-example",
        title: "Open-Book Exam vs Closed-Book Exam",
        content: `The difference between a regular LLM and a RAG-powered LLM is like the difference between a **closed-book exam** and an **open-book exam**.

**Closed-Book (Regular LLM):**
- The student (LLM) must answer from memory alone
- If they didn't study a topic well, they might guess (hallucinate)
- Their knowledge is frozen from when they last studied (training cutoff)
- They can't check if their answer is correct

**Open-Book (RAG-Powered LLM):**
- The student can look up information in their textbook (knowledge base) during the exam
- They find the relevant page, read it, and write an informed answer
- The information is always up-to-date (the textbook can be updated)
- They can cite exactly where they found the answer (source attribution)

**Real-world example:**
You ask ChatGPT: "What were our company's Q3 revenue numbers?"
- **Without RAG:** "I don't have access to your company's data" (or worse, it makes something up)
- **With RAG:** The system searches your company's financial reports, finds the Q3 report, feeds it to the LLM, and responds: "According to the Q3 financial report, revenue was $12.5M, up 15% from Q2" (with a link to the source document)

That's the power of RAG — it turns an AI with general knowledge into an AI that can work with YOUR specific data.`,
      },
      {
        type: "diagram",
        title: "The RAG Pipeline",
        content: "How retrieval, augmentation, and generation work together",
        metadata: {
          mermaidCode: `graph TD
    A["📄 Documents"] --> B["Chunking<br/>Split into passages"]
    B --> C["Embedding Model<br/>Convert to vectors"]
    C --> D["Vector Database<br/>(Pinecone, Chroma, etc.)"]
    E["👤 User Question"] --> F["Embed Question<br/>Convert to vector"]
    F --> G["Similarity Search<br/>Find relevant chunks"]
    D --> G
    G --> H["Top K Relevant<br/>Passages Retrieved"]
    H --> I["Augmented Prompt<br/>Question + Context"]
    E --> I
    I --> J["🤖 LLM Generation"]
    J --> K["🎯 Grounded Answer<br/>with Sources"]
    style A fill:#eff6ff,stroke:#3b82f6
    style D fill:#fefce8,stroke:#eab308
    style G fill:#fdf2f8,stroke:#ec4899
    style K fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "RAG retrieves relevant documents, augments the prompt with context, and generates answers grounded in real data",
        },
      },
      {
        type: "code-example",
        title: "Simple RAG System with Embeddings",
        content:
          "Let's build a minimal RAG system that answers questions from a knowledge base using embeddings and similarity search:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# === STEP 1: Create a Knowledge Base ===\n# In production, this would be thousands of documents\nknowledge_base = [\n    \"Python was created by Guido van Rossum and first released in 1991. It emphasizes code readability with significant whitespace.\",\n    \"Machine learning is a subset of AI where models learn patterns from data. Common algorithms include linear regression, decision trees, and neural networks.\",\n    \"Neural networks are inspired by biological brains. They consist of layers of interconnected nodes that process information through weighted connections.\",\n    \"Transfer learning allows a model trained on one task to be adapted for a different task. This saves training time and requires less data.\",\n    \"GPT stands for Generative Pre-trained Transformer. It uses self-attention mechanisms to process text and predict the next token.\",\n    \"RAG combines retrieval systems with language models. It searches a knowledge base and provides relevant context to the LLM for answer generation.\",\n    \"Vector databases store data as high-dimensional vectors. They enable fast similarity search, which is essential for RAG systems.\",\n    \"Fine-tuning adapts a pre-trained model to a specific domain by training it on domain-specific data. LoRA is a popular efficient fine-tuning method.\",\n]\n\n# === STEP 2: Create Embeddings (using TF-IDF as simple embeddings) ===\n# In production, use OpenAI embeddings or sentence-transformers\nvectorizer = TfidfVectorizer(stop_words=\"english\")\ndoc_embeddings = vectorizer.fit_transform(knowledge_base)\nprint(f\"Knowledge base: {len(knowledge_base)} documents\")\nprint(f\"Embedding dimensions: {doc_embeddings.shape[1]}\")\n\n# === STEP 3: Retrieval Function ===\ndef retrieve(query, top_k=2):\n    \"\"\"Find the most relevant documents for a query.\"\"\"\n    query_embedding = vectorizer.transform([query])\n    similarities = cosine_similarity(query_embedding, doc_embeddings)[0]\n    top_indices = similarities.argsort()[-top_k:][::-1]\n    results = []\n    for idx in top_indices:\n        results.append({\n            \"text\": knowledge_base[idx],\n            \"score\": similarities[idx],\n        })\n    return results\n\n# === STEP 4: Augment Prompt with Retrieved Context ===\ndef build_rag_prompt(question, retrieved_docs):\n    \"\"\"Build a prompt that includes retrieved context.\"\"\"\n    context = \"\\n\".join([f\"- {doc['text']}\" for doc in retrieved_docs])\n    prompt = (\n        \"Answer the question based on the context below. \"\n        \"If the context doesn't contain the answer, say so.\\n\\n\"\n        \"Context:\\n\" + context + \"\\n\\n\"\n        \"Question: \" + question + \"\\n\\n\"\n        \"Answer:\"\n    )\n    return prompt\n\n# === STEP 5: Full RAG Pipeline ===\ndef rag_query(question):\n    \"\"\"Complete RAG pipeline: retrieve, augment, display.\"\"\"\n    print(f\"\\nQuestion: {question}\")\n    print(\"-\" * 50)\n    # Retrieve\n    docs = retrieve(question, top_k=2)\n    print(\"Retrieved documents:\")\n    for i, doc in enumerate(docs):\n        print(f\"  [{i+1}] (score: {doc['score']:.3f}) {doc['text'][:80]}...\")\n    # Augment\n    prompt = build_rag_prompt(question, docs)\n    print(f\"\\nAugmented prompt preview:\")\n    print(prompt[:200] + \"...\")\n    # In production, you would send this prompt to an LLM:\n    # response = openai.chat.completions.create(messages=[{\"role\": \"user\", \"content\": prompt}])\n    print(\"\\n(In production, this prompt would be sent to an LLM for generation)\")\n\n# Test it!\nrag_query(\"What is GPT and how does it work?\")\nrag_query(\"How does RAG use vector databases?\")\nrag_query(\"What is transfer learning?\")",
          filename: "simple_rag.py",
        },
      },
      {
        type: "exercise",
        title: "Build a Simple Q&A System Design",
        content: "Design and implement a basic RAG-style Q&A system",
        metadata: {
          prompt:
            "Design a RAG-based Q&A system for a company's internal documentation. (1) Create a mock knowledge base with at least 6 documents about a fictional company's policies (vacation, remote work, expenses, etc.). (2) Implement the retrieval step using TF-IDF embeddings. (3) Build the prompt augmentation step. (4) Write a function that takes a question and returns the augmented prompt ready to send to an LLM. Test with 3 different questions.",
          hints: [
            "Create realistic company policy documents as your knowledge base",
            "Use TfidfVectorizer and cosine_similarity for the retrieval step",
            "The augmented prompt should include: system instruction, retrieved context, and the user question",
            "Test with questions that would match different documents in your knowledge base",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# Knowledge base: company policies\npolicies = [\n    \"Vacation Policy: Employees get 20 days of paid vacation per year. Unused days carry over up to 5 days. Vacation requests must be submitted 2 weeks in advance.\",\n    \"Remote Work Policy: Employees may work remotely up to 3 days per week. A stable internet connection is required. Core hours are 10am-3pm in your local timezone.\",\n    \"Expense Policy: Business expenses over $50 require manager approval. Submit receipts within 30 days. Travel meals are capped at $75 per day.\",\n    \"Parental Leave: New parents receive 16 weeks of paid leave. This applies to all parents regardless of gender. Leave can be taken within the first year.\",\n    \"Learning Budget: Each employee has $2000 per year for professional development. This covers courses, conferences, and books. Unused budget does not carry over.\",\n    \"Equipment Policy: New employees receive a laptop and monitor. Equipment refresh every 3 years. Report damaged equipment to IT within 24 hours.\",\n]\n\n# Build retrieval system\nvectorizer = TfidfVectorizer(stop_words=\"english\")\nembeddings = vectorizer.fit_transform(policies)\n\ndef retrieve(query, top_k=2):\n    query_vec = vectorizer.transform([query])\n    scores = cosine_similarity(query_vec, embeddings)[0]\n    top_idx = scores.argsort()[-top_k:][::-1]\n    return [(policies[i], scores[i]) for i in top_idx]\n\ndef build_prompt(question):\n    docs = retrieve(question)\n    context = \"\\n\".join([f\"- {doc}\" for doc, score in docs])\n    prompt = (\n        \"You are an HR assistant. Answer based on company policy.\\n\\n\"\n        \"Relevant policies:\\n\" + context + \"\\n\\n\"\n        \"Employee question: \" + question + \"\\n\\n\"\n        \"Answer:\"\n    )\n    return prompt, docs\n\n# Test with 3 questions\nquestions = [\n    \"How many vacation days do I get?\",\n    \"Can I work from home on Fridays?\",\n    \"How much can I spend on a conference?\",\n]\n\nfor q in questions:\n    prompt, docs = build_prompt(q)\n    print(f\"Q: {q}\")\n    for doc, score in docs:\n        print(f\"  Retrieved (score {score:.2f}): {doc[:60]}...\")\n    print()",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Perplexity AI: Search Reimagined with RAG",
        content: `**Perplexity AI** is one of the most prominent real-world applications of RAG, fundamentally reimagining how search works:

**How Perplexity uses RAG:**

1. **You ask a question** — "What are the latest developments in quantum computing?"
2. **Real-time retrieval** — Perplexity searches the live internet, academic papers, and news sources
3. **Source selection** — It picks the most relevant and authoritative sources
4. **RAG generation** — An LLM synthesizes information from multiple sources into a coherent, cited answer
5. **Source attribution** — Every claim links back to its source, so you can verify

**Why RAG is essential for Perplexity:**
- **Always up-to-date** — Unlike ChatGPT with a knowledge cutoff, Perplexity retrieves live information
- **Verifiable** — Every answer includes numbered citations you can click to check
- **Reduced hallucination** — The LLM is grounded in retrieved facts, not just memory
- **Comprehensive** — Combines information from dozens of sources in seconds

**The technical stack:**
- Custom web crawler and search index for retrieval
- Embedding models for semantic search (beyond keyword matching)
- Large language models for synthesis and generation
- Re-ranking models to ensure the most relevant sources are used

**Impact:**
- Processes millions of queries daily
- Used by researchers, journalists, and professionals who need accurate, sourced answers
- Valued at over $9 billion, proving that RAG-based products have massive market potential

Perplexity demonstrates that RAG isn't just a technique — it's a product paradigm. The combination of real-time retrieval with LLM generation creates something more useful than either search engines or chatbots alone.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "llms-rag-q1",
          question: "What does RAG stand for and what problem does it solve?",
          options: [
            {
              id: "a",
              text: "Random Answer Generation — it generates random responses",
            },
            {
              id: "b",
              text: "Retrieval Augmented Generation — it gives LLMs access to external knowledge to reduce hallucination and provide up-to-date answers",
            },
            {
              id: "c",
              text: "Rapid Automated Grading — it grades student work",
            },
            {
              id: "d",
              text: "Recursive Algorithm Generator — it writes algorithms",
            },
          ],
          correctOptionId: "b",
          explanation:
            "RAG (Retrieval Augmented Generation) solves the problem of LLMs being limited to their training data. By retrieving relevant documents at query time and including them in the prompt, the LLM can generate answers grounded in factual, up-to-date information rather than relying solely on memorized patterns.",
        },
        {
          id: "llms-rag-q2",
          question: "What is the role of a vector database in a RAG system?",
          options: [
            {
              id: "a",
              text: "It stores the LLM's model weights",
            },
            {
              id: "b",
              text: "It stores document embeddings and enables fast similarity search to find relevant passages",
            },
            {
              id: "c",
              text: "It generates the final response",
            },
            {
              id: "d",
              text: "It handles user authentication",
            },
          ],
          correctOptionId: "b",
          explanation:
            "In RAG, documents are converted into numerical vectors (embeddings) and stored in a vector database. When a user asks a question, the question is also embedded, and the vector database quickly finds the most similar document vectors — these are the relevant passages that get included in the LLM's prompt.",
        },
        {
          id: "llms-rag-q3",
          question:
            "When should you choose RAG over fine-tuning?",
          options: [
            {
              id: "a",
              text: "When your data changes frequently and you need source citations",
            },
            {
              id: "b",
              text: "When you need the model to learn a completely new language",
            },
            {
              id: "c",
              text: "When you want the fastest possible response time",
            },
            {
              id: "d",
              text: "When you have unlimited training budget",
            },
          ],
          correctOptionId: "a",
          explanation:
            "RAG is ideal when your knowledge base changes frequently (no retraining needed), when you need verifiable source citations, and when you want a simpler, cheaper setup than fine-tuning. Fine-tuning is better when you need the model to deeply learn a specific style, format, or domain behavior.",
        },
      ],
    },
  },
];
