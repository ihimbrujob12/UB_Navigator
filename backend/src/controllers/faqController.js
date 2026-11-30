import prisma from '../utils/prisma.js';

// @desc    Get all FAQs
// @route   GET /api/faqs
// @access  Public
export const getFaqs = async (req, res) => {
  try {
    const faqs = await prisma.faq.findMany({
      orderBy: { id: 'asc' },
    });

    return res.status(200).json(faqs);
  } catch (error) {
    console.error('Fetch faqs error:', error);
    return res.status(500).json({ message: 'Error fetching FAQs', error: error.message });
  }
};

// @desc    Create FAQ
// @route   POST /api/faqs
// @access  Private/Admin
export const createFaq = async (req, res) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ message: 'Question and answer are required.' });
    }

    const faq = await prisma.faq.create({
      data: {
        question: question.trim(),
        answer: answer.trim(),
      },
    });

    return res.status(201).json({
      message: 'FAQ created successfully',
      faq,
    });
  } catch (error) {
    console.error('Create faq error:', error);
    return res.status(500).json({ message: 'Error creating FAQ', error: error.message });
  }
};

// @desc    Update FAQ
// @route   PUT /api/faqs/:id
// @access  Private/Admin
export const updateFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer } = req.body;

    const updated = await prisma.faq.update({
      where: { id: parseInt(id, 10) },
      data: {
        question: question !== undefined ? question.trim() : undefined,
        answer: answer !== undefined ? answer.trim() : undefined,
      },
    });

    return res.status(200).json({
      message: 'FAQ updated successfully',
      faq: updated,
    });
  } catch (error) {
    console.error('Update faq error:', error);
    return res.status(500).json({ message: 'Error updating FAQ', error: error.message });
  }
};

// @desc    Delete FAQ
// @route   DELETE /api/faqs/:id
// @access  Private/Admin
export const deleteFaq = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.faq.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('Delete faq error:', error);
    return res.status(500).json({ message: 'Error deleting FAQ', error: error.message });
  }
};
