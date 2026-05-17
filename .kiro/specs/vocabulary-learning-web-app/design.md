# Design Document: Vocabulary Learning Web Application

## Overview

The Vocabulary Learning Web Application is a browser-based tool that enables users to learn vocabulary through interactive exercises. The application replicates and enhances the functionality of an existing Python Jupyter notebook (`manipulate.ipynb`) by providing a web interface for loading CSV vocabulary files, practicing words through writing and multiple-choice modes, managing temporary vocabulary sessions, and tracking learning progress.

The application is designed to run entirely in the browser using vanilla HTML, CSS, and JavaScript, with no backend server required. Users can load vocabulary CSV files from their local file system, practice vocabulary through two learning modes (writing mode where users type the word given its meaning, and multiple-choice mode where users select the correct meaning), manually enter temporary vocabulary data, save sessions as CSV files, and track their progress with real-time feedback.

The design emphasizes simplicity, ease of use, and offline functionality, making it accessible for learners who want a straightforward vocabulary practice tool without complex setup or internet connectivity requirements.

## Architecture

The application follows a client-side Model-View-Controller (MVC) architecture pattern, implemented entirely in JavaScript within the browser:

```mermaid
graph TD
    A[HTML UI Layer] --> B[App Controller]
    B --> C[Vocabulary Manager]
    B --> D[Learning Mode Controller]
    B --> E[Session Manager]
    C --> F[CSV Parser]
    C --> G[Vocabulary Store]
    D --> H[Writing Mode]
    D --> I[Multiple Choice Mode]
    E --> G
    E --> J[CSV Exporter]
    G --> K[LocalStorage]
```

### Component Layers

1. **Presentation Layer (HTML/CSS)**: User interface components including file browser, learning mode displays, temporary session table, and progress indicators
2. **Controller Layer (JavaScript)**: Orchestrates user interactions, manages application state, and coordinates between data and view layers
3. **Data Layer (JavaScript)**: Handles vocabulary data storage, CSV parsing/export, and session management
4. **Storage Layer (Browser APIs)**: Uses File API for CSV loading and LocalStorage for temporary session persistence

## Main Workflow

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Controller
    participant VocabManager
    participant LearningMode
    
    User->>UI: Load CSV File
    UI->>Controller: handleFileLoad(file)
    Controller->>VocabManager: parseCSV(fileContent)
    VocabManager-->>Controller: vocabularyList
    Controller->>UI: displayVocabularyLoaded(count)
    
    User->>UI: Start Learning Mode
    UI->>Controller: startLearningMode(mode)
    Controller->>LearningMode: initialize(vocabularyList)
    LearningMode->>UI: displayQuestion()
    
    User->>UI: Submit Answer
    UI->>LearningMode: checkAnswer(userInput)
    LearningMode->>LearningMode: validateAnswer()
    LearningMode->>UI: displayFeedback(correct/incorrect)
    LearningMode->>UI: updateProgress()
    
    alt More words remaining
        LearningMode->>UI: displayNextQuestion()
    else All words completed
        LearningMode->>UI: displayCompletion()
    end
```

## Components and Interfaces

### Component 1: VocabularyManager

**Purpose**: Manages vocabulary data including loading from CSV files, parsing, storage, and retrieval

**Interface**:
```javascript
class VocabularyManager {
  constructor()
  
  // Parse CSV content and return vocabulary array
  parseCSV(csvContent, delimiter = ';')
  
  // Load vocabulary from parsed data
  loadVocabulary(vocabularyArray)
  
  // Get all vocabulary items
  getVocabulary()
  
  // Get random vocabulary item
  getRandomWord()
  
  // Get vocabulary count
  getCount()
  
  // Clear all vocabulary
  clear()
}
```

**Responsibilities**:
- Parse CSV files with semicolon delimiter
- Validate vocabulary data structure (word, type, meaning, usage columns)
- Store vocabulary in memory for active learning sessions
- Provide random word selection for learning modes
- Handle data validation and error reporting

### Component 2: LearningModeController

**Purpose**: Manages learning mode logic, question generation, answer validation, and progress tracking

**Interface**:
```javascript
class LearningModeController {
  constructor(vocabularyManager, mode, repetitions = 2)
  
  // Initialize learning session
  initialize()
  
  // Get current question
  getCurrentQuestion()
  
  // Check user's answer
  checkAnswer(userAnswer)
  
  // Move to next question
  nextQuestion()
  
  // Get progress statistics
  getProgress()
  
  // Check if session is complete
  isComplete()
  
  // Reset session
  reset()
}
```

**Responsibilities**:
- Generate questions based on selected mode (writing or multiple-choice)
- Validate user answers
- Track correct/incorrect responses
- Manage word repetition (each word appears n times)
- Calculate and provide progress statistics
- Handle session completion

### Component 3: WritingMode

**Purpose**: Implements writing mode where users type the word given its meaning and type

**Interface**:
```javascript
class WritingMode {
  constructor(vocabularyList, repetitions = 2)
  
  // Generate question showing meaning and type
  generateQuestion()
  
  // Validate user's typed answer
  validateAnswer(userInput, correctWord)
  
  // Get remaining words
  getRemainingWords()
  
