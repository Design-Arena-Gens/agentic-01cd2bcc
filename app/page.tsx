'use client'

import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface Subject {
  name: string
  icon: string
  color: string
}

const subjects: Subject[] = [
  { name: 'Mathematics', icon: '🔢', color: 'bg-blue-500' },
  { name: 'Science', icon: '🔬', color: 'bg-green-500' },
  { name: 'History', icon: '📜', color: 'bg-yellow-500' },
  { name: 'Literature', icon: '📚', color: 'bg-purple-500' },
  { name: 'Computer Science', icon: '💻', color: 'bg-indigo-500' },
  { name: 'Philosophy', icon: '🤔', color: 'bg-pink-500' },
  { name: 'Economics', icon: '💰', color: 'bg-orange-500' },
  { name: 'Psychology', icon: '🧠', color: 'bg-red-500' },
]

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm EduBot, your personalized education assistant. I'm here to provide thoughtful, humanized explanations for higher-level learning across all subjects. Whether you're studying mathematics, science, literature, history, or any other field, I'll help you understand complex concepts with clear, engaging explanations.\n\nWhat would you like to learn about today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = async (userMessage: string, subject: string | null): Promise<string> => {
    const contextPrefix = subject ? `[Subject: ${subject}] ` : ''

    const educationalResponses: Record<string, (question: string) => string> = {
      'mathematics': (q: string) => {
        if (q.toLowerCase().includes('calculus') || q.toLowerCase().includes('derivative')) {
          return `## Understanding Calculus\n\nCalculus is fundamentally about **change** and **accumulation**. Think of it as the mathematics of motion and growth.\n\n### Derivatives: The Rate of Change\n\nImagine you're driving a car. Your speedometer shows your speed at any given moment - that's essentially what a derivative tells us. If your position is described by a function $s(t)$, the derivative $s'(t)$ or $\\frac{ds}{dt}$ gives us the instantaneous rate of change - your velocity.\n\n**Key concept**: The derivative measures how sensitive a function is to small changes in its input.\n\n**Formula**: $f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$\n\n### Real-World Applications\n\n1. **Physics**: Velocity is the derivative of position; acceleration is the derivative of velocity\n2. **Economics**: Marginal cost is the derivative of the total cost function\n3. **Biology**: Population growth rates\n4. **Engineering**: Optimization problems\n\n### Integration: Accumulation\n\nWhile derivatives break things down, integrals build them up. If you know your speed at every moment during a trip, integration helps you find the total distance traveled.\n\nWould you like to explore a specific calculus concept in more depth?`
        } else if (q.toLowerCase().includes('algebra') || q.toLowerCase().includes('equation')) {
          return `## Algebraic Thinking\n\nAlgebra is the language of patterns and relationships. It's not just about finding 'x' - it's about understanding how quantities relate to each other.\n\n### The Power of Variables\n\nVariables are placeholders that let us express general truths. When we write $a^2 + b^2 = c^2$, we're not just describing one triangle - we're describing **every** right triangle that has ever existed or will exist.\n\n### Solving Equations: A Detective Story\n\nThink of solving equations as detective work:\n\n1. **Identify what you know**: The given information\n2. **Determine what you're looking for**: The unknown variable\n3. **Use logical operations**: Each step must maintain equality\n4. **Verify your solution**: Does it satisfy the original equation?\n\n### Example: Quadratic Equations\n\nConsider $x^2 - 5x + 6 = 0$\n\n**Method 1: Factoring**\n- $(x-2)(x-3) = 0$\n- Solutions: $x = 2$ or $x = 3$\n\n**Method 2: Quadratic Formula**\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nThe discriminant $(b^2 - 4ac)$ tells us about the nature of solutions:\n- Positive → Two real solutions\n- Zero → One real solution\n- Negative → Two complex solutions\n\nWhat specific algebraic concept would you like to explore?`
        } else if (q.toLowerCase().includes('probability') || q.toLowerCase().includes('statistics')) {
          return `## Probability and Statistics: Understanding Uncertainty\n\nIn a world full of uncertainty, probability and statistics give us tools to make informed decisions and understand patterns in data.\n\n### Probability: Measuring Uncertainty\n\nProbability quantifies how likely something is to happen, expressed as a number between 0 (impossible) and 1 (certain).\n\n**Key Principles:**\n\n1. **Classical Probability**: $P(E) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$\n\n2. **Complementary Events**: $P(\\text{not } A) = 1 - P(A)$\n\n3. **Independent Events**: $P(A \\text{ and } B) = P(A) \\times P(B)$\n\n### Statistics: Finding Meaning in Data\n\n**Descriptive Statistics** help us summarize data:\n- **Mean** (average): The center of gravity of your data\n- **Median**: The middle value, less affected by outliers\n- **Standard Deviation** ($\\sigma$): Measures spread - how much data varies from the mean\n\n**Inferential Statistics** help us draw conclusions:\n- Make predictions about populations from samples\n- Test hypotheses\n- Quantify confidence in our conclusions\n\n### Real-World Application\n\nImagine a medical test:\n- **Sensitivity**: How good is it at detecting disease when present?\n- **Specificity**: How good is it at ruling out disease when absent?\n- **Bayes' Theorem** helps us understand the probability you actually have the disease given a positive test, considering the disease's prevalence.\n\nWhat aspect of probability or statistics interests you most?`
        }
        return `## Mathematical Thinking\n\nMathematics is more than just numbers and formulas - it's a way of thinking logically and solving problems systematically.\n\n### Core Mathematical Skills:\n\n1. **Pattern Recognition**: Identifying relationships and sequences\n2. **Logical Reasoning**: Building arguments step by step\n3. **Abstract Thinking**: Working with concepts beyond concrete examples\n4. **Problem Solving**: Breaking complex problems into manageable parts\n\n### Approach to Learning Mathematics:\n\n- **Understand, don't memorize**: Focus on why formulas work, not just what they are\n- **Practice actively**: Work through problems, make mistakes, learn from them\n- **Connect concepts**: Mathematics is interconnected - new ideas build on old ones\n- **Visualize**: Use graphs, diagrams, and geometric interpretations\n\n**Remember**: Every mathematician struggles sometimes. The key is persistence and curiosity.\n\nWhat specific mathematical topic would you like to explore? I can provide detailed explanations on:\n- Algebra and equations\n- Geometry and trigonometry\n- Calculus (derivatives and integrals)\n- Statistics and probability\n- Linear algebra\n- Number theory\n- And much more!`
      },
      'science': (q: string) => {
        if (q.toLowerCase().includes('physics') || q.toLowerCase().includes('force') || q.toLowerCase().includes('energy')) {
          return `## Understanding Physics: The Science of How Things Work\n\nPhysics seeks to understand the fundamental laws governing our universe, from the smallest particles to the largest galaxies.\n\n### Newton's Laws: The Foundation\n\n**First Law (Inertia)**: Objects maintain their state of motion unless acted upon by a force. This explains why you lurch forward when a car suddenly brakes - your body wants to keep moving!\n\n**Second Law**: $F = ma$ (Force equals mass times acceleration)\n- This tells us that force is what changes motion\n- Heavier objects require more force to accelerate\n- This is why pushing a car is harder than pushing a bicycle\n\n**Third Law**: For every action, there's an equal and opposite reaction\n- When you walk, you push backward on the ground, and the ground pushes you forward\n- Rockets work by expelling gas downward, which pushes the rocket upward\n\n### Energy: The Currency of the Universe\n\nEnergy cannot be created or destroyed, only transformed. This is the **Law of Conservation of Energy**.\n\n**Forms of Energy:**\n- **Kinetic**: Energy of motion ($KE = \\frac{1}{2}mv^2$)\n- **Potential**: Stored energy (gravitational, elastic, chemical)\n- **Thermal**: Heat energy from molecular motion\n- **Electromagnetic**: Light, radio waves, X-rays\n\n**Example**: A roller coaster\n- At the top: High potential energy, low kinetic energy\n- At the bottom: Low potential energy, high kinetic energy\n- Total energy remains constant (ignoring friction)\n\n### Waves and Light\n\nLight behaves as both a wave and a particle (wave-particle duality):\n- **Wave properties**: Interference, diffraction, wavelength\n- **Particle properties**: Photoelectric effect, quantized energy\n\nThis duality is one of the most fascinating aspects of quantum mechanics.\n\nWhat physics topic would you like to explore further?`
        } else if (q.toLowerCase().includes('chemistry') || q.toLowerCase().includes('atom') || q.toLowerCase().includes('molecule')) {
          return `## Chemistry: The Central Science\n\nChemistry bridges physics and biology, explaining how matter transforms and interacts at the molecular level.\n\n### Atomic Structure: Building Blocks of Matter\n\n**The Atom:**\n- **Nucleus**: Protons (positive) and neutrons (neutral)\n- **Electron Cloud**: Electrons (negative) occupy orbitals around the nucleus\n- **Atomic Number**: Number of protons defines the element\n- **Mass Number**: Protons + neutrons\n\n### Chemical Bonding: Why Atoms Stick Together\n\n**Ionic Bonds**: Transfer of electrons\n- Example: NaCl (table salt)\n- Sodium gives an electron to chlorine\n- Results in electrostatic attraction between ions\n\n**Covalent Bonds**: Sharing of electrons\n- Example: H₂O (water)\n- Oxygen shares electrons with two hydrogen atoms\n- Creates strong molecular bonds\n\n**Hydrogen Bonds**: Weak attractions between molecules\n- Responsible for water's unique properties\n- Crucial for DNA structure and protein folding\n\n### Chemical Reactions: Transformation of Matter\n\nChemical equations represent transformations:\n\n$$2H_2 + O_2 \\rightarrow 2H_2O$$\n\n**Key Concepts:**\n1. **Conservation of Mass**: Atoms aren't created or destroyed\n2. **Energy Changes**: Reactions release (exothermic) or absorb (endothermic) energy\n3. **Reaction Rates**: Affected by temperature, concentration, catalysts\n\n### The Periodic Table: Nature's Organization\n\nThe periodic table isn't just a reference - it's a map of chemical behavior:\n- **Groups** (columns): Similar chemical properties\n- **Periods** (rows): Increasing atomic number\n- **Trends**: Electronegativity, atomic radius, ionization energy\n\n### Organic Chemistry: Carbon's Special Role\n\nCarbon's ability to form four bonds makes it the foundation of life:\n- Chains and rings of carbon atoms\n- Functional groups determine properties\n- The basis of all biological molecules\n\nWhat area of chemistry would you like to dive deeper into?`
        } else if (q.toLowerCase().includes('biology') || q.toLowerCase().includes('cell') || q.toLowerCase().includes('evolution')) {
          return `## Biology: The Science of Life\n\nBiology studies living organisms and their interactions with each other and their environment.\n\n### Cell Theory: Life's Foundation\n\n**Three Fundamental Principles:**\n1. All living things are made of cells\n2. Cells are the basic unit of life\n3. All cells come from pre-existing cells\n\n**Cell Types:**\n- **Prokaryotic**: Simple, no nucleus (bacteria, archaea)\n- **Eukaryotic**: Complex, with nucleus and organelles (animals, plants, fungi)\n\n### DNA: The Blueprint of Life\n\nDNA (deoxyribonucleic acid) stores genetic information:\n\n**Structure**: Double helix with complementary base pairs\n- Adenine (A) pairs with Thymine (T)\n- Guanine (G) pairs with Cytosine (C)\n\n**Central Dogma**: DNA → RNA → Protein\n1. **Transcription**: DNA copied to RNA\n2. **Translation**: RNA used to build proteins\n3. **Proteins**: Do the actual work in cells\n\n### Evolution: Life's Grand Pattern\n\n**Natural Selection** (Darwin's key insight):\n1. Variation exists in populations\n2. Some variations are heritable\n3. Resources are limited (competition)\n4. Individuals with advantageous traits survive and reproduce more\n5. Over time, populations change\n\n**Evidence for Evolution:**\n- Fossil record showing gradual changes\n- Comparative anatomy (homologous structures)\n- Molecular biology (DNA similarities)\n- Observable evolution (bacteria, insects)\n\n### Ecology: Interconnections\n\nOrganisms don't exist in isolation:\n\n**Levels of Organization:**\n- Individual → Population → Community → Ecosystem → Biosphere\n\n**Energy Flow:**\n- Producers (plants) capture solar energy\n- Consumers eat other organisms\n- Decomposers recycle nutrients\n- Energy flows one way; matter cycles\n\n### Human Biology\n\n**Major Systems:**\n- Nervous: Control and coordination\n- Circulatory: Transport of materials\n- Respiratory: Gas exchange\n- Digestive: Break down food\n- Immune: Defense against pathogens\n\nEach system works independently but also coordinates with others for homeostasis (maintaining stable internal conditions).\n\nWhat biological topic interests you most?`
        }
        return `## Scientific Thinking\n\nScience is a systematic way of learning about the natural world through observation, experimentation, and reasoning.\n\n### The Scientific Method:\n\n1. **Observation**: Notice something interesting\n2. **Question**: Ask why or how it happens\n3. **Hypothesis**: Propose a testable explanation\n4. **Experiment**: Design tests to evaluate the hypothesis\n5. **Analysis**: Examine the data\n6. **Conclusion**: Accept, reject, or modify the hypothesis\n\n### Key Scientific Principles:\n\n- **Falsifiability**: Scientific claims must be testable and potentially disprovable\n- **Reproducibility**: Results should be replicable by others\n- **Parsimony**: Simpler explanations are preferred (Occam's Razor)\n- **Peer Review**: Scientific claims are scrutinized by experts\n\n### Major Branches:\n\n**Physics**: Matter, energy, and their interactions\n**Chemistry**: Composition and properties of matter\n**Biology**: Living organisms and life processes\n**Earth Science**: Our planet and its systems\n**Astronomy**: Universe beyond Earth\n\nWhat specific science topic would you like to explore? I can provide detailed explanations on physics, chemistry, biology, earth science, and more!`
      },
      'history': (q: string) => {
        return `## Understanding History: Learning from the Past\n\nHistory isn't just memorizing dates and names - it's about understanding how human societies have evolved, why events occurred, and what we can learn from the past.\n\n### Why Study History?\n\n1. **Context for the Present**: Current events have deep historical roots\n2. **Critical Thinking**: Evaluate sources, analyze causes and effects\n3. **Cultural Understanding**: Appreciate diverse perspectives and experiences\n4. **Avoid Past Mistakes**: Learn from historical failures and successes\n\n### Historical Thinking Skills:\n\n**Causation**: Understanding why events happened\n- Immediate causes vs. long-term causes\n- Multiple factors working together\n- Intended and unintended consequences\n\n**Continuity and Change**: What stayed the same? What changed?\n- Revolutions vs. gradual evolution\n- Patterns that repeat across time and place\n\n**Perspective**: Whose story is being told?\n- History is written by people with biases\n- Multiple perspectives on the same event\n- Voices that have been marginalized or forgotten\n\n### Major Historical Periods:\n\n**Ancient Civilizations** (3000 BCE - 500 CE)\n- Mesopotamia, Egypt, Greece, Rome, China, India\n- Development of writing, government, philosophy\n\n**Medieval Period** (500 - 1500 CE)\n- Feudalism, rise of religions, trade networks\n- Islamic Golden Age, Byzantine Empire\n\n**Early Modern** (1500 - 1800)\n- Renaissance, Reformation, Scientific Revolution\n- Age of Exploration, colonialism\n- Enlightenment ideas\n\n**Modern Era** (1800 - Present)\n- Industrial Revolution\n- World Wars and global conflicts\n- Decolonization and globalization\n- Digital revolution\n\n### Analyzing Historical Sources:\n\n**Primary Sources**: Created during the time period\n- Letters, diaries, photographs, official documents\n- Direct evidence but may contain bias\n\n**Secondary Sources**: Created after the fact\n- History books, documentaries, analyses\n- Provide interpretation and context\n\n### Key Historical Questions:\n\n- What happened? (Events)\n- When did it happen? (Chronology)\n- Where did it happen? (Geography)\n- Who was involved? (Historical actors)\n- Why did it happen? (Causation)\n- What were the consequences? (Impact)\n- How do we know? (Sources and evidence)\n\nWhat historical period or topic would you like to explore? I can discuss:\n- Ancient civilizations\n- Medieval history\n- Renaissance and Reformation\n- Age of Revolutions\n- World Wars\n- Modern global history\n- Specific regions or countries`
      },
      'literature': (q: string) => {
        return `## Understanding Literature: The Art of Language\n\nLiterature uses language artistically to explore the human experience, challenge our thinking, and evoke emotions.\n\n### Why Study Literature?\n\n1. **Empathy**: Experience life through others' perspectives\n2. **Critical Thinking**: Analyze complex ideas and ambiguity\n3. **Cultural Understanding**: Access different times, places, and worldviews\n4. **Self-Discovery**: Reflect on your own beliefs and experiences\n5. **Aesthetic Appreciation**: Enjoy beautiful, creative use of language\n\n### Literary Elements:\n\n**Plot**: The sequence of events\n- Exposition → Rising Action → Climax → Falling Action → Resolution\n- Not always linear (flashbacks, multiple timelines)\n\n**Character**: The people (or personified beings) in the story\n- Protagonist: Main character\n- Antagonist: Opposing force\n- Round vs. flat characters\n- Dynamic (changing) vs. static characters\n\n**Setting**: Time and place\n- Physical environment\n- Social/cultural context\n- Historical period\n- Can be symbolic or thematic\n\n**Theme**: Central ideas or meanings\n- Universal human experiences\n- Social commentary\n- Philosophical questions\n- Multiple themes in complex works\n\n**Point of View**: Who's telling the story?\n- First person (I): Intimate but limited\n- Third person limited: One character's perspective\n- Third person omniscient: All-knowing narrator\n- Second person (You): Rare, creates immediacy\n\n### Literary Devices:\n\n**Figurative Language:**\n- **Metaphor**: Implicit comparison ("Life is a journey")\n- **Simile**: Explicit comparison ("Like a rolling stone")\n- **Personification**: Human qualities to non-human things\n- **Symbolism**: Objects representing abstract ideas\n\n**Sound and Structure:**\n- **Alliteration**: Repeated consonant sounds\n- **Rhythm and Meter**: Pattern of stressed syllables\n- **Rhyme**: Similar ending sounds\n- **Enjambment**: Line breaks mid-phrase\n\n### Major Literary Genres:\n\n**Fiction:**\n- Novel: Extended prose narrative\n- Short Story: Brief, focused narrative\n- Science Fiction: Explores technology and future\n- Fantasy: Magical or imaginary elements\n\n**Poetry:**\n- Lyric: Personal emotions and thoughts\n- Narrative: Tells a story\n- Epic: Long, heroic narrative\n- Free Verse: No regular rhyme or meter\n\n**Drama:**\n- Tragedy: Serious, often ending in catastrophe\n- Comedy: Light, often ending happily\n- Historical: Based on real events\n\n**Non-Fiction:**\n- Essay: Short prose on a specific topic\n- Memoir: Personal life narrative\n- Biography: Life story of another person\n\n### Close Reading Strategies:\n\n1. **Read actively**: Annotate, question, make connections\n2. **Analyze language**: Why these specific words?\n3. **Identify patterns**: Repeated images, phrases, ideas\n4. **Consider context**: Historical, biographical, cultural\n5. **Interpret meaning**: What is the author trying to convey?\n6. **Support with evidence**: Quote and cite the text\n\n### Critical Approaches:\n\n- **Formalist**: Focus on the text itself\n- **Historical**: Consider historical context\n- **Biographical**: Relate to author's life\n- **Psychological**: Analyze characters' minds\n- **Feminist**: Examine gender and power\n- **Marxist**: Explore class and economics\n- **Postcolonial**: Address colonialism and its aftermath\n\nWhat literary work or concept would you like to explore? I can discuss:\n- Specific works of literature\n- Poetry analysis\n- Literary movements and periods\n- Writing techniques\n- Thematic analysis`
      },
      'computer science': (q: string) => {
        if (q.toLowerCase().includes('algorithm') || q.toLowerCase().includes('data structure')) {
          return `## Algorithms and Data Structures: The Foundation of Programming\n\nAlgorithms and data structures are the core of computer science - they determine how efficiently we can solve problems.\n\n### What is an Algorithm?\n\nAn algorithm is a step-by-step procedure for solving a problem. Think of it as a recipe:\n- **Input**: Ingredients (data)\n- **Process**: Instructions (steps)\n- **Output**: Finished dish (result)\n\n### Algorithm Analysis: Big O Notation\n\nWe measure efficiency using Big O notation, which describes how performance scales with input size:\n\n- **O(1)**: Constant time - always the same speed\n  - Example: Accessing array element by index\n\n- **O(log n)**: Logarithmic - very efficient\n  - Example: Binary search in sorted array\n\n- **O(n)**: Linear - grows proportionally\n  - Example: Finding max element in unsorted array\n\n- **O(n log n)**: Efficient for complex operations\n  - Example: Merge sort, quicksort\n\n- **O(n²)**: Quadratic - gets slow quickly\n  - Example: Bubble sort, naive pattern matching\n\n- **O(2ⁿ)**: Exponential - only practical for small inputs\n  - Example: Generating all subsets\n\n### Essential Data Structures:\n\n**Array**: Contiguous memory, fixed size\n- Access: O(1)\n- Search: O(n)\n- Insert/Delete: O(n)\n- **Use when**: You need fast index-based access\n\n**Linked List**: Nodes connected by pointers\n- Access: O(n)\n- Insert at head: O(1)\n- Delete: O(n)\n- **Use when**: Frequent insertions/deletions\n\n**Stack**: Last-In-First-Out (LIFO)\n- Push/Pop: O(1)\n- **Use when**: Undo functionality, parsing expressions, DFS\n\n**Queue**: First-In-First-Out (FIFO)\n- Enqueue/Dequeue: O(1)\n- **Use when**: Task scheduling, BFS\n\n**Hash Table**: Key-value pairs\n- Average Insert/Search/Delete: O(1)\n- Worst case: O(n)\n- **Use when**: Fast lookups needed\n\n**Binary Tree**: Each node has ≤2 children\n- Binary Search Tree (BST): Left < Parent < Right\n- Operations: O(log n) average, O(n) worst\n- **Use when**: Hierarchical data, sorted data\n\n**Graph**: Nodes (vertices) connected by edges\n- **Use when**: Networks, relationships, maps\n\n### Classic Algorithms:\n\n**Sorting:**\n- Quick Sort: O(n log n) average, O(n²) worst\n- Merge Sort: O(n log n) guaranteed\n- Heap Sort: O(n log n), in-place\n\n**Searching:**\n- Binary Search: O(log n) on sorted data\n- Depth-First Search (DFS): Explores deep first\n- Breadth-First Search (BFS): Explores level by level\n\n**Dynamic Programming:**\n- Break problem into subproblems\n- Store results to avoid recomputation\n- Examples: Fibonacci, shortest paths, knapsack\n\n### Problem-Solving Approach:\n\n1. **Understand**: What are inputs/outputs?\n2. **Plan**: Which data structure? Which algorithm?\n3. **Analyze**: Time and space complexity?\n4. **Implement**: Write clean, tested code\n5. **Optimize**: Can we do better?\n\nWhat specific algorithm or data structure would you like to explore?`
        } else if (q.toLowerCase().includes('programming') || q.toLowerCase().includes('code')) {
          return `## Programming: Telling Computers What to Do\n\nProgramming is the art of breaking down problems into steps a computer can execute. It's about logical thinking, not just memorizing syntax.\n\n### Core Programming Concepts:\n\n**Variables**: Store data\n\`\`\`python\nname = "Alice"  # String\nage = 25        # Integer\nheight = 5.6    # Float\nis_student = True  # Boolean\n\`\`\`\n\n**Control Flow**: Make decisions and repeat actions\n\n*Conditionals*:\n\`\`\`python\nif temperature > 30:\n    print("It's hot!")\nelif temperature > 20:\n    print("It's nice")\nelse:\n    print("It's cold")\n\`\`\`\n\n*Loops*:\n\`\`\`python\n# For loop - iterate over sequence\nfor i in range(5):\n    print(i)\n\n# While loop - repeat while condition true\ncount = 0\nwhile count < 5:\n    print(count)\n    count += 1\n\`\`\`\n\n**Functions**: Reusable blocks of code\n\`\`\`python\ndef calculate_area(length, width):\n    \"\"\"\n    Calculate rectangle area.\n    Returns: area as float\n    \"\"\"\n    return length * width\n\narea = calculate_area(5, 3)  # Returns 15\n\`\`\`\n\n**Data Structures**: Organize multiple values\n\`\`\`python\n# List - ordered, mutable\nfruits = ["apple", "banana", "orange"]\n\n# Dictionary - key-value pairs\nperson = {"name": "Bob", "age": 30}\n\n# Set - unique values\nunique_numbers = {1, 2, 3, 3}  # {1, 2, 3}\n\`\`\`\n\n### Object-Oriented Programming (OOP):\n\nOrganize code around "objects" that have properties and behaviors.\n\n\`\`\`python\nclass Dog:\n    def __init__(self, name, breed):\n        self.name = name      # Property\n        self.breed = breed\n    \n    def bark(self):          # Method\n        return f"{self.name} says Woof!"\n\nmy_dog = Dog("Max", "Labrador")\nprint(my_dog.bark())  # "Max says Woof!"\n\`\`\`\n\n**Key OOP Concepts:**\n- **Encapsulation**: Bundle data with methods\n- **Inheritance**: Create classes based on existing ones\n- **Polymorphism**: Same interface, different implementations\n- **Abstraction**: Hide complex details\n\n### Programming Paradigms:\n\n**Imperative**: Step-by-step instructions\n- C, Python, Java\n- Focus on *how* to do something\n\n**Declarative**: Describe what you want\n- SQL, HTML, CSS\n- Focus on *what* result you want\n\n**Functional**: Functions as first-class citizens\n- Haskell, Lisp, (JavaScript, Python support it)\n- Avoid changing state, use pure functions\n\n### Best Practices:\n\n1. **Write readable code**: Others (including future you) will read it\n   - Use meaningful variable names\n   - Add comments for complex logic\n   - Follow style guidelines\n\n2. **DRY Principle**: Don't Repeat Yourself\n   - If you copy-paste code, consider making it a function\n\n3. **Error Handling**: Anticipate what can go wrong\n\`\`\`python\ntry:\n    result = 10 / user_input\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")\n\`\`\`\n\n4. **Test your code**: Write tests, try edge cases\n\n5. **Version control**: Use Git to track changes\n\n### Debugging Strategies:\n\n- **Print statements**: See variable values\n- **Debugger**: Step through code line by line\n- **Rubber duck**: Explain code aloud\n- **Binary search**: Comment out half, find which half has bug\n\nWhat programming concept would you like to explore further?`
        }
        return `## Computer Science: More Than Just Programming\n\nComputer science is the study of computation, information, and automation. It's about solving problems efficiently and understanding fundamental principles.\n\n### Core Areas of Computer Science:\n\n**1. Algorithms & Data Structures**\n- Efficient problem-solving methods\n- How to organize and access data\n- Complexity analysis (Big O notation)\n\n**2. Programming Languages**\n- Syntax and semantics\n- Paradigms (imperative, functional, OOP)\n- Compilation vs. interpretation\n\n**3. Computer Architecture**\n- How computers work at hardware level\n- CPU, memory, storage\n- Von Neumann architecture\n\n**4. Operating Systems**\n- Manage hardware resources\n- Process scheduling, memory management\n- File systems\n\n**5. Networks & Internet**\n- How computers communicate\n- Protocols (TCP/IP, HTTP)\n- Client-server architecture\n\n**6. Databases**\n- Organized data storage\n- SQL and NoSQL\n- CRUD operations, transactions\n\n**7. Software Engineering**\n- Building large systems\n- Design patterns\n- Testing, documentation, maintenance\n\n**8. Artificial Intelligence & Machine Learning**\n- Making computers learn from data\n- Neural networks, deep learning\n- Natural language processing\n\n**9. Cybersecurity**\n- Protecting systems and data\n- Encryption, authentication\n- Common vulnerabilities\n\n**10. Theory of Computation**\n- What can be computed?\n- Automata, formal languages\n- Computational complexity classes (P vs NP)\n\n### Computational Thinking:\n\nKey skills beyond just coding:\n\n1. **Decomposition**: Break problems into smaller parts\n2. **Pattern Recognition**: Find similarities\n3. **Abstraction**: Focus on important details\n4. **Algorithm Design**: Create step-by-step solutions\n\n### How Computers Work:\n\n**Binary**: Everything is 0s and 1s\n- 8 bits = 1 byte\n- ASCII/Unicode for text\n- Images as pixels with RGB values\n\n**Abstraction Layers**:\n- Hardware (circuits, transistors)\n- Machine code (binary instructions)\n- Assembly language (human-readable machine code)\n- High-level languages (Python, Java)\n- Applications\n\nEach layer hides complexity of layers below.\n\n### Career Paths:\n\n- Software Developer/Engineer\n- Data Scientist\n- Cybersecurity Analyst\n- System Administrator\n- AI/ML Engineer\n- Database Administrator\n- Web Developer\n- Game Developer\n- Research Scientist\n\nWhat computer science topic would you like to explore? I can provide detailed explanations on:\n- Algorithms and data structures\n- Programming concepts\n- Web development\n- Machine learning\n- Databases\n- Networking\n- And more!`
      },
    }

    const topicKey = subject?.toLowerCase() || ''

    if (educationalResponses[topicKey]) {
      return educationalResponses[topicKey](userMessage)
    }

    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes('math') || lowerMessage.includes('calculus') || lowerMessage.includes('algebra')) {
      return educationalResponses['mathematics'](userMessage)
    } else if (lowerMessage.includes('physics') || lowerMessage.includes('chemistry') || lowerMessage.includes('biology') || lowerMessage.includes('science')) {
      return educationalResponses['science'](userMessage)
    } else if (lowerMessage.includes('history') || lowerMessage.includes('historical')) {
      return educationalResponses['history'](userMessage)
    } else if (lowerMessage.includes('literature') || lowerMessage.includes('poetry') || lowerMessage.includes('novel')) {
      return educationalResponses['literature'](userMessage)
    } else if (lowerMessage.includes('program') || lowerMessage.includes('code') || lowerMessage.includes('algorithm') || lowerMessage.includes('computer')) {
      return educationalResponses['computer science'](userMessage)
    }

    return `## Thank you for your question!\n\nI'm here to help you learn and understand complex topics across all subjects. To provide you with the most helpful and detailed explanation, could you tell me more about:\n\n1. **Subject area**: Which field is this related to?\n   - Mathematics, Science, History, Literature, Computer Science, Philosophy, Economics, etc.\n\n2. **Specific topic**: What particular concept or question do you have?\n\n3. **Your level**: Are you in high school, college, or pursuing advanced studies?\n\n4. **What you know**: What background knowledge do you already have?\n\n5. **What you need**: Are you looking for:\n   - A conceptual explanation?\n   - Help with a problem?\n   - Study strategies?\n   - Deeper understanding of a topic?\n\n### I specialize in:\n\n📐 **Mathematics**: Algebra, Calculus, Statistics, Linear Algebra, Discrete Math\n\n🔬 **Sciences**: Physics, Chemistry, Biology, Earth Science\n\n📚 **Humanities**: Literature, History, Philosophy, Writing\n\n💻 **Computer Science**: Programming, Algorithms, Data Structures, AI/ML\n\n🌐 **Social Sciences**: Economics, Psychology, Sociology\n\nFeel free to ask your question, and I'll provide a thorough, humanized explanation that helps you truly understand the concept!\n\n**Example questions:**\n- "Explain calculus derivatives in an intuitive way"\n- "Help me understand DNA replication"\n- "What caused World War I?"\n- "How do algorithms work?"\n- "Explain Shakespeare's use of imagery"

    `
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    setTimeout(async () => {
      const responseContent = await generateResponse(userMessage.content, selectedSubject)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleSubjectClick = (subject: string) => {
    setSelectedSubject(subject)
    const message = `I'd like to learn about ${subject}`
    setInput(message)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="w-full max-w-6xl mx-auto p-4 h-screen flex flex-col">
        {/* Header */}
        <div className="bg-white rounded-t-2xl shadow-lg p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                EduBot - AI Education Assistant
              </h1>
              <p className="text-gray-600 mt-1">Your personal guide to higher-level learning</p>
            </div>
            <div className="text-5xl">🎓</div>
          </div>
        </div>

        {/* Subject Pills */}
        <div className="bg-white px-6 py-4 border-b border-gray-200 shadow-sm">
          <div className="flex flex-wrap gap-2">
            {subjects.map((subject) => (
              <button
                key={subject.name}
                onClick={() => handleSubjectClick(subject.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                  selectedSubject === subject.name
                    ? `${subject.color} text-white shadow-md`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{subject.icon}</span>
                {subject.name}
              </button>
            ))}
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto bg-white p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl rounded-2xl px-6 py-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                {message.role === 'assistant' ? (
                  <div className="markdown-content prose prose-sm max-w-none">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm, remarkMath]}
                      rehypePlugins={[rehypeKatex]}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{message.content}</p>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl px-6 py-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-b-2xl shadow-lg p-6 border-t border-gray-200">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about your studies..."
              className="flex-1 px-6 py-4 rounded-full border-2 border-gray-200 focus:border-indigo-500 focus:outline-none text-gray-900 placeholder-gray-400"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
