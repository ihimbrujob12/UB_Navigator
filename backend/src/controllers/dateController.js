import prisma from '../utils/prisma.js';

// @desc    Get all important dates
// @route   GET /api/important-dates
// @access  Public
export const getDates = async (req, res) => {
  try {
    const dates = await prisma.importantDate.findMany({
      orderBy: { eventDate: 'asc' },
    });

    return res.status(200).json(dates);
  } catch (error) {
    console.error('Fetch dates error:', error);
    return res.status(500).json({ message: 'Error fetching dates', error: error.message });
  }
};

// @desc    Create important date
// @route   POST /api/important-dates
// @access  Private/Admin
export const createDate = async (req, res) => {
  try {
    const { title, eventDate, description } = req.body;

    if (!title || !eventDate || !description) {
      return res.status(400).json({ message: 'Title, eventDate, and description are required.' });
    }

    const date = await prisma.importantDate.create({
      data: {
        title: title.trim(),
        eventDate: new Date(eventDate),
        description: description.trim(),
      },
    });

    return res.status(201).json({
      message: 'Important date added successfully',
      date,
    });
  } catch (error) {
    console.error('Create date error:', error);
    return res.status(500).json({ message: 'Error adding date', error: error.message });
  }
};

// @desc    Update important date
// @route   PUT /api/important-dates/:id
// @access  Private/Admin
export const updateDate = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, eventDate, description } = req.body;

    const updated = await prisma.importantDate.update({
      where: { id: parseInt(id, 10) },
      data: {
        title: title !== undefined ? title.trim() : undefined,
        eventDate: eventDate !== undefined ? new Date(eventDate) : undefined,
        description: description !== undefined ? description.trim() : undefined,
      },
    });

    return res.status(200).json({
      message: 'Date updated successfully',
      date: updated,
    });
  } catch (error) {
    console.error('Update date error:', error);
    return res.status(500).json({ message: 'Error updating date', error: error.message });
  }
};

// @desc    Delete important date
// @route   DELETE /api/important-dates/:id
// @access  Private/Admin
export const deleteDate = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.importantDate.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'Date deleted successfully' });
  } catch (error) {
    console.error('Delete date error:', error);
    return res.status(500).json({ message: 'Error deleting date', error: error.message });
  }
};