  // Get unique word count
  getUniqueWordCount()
}
```

**Responsibilities**:
- Display word meaning and type as prompt
- Accept text input from user
- Perform exact string matching (case-sensitive)
- Re-add incorrect words to practice queue
- Track remaining words and unique words

### Component 4: MultipleChoiceMode

**Purpose**: Implements multiple-choice mode where users select correct meaning from 4 options

**Interface**:
```javascript
class MultipleChoiceMode {
  constructor(vocabularyList, repetitions = 2)
  
  // Generate question with 4 answer options
  generateQuestion()
  
  // Validate selected option
  validateAnswer(selectedIndex, correctMeaning)
  
  // Get remaining words
  getRemainingWords()
  
  // Get unique word count
  getUniqueWordCount()
}
```

**Responsibilities**:
- Display word as question
- Generate 4 answer options (1 correct + 3 random incorrect)
- Shuffle answer options randomly
- Validate selected option against correct meaning
- Re-add incorrect words to practice queue
- Track remaining words and unique words

### Component 5: SessionManager

**Purpose**: Manages temporary vocabulary sessions including manual entry, editing, and CSV export

**Interface**:
```javascript
class SessionManager {
  constructor()
  
  // Add new vocabulary entry
  addEntry(word, type, meaning, usage)
  
  // Edit existing entry
  editEntry(index, word, type, meaning, usage)
  
  // Delete entry
  deleteEntry(index)
  
  // Get all session entries
  getEntries()
  
  // Export session as CSV
  exportToCSV(filename)
  
  // Clear session
  clearSession()
  
  // Save session to LocalStorage
  saveToLocalStorage()
  
  // Load session from LocalStorage
  loadFromLocalStorage()
}
```

**Responsibilities**:
- Maintain temporary vocabulary list in memory
- Provide CRUD operations for vocabulary entries
- Generate CSV content from session data
- Trigger browser download for CSV export
- Persist session data to LocalStorage
- Restore session data on page reload

### Component 6: CSVParser

**Purpose**: Utility for parsing and generating CSV content

**Interface**:
```javascript
class CSVParser {
  // Parse CSV string to array of objects
  static parse(csvContent, delimiter = ';')
  
  // Generate CSV string from array of objects
  static generate(dataArray, delimiter = ';')
  
  // Validate CSV structure
  static validate(csvContent, requiredColumns)
}
```

**Responsibilities**:
- Parse CSV text into structured data
- Handle different delimiters
- Generate CSV text from structured data
- Validate required columns exist
- Handle edge cases (empty fields, special characters)

### Component 7: UIController

**Purpose**: Manages all UI interactions and updates

**Interface**:
```javascript
class UIController {
  constructor()
  
  // Initialize UI event listeners
  initializeEventListeners()
  
  // Display file load success
  displayVocabularyLoaded(count)
  
  // Display learning mode question
  displayQuestion(question, mode)
  
  // Display answer feedback
  displayFeedback(isCorrect, correctAnswer)
  
  // Update progress display
  updateProgress(remaining, total, uniqueRemaining)
  
  // Display completion message
  displayCompletion()
  
  // Render session table
  renderSessionTable(entries)
  
