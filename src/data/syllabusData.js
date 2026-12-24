export const MODULES = [
  { id: 'mod1', num: 'I', title: 'Basics of Data Science', short: 'AI/ML/DS, Process, Data Types, NumPy' },
  { id: 'mod2', num: 'II', title: 'Toolboxes for Data Scientists', short: 'NumPy, Pandas, SciPy, Scikit-learn, Viz' },
  { id: 'mod3', num: 'III', title: 'Data Analysis & Analytics', short: '4 Analytics Types, EDA, Correlation' },
  { id: 'mod4', num: 'IV', title: 'Dimensionality Reduction & Feature Eng.', short: 'PCA, LDA, t-SNE, SVD, Feature Selection' },
  { id: 'mod5', num: 'V', title: 'Data Models', short: 'Regression, Classification, Clustering' },
  { id: 'mod6', num: 'VI', title: 'Model Evaluation', short: 'Metrics, Confusion Matrix, CV, Overfitting' },
  { id: 'mod7', num: 'VII', title: 'Recommendation Systems', short: 'Collaborative, Content-Based, Hybrid' },
  { id: 'mod8', num: 'VIII', title: 'Data Visualization', short: 'Matplotlib, Seaborn, Maps, Time Series' },
  { id: 'mod9', num: 'IX', title: 'Advanced Data Visualization', short: '3D Plots, Facet Grids, Plotly, Tableau/BI' },
  { id: 'mod10', num: 'X', title: 'Ethics and Data Science', short: 'Responsible DS, 5 Cs, Regulations, Future' },
];

export const SAMPLE_DATASET = [
  { Student_ID: 'S01', Department: 'CS', Study_Hours: 6.5, Attendance: 92, Assignments: 88, Midterm_Score: 84, Final_Score: 89 },
  { Student_ID: 'S02', Department: 'AI', Study_Hours: 8.0, Attendance: 96, Assignments: 94, Midterm_Score: 91, Final_Score: 95 },
  { Student_ID: 'S03', Department: 'DS', Study_Hours: 4.0, Attendance: 78, Assignments: 72, Midterm_Score: 68, Final_Score: 71 },
  { Student_ID: 'S04', Department: 'CS', Study_Hours: 5.5, Attendance: 85, Assignments: null, Midterm_Score: 76, Final_Score: 80 },
  { Student_ID: 'S05', Department: 'AI', Study_Hours: 7.2, Attendance: 90, Assignments: 89, Midterm_Score: 86, Final_Score: 90 },
  { Student_ID: 'S06', Department: 'DS', Study_Hours: 3.0, Attendance: 70, Assignments: 65, Midterm_Score: 60, Final_Score: 63 },
  { Student_ID: 'S07', Department: 'CS', Study_Hours: 9.0, Attendance: 98, Assignments: 97, Midterm_Score: 95, Final_Score: 97 },
  { Student_ID: 'S08', Department: 'AI', Study_Hours: 5.0, Attendance: 82, Assignments: 79, Midterm_Score: null, Final_Score: 77 },
  { Student_ID: 'S09', Department: 'DS', Study_Hours: 6.0, Attendance: 88, Assignments: 85, Midterm_Score: 81, Final_Score: 84 },
  { Student_ID: 'S10', Department: 'CS', Study_Hours: 7.5, Attendance: 93, Assignments: 91, Midterm_Score: 88, Final_Score: 92 },
  { Student_ID: 'S11', Department: 'AI', Study_Hours: 2.5, Attendance: 65, Assignments: 60, Midterm_Score: 55, Final_Score: 58 },
  { Student_ID: 'S12', Department: 'DS', Study_Hours: 8.5, Attendance: 95, Assignments: 93, Midterm_Score: 90, Final_Score: 94 },
];

export const MOVIES_DATA = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi / Thriller', year: 2010, rating: 8.8, tags: ['mind-bending', 'dreams', 'scifi', 'action', 'nolan'] },
  { id: 2, title: 'Interstellar', genre: 'Sci-Fi / Drama', year: 2014, rating: 8.7, tags: ['space', 'time', 'scifi', 'emotional', 'nolan'] },
  { id: 3, title: 'The Matrix', genre: 'Sci-Fi / Action', year: 1999, rating: 8.7, tags: ['simulation', 'scifi', 'action', 'mind-bending', 'cyberpunk'] },
  { id: 4, title: 'The Dark Knight', genre: 'Action / Crime', year: 2008, rating: 9.0, tags: ['superhero', 'crime', 'action', 'thriller', 'nolan'] },
  { id: 5, title: 'Shutter Island', genre: 'Mystery / Thriller', year: 2010, rating: 8.2, tags: ['mind-bending', 'mystery', 'thriller', 'psychological'] },
  { id: 6, title: 'Arrival', genre: 'Sci-Fi / Mystery', year: 2016, rating: 7.9, tags: ['space', 'scifi', 'time', 'emotional', 'mystery'] },
  { id: 7, title: 'Blade Runner 2049', genre: 'Sci-Fi / Neo-Noir', year: 2017, rating: 8.0, tags: ['cyberpunk', 'scifi', 'mystery', 'visuals'] },
  { id: 8, title: '3 Idiots', genre: 'Comedy / Drama', year: 2009, rating: 8.4, tags: ['college', 'comedy', 'emotional', 'friendship', 'inspiration'] },
  { id: 9, title: 'Taare Zameen Par', genre: 'Drama / Family', year: 2007, rating: 8.3, tags: ['emotional', 'inspiration', 'education', 'family'] },
  { id: 10, title: 'The Social Network', genre: 'Biography / Drama', year: 2010, rating: 7.8, tags: ['tech', 'college', 'drama', 'startup'] },
];

export const ETHICS_CASE_STUDY = {
  title: 'Predictive Student Dropout Model at a University',
  scenario:
    'A university builds a Machine Learning model to predict which first-year students are at risk of dropping out. The dataset includes attendance, grades, ZIP code, family income, and library visits. The model achieves 91% accuracy, but an audit reveals it flags students from lower-income ZIP codes at 2.4x the rate of others with identical grades.',
  options: [
    {
      id: 'A',
      label: 'Deploy the model as-is because 91% accuracy is high.',
      isResponsible: false,
      explanation:
        'Unacceptable. High overall accuracy can hide severe algorithmic bias against specific demographic groups. Deploying this would violate Fairness and Transparency principles.',
    },
    {
      id: 'B',
      label: 'Remove proxy features (ZIP code, family income), audit fairness metrics, and use predictions only to offer supportive tutoring.',
      isResponsible: true,
      explanation:
        'Best Practice! Removing sensitive/proxy attributes reduces disparate impact, and using the model for positive intervention (tutoring) rather than punitive action aligns with Responsible Data Science and the Five Cs.',
    },
    {
      id: 'C',
      label: 'Sell the student risk scores to third-party educational loan providers.',
      isResponsible: false,
      explanation:
        'Severe violation of Data Ownership, Consent, and Privacy regulations (e.g., GDPR / FERPA). Student data must never be monetized without explicit informed consent.',
    },
  ],
};
