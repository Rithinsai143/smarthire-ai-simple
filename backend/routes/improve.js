// Resume improvement API
const express = require('express');
const router = express.Router();

// Improve Resume API
router.post('/improve-resume', (req, res) => {
  try {
    const { resumeText } = req.body;

    if (!resumeText) {
      return res.status(400).json({ error: 'Resume text is required' });
    }

    const suggestions = [];

    // Simple improvement logic
    const text = resumeText.toLowerCase();

    // Check for basic elements
    if (!text.includes('email') && !text.includes('@')) {
      suggestions.push("Add your email address for contact");
    }

    if (!text.includes('phone') && !/\d{3}/.test(resumeText)) {
      suggestions.push("Include your phone number");
    }

    if (!text.includes('skill')) {
      suggestions.push("Add a skills section with relevant technologies");
    }

    if (!text.includes('experience') && !text.includes('work')) {
      suggestions.push("Include work experience details");
    }

    if (!text.includes('education') && !text.includes('degree')) {
      suggestions.push("Add education background");
    }

    // Length checks
    if (resumeText.length < 200) {
      suggestions.push("Resume seems short - add more details about your experience");
    }

    // Grammar/basic checks
    if (resumeText.includes('i ') && !resumeText.includes('I ')) {
      suggestions.push("Capitalize 'I' when referring to yourself");
    }

    // Skills suggestions
    if (text.includes('javascript') && !text.includes('react')) {
      suggestions.push("Consider adding React if you work with JavaScript");
    }

    if (text.includes('python') && !text.includes('django') && !text.includes('flask')) {
      suggestions.push("Mention specific Python frameworks you know");
    }

    // Default suggestions if none found
    if (suggestions.length === 0) {
      suggestions.push("Great resume! Consider adding specific achievements with metrics");
      suggestions.push("Include links to your portfolio or GitHub");
      suggestions.push("Tailor your resume for each job application");
    }

    // Highlight keywords in response
    const highlightedText = resumeText
      .replace(/\b(javascript|python|react|node|sql|html|css)\b/gi, '<mark>$1</mark>')
      .replace(/\b(email|phone|skills?|experience|education)\b/gi, '<strong>$1</strong>');

    res.json({
      success: true,
      suggestions: suggestions,
      highlightedResume: highlightedText,
      improvements: suggestions.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to improve resume' });
  }
});

module.exports = router;