  // Show error message
  showError(message)
}
```

**Responsibilities**:
- Handle all DOM manipulations
- Bind event listeners to UI elements
- Display questions and feedback
- Update progress indicators
- Render temporary session table
- Show error and success messages

## Data Models

### Model 1: VocabularyEntry

```javascript
interface VocabularyEntry {
  index: number          // Optional: original index from CSV
  word: string          // The vocabulary word or phrase
  type: string          // Part of speech (noun, verb, adj, phrase, etc.)
  meaning: string       // Definition or meaning
  usage: string         // Example sentence with <> placeholder
}
```

**Validation Rules**:
- `word`: Required, non-empty string, trimmed
- `type`: Required, non-empty string, trimmed
- `meaning`: Required, non-empty string, trimmed
- `usage`: Optional, string (can be empty or null)

### Model 2: Question

```javascript
interface Question {
  word: string              // The target word
  type: string              // Part of speech
  meaning: string           // Word meaning
  usage: string             // Example usage
  mode: string              // 'writing' or 'multiple-choice'
  options?: string[]        // For multiple-choice: array of 4 meanings
  correctIndex?: number     // For multiple-choice: index of correct answer
}
```

**Validation Rules**:
- `mode`: Must be 'writing' or 'multiple-choice'
- `options`: Required for multiple-choice mode, must have exactly 4 elements
- `correctIndex`: Required for multiple-choice mode, must be 0-3

### Model 3: Progress

```javascript
interface Progress {
  totalWords: number           // Total words in session (with repetitions)
  remainingWords: number       // Words left to practice
  uniqueTotal: number          // Unique words in vocabulary
  uniqueRemaining: number      // Unique words not yet mastered
  correctCount: number         // Number of correct answers
  incorrectCount: number       // Number of incorrect answers
  completionPercentage: number // (totalWords - remainingWords) / totalWords * 100
}
```

### Model 4: SessionEntry

```javascript
interface SessionEntry {
  id: string              // Unique identifier (timestamp-based)
  word: string
  type: string
  meaning: string
  usage: string
  createdAt: number       // Timestamp
}
```

**Validation Rules**:
- All fields follow same rules as VocabularyEntry
- `id`: Auto-generated, unique
- `createdAt`: Auto-generated timestamp


## Algorithmic Pseudocode

### Main Processing Algorithm: Learning Session

```javascript
function runLearningSession(vocabularyList, mode, repetitions) {
  // Precondition: vocabularyList is non-empty array of valid VocabularyEntry objects
  // Precondition: mode is 'writing' or 'multiple-choice'
  // Precondition: repetitions is positive integer
  
  // Initialize word queue with repetitions
  let wordQueue = []
  for (let i = 0; i < repetitions; i++) {
    wordQueue = wordQueue.concat(vocabularyList)
  }
  
  let correctCount = 0
  let incorrectCount = 0
  
  // Loop invariant: wordQueue contains only valid VocabularyEntry objects
  // Loop invariant: correctCount + incorrectCount equals number of attempts made
  while (wordQueue.length > 0) {
    // Select random word from queue
    const randomIndex = Math.floor(Math.random() * wordQueue.length)
    const currentWord = wordQueue[randomIndex]
    
    // Generate question based on mode
    let question
    if (mode === 'writing') {
      question = generateWritingQuestion(currentWord)
    } else {
      question = generateMultipleChoiceQuestion(currentWord, vocabularyList)
    }
    
    // Display question and get user answer
    displayQuestion(question)
    const userAnswer = await getUserAnswer()
    
    // Validate answer
    const isCorrect = validateAnswer(userAnswer, currentWord, mode)
    
    if (isCorrect) {
      // Remove word from queue (mastered)
      wordQueue.splice(randomIndex, 1)
      correctCount++
      displayFeedback(true, null)
    } else {
      // Keep word in queue for retry
      incorrectCount++
      displayFeedback(false, currentWord.word)
    }
    
    // Update progress display
    updateProgress(wordQueue.length, vocabularyList.length * repetitions)
  }
  
  // Postcondition: wordQueue is empty (all words mastered)
  // Postcondition: correctCount >= vocabularyList.length * repetitions
  displayCompletion(correctCount, incorrectCount)
}
```

**Preconditions:**
- `vocabularyList` is a non-empty array of valid VocabularyEntry objects
- `mode` is either 'writing' or 'multiple-choice'
- `repetitions` is a positive integer (typically 2-3)

**Postconditions:**
- All words have been practiced and answered correctly
- `wordQueue` is empty
- Progress statistics are accurate
- User has seen completion message

**Loop Invariants:**
- `wordQueue` contains only valid VocabularyEntry objects
- All words in `wordQueue` have not yet been mastered in current session
- `correctCount + incorrectCount` equals total number of answer attempts

### CSV Parsing Algorithm

```javascript
function parseCSV(csvContent, delimiter = ';') {
  // Precondition: csvContent is non-empty string
  // Precondition: delimiter is single character
  
  const lines = csvContent.trim().split('\n')
  
  if (lines.length < 2) {
    throw new Error('CSV must have header and at least one data row')
  }
  
  // Parse header
  const headers = lines[0].split(delimiter).map(h => h.trim())
  
  // Validate required columns
  const requiredColumns = ['word', 'type', 'meaning']
  for (const col of requiredColumns) {
    if (!headers.includes(col)) {
      throw new Error(`Missing required column: ${col}`)
    }
  }
  
  // Get column indices
  const wordIndex = headers.indexOf('word')
  const typeIndex = headers.indexOf('type')
  const meaningIndex = headers.indexOf('meaning')
  const usageIndex = headers.indexOf('usage')
  
  const result = []
  
  // Loop invariant: result contains only valid VocabularyEntry objects
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line === '') continue
    
    const values = line.split(delimiter)
    
    // Validate row has enough columns
    if (values.length < requiredColumns.length) {
      console.warn(`Skipping invalid row ${i}: insufficient columns`)
      continue
    }
    
    const entry = {
      word: values[wordIndex].trim(),
      type: values[typeIndex].trim(),
      meaning: values[meaningIndex].trim(),
      usage: usageIndex >= 0 ? values[usageIndex].trim() : ''
    }
    
    // Validate entry
    if (entry.word && entry.type && entry.meaning) {
      result.push(entry)
    } else {
      console.warn(`Skipping invalid row ${i}: missing required fields`)
    }
  }
  
  // Postcondition: result contains only valid VocabularyEntry objects
  // Postcondition: result.length <= lines.length - 1
  return result
}
```

**Preconditions:**
- `csvContent` is a non-empty string containing CSV data
- `delimiter` is a single character (default ';')
- CSV has header row with column names

**Postconditions:**
- Returns array of valid VocabularyEntry objects
- Invalid rows are skipped with warnings
- All returned entries have required fields (word, type, meaning)

**Loop Invariants:**
- `result` array contains only valid VocabularyEntry objects
- All processed rows have been validated

### Multiple Choice Question Generation Algorithm

```javascript
function generateMultipleChoiceQuestion(targetWord, vocabularyList) {
  // Precondition: targetWord is valid VocabularyEntry
  // Precondition: vocabularyList has at least 4 entries
  
  if (vocabularyList.length < 4) {
    throw new Error('Need at least 4 vocabulary entries for multiple choice')
  }
  
  // Get all meanings except target
  const otherMeanings = vocabularyList
    .filter(entry => entry.word !== targetWord.word)
    .map(entry => entry.meaning)
  
  // Select 3 random incorrect meanings
  const incorrectOptions = []
  const usedIndices = new Set()
  
  // Loop invariant: incorrectOptions.length <= 3
  // Loop invariant: all elements in incorrectOptions are unique
  while (incorrectOptions.length < 3 && incorrectOptions.length < otherMeanings.length) {
    const randomIndex = Math.floor(Math.random() * otherMeanings.length)
    
    if (!usedIndices.has(randomIndex)) {
      incorrectOptions.push(otherMeanings[randomIndex])
      usedIndices.add(randomIndex)
    }
  }
  
  // Add correct meaning
  const allOptions = [...incorrectOptions, targetWord.meaning]
  
  // Shuffle options
  for (let i = allOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[allOptions[i], allOptions[j]] = [allOptions[j], allOptions[i]]
  }
  
  // Find correct answer index after shuffle
  const correctIndex = allOptions.indexOf(targetWord.meaning)
  
  // Postcondition: allOptions has exactly 4 elements
  // Postcondition: allOptions contains targetWord.meaning
  // Postcondition: correctIndex is valid (0-3)
  return {
    word: targetWord.word,
    type: targetWord.type,
    meaning: targetWord.meaning,
    usage: targetWord.usage,
    mode: 'multiple-choice',
    options: allOptions,
    correctIndex: correctIndex
  }
}
```

**Preconditions:**
- `targetWord` is a valid VocabularyEntry object
- `vocabularyList` contains at least 4 entries
- `vocabularyList` includes `targetWord`

**Postconditions:**
- Returns Question object with exactly 4 options
- Options include 1 correct and 3 incorrect meanings
- Options are randomly shuffled
- `correctIndex` accurately points to correct answer

**Loop Invariants:**
- `incorrectOptions` contains at most 3 elements
- All elements in `incorrectOptions` are unique
- All elements in `incorrectOptions` are different from `targetWord.meaning`

### Answer Validation Algorithm

```javascript
function validateAnswer(userAnswer, correctWord, mode) {
  // Precondition: userAnswer is non-null
  // Precondition: correctWord is valid VocabularyEntry
  // Precondition: mode is 'writing' or 'multiple-choice'
  
  if (mode === 'writing') {
    // Exact string match (case-sensitive)
    const isCorrect = userAnswer.trim() === correctWord.word
    return isCorrect
  } else if (mode === 'multiple-choice') {
    // userAnswer is the selected option index
    const selectedIndex = parseInt(userAnswer)
    
    if (isNaN(selectedIndex) || selectedIndex < 0 || selectedIndex > 3) {
      return false
    }
    
    // Check if selected index matches correct index
    // (correctIndex is passed separately in actual implementation)
    return true // Simplified for pseudocode
  }
  
  // Postcondition: returns boolean indicating correctness
  return false
}
```

**Preconditions:**
- `userAnswer` is provided (not null/undefined)
- `correctWord` is a valid VocabularyEntry object
- `mode` is either 'writing' or 'multiple-choice'

**Postconditions:**
- Returns boolean value indicating answer correctness
- For writing mode: performs exact string match
- For multiple-choice mode: validates index selection

## Key Functions with Formal Specifications

### Function 1: VocabularyManager.parseCSV()

```javascript
parseCSV(csvContent, delimiter = ';') {
  // Implementation in algorithm section above
}
```

**Preconditions:**
- `csvContent` is a non-empty string
- `delimiter` is a single character
- CSV content has header row with column names
- CSV content has at least one data row

**Postconditions:**
- Returns array of VocabularyEntry objects
- All returned entries have required fields: word, type, meaning
- Invalid rows are skipped with console warnings
- Empty lines are ignored
- No duplicate validation (duplicates allowed)

**Loop Invariants:**
- Result array contains only valid VocabularyEntry objects
- Each processed row has been validated for required fields

### Function 2: LearningModeController.checkAnswer()

```javascript
checkAnswer(userAnswer) {
  // Validate user input
  // Compare with correct answer
  // Update statistics
  // Return feedback object
}
```

**Preconditions:**
- Learning session is initialized
- Current question exists
- `userAnswer` is provided (not null/undefined)

**Postconditions:**
- Returns object with `isCorrect` boolean and `correctAnswer` string
- If correct: word is removed from practice queue
- If incorrect: word remains in queue for retry
- Statistics (correctCount/incorrectCount) are updated
- Progress is recalculated

**Loop Invariants:** N/A (no loops in function)

### Function 3: SessionManager.exportToCSV()

```javascript
exportToCSV(filename) {
  // Generate CSV content from session entries
  // Trigger browser download
}
```

**Preconditions:**
- Session has at least one entry
- `filename` is valid string (optional, defaults to timestamp-based name)
- Browser supports download functionality

**Postconditions:**
- CSV file is generated with header row
- All session entries are included in CSV
- File download is triggered in browser
- Original session data is unchanged
- CSV uses semicolon delimiter

**Loop Invariants:**
- For CSV generation loop: all processed entries are valid SessionEntry objects

### Function 4: WritingMode.generateQuestion()

```javascript
generateQuestion() {
  // Select random word from queue
  // Create question object with meaning and type
}
```

**Preconditions:**
- Word queue is non-empty
- All words in queue are valid VocabularyEntry objects

**Postconditions:**
- Returns Question object with mode='writing'
- Question contains word, type, meaning, usage
- Selected word remains in queue until answered correctly
- Question is ready for display

**Loop Invariants:** N/A (no loops in function)

### Function 5: MultipleChoiceMode.generateQuestion()

```javascript
generateQuestion() {
  // Implementation in algorithm section above
}
```

**Preconditions:**
- Word queue is non-empty
- Vocabulary list has at least 4 entries
- All words are valid VocabularyEntry objects

**Postconditions:**
- Returns Question object with mode='multiple-choice'
- Question has exactly 4 options
- Options include 1 correct and 3 incorrect meanings
- Options are randomly shuffled
- correctIndex accurately identifies correct answer

**Loop Invariants:**
- During incorrect option selection: collected options are unique
- During shuffle: all original options are preserved

## Example Usage

### Example 1: Loading and Practicing Vocabulary

```javascript
// Initialize application
const vocabManager = new VocabularyManager()
const uiController = new UIController()

