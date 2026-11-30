import prisma from '../utils/prisma.js';

// @desc    Get all guides tracked by current student
// @route   GET /api/progress/my-guides
// @access  Private
export const getMyGuides = async (req, res) => {
  try {
    const userId = req.user.id;

    const progresses = await prisma.userProgress.findMany({
      where: { userId },
      include: {
        guide: {
          include: {
            establishment: {
              select: { id: true, name: true, shortName: true },
            },
            department: {
              select: { id: true, name: true },
            },
            steps: {
              orderBy: { stepNumber: 'asc' },
              select: { id: true, stepNumber: true, title: true, locationTip: true },
            },
            requirements: true,
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    // Calculate completion percentage and enrich data
    const enriched = progresses.map((p) => {
      const totalSteps = p.guide.steps.length || 1;
      const percentage = p.isCompleted
        ? 100
        : Math.min(100, Math.round(((p.currentStep - 1) / totalSteps) * 100));

      return {
        ...p,
        totalSteps,
        percentage,
      };
    });

    return res.status(200).json(enriched);
  } catch (error) {
    console.error('Fetch my-guides error:', error);
    return res.status(500).json({ message: 'Error fetching progress', error: error.message });
  }
};

// @desc    Start tracking a guide
// @route   POST /api/progress/start/:guideId
// @access  Private
export const startGuide = async (req, res) => {
  try {
    const userId = req.user.id;
    const guideId = parseInt(req.params.guideId, 10);

    const guide = await prisma.guide.findUnique({
      where: { id: guideId },
      include: { steps: true },
    });

    if (!guide) {
      return res.status(404).json({ message: 'Guide not found' });
    }

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_guideId: {
          userId,
          guideId,
        },
      },
      create: {
        userId,
        guideId,
        currentStep: 1,
        isCompleted: false,
      },
      update: {}, // keep existing if already started
      include: {
        guide: {
          include: {
            steps: { orderBy: { stepNumber: 'asc' } },
          },
        },
      },
    });

    const totalSteps = progress.guide.steps.length || 1;
    const percentage = progress.isCompleted
      ? 100
      : Math.min(100, Math.round(((progress.currentStep - 1) / totalSteps) * 100));

    return res.status(200).json({
      message: 'Guide started successfully',
      progress: {
        ...progress,
        totalSteps,
        percentage,
      },
    });
  } catch (error) {
    console.error('Start guide error:', error);
    return res.status(500).json({ message: 'Error starting guide', error: error.message });
  }
};

// @desc    Update progress step or completion
// @route   PUT /api/progress/update/:guideId
// @access  Private
export const updateProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const guideId = parseInt(req.params.guideId, 10);
    const { currentStep, isCompleted } = req.body;

    const guide = await prisma.guide.findUnique({
      where: { id: guideId },
      include: { steps: true },
    });

    if (!guide) {
      return res.status(404).json({ message: 'Guide not found' });
    }

    const totalSteps = guide.steps.length || 1;
    const stepNum = currentStep ? parseInt(currentStep, 10) : 1;
    const completed = isCompleted !== undefined ? Boolean(isCompleted) : stepNum > totalSteps;

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_guideId: {
          userId,
          guideId,
        },
      },
      create: {
        userId,
        guideId,
        currentStep: stepNum,
        isCompleted: completed,
      },
      update: {
        currentStep: stepNum,
        isCompleted: completed,
      },
      include: {
        guide: {
          include: {
            steps: { orderBy: { stepNumber: 'asc' } },
          },
        },
      },
    });

    const percentage = progress.isCompleted
      ? 100
      : Math.min(100, Math.round(((progress.currentStep - 1) / totalSteps) * 100));

    return res.status(200).json({
      message: 'Progress updated',
      progress: {
        ...progress,
        totalSteps,
        percentage,
      },
    });
  } catch (error) {
    console.error('Update progress error:', error);
    return res.status(500).json({ message: 'Error updating progress', error: error.message });
  }
};

// @desc    Reset guide progress
// @route   DELETE /api/progress/reset/:guideId
// @access  Private
export const resetProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const guideId = parseInt(req.params.guideId, 10);

    await prisma.userProgress.deleteMany({
      where: {
        userId,
        guideId,
      },
    });

    return res.status(200).json({ message: 'Progress reset successfully' });
  } catch (error) {
    console.error('Reset progress error:', error);
    return res.status(500).json({ message: 'Error resetting progress', error: error.message });
  }
};
