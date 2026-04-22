microtopic_lessons = {

    "addition": {
        "definition": "Addition combines two or more numbers to make a total.",
        "intuition": "Think of putting objects together into one group.",
        "example": "Example: 2 + 3 = 5",
        "practice": "Try solving: 7 + 6 = ?"
    },

    "subtraction": {
        "definition": "Subtraction removes one number from another.",
        "intuition": "Think of taking objects away from a group.",
        "example": "Example: 5 - 2 = 3",
        "practice": "Try solving: 9 - 4 = ?"
    },

    "multiplication": {
        "definition": "Multiplication is repeated addition.",
        "intuition": "3 × 4 means adding 3 four times.",
        "example": "Example: 3 × 4 = 12",
        "practice": "Try solving: 6 × 5 = ?"
    },

    "division": {
        "definition": "Division splits a number into equal parts.",
        "intuition": "Think of sharing items equally among people.",
        "example": "Example: 12 ÷ 4 = 3",
        "practice": "Try solving: 15 ÷ 3 = ?"
    }

}
question_bank = [
    {
        "id": 1,
        "question": "what is 2+2?",
        "options": [2, 3, 4, 5],
        "answer": 4,
        "topic": "math_basics",
        "difficulty":"easy",
        "microtopic":"addition"
    },
    {
        "id": 2,
        "question": "what is 4+5?",
        "options": [2, 3, 4, 9],
        "answer": 9,
        "topic": "math_basics",
        "difficulty":"easy",
        "microtopic":"addition"

        
    },
    {
        "id": 3,
        "question": "what is 9+10?",
        "options": [2, 3, 19, 5],
        "answer": 19,
        "topic": "math_basics",
        "difficulty":"medium",
        "microtopic":"addition"

    },
    
    {
        "id": 4,
        "question": "what is 5+10?",
        "options": [2, 3, 4, 15],
        "answer": 15,
        "topic": "math_basics",
        "difficulty":"medium",
        "microtopic":"addition"
    },
    {
        "id": 5,
        "question": "what is 3-1?",
        "options": [2, 3, 4, 5],
        "answer": 2,
        "topic": "math_basics",
        "difficulty":"easy",
        "microtopic":"subtraction"
    },
    {
        "id": 6,
        "question": "what is 2x9?",
        "options": [2, 3, 4, 5, 18],
        "answer": 18,
        "topic": "math_basics",
        "difficulty":"hard",
        "microtopic":"multiplication"
    },
    {
        "id": 7,
        "question": "what is 19+10?",
        "options": [2, 3, 29, 5],
        "answer": 29,
        "topic": "math_basics",
        "difficulty":"hard",
        "microtopic":"addition"

    },
    {
        "id": 8,
        "question": "what is 8 - 3?",
        "options": [4,5,6,7],
        "answer": 5,
        "topic": "math_basics",
        "difficulty": "medium",
        "microtopic": "subtraction"
    }

]
flashcard_bank={ # we later replace with
    "addition": [
        "Addition combines two or more numbers",
        "Example: 2 + 3 = 5"
    ],

    "subtraction": [
        "Subtraction removes quantity",
        "Example: 5 − 2 = 3"
    ],

    "multiplication": [
        "Multiplication is repeated addition",
        "Example: 3 × 4 = 12"
    ],

    "division": [
        "Division splits numbers equally",
        "Example: 12 ÷ 4 = 3"
    ]
}

microtopic_descriptions={
    "addition":"combining quantities together total sum arithmetic numbers",
    "subtraction":"removing quantities difference arithmetic numbers",
    "multiplication":"repeated addition scaling quantities arithmetic numbers",
    "division":"splitting quantities equal group arithmetic numbers"
}

concept_prerequisites={
    "addition":[],
    "subtraction":["addition"],
    "multiplication":["addition"],
    "division":["multiplication"]
}

concept_patterns={
    "arithmetic_composition":[
        "addition",
        "multiplication",
        "division"
    ],
    "inverse_operations":[
        "addition",
        "subtraction"
    ]
}

pattern_lessons={
    "arithmetic_composition":
        "Arithmetic composition means combining operations step-by-step. Example: (3 + 2) × 4 requires solving addition first, then multiplication.",
    "inverse_operations":
        "Inverse operations undo each other. Example: addition and subtraction reverse each other’s effect."
}

pattern_to_microtopics={
    "arithmetic_composition":[
        "addition",
        "multiplication"
    ]
}
topic_roadmap = {
    "math_basics":[
        "addition",
        "subtraction",
        "multiplication",
        "division"
    ],
    "dsa":[
        "arrays",
        "time complexity",
        "recursion",
        "linked list"
    ]
}