// User selects CSV file
document.getElementById('fileInput').addEventListener('change', async (event) => {
  const file = event.target.files[0]
  const content = await file.text()
  
  try {
    const vocabulary = vocabManager.parseCSV(content)
    vocabManager.loadVocabulary(vocabulary)
    uiController.displayVocabularyLoaded(vocabulary.length)
  } catch (error) {
    uiController.showError(error.message)
  }
})

// User starts writing mode
document.getElementById('startWriting').addEventListener('click', () => {
  const learningMode = new LearningModeController(
    vocabManager,
    'writing',
    3  // 3 repetitions
  )
  learningMode.initialize()
  
  // Display first question
  const question = learningMode.getCurrentQuestion()
  uiController.displayQuestion(question, 'writing')
})

// User submits answer
document.getElementById('submitAnswer').addEventListener('click', () => {
  const userInput = document.getElementById('answerInput').value
  const result = learningMode.checkAnswer(userInput)
  
  uiController.displayFeedback(result.isCorrect, result.correctAnswer)
  uiController.updateProgress(learningMode.getProgress())
  
  if (!learningMode.isComplete()) {
    learningMode.nextQuestion()
    const question = learningMode.getCurrentQuestion()
    uiController.displayQuestion(question, 'writing')
  } else {
    uiController.displayCompletion()
  }
})
```

### Example 2: Managing Temporary Session

```javascript
// Initialize session manager
const sessionManager = new SessionManager()

