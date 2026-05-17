# Requirements Document

## Introduction

The Vocabulary Learning Web Application is a browser-based tool that enables users to learn vocabulary through interactive exercises. The system provides two learning modes (writing and multiple-choice), manages temporary vocabulary sessions, and tracks learning progress. The application runs entirely client-side with no backend server, using CSV files for vocabulary data import/export and browser LocalStorage for session persistence.

## Glossary

- **System**: The Vocabulary Learning Web Application
- **CSV_Parser**: Component responsible for parsing and generating CSV content
- **Vocabulary_Manager**: Component that manages vocabulary data storage and retrieval
- **Learning_Mode_Controller**: Component that orchestrates learning sessions
- **Writing_Mode**: Learning mode where users type the word given its meaning
- **Multiple_Choice_Mode**: Learning mode where users select correct meaning from 4 options
- **Session_Manager**: Component that manages temporary vocabulary sessions
- **UI_Controller**: Component that handles user interface interactions
- **Vocabulary_Entry**: Data structure containing word, type, meaning, and usage
- **Word_Queue**: Collection of vocabulary entries to be practiced in a learning session
- **User**: Person interacting with the application
- **CSV_File**: Comma-separated values file containing vocabulary data
- **LocalStorage**: Browser storage mechanism for persisting session data
- **Learning_Session**: A practice session where user answers vocabulary questions
- **Progress**: Statistics tracking completion status of a learning session

## Requirements

### Requirement 1: CSV File Loading and Parsing

**User Story:** As a user, I want to load vocabulary from CSV files, so that I can practice with my existing vocabulary lists.

#### Acceptance Criteria

1. WHEN a user selects a CSV file, THE System SHALL read the file content using the File API
2. WHEN the CSV_Parser receives file content, THE CSV_Parser SHALL parse it using semicolon as the delimiter
3. WHEN parsing CSV content, THE CSV_Parser SHALL validate that required columns (word, type, meaning) are present
4. IF required columns are missing, THEN THE CSV_Parser SHALL throw a descriptive error message
5. WHEN a CSV row lacks required field values, THE CSV_Parser SHALL skip that row and log a warning
6. WHEN a CSV row is empty, THE CSV_Parser SHALL skip that row without error
7. WHEN parsing completes successfully, THE System SHALL display the count of loaded vocabulary entries
8. IF file reading fails, THEN THE System SHALL display an error message and maintain the previous vocabulary state

### Requirement 2: Vocabulary Data Management

**User Story:** As a user, I want the system to manage my vocabulary data, so that I can practice with loaded words.

#### Acceptance Criteria

1. THE Vocabulary_Manager SHALL store vocabulary entries in memory during active sessions
2. WHEN vocabulary is loaded, THE Vocabulary_Manager SHALL validate that each entry has non-empty word, type, and meaning fields
3. WHEN requested, THE Vocabulary_Manager SHALL provide a random vocabulary entry from the loaded set
4. WHEN requested, THE Vocabulary_Manager SHALL return the total count of loaded vocabulary entries
5. WHEN a new vocabulary file is loaded, THE Vocabulary_Manager SHALL replace the previous vocabulary data
6. THE Vocabulary_Manager SHALL support vocabulary lists containing duplicate words

### Requirement 3: Writing Mode Learning

**User Story:** As a user, I want to practice vocabulary by typing words given their meanings, so that I can actively recall vocabulary.

#### Acceptance Criteria

1. WHEN Writing_Mode is started, THE System SHALL create a Word_Queue containing each vocabulary entry repeated n times (where n is the repetition count)
2. WHEN displaying a question, THE Writing_Mode SHALL show the word's meaning and type
3. WHEN a user submits an answer, THE Writing_Mode SHALL validate it using exact string matching (case-sensitive)
4. WHEN an answer is correct, THE Writing_Mode SHALL remove that word instance from the Word_Queue
5. WHEN an answer is incorrect, THE Writing_Mode SHALL keep that word instance in the Word_Queue for retry
6. WHEN an answer is incorrect, THE Writing_Mode SHALL display the correct word to the user
7. WHEN the Word_Queue is empty, THE Writing_Mode SHALL display a completion message
8. THE Writing_Mode SHALL track the count of correct and incorrect answers

### Requirement 4: Multiple-Choice Mode Learning

**User Story:** As a user, I want to practice vocabulary by selecting correct meanings from multiple options, so that I can recognize vocabulary meanings.

#### Acceptance Criteria

