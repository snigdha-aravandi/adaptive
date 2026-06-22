# Personalized Adaptive E-Learning System with Competency Graph and Machine Learning

## Overview

The Personalized Adaptive E-Learning System is an intelligent learning platform designed to provide customized learning experiences based on a learner’s performance, knowledge level, and learning behavior.

The system integrates a Competency Graph with Machine Learning techniques to:

* Predict learner mastery
* Identify knowledge gaps
* Dynamically adjust difficulty levels
* Recommend personalized learning paths

This adaptive approach helps learners progress efficiently by offering content that matches their current understanding and learning pace.

---

## Problem Statement

Traditional e-learning platforms generally follow a fixed learning approach, providing the same content to every learner regardless of their:

* Abilities
* Prior knowledge
* Learning pace
* Performance trends

This project addresses those limitations by building an adaptive learning environment that personalizes content and learning progression according to each learner’s performance and competency level.

---

## Objectives

The main objectives of this project are:

* Provide personalized learning experiences
* Model learning concepts using a Competency Graph
* Predict learner mastery using Machine Learning
* Recommend suitable learning resources
* Dynamically adapt learning paths
* Improve learner engagement and learning efficiency

---

## Features

* User Authentication
* Personalized Learning Dashboard
* Competency Graph-Based Learning
* Quiz and Assessment Module
* Mastery Prediction
* Dynamic Difficulty Adjustment
* Learning Path Recommendation
* Performance Tracking
* Progress Monitoring

---

## Tech Stack

### Frontend

* React.js
* HTML5
* CSS3
* JavaScript

### Backend

* Flask / Python
* REST APIs

### Machine Learning

* Scikit-Learn
* Random Forest Classifier
* NumPy
* Pandas

### Database

* SQLite

---

## System Architecture

The system is composed of the following modules:

1. User Interface
2. Learner Profile Module
3. Competency Graph Module
4. Machine Learning Module
5. Recommendation Engine
6. Assessment Module
7. Database Layer

### Architecture Workflow

* The learner interacts with the platform through the User Interface
* Learner data and assessment performance are stored in the Learner Profile Module
* Learning concepts and prerequisite relationships are modeled using the Competency Graph
* The Machine Learning Module predicts learner mastery based on performance features
* The Recommendation Engine suggests the next topic, resource, or difficulty level
* The Assessment Module evaluates learner progress through quizzes and tests
* All data is maintained in the Database Layer

---

## Competency Graph

The Competency Graph represents:

* Learning concepts/topics
* Relationships between concepts
* Prerequisite dependencies
* Learning progression paths

This helps the system ensure that:

* Learners build foundational knowledge first
* Advanced topics are unlocked only after prerequisite mastery
* Personalized topic recommendations follow a structured path

---

## Machine Learning Model

### Random Forest Classifier

The system uses a Random Forest Classifier to predict learner mastery and adapt the learning experience accordingly.

### Input Features

The model uses the following learner performance features:

* Mastery
* Average Score
* Attempts
* Success Rate
* Overall Mastery

### Output Predictions

Based on the input features, the model predicts:

* Predicted Mastery Level
* Recommended Difficulty Level
* Learning Path Recommendation

### Adaptive Behavior

Using these predictions, the system can:

* Increase or decrease question difficulty
* Recommend the next suitable topic
* Prevent progression if prerequisite concepts are not mastered
* Personalize learning paths for each user

---

## How the System Works

1. A learner logs into the platform.
2. The learner selects a subject/topic to begin learning.
3. The system presents learning content and assessments.
4. Quiz and performance data are collected.
5. The Machine Learning model analyzes learner performance.
6. The Competency Graph checks prerequisite completion and topic relationships.
7. The system predicts learner mastery and:

   * adjusts difficulty
   * recommends the next topic
   * suggests resources
   * updates learner progress
8. The learner continues on a personalized adaptive learning path.

---

## Project Modules

### 1. User Authentication

Handles secure login and user access.

### 2. Personalized Learning Dashboard

Displays:

* learner progress
* completed topics
* mastery levels
* recommendations
* performance insights

### 3. Competency Graph Module

Manages concept mapping and prerequisite dependencies.

### 4. Quiz and Assessment Module

Conducts quizzes, evaluates responses, and records learner performance.

### 5. Machine Learning Module

Processes learner data and predicts mastery using a trained model.

### 6. Recommendation Engine

Suggests:

* next topics
* suitable learning resources
* difficulty levels
* personalized learning paths

### 7. Performance Tracking Module

Tracks scores, attempts, mastery progression, and learning history.

---

## Benefits of the System

* Personalized learning experience for every learner
* Better learner engagement
* Reduced unnecessary repetition
* Structured concept progression using prerequisite mapping
* Efficient mastery-based learning
* Data-driven recommendations and adaptive assessments

---

## Future Enhancements

Possible future improvements include:

* Large-scale real-world deployment
* Advanced Deep Learning models
* Natural Language Processing integration
* Real-time analytics dashboard
* Cloud-based deployment
* Enhanced recommendation engine
* Gamification features
* Multi-subject adaptive learning support

---

## Research Contribution

This project is supported by the research work titled:

"Personalized Adaptive E-Learning System with Competency Graph and Machine Learning"

The proposed framework combines:

* Competency Graph Modeling
* Mastery Prediction
* Dynamic Difficulty Adjustment
* Adaptive Learning Path Recommendation

to provide a structured and intelligent learning environment.

---

## Project Team

* Kasarla Shashank Reddy
* Aravandi Snigdhasaee
* Giri Yashwanth

### Guide

Mr. Muralidhar Mourya
Assistant Professor
Department of Computer Science and Engineering
Vardhaman College of Engineering

---

## Institution

Department of Computer Science and Engineering
Vardhaman College of Engineering
Hyderabad, Telangana, India

---

## Conclusion

The Personalized Adaptive E-Learning System successfully integrates Competency Graphs and Machine Learning to build an intelligent adaptive learning platform.

By analyzing learner performance and modeling concept dependencies, the system:

* improves learning efficiency
* reduces unnecessary repetition
* provides personalized recommendations
* dynamically adapts content difficulty and learning progression

This makes the platform a promising solution for next-generation personalized education systems.

---

## Repository Structure

```bash
Personalized-Adaptive-E-Learning-System/
│── frontend/                 # React frontend
│── backend/                  # Flask backend
│── ml_model/                 # Machine learning model and training code
│── database/                 # SQLite database files / schema
│── competency_graph/         # Competency graph logic
│── recommendation_engine/    # Recommendation system logic
│── assessments/              # Quiz and assessment module
│── docs/                     # Documentation / reports / research paper
│── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

* Python 3.x
* Node.js
* npm
* Git

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## Contact

For academic or project-related queries, please contact the project team through the Department of Computer Science and Engineering, Vardhaman College of Engineering.
