import prisma from '../utils/prisma.js';

// @desc    Get all programmes (optional ?departmentId=)
// @route   GET /api/programmes
// @access  Public
export const getAllProgrammes = async (req, res) => {
  try {
    const { departmentId, establishmentId } = req.query;

    const where = {};
    if (departmentId) {
      where.departmentId = parseInt(departmentId, 10);
    }
    if (establishmentId) {
      where.department = {
        establishmentId: parseInt(establishmentId, 10),
      };
    }

    const programmes = await prisma.programme.findMany({
      where,
      include: {
        department: {
          include: {
            establishment: {
              select: { id: true, name: true, shortName: true },
            },
          },
        },
        _count: {
          select: { guides: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    return res.status(200).json(programmes);
  } catch (error) {
    console.error('Fetch programmes error:', error);
    return res.status(500).json({ message: 'Error fetching programmes', error: error.message });
  }
};

// @desc    Get single programme by id or code
// @route   GET /api/programmes/:id
// @access  Public
export const getProgrammeById = async (req, res) => {
  try {
    const { id } = req.params;
    const isNum = !isNaN(id);

    const programme = await prisma.programme.findFirst({
      where: isNum ? { id: parseInt(id, 10) } : { code: id.toUpperCase() },
      include: {
        department: {
          include: {
            establishment: true,
          },
        },
        guides: {
          where: { isPublished: true },
          include: {
            steps: { select: { id: true } },
            requirements: true,
          },
        },
      },
    });

    if (!programme) {
      return res.status(404).json({ message: 'Programme not found' });
    }

    return res.status(200).json(programme);
  } catch (error) {
    console.error('Fetch programme error:', error);
    return res.status(500).json({ message: 'Error fetching programme details', error: error.message });
  }
};

// @desc    Create programme
// @route   POST /api/programmes
// @access  Private/Admin
export const createProgramme = async (req, res) => {
  try {
    const { name, code, duration, description, departmentId } = req.body;

    if (!name || !code || !duration || !description || !departmentId) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const programme = await prisma.programme.create({
      data: {
        name: name.trim(),
        code: code.trim().toUpperCase(),
        duration: duration.trim(),
        description: description.trim(),
        departmentId: parseInt(departmentId, 10),
      },
      include: {
        department: {
          include: { establishment: true },
        },
      },
    });

    return res.status(201).json({
      message: 'Programme created successfully',
      programme,
    });
  } catch (error) {
    console.error('Create programme error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ message: 'A programme with this code already exists.' });
    }
    return res.status(500).json({ message: 'Failed to create programme', error: error.message });
  }
};

// @desc    Update programme
// @route   PUT /api/programmes/:id
// @access  Private/Admin
export const updateProgramme = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, duration, description, departmentId } = req.body;

    const updated = await prisma.programme.update({
      where: { id: parseInt(id, 10) },
      data: {
        name: name !== undefined ? name.trim() : undefined,
        code: code !== undefined ? code.trim().toUpperCase() : undefined,
        duration: duration !== undefined ? duration.trim() : undefined,
        description: description !== undefined ? description.trim() : undefined,
        departmentId: departmentId !== undefined ? parseInt(departmentId, 10) : undefined,
      },
      include: {
        department: true,
      },
    });

    return res.status(200).json({
      message: 'Programme updated successfully',
      programme: updated,
    });
  } catch (error) {
    console.error('Update programme error:', error);
    return res.status(500).json({ message: 'Failed to update programme', error: error.message });
  }
};

// @desc    Delete programme
// @route   DELETE /api/programmes/:id
// @access  Private/Admin
export const deleteProgramme = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.programme.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'Programme deleted successfully' });
  } catch (error) {
    console.error('Delete programme error:', error);
    return res.status(500).json({ message: 'Failed to delete programme', error: error.message });
  }
};