1. WHEN Multiple_Choice_Mode is started with fewer than 4 vocabulary entries, THE System SHALL display an error message and prevent mode initialization
2. WHEN Multiple_Choice_Mode is started, THE System SHALL create a Word_Queue containing each vocabulary entry repeated n times (where n is the repetition count)
3. WHEN displaying a question, THE Multiple_Choice_Mode SHALL show the word and 4 meaning options
4. WHEN generating options, THE Multiple_Choice_Mode SHALL include exactly one correct meaning and three incorrect meanings
5. WHEN generating options, THE Multiple_Choice_Mode SHALL ensure all four options are unique
6. WHEN generating options, THE Multiple_Choice_Mode SHALL randomly shuffle the option order
7. WHEN a user selects an option, THE Multiple_Choice_Mode SHALL validate it against the correct meaning
8. WHEN an answer is correct, THE Multiple_Choice_Mode SHALL remove that word instance from the Word_Queue
9. WHEN an answer is incorrect, THE Multiple_Choice_Mode SHALL keep that word instance in the Word_Queue for retry
10. WHEN an answer is incorrect, THE Multiple_Choice_Mode SHALL display the correct word to the user

### Requirement 5: Learning Session Progress Tracking

**User Story:** As a user, I want to see my progress during learning sessions, so that I can track my performance and remaining work.

#### Acceptance Criteria

1. THE Learning_Mode_Controller SHALL track the total number of words in the session (including repetitions)
2. THE Learning_Mode_Controller SHALL track the number of remaining words in the Word_Queue
3. THE Learning_Mode_Controller SHALL track the count of unique vocabulary entries
4. THE Learning_Mode_Controller SHALL track the count of unique words not yet mastered
5. THE Learning_Mode_Controller SHALL track the count of correct answers
6. THE Learning_Mode_Controller SHALL track the count of incorrect answers
7. WHEN progress is requested, THE Learning_Mode_Controller SHALL calculate completion percentage as (totalWords - remainingWords) / totalWords * 100
8. WHEN a word is answered correctly or incorrectly, THE Learning_Mode_Controller SHALL update the progress statistics immediately

### Requirement 6: Temporary Session Management

**User Story:** As a user, I want to manually create and manage temporary vocabulary sessions, so that I can practice with custom vocabulary without creating CSV files.

#### Acceptance Criteria

1. THE Session_Manager SHALL allow users to add new vocabulary entries with word, type, meaning, and usage fields
2. THE Session_Manager SHALL allow users to edit existing session entries
3. THE Session_Manager SHALL allow users to delete session entries
4. WHEN a session entry is added, edited, or deleted, THE Session_Manager SHALL save the updated session to LocalStorage immediately
5. WHEN the page loads, THE Session_Manager SHALL restore session data from LocalStorage
6. IF LocalStorage is unavailable or corrupted, THEN THE Session_Manager SHALL start with an empty session and log a warning
7. THE Session_Manager SHALL display session entries in a table format
8. THE Session_Manager SHALL allow users to practice with session vocabulary using either learning mode

### Requirement 7: CSV Export Functionality

**User Story:** As a user, I want to export my temporary session to a CSV file, so that I can save my custom vocabulary for future use.

#### Acceptance Criteria

1. WHEN a user requests CSV export, THE Session_Manager SHALL generate CSV content with a header row containing: word, type, meaning, usage
2. WHEN generating CSV content, THE Session_Manager SHALL use semicolon as the delimiter
3. WHEN generating CSV content, THE Session_Manager SHALL include all session entries as data rows
4. WHEN CSV generation completes, THE System SHALL trigger a browser download with the generated file
5. WHEN no filename is provided, THE System SHALL generate a filename using the pattern: vocabulary_[timestamp].csv
6. THE System SHALL ensure exported CSV files can be re-imported and parsed correctly

### Requirement 8: Data Validation and Error Handling

**User Story:** As a developer, I want comprehensive data validation and error handling, so that the application remains stable and provides clear feedback.

#### Acceptance Criteria

1. WHEN validating a Vocabulary_Entry, THE System SHALL ensure word, type, and meaning fields are non-empty after trimming whitespace
2. IF a Vocabulary_Entry fails validation, THEN THE System SHALL reject it with a descriptive error message
3. WHEN a learning mode is started with no vocabulary loaded, THE System SHALL display an error message and prevent mode initialization
4. IF LocalStorage quota is exceeded during save, THEN THE System SHALL display a warning message and maintain the in-memory session
5. IF a file read operation fails, THEN THE System SHALL display an error message without loading partial data
6. WHEN an error occurs, THE System SHALL maintain application stability and allow recovery actions

### Requirement 9: User Interface Interactions

**User Story:** As a user, I want a responsive and intuitive interface, so that I can easily interact with the application.

#### Acceptance Criteria

