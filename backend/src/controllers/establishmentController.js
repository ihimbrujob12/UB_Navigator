import prisma from '../utils/prisma.js';

// @desc    Get all establishments
// @route   GET /api/establishments
// @access  Public
export const getAllEstablishments = async (req, res) => {
  try {
    const establishments = await prisma.establishment.findMany({
      include: {
        departments: {
          select: {
            id: true,
            name: true,
            sortOrder: true,
          },
          orderBy: { sortOrder: 'asc' },
        },
        _count: {
          select: {
            departments: true,
            guides: true,
            studentProfiles: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    });

    return res.status(200).json(establishments);
  } catch (error) {
    console.error('Fetch establishments error:', error);
    return res.status(500).json({ message: 'Error fetching establishments', error: error.message });
  }
};

// @desc    Get single establishment by id or shortName
// @route   GET /api/establishments/:id
// @access  Public
export const getEstablishmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const isNum = !isNaN(id);

    const establishment = await prisma.establishment.findFirst({
      where: isNum ? { id: parseInt(id, 10) } : { shortName: id.toUpperCase() },
      include: {
        departments: {
          include: {
            programmes: true,
            _count: { select: { guides: true } },
          },
          orderBy: { sortOrder: 'asc' },
        },
        guides: {
          where: { isPublished: true },
          include: {
            steps: { select: { id: true } },
            requirements: true,
          },
        },
        _count: {
          select: {
            departments: true,
            guides: true,
          },
        },
      },
    });

    if (!establishment) {
      return res.status(404).json({ message: 'Establishment not found' });
    }

    return res.status(200).json(establishment);
  } catch (error) {
    console.error('Fetch establishment error:', error);
    return res.status(500).json({ message: 'Error fetching establishment details', error: error.message });
  }
};

// @desc    Create new establishment
// @route   POST /api/establishments
// @access  Private/Admin
export const createEstablishment = async (req, res) => {
  try {
    const { name, shortName, description, location } = req.body;

    if (!name || !shortName || !description || !location) {
      return res.status(400).json({ message: 'Name, shortName, description and location are required.' });
    }

    let image = null;
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      image = req.body.image;
    }

    const establishment = await prisma.establishment.create({
      data: {
        name: name.trim(),
        shortName: shortName.trim().toUpperCase(),
        description: description.trim(),
        location: location.trim(),
        image,
      },
    });

    return res.status(201).json({
      message: 'Establishment created successfully',
      establishment,
    });
  } catch (error) {
    console.error('Create establishment error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ message: 'An establishment with this short name already exists.' });
    }
    return res.status(500).json({ message: 'Failed to create establishment', error: error.message });
  }
};

// @desc    Update establishment
// @route   PUT /api/establishments/:id
// @access  Private/Admin
export const updateEstablishment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, shortName, description, location } = req.body;

    let image = undefined;
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
      image = req.body.image;
    }

    const updated = await prisma.establishment.update({
      where: { id: parseInt(id, 10) },
      data: {
        name: name !== undefined ? name.trim() : undefined,
        shortName: shortName !== undefined ? shortName.trim().toUpperCase() : undefined,
        description: description !== undefined ? description.trim() : undefined,
        location: location !== undefined ? location.trim() : undefined,
        image,
      },
    });

    return res.status(200).json({
      message: 'Establishment updated successfully',
      establishment: updated,
    });
  } catch (error) {
    console.error('Update establishment error:', error);
    return res.status(500).json({ message: 'Failed to update establishment', error: error.message });
  }
};

// @desc    Delete establishment
// @route   DELETE /api/establishments/:id
// @access  Private/Admin
export const deleteEstablishment = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.establishment.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'Establishment deleted successfully' });
  } catch (error) {
    console.error('Delete establishment error:', error);
    return res.status(500).json({ message: 'Failed to delete establishment', error: error.message });
  }
};
