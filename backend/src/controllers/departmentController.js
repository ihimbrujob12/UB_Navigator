import prisma from '../utils/prisma.js';

// @desc    Get all departments (optional ?establishmentId=)
// @route   GET /api/departments
// @access  Public
export const getAllDepartments = async (req, res) => {
  try {
    const { establishmentId } = req.query;

    const where = {};
    if (establishmentId) {
      where.establishmentId = parseInt(establishmentId, 10);
    }

    const departments = await prisma.department.findMany({
      where,
      include: {
        establishment: {
          select: { id: true, name: true, shortName: true },
        },
        programmes: true,
        _count: {
          select: {
            programmes: true,
            guides: true,
          },
        },
      },
      orderBy: { sortOrder: 'asc' },
    });

    return res.status(200).json(departments);
  } catch (error) {
    console.error('Fetch departments error:', error);
    return res.status(500).json({ message: 'Error fetching departments', error: error.message });
  }
};

// @desc    Get single department by id
// @route   GET /api/departments/:id
// @access  Public
export const getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const department = await prisma.department.findUnique({
      where: { id: parseInt(id, 10) },
      include: {
        establishment: true,
        programmes: {
          include: {
            _count: { select: { guides: true } },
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

    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }

    return res.status(200).json(department);
  } catch (error) {
    console.error('Fetch department error:', error);
    return res.status(500).json({ message: 'Error fetching department details', error: error.message });
  }
};

// @desc    Create department
// @route   POST /api/departments
// @access  Private/Admin
export const createDepartment = async (req, res) => {
  try {
    const { name, establishmentId } = req.body;

    if (!name || !establishmentId) {
      return res.status(400).json({ message: 'Name and establishmentId are required.' });
    }

    const department = await prisma.department.create({
      data: {
        name: name.trim(),
        establishmentId: parseInt(establishmentId, 10),
      },
      include: {
        establishment: true,
      },
    });

    return res.status(201).json({
      message: 'Department created successfully',
      department,
    });
  } catch (error) {
    console.error('Create department error:', error);
    return res.status(500).json({ message: 'Failed to create department', error: error.message });
  }
};

// @desc    Update department
// @route   PUT /api/departments/:id
// @access  Private/Admin
export const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, establishmentId } = req.body;

    const updated = await prisma.department.update({
      where: { id: parseInt(id, 10) },
      data: {
        name: name !== undefined ? name.trim() : undefined,
        establishmentId: establishmentId !== undefined ? parseInt(establishmentId, 10) : undefined,
      },
      include: {
        establishment: true,
      },
    });

    return res.status(200).json({
      message: 'Department updated successfully',
      department: updated,
    });
  } catch (error) {
    console.error('Update department error:', error);
    return res.status(500).json({ message: 'Failed to update department', error: error.message });
  }
};

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Private/Admin
export const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.department.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'Department deleted successfully' });
  } catch (error) {
    console.error('Delete department error:', error);
    return res.status(500).json({ message: 'Failed to delete department', error: error.message });
  }
};