// Load existing session from LocalStorage
sessionManager.loadFromLocalStorage()

// User adds new vocabulary entry
document.getElementById('addEntry').addEventListener('click', () => {
  const word = document.getElementById('wordInput').value
  const type = document.getElementById('typeInput').value
  const meaning = document.getElementById('meaningInput').value
  const usage = document.getElementById('usageInput').value
  
  sessionManager.addEntry(word, type, meaning, usage)
  sessionManager.saveToLocalStorage()
  
  // Update table display
  uiController.renderSessionTable(sessionManager.getEntries())
})

// User exports session to CSV
document.getElementById('exportSession').addEventListener('click', () => {
  const filename = 'my_vocabulary_' + Date.now() + '.csv'
  sessionManager.exportToCSV(filename)
})

// User practices with session vocabulary
document.getElementById('practiceSession').addEventListener('click', () => {
  const sessionVocab = sessionManager.getEntries()
  vocabManager.loadVocabulary(sessionVocab)
  
  // Start learning mode with session data
  const learningMode = new LearningModeController(vocabManager, 'multiple-choice', 2)
  learningMode.initialize()
})
```

### Example 3: Multiple Choice Mode

```javascript
// User starts multiple choice mode
document.getElementById('startMultipleChoice').addEventListener('click', () => {
  const learningMode = new LearningModeController(
    vocabManager,
    'multiple-choice',
    2  // 2 repetitions
  )
  learningMode.initialize()
  
  // Display first question with 4 options
  const question = learningMode.getCurrentQuestion()
  uiController.displayQuestion(question, 'multiple-choice')
})

// User selects an option
document.querySelectorAll('.option-button').forEach((button, index) => {
  button.addEventListener('click', () => {
    const result = learningMode.checkAnswer(index)
    
    if (result.isCorrect) {
      button.classList.add('correct')
      setTimeout(() => {
        if (!learningMode.isComplete()) {
          learningMode.nextQuestion()
          const question = learningMode.getCurrentQuestion()
          uiController.displayQuestion(question, 'multiple-choice')
        } else {
          uiController.displayCompletion()
        }
      }, 1000)
    } else {
      button.classList.add('incorrect')
      uiController.displayFeedback(false, result.correctAnswer)
      setTimeout(() => {
        button.classList.remove('incorrect')
      }, 1000)
    }
  })
})
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: CSV Parsing Validates Required Fields

*For any* valid CSV content with required columns (word, type, meaning), parsing SHALL produce an array where every entry has non-empty trimmed values for word, type, and meaning fields.

**Validates: Requirements 1.2, 1.3, 2.2, 8.1**

### Property 2: CSV Parsing Skips Invalid Rows

*For any* CSV content containing rows without required field values, parsing SHALL skip those invalid rows, log warnings, and include only valid rows in the result.

**Validates: Requirements 1.5, 1.6**

### Property 3: Vocabulary Count Accuracy

*For any* loaded vocabulary array, the displayed count SHALL equal the number of entries in the array.

**Validates: Requirements 1.7, 2.4, 9.1**

