const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({ margin: 50, size: 'A4' });
doc.pipe(fs.createWriteStream('C:/Users/chait/Desktop/Campus Compass/public/pdfs/Campus_Compass_Fresher_Guide.pdf'));

// Colors
const primary = '#8B1E3F';
const text = '#222222';
const secondaryText = '#555555';

// Fonts
// pdfkit includes built-in standard fonts: Helvetica, Helvetica-Bold

// Welcome Section
doc.font('Helvetica-Bold').fontSize(24).fillColor(primary).text('Campus Compass', { align: 'center' });
doc.font('Helvetica').fontSize(14).fillColor(secondaryText).text('Your Complete Fresher Guide', { align: 'center' });
doc.moveDown(0.5);
doc.font('Helvetica').fontSize(12).text('Amrita Vishwa Vidyapeetham\nAmaravati Campus', { align: 'center' });
doc.moveDown(2);

// Helper to add sections
function addSection(title, contentFn) {
  doc.font('Helvetica-Bold').fontSize(14).fillColor(primary).text(title.toUpperCase(), { underline: true });
  doc.moveDown(0.5);
  doc.font('Helvetica').fontSize(11).fillColor(text);
  contentFn();
  doc.moveDown(1.5);
}

// Attendance
addSection('Attendance', () => {
  doc.list([
    'Minimum 75% attendance required',
    'Attendance shortage leads to FA grade',
    'Duty leave supported with proper approvals',
    'Medical leave requires certificate'
  ], { bulletRadius: 2 });
});

// Exams
addSection('Exams', () => {
  doc.text('Continuous evaluation from Day 1 to Day 90:');
  doc.moveDown(0.3);
  doc.list([
    'Assignments & Quizzes',
    'Assessments & Lab Exams',
    'Mid-Term Exams',
    'End-Semester Exams'
  ], { bulletRadius: 2 });
});

// CGPA & Grading
addSection('CGPA & Grading', () => {
  doc.text('Grade Scale Summary:');
  doc.moveDown(0.3);
  doc.text('O = 10    A+ = 9.5    A = 9    B+ = 8    B = 7    C = 6    P = 5    F = 0    FA = 0', { indent: 15 });
});

// Important Campus Locations
addSection('Important Campus Locations', () => {
  doc.list([
    'Library', 'Clinic', 'Admission Office', 'Student Affairs Office', 'ICTS', 'Exam Cell'
  ], { bulletRadius: 2, columns: 2 });
});

// Hostel Information
addSection('Hostel Information', () => {
  doc.text('Breakfast: 7:30 AM - 9:00 AM');
  doc.text('Lunch: 12:30 PM - 2:30 PM');
  doc.text('Snacks: 5:15 PM - 5:45 PM');
  doc.text('Dinner: 7:30 PM - 9:00 PM');
});

// Transport
addSection('Transport', () => {
  doc.list([
    'Campus arrival target: 8:40 AM',
    'College buses generally leave campus around: 5:00 PM'
  ], { bulletRadius: 2 });
});

// Clubs
addSection('Clubs', () => {
  doc.text('Include all major clubs:');
  doc.moveDown(0.3);
  doc.list([
    'Chakravyuha', 'Robotics Club AVV', 'Avinya', 'Prachurya', 'Drsya',
    'ReLU', 'Nritya Sparsh', 'Avisruta Sports Club', 'Saptaswara', 'Advika'
  ], { bulletRadius: 2, columns: 2 });
});

// First Week Tips
addSection('First Week Tips', () => {
  doc.list([
    'Arrive before 8:55 AM', 'Explore the campus', 'Meet classmates', 
    'Visit the library', 'Join a club', 'Learn AUMS basics', 'Build connections'
  ], { bulletRadius: 2, columns: 2 });
});

// Final Senior Advice
addSection('Final Senior Advice', () => {
  doc.font('Helvetica-Bold').fontSize(12).text('Grades matter. Skills matter too.', { align: 'center' });
  doc.moveDown(0.5);
  doc.font('Helvetica').text('Do not panic about marks.\nLearn consistently.\nEnjoy your college journey.', { align: 'center' });
});

doc.end();
console.log('PDF generated successfully!');