1. WHEN vocabulary is successfully loaded, THE UI_Controller SHALL display the count of loaded entries
2. WHEN a learning mode question is displayed, THE UI_Controller SHALL show the question content appropriate to the mode
3. WHEN a user submits an answer, THE UI_Controller SHALL display immediate feedback indicating correctness
4. WHEN an answer is incorrect, THE UI_Controller SHALL display the correct answer
5. WHEN progress updates, THE UI_Controller SHALL display remaining words, total words, and completion percentage
6. WHEN a learning session completes, THE UI_Controller SHALL display a completion message with final statistics
7. WHEN an error occurs, THE UI_Controller SHALL display a clear error message to the user
8. THE UI_Controller SHALL respond to user interactions within 100 milliseconds

### Requirement 10: Random Word Selection

**User Story:** As a user, I want words to be selected randomly during practice, so that I get varied practice without predictable patterns.

#### Acceptance Criteria

1. WHEN selecting a word from the Word_Queue, THE System SHALL use random selection where each word has equal probability of selection
2. WHEN selecting incorrect options for multiple-choice questions, THE System SHALL randomly select from available vocabulary entries
3. WHEN shuffling multiple-choice options, THE System SHALL randomly order the four options
4. THE System SHALL ensure random selection is unbiased across all vocabulary entries

### Requirement 11: Session Initialization and Reset

**User Story:** As a user, I want to start and restart learning sessions, so that I can practice vocabulary multiple times.

#### Acceptance Criteria

1. WHEN a learning mode is initialized, THE Learning_Mode_Controller SHALL create a Word_Queue with the specified number of repetitions
2. WHEN a learning mode is initialized, THE Learning_Mode_Controller SHALL reset progress statistics to zero
3. WHEN a user requests session reset, THE Learning_Mode_Controller SHALL reinitialize the Word_Queue and reset statistics
4. WHEN switching between learning modes, THE System SHALL allow initialization with the same vocabulary data

### Requirement 12: Data Persistence and Recovery

**User Story:** As a user, I want my temporary session data to persist across page reloads, so that I don't lose my work.

#### Acceptance Criteria

1. WHEN session data changes, THE Session_Manager SHALL save the complete session to LocalStorage
2. WHEN the page loads, THE Session_Manager SHALL attempt to restore session data from LocalStorage
3. IF LocalStorage data is corrupted, THEN THE Session_Manager SHALL start with an empty session and log a warning
4. WHEN a user clears the session, THE Session_Manager SHALL remove session data from LocalStorage
5. THE System SHALL ensure session data in LocalStorage matches the in-memory session state

### Requirement 13: CSV Round-Trip Integrity

**User Story:** As a developer, I want CSV export and import to be inverse operations, so that data integrity is maintained.

#### Acceptance Criteria

1. FOR ALL valid vocabulary arrays, THE System SHALL ensure that parsing the CSV generated from that array produces an equivalent array
2. WHEN exporting and re-importing a session, THE System SHALL preserve all vocabulary entry fields (word, type, meaning, usage)
3. WHEN parsing CSV content, THE CSV_Parser SHALL handle special characters without data corruption
4. THE System SHALL ensure CSV delimiter (semicolon) does not conflict with vocabulary content

### Requirement 14: Performance Requirements

**User Story:** As a user, I want the application to respond quickly, so that my learning experience is smooth and uninterrupted.

#### Acceptance Criteria

1. WHEN parsing a CSV file with 1000 entries, THE CSV_Parser SHALL complete parsing within 100 milliseconds
2. WHEN selecting a random word, THE Vocabulary_Manager SHALL complete selection within 1 millisecond
3. WHEN generating a multiple-choice question, THE Multiple_Choice_Mode SHALL complete generation within 10 milliseconds
4. WHEN updating the UI, THE UI_Controller SHALL complete updates within 100 milliseconds
5. THE System SHALL support vocabulary lists containing up to 10,000 entries without performance degradation

### Requirement 15: Browser Compatibility and Security

**User Story:** As a user, I want the application to work securely in modern browsers, so that my data is safe and the application is accessible.

#### Acceptance Criteria

1. THE System SHALL run in modern browsers supporting ES6+ JavaScript (Chrome, Firefox, Safari, Edge)
2. WHEN displaying user-provided content, THE UI_Controller SHALL use textContent instead of innerHTML to prevent XSS attacks
3. WHEN processing CSV files, THE System SHALL validate file size does not exceed 10 megabytes
4. WHEN exporting CSV files, THE System SHALL prefix cells starting with =, +, -, or @ with a single quote to prevent CSV injection
5. THE System SHALL function entirely offline without requiring internet connectivity
6. THE System SHALL use File API, LocalStorage API, and Blob API for core functionality