### Property 4: Vocabulary Replacement

*For any* two vocabulary sets A and B, loading B after A SHALL result in only B being accessible, with no entries from A remaining.

**Validates: Requirement 2.5**

### Property 5: Random Selection Membership

*For any* vocabulary set V, random selection SHALL always return an entry that exists in V.

**Validates: Requirement 2.3**

### Property 6: Word Queue Initialization

*For any* vocabulary set V with n entries and repetition count r, initializing a learning session SHALL create a word queue of size n × r.

**Validates: Requirements 3.1, 4.2, 11.1**

### Property 7: Writing Mode Answer Validation

*For any* user answer A and correct word W, validation in writing mode SHALL return true if and only if A.trim() === W (exact case-sensitive match).

**Validates: Requirement 3.3**

### Property 8: Correct Answer Removes Word from Queue

*For any* word queue state and correct answer, the word instance SHALL be removed from the queue, decreasing queue size by exactly 1.

**Validates: Requirements 3.4, 4.8**

### Property 9: Incorrect Answer Preserves Word in Queue

*For any* word queue state and incorrect answer, the word instance SHALL remain in the queue, keeping queue size unchanged.

**Validates: Requirements 3.5, 4.9**

### Property 10: Answer Statistics Tracking

*For any* sequence of answers in a learning session, the correct count SHALL equal the number of correct answers and the incorrect count SHALL equal the number of incorrect answers.

**Validates: Requirements 3.8, 5.5, 5.6**

### Property 11: Multiple-Choice Requires Minimum Vocabulary

*For any* vocabulary set with fewer than 4 entries, attempting to initialize multiple-choice mode SHALL fail with an error message.

**Validates: Requirement 4.1**

### Property 12: Multiple-Choice Question Structure

*For any* generated multiple-choice question, it SHALL contain exactly 4 unique options, with exactly one option matching the correct meaning.

**Validates: Requirements 4.3, 4.4, 4.5**

### Property 13: Multiple-Choice Option Shuffling

*For any* target word, generating multiple questions SHALL produce varying positions for the correct answer, demonstrating random shuffling.

**Validates: Requirements 4.6, 10.3**

### Property 14: Progress Statistics Consistency

*For any* learning session state, remainingWords + completedWords SHALL equal totalWords, and completionPercentage SHALL equal (totalWords - remainingWords) / totalWords × 100.

**Validates: Requirements 5.1, 5.2, 5.7**

### Property 15: Unique Word Tracking

*For any* word queue state, the unique remaining count SHALL equal the number of distinct words still present in the queue.

**Validates: Requirements 5.3, 5.4**

### Property 16: Session CRUD Operations

*For any* valid vocabulary entry, the session manager SHALL support adding, editing, and deleting the entry, with changes reflected in subsequent retrievals.

**Validates: Requirements 6.1, 6.2, 6.3**

### Property 17: CSV Export Completeness

*For any* session with entries E, exporting to CSV SHALL generate content with a header row (word, type, meaning, usage) and data rows for all entries in E, using semicolon as delimiter.

**Validates: Requirements 7.1, 7.2, 7.3**

### Property 18: CSV Round-Trip Integrity

*For any* valid vocabulary array V, generating CSV from V and then parsing that CSV SHALL produce an array equivalent to V, preserving all fields (word, type, meaning, usage).

**Validates: Requirements 7.6, 13.1, 13.2**

### Property 19: Vocabulary Entry Validation

*For any* vocabulary entry, validation SHALL accept it if and only if word, type, and meaning fields are non-empty after trimming whitespace, and SHALL reject invalid entries with descriptive error messages.

**Validates: Requirements 8.1, 8.2**

### Property 20: Error Recovery Preserves State

*For any* vocabulary state and file read failure, the system SHALL display an error message without loading partial data, maintaining the previous vocabulary state unchanged.

**Validates: Requirements 1.8, 8.5**

### Property 21: UI Feedback Display

*For any* answer submission, the UI SHALL display immediate feedback indicating correctness, and for incorrect answers, SHALL display the correct word.

**Validates: Requirements 3.6, 4.10, 9.3, 9.4**

### Property 22: Random Selection Fairness

*For any* word queue, over a large number of selections, each word SHALL be selected with approximately equal probability (1 / queue.length).

**Validates: Requirements 10.1, 10.4**

### Property 23: Session Reset Restores Initial State

*For any* learning session state, resetting SHALL reinitialize the word queue to its original size (vocabulary.length × repetitions) and reset all statistics to zero.

**Validates: Requirements 11.2, 11.3**

### Property 24: LocalStorage Synchronization

*For any* session state, the data in LocalStorage SHALL match the in-memory session state after any add, edit, or delete operation.

**Validates: Requirements 6.4, 12.1, 12.5**

### Property 25: CSV Special Character Handling

*For any* vocabulary content containing semicolons or special characters, CSV generation and parsing SHALL handle the content without data corruption.

**Validates: Requirements 13.3, 13.4**

### Property 26: CSV Injection Prevention

*For any* vocabulary entry with content starting with =, +, -, or @, CSV export SHALL prefix the cell with a single quote to prevent CSV injection attacks.

**Validates: Requirement 15.4**

### Property 27: XSS Prevention in UI Rendering

*For any* user-provided content displayed in the UI, the system SHALL use textContent (not innerHTML) to prevent XSS attacks.

