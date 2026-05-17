from flask import Flask, request, jsonify
from flask_cors import CORS
import csv
import io
import random
from typing import List, Dict

app = Flask(__name__)
CORS(app)

class VocabularyManager:
    def __init__(self):
        self.vocabulary = []
    
    def parse_csv(self, csv_content: str, delimiter: str = ';') -> List[Dict]:
        """Parse CSV content and return vocabulary list"""
        lines = csv_content.strip().split('\n')
        
        if len(lines) < 2:
            raise ValueError('CSV must have header and at least one data row')
        
        reader = csv.DictReader(io.StringIO(csv_content), delimiter=delimiter)
        result = []
        
        for row in reader:
            if not row.get('word') or not row.get('type') or not row.get('meaning'):
                continue
            
            entry = {
                'word': row['word'].strip(),
                'type': row['type'].strip(),
                'meaning': row['meaning'].strip(),
                'usage': row.get('usage', '').strip()
            }
            result.append(entry)
        
        return result
    
    def load_vocabulary(self, vocabulary: List[Dict]):
        """Load vocabulary into memory"""
        self.vocabulary = vocabulary
    
    def get_vocabulary(self) -> List[Dict]:
        """Get all vocabulary"""
        return self.vocabulary
    
    def get_random_word(self) -> Dict:
        """Get random vocabulary item"""
        if not self.vocabulary:
            return None
        return random.choice(self.vocabulary)
    
    def get_count(self) -> int:
        """Get vocabulary count"""
        return len(self.vocabulary)

class LearningSession:
    def __init__(self, vocabulary: List[Dict], mode: str, repetitions: int = 2):
        self.vocabulary = vocabulary
        self.mode = mode
        self.repetitions = repetitions
        self.word_queue = vocabulary * repetitions
        self.correct_count = 0
        self.incorrect_count = 0
        self.current_word = None
        self.current_question = None
    
    def get_next_question(self) -> Dict:
        """Generate next question"""
        if not self.word_queue:
            return None
        
        self.current_word = random.choice(self.word_queue)
        
        if self.mode == 'writing':
            self.current_question = {
                'word': self.current_word['word'],
                'type': self.current_word['type'],
                'meaning': self.current_word['meaning'],
                'usage': self.current_word['usage'],
                'mode': 'writing'
            }
        elif self.mode == 'multiple-choice':
            # Generate 4 options
            other_meanings = [v['meaning'] for v in self.vocabulary if v['word'] != self.current_word['word']]
            
            if len(other_meanings) < 3:
                raise ValueError('Need at least 4 vocabulary entries for multiple choice')
            
            incorrect_options = random.sample(other_meanings, min(3, len(other_meanings)))
            all_options = incorrect_options + [self.current_word['meaning']]
            random.shuffle(all_options)
            
            correct_index = all_options.index(self.current_word['meaning'])
            
            self.current_question = {
                'word': self.current_word['word'],
                'type': self.current_word['type'],
                'meaning': self.current_word['meaning'],
                'usage': self.current_word['usage'],
                'mode': 'multiple-choice',
                'options': all_options,
                'correctIndex': correct_index
            }
        
        return self.current_question
    
    def check_answer(self, user_answer) -> Dict:
        """Check user's answer"""
        if not self.current_word:
            return {'isCorrect': False, 'message': 'No active question'}
        
        is_correct = False
        
        if self.mode == 'writing':
            is_correct = user_answer.strip() == self.current_word['word']
        elif self.mode == 'multiple-choice':
            is_correct = int(user_answer) == self.current_question['correctIndex']
        
        if is_correct:
            # Remove word from queue
            self.word_queue.remove(self.current_word)
            self.correct_count += 1
        else:
            self.incorrect_count += 1
        
        return {
            'isCorrect': is_correct,
            'correctAnswer': self.current_word['word'],
            'remaining': len(self.word_queue),
            'correctCount': self.correct_count,
            'incorrectCount': self.incorrect_count
        }
    
    def get_progress(self) -> Dict:
        """Get progress statistics"""
        total_words = len(self.vocabulary) * self.repetitions
        unique_remaining = len(set(w['word'] for w in self.word_queue))
        
        return {
            'totalWords': total_words,
            'remainingWords': len(self.word_queue),
            'uniqueTotal': len(self.vocabulary),
            'uniqueRemaining': unique_remaining,
            'correctCount': self.correct_count,
            'incorrectCount': self.incorrect_count,
            'completionPercentage': ((total_words - len(self.word_queue)) / total_words * 100) if total_words > 0 else 0
        }

# Global instances
vocab_manager = VocabularyManager()
active_sessions = {}

@app.route('/api/vocabulary/parse', methods=['POST'])
def parse_vocabulary():
    """Parse CSV content and return vocabulary"""
    try:
        data = request.json
        csv_content = data.get('csvContent')
        delimiter = data.get('delimiter', ';')
        
        vocabulary = vocab_manager.parse_csv(csv_content, delimiter)
        vocab_manager.load_vocabulary(vocabulary)
        
        return jsonify({
            'success': True,
            'vocabulary': vocabulary,
            'count': len(vocabulary)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/vocabulary', methods=['GET'])
def get_vocabulary():
    """Get current vocabulary"""
    return jsonify({
        'vocabulary': vocab_manager.get_vocabulary(),
        'count': vocab_manager.get_count()
    })

@app.route('/api/session/start', methods=['POST'])
def start_session():
    """Start a new learning session"""
    try:
        data = request.json
        mode = data.get('mode', 'writing')
        repetitions = data.get('repetitions', 2)
        session_id = data.get('sessionId', 'default')
        
        vocabulary = vocab_manager.get_vocabulary()
        if not vocabulary:
            return jsonify({
                'success': False,
                'error': 'No vocabulary loaded'
            }), 400
        
        if mode == 'multiple-choice' and len(vocabulary) < 4:
            return jsonify({
                'success': False,
                'error': 'Need at least 4 vocabulary entries for multiple choice'
            }), 400
        
        session = LearningSession(vocabulary, mode, repetitions)
        active_sessions[session_id] = session
        
        question = session.get_next_question()
        
        return jsonify({
            'success': True,
            'sessionId': session_id,
            'question': question,
            'progress': session.get_progress()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/session/<session_id>/answer', methods=['POST'])
def submit_answer(session_id):
    """Submit answer for current question"""
    try:
        if session_id not in active_sessions:
            return jsonify({
                'success': False,
                'error': 'Session not found'
            }), 404
        
        session = active_sessions[session_id]
        data = request.json
        user_answer = data.get('answer')
        
        result = session.check_answer(user_answer)
        
        # Get next question if available
        next_question = session.get_next_question() if result['remaining'] > 0 else None
        
        return jsonify({
            'success': True,
            'result': result,
            'nextQuestion': next_question,
            'progress': session.get_progress(),
            'isComplete': result['remaining'] == 0
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/session/<session_id>/progress', methods=['GET'])
def get_progress(session_id):
    """Get session progress"""
    if session_id not in active_sessions:
        return jsonify({
            'success': False,
            'error': 'Session not found'
        }), 404
    
    session = active_sessions[session_id]
    return jsonify({
        'success': True,
        'progress': session.get_progress()
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'vocabulary_count': vocab_manager.get_count(),
        'active_sessions': len(active_sessions)
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
