import prisma from '../utils/prisma.js';

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
export const getAnnouncements = async (req, res) => {
  try {
    const announcements = await prisma.announcement.findMany({
      orderBy: [{ isUrgent: 'desc' }, { createdAt: 'desc' }],
    });

    return res.status(200).json(announcements);
  } catch (error) {
    console.error('Fetch announcements error:', error);
    return res.status(500).json({ message: 'Error fetching announcements', error: error.message });
  }
};

// @desc    Create announcement
// @route   POST /api/announcements
// @access  Private/Admin
export const createAnnouncement = async (req, res) => {
  try {
    const { title, content, isUrgent = false } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    const announcement = await prisma.announcement.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        isUrgent: Boolean(isUrgent),
      },
    });

    return res.status(201).json({
      message: 'Announcement published successfully',
      announcement,
    });
  } catch (error) {
    console.error('Create announcement error:', error);
    return res.status(500).json({ message: 'Error creating announcement', error: error.message });
  }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Private/Admin
export const updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, isUrgent } = req.body;

    const updated = await prisma.announcement.update({
      where: { id: parseInt(id, 10) },
      data: {
        title: title !== undefined ? title.trim() : undefined,
        content: content !== undefined ? content.trim() : undefined,
        isUrgent: isUrgent !== undefined ? Boolean(isUrgent) : undefined,
      },
    });

    return res.status(200).json({
      message: 'Announcement updated successfully',
      announcement: updated,
    });
  } catch (error) {
    console.error('Update announcement error:', error);
    return res.status(500).json({ message: 'Error updating announcement', error: error.message });
  }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private/Admin
export const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.announcement.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    console.error('Delete announcement error:', error);
    return res.status(500).json({ message: 'Error deleting announcement', error: error.message });
  }
};