**Validates: Requirement 15.2**

## Error Handling

### Error Scenario 1: Invalid CSV File

**Condition**: User uploads CSV file with missing required columns or malformed data
**Response**: 
- Parse function throws descriptive error
- UI displays error message to user
- No vocabulary is loaded
- Previous vocabulary (if any) remains intact

**Recovery**: 
- User can upload different CSV file
- Application state remains stable
- No data corruption occurs

### Error Scenario 2: Empty Vocabulary List

**Condition**: User attempts to start learning mode with no vocabulary loaded
**Response**:
- Learning mode initialization fails with error
- UI displays message: "Please load vocabulary first"
- Start button remains disabled until vocabulary is loaded

**Recovery**:
- User loads vocabulary via CSV file or session manager
- Start button becomes enabled
- User can proceed with learning

### Error Scenario 3: Insufficient Vocabulary for Multiple Choice

**Condition**: Vocabulary list has fewer than 4 entries when starting multiple-choice mode
**Response**:
- Multiple-choice mode initialization fails
- UI displays message: "Need at least 4 vocabulary entries for multiple choice mode"
- Suggest using writing mode instead

**Recovery**:
- User adds more vocabulary entries
- User switches to writing mode
- User loads larger vocabulary file

### Error Scenario 4: LocalStorage Full

**Condition**: Browser LocalStorage quota exceeded when saving session
**Response**:
- Save operation fails with QuotaExceededError
- UI displays warning: "Session could not be saved - storage full"
- Current session remains in memory

**Recovery**:
- User exports session to CSV file
- User clears old session data
- User continues working with in-memory session

### Error Scenario 5: File Read Error

**Condition**: Error reading uploaded CSV file (permissions, corruption, etc.)
**Response**:
- File read operation fails
- UI displays error: "Could not read file - please try again"
- No partial data is loaded

**Recovery**:
- User re-uploads file
- User tries different file
- Application remains in stable state

### Error Scenario 6: Invalid Session Data

**Condition**: Corrupted data in LocalStorage or invalid manual entry
**Response**:
- Validation fails for specific entry
- Entry is skipped or rejected
- Warning is logged to console
- Other valid entries are preserved

**Recovery**:
- User corrects invalid entry
- User clears corrupted session
- Application continues with valid data

## Testing Strategy

### Unit Testing Approach

**Test Coverage Goals**: 80%+ code coverage for core logic

**Key Test Cases**:

1. **CSV Parser Tests**
   - Valid CSV with all columns
   - CSV with missing optional columns (usage)
   - CSV with extra columns (should be ignored)
   - CSV with empty rows (should be skipped)
   - CSV with missing required columns (should throw error)
   - CSV with different delimiters
   - CSV with special characters in content
   - CSV with single entry
   - CSV with 100+ entries

2. **Vocabulary Manager Tests**
   - Load valid vocabulary
   - Get random word from vocabulary
   - Get vocabulary count
   - Clear vocabulary
   - Handle empty vocabulary
   - Handle duplicate words

3. **Writing Mode Tests**
   - Generate question with valid word
   - Validate correct answer (exact match)
   - Validate incorrect answer
   - Handle case sensitivity
   - Handle whitespace in answers
   - Track remaining words correctly
   - Complete session when all words mastered

4. **Multiple Choice Mode Tests**
   - Generate question with 4 unique options
   - Verify correct answer is included
   - Verify options are shuffled
   - Validate correct option selection
   - Validate incorrect option selection
   - Handle vocabulary with exactly 4 entries
   - Handle vocabulary with 100+ entries

5. **Session Manager Tests**
   - Add new entry
   - Edit existing entry
   - Delete entry
   - Export to CSV
   - Save to LocalStorage
   - Load from LocalStorage
   - Handle empty session
   - Handle LocalStorage errors

6. **Learning Mode Controller Tests**
   - Initialize with valid vocabulary
   - Check correct answer
   - Check incorrect answer
   - Track progress accurately
   - Handle session completion
   - Reset session
   - Handle multiple repetitions

### Property-Based Testing Approach

**Property Test Library**: fast-check (JavaScript property-based testing library)

**Properties to Test**:

1. **CSV Round-Trip Property**
   - ∀ vocabulary array V → parseCSV(generateCSV(V)) === V
   - Ensures CSV export and import are inverse operations

2. **Learning Session Termination Property**
   - ∀ vocabulary V, repetitions n → learning session terminates in finite steps
   - Ensures no infinite loops in learning logic

3. **Answer Validation Idempotency**
   - ∀ answer a, word w → validateAnswer(a, w) === validateAnswer(a, w)
   - Ensures validation is deterministic

4. **Progress Monotonicity**
   - ∀ learning session s → after each correct answer, s.remainingWords decreases
   - Ensures progress always moves forward

5. **Multiple Choice Uniqueness Property**
   - ∀ generated question q → all options in q.options are unique
   - Ensures no duplicate options

6. **Random Selection Distribution**
   - ∀ vocabulary V → over many selections, each word is selected approximately equally
   - Ensures fairness in random selection

**Example Property Test**:

