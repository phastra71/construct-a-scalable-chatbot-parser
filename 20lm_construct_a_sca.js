// Importing required dependencies
const natural = require('natural');
const tokenizer = new natural.WordTokenizer();

// Defining the chatbot parser class
class ChatbotParser {
  constructor(intentMap, entityMap) {
    this.intentMap = intentMap;
    this.entityMap = entityMap;
    this.classifier = new natural.BayesClassifier();
  }

  // Method to train the parser
  train(data) {
    data.forEach((example) => {
      this.classifier.addDocument(example.text, example.intent);
    });
    this.classifier.train();
  }

  // Method to parse user input
  parse(input) {
    const tokens = tokenizer.tokenize(input);
    const entities = this.extractEntities(tokens);
    const intent = this.classifier.classify(input);
    return { intent, entities };
  }

  // Method to extract entities from user input
  extractEntities(tokens) {
    const entities = {};
    tokens.forEach((token) => {
      if (this.entityMap[token]) {
        entities[token] = this.entityMap[token];
      }
    });
    return entities;
  }
}

// Example usage
const intentMap = {
  greetings: 'greeting',
  goodbye: 'goodbye',
  book_flight: 'book_flight',
};

const entityMap = {
  'what': 'query',
  'is': 'query',
  'your': 'possessive',
  'name': 'name',
  'John': 'name',
};

const parser = new ChatbotParser(intentMap, entityMap);

const trainingData = [
  { text: 'Hello', intent: 'greetings' },
  { text: 'What is your name?', intent: 'greetings' },
  { text: 'Book a flight to New York', intent: 'book_flight' },
  { text: 'Goodbye', intent: 'goodbye' },
];

parser.train(trainingData);

const userInput = 'What is your name?';
const result = parser.parse(userInput);
console.log(result);