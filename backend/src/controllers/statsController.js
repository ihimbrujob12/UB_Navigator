import prisma from '../utils/prisma.js';

// @desc    Get system statistics
// @route   GET /api/stats
// @access  Public
export const getStats = async (req, res) => {
  try {
    const [
      totalStudents,
      totalEstablishments,
      totalDepartments,
      totalProgrammes,
      totalGuides,
      totalCompletions,
      totalViews,
      categoriesCount,
    ] = await Promise.all([
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.establishment.count(),
      prisma.department.count(),
      prisma.programme.count(),
      prisma.guide.count({ where: { isPublished: true } }),
      prisma.userProgress.count({ where: { isCompleted: true } }),
      prisma.guide.aggregate({ _sum: { views: true } }),
      prisma.guide.groupBy({
        by: ['category'],
        _count: { id: true },
      }),
    ]);

    return res.status(200).json({
      totalStudents,
      totalEstablishments,
      totalDepartments,
      totalProgrammes,
      totalGuides,
      totalCompletions,
      totalViews: totalViews._sum.views || 0,
      categoriesCount,
    });
  } catch (error) {
    console.error('Fetch stats error:', error);
    return res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};