```javascript
import fc from 'fast-check'

// Property: CSV parsing and generation are inverse operations
fc.assert(
  fc.property(
    fc.array(fc.record({
      word: fc.string({ minLength: 1 }),
      type: fc.string({ minLength: 1 }),
      meaning: fc.string({ minLength: 1 }),
      usage: fc.string()
    }), { minLength: 1 }),
    (vocabularyArray) => {
      const csv = CSVParser.generate(vocabularyArray)
      const parsed = CSVParser.parse(csv)
      return JSON.stringify(parsed) === JSON.stringify(vocabularyArray)
    }
  )
)
```

### Integration Testing Approach

**Integration Test Scenarios**:

1. **End-to-End Learning Flow**
   - Load CSV file → Start writing mode → Answer all questions → Complete session
   - Verify: All words practiced, progress tracked, completion shown

2. **Session Management Flow**
   - Add entries → Save to LocalStorage → Reload page → Verify data persists
   - Export to CSV → Re-import CSV → Verify data matches

3. **Mode Switching**
   - Load vocabulary → Start writing mode → Complete → Start multiple-choice mode
   - Verify: Both modes work with same vocabulary

4. **Error Recovery Flow**
   - Load invalid CSV → See error → Load valid CSV → Start learning
   - Verify: Application recovers gracefully

5. **Large Vocabulary Handling**
   - Load CSV with 500+ words → Start learning → Practice 50 words
   - Verify: Performance remains acceptable, no memory leaks

## Performance Considerations

### CSV Parsing Performance
- **Expected**: Parse 1000-word CSV in < 100ms
- **Optimization**: Use streaming parser for very large files (10,000+ words)
- **Trade-off**: Current implementation loads entire file into memory for simplicity

### Random Word Selection
- **Expected**: Select random word in O(1) time
- **Implementation**: Use array indexing with Math.random()
- **Consideration**: For very large vocabularies (10,000+ words), consider weighted selection

### LocalStorage Usage
- **Limit**: Browser LocalStorage typically 5-10MB
- **Estimation**: Each vocabulary entry ~200 bytes → ~25,000-50,000 entries max
- **Mitigation**: Warn user when approaching storage limits

### UI Responsiveness
- **Target**: < 100ms response time for user interactions
- **Consideration**: Avoid blocking operations during question generation
- **Optimization**: Pre-generate next question while user answers current question

### Memory Management
- **Consideration**: Large vocabulary lists kept in memory during session
- **Estimation**: 1000 words × 200 bytes = ~200KB (acceptable)
- **Mitigation**: Clear vocabulary when switching files

## Security Considerations

### File Upload Security
- **Risk**: Malicious CSV files with script injection
- **Mitigation**: 
  - Parse CSV as plain text only
  - Escape all user content before displaying in DOM
  - Use textContent instead of innerHTML for user data
  - Validate file size before processing (max 10MB)

### XSS Prevention
- **Risk**: User-entered vocabulary content could contain scripts
- **Mitigation**:
  - Sanitize all user input before storage
  - Use textContent for displaying user data
  - Avoid eval() or innerHTML with user content
  - Implement Content Security Policy (CSP)

### LocalStorage Security
- **Risk**: Sensitive vocabulary data stored in plain text
- **Consideration**: LocalStorage is accessible to any script on same origin
- **Mitigation**:
  - Inform users that data is stored locally
  - Provide clear session option
  - No sensitive personal data should be stored

### CSV Export Security
- **Risk**: CSV injection (formula injection in Excel)
- **Mitigation**:
  - Prefix cells starting with =, +, -, @ with single quote
  - Validate exported content
  - Warn users about opening CSV in Excel

### Browser Compatibility
- **Requirement**: Support modern browsers (Chrome, Firefox, Safari, Edge)
- **APIs Used**: File API, LocalStorage, Blob, URL.createObjectURL
- **Fallback**: Display error message for unsupported browsers

## Dependencies

### External Libraries
- **None**: Application uses vanilla JavaScript only
- **Rationale**: Keep application simple, lightweight, and dependency-free

### Browser APIs
1. **File API**: For reading uploaded CSV files
   - `FileReader.readAsText()`
   - Browser support: All modern browsers

2. **LocalStorage API**: For persisting session data
   - `localStorage.setItem()`, `localStorage.getItem()`
   - Browser support: All modern browsers

3. **Blob API**: For generating downloadable CSV files
   - `new Blob()`, `URL.createObjectURL()`
   - Browser support: All modern browsers

4. **DOM APIs**: For UI manipulation
   - `document.querySelector()`, `addEventListener()`, etc.
   - Browser support: All modern browsers

### Development Tools
- **Code Editor**: Any modern code editor (VS Code, Sublime, etc.)
- **Browser DevTools**: For debugging and testing
- **Optional**: Local web server for testing (e.g., `python -m http.server`)

### File Structure
```
app/
├── index.html              # Main HTML file
├── styles.css              # CSS styles
├── js/
│   ├── main.js            # Application entry point
│   ├── vocabularyManager.js
│   ├── learningModeController.js
│   ├── writingMode.js
│   ├── multipleChoiceMode.js
│   ├── sessionManager.js
│   ├── csvParser.js
│   └── uiController.js
└── README.md              # Usage instructions
```

### Browser Requirements
- **Minimum**: Modern browser with ES6 support
- **Recommended**: Latest version of Chrome, Firefox, Safari, or Edge
- **JavaScript**: ES6+ features used (classes, arrow functions, async/await)
- **No Internet Required**: Application runs entirely offline

