import prisma from '../utils/prisma.js';
import { slugify } from '../utils/slugify.js';

// @desc    Get all guides with search and filters
// @route   GET /api/guides
// @access  Public
export const getAllGuides = async (req, res) => {
  try {
    const {
      q,
      category,
      establishmentId,
      departmentId,
      programmeId,
      level,
      isPublished,
      limit,
    } = req.query;

    const where = {};

    // Filter published guides unless admin query specifies
    if (isPublished !== undefined) {
      where.isPublished = isPublished === 'true';
    } else {
      where.isPublished = true;
    }

    if (category) {
      where.category = category.toUpperCase();
    }

    if (establishmentId) {
      where.establishmentId = parseInt(establishmentId, 10);
    }

    if (departmentId) {
      where.departmentId = parseInt(departmentId, 10);
    }

    if (programmeId) {
      where.programmeId = parseInt(programmeId, 10);
    }

    if (level) {
      where.level = parseInt(level, 10);
    }

    if (q) {
      const searchTerm = q.trim();
      where.OR = [
        { title: { contains: searchTerm } },
        { summary: { contains: searchTerm } },
        {
          steps: {
            some: {
              OR: [
                { title: { contains: searchTerm } },
                { description: { contains: searchTerm } },
                { locationTip: { contains: searchTerm } },
              ],
            },
          },
        },
      ];
    }

    const guides = await prisma.guide.findMany({
      where,
      include: {
        establishment: {
          select: { id: true, name: true, shortName: true, location: true },
        },
        department: {
          select: { id: true, name: true },
        },
        programme: {
          select: { id: true, name: true, code: true },
        },
        steps: {
          orderBy: { stepNumber: 'asc' },
          select: { id: true, stepNumber: true, title: true, locationTip: true },
        },
        requirements: {
          select: { id: true, name: true, isMandatory: true },
        },
        _count: {
          select: { steps: true, requirements: true },
        },
      },
      orderBy: [{ views: 'desc' }, { createdAt: 'desc' }],
      take: limit ? parseInt(limit, 10) : undefined,
    });

    return res.status(200).json(guides);
  } catch (error) {
    console.error('Fetch guides error:', error);
    return res.status(500).json({ message: 'Error fetching guides', error: error.message });
  }
};

// @desc    Get single guide by slug or id
// @route   GET /api/guides/:slug
// @access  Public (Auth optional to attach progress)
export const getGuideBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const isNum = !isNaN(slug);

    const guide = await prisma.guide.findFirst({
      where: isNum ? { id: parseInt(slug, 10) } : { slug },
      include: {
        establishment: true,
        department: true,
        programme: true,
        steps: {
          orderBy: { stepNumber: 'asc' },
        },
        requirements: true,
      },
    });

    if (!guide) {
      return res.status(404).json({ message: 'Guide not found' });
    }

    // Increment views asynchronously
    await prisma.guide.update({
      where: { id: guide.id },
      data: { views: { increment: 1 } },
    });

    // Check if user is authenticated (via optional token or header)
    let progress = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer')) {
      try {
        const { verifyToken } = await import('../utils/generateToken.js');
        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);
        if (decoded?.id) {
          progress = await prisma.userProgress.findUnique({
            where: {
              userId_guideId: {
                userId: decoded.id,
                guideId: guide.id,
              },
            },
          });
        }
      } catch (err) {
        // Silently ignore auth failure for public read
      }
    }

    return res.status(200).json({
      ...guide,
      views: guide.views + 1,
      userProgress: progress,
    });
  } catch (error) {
    console.error('Fetch guide detail error:', error);
    return res.status(500).json({ message: 'Error fetching guide detail', error: error.message });
  }
};

// @desc    Get featured guides for home page
// @route   GET /api/guides/featured
// @access  Public
export const getFeaturedGuides = async (req, res) => {
  try {
    const featured = await prisma.guide.findMany({
      where: { isPublished: true },
      include: {
        establishment: { select: { id: true, name: true, shortName: true } },
        steps: { select: { id: true, stepNumber: true, title: true } },
        requirements: true,
        _count: { select: { steps: true, requirements: true } },
      },
      orderBy: [{ views: 'desc' }, { createdAt: 'desc' }],
      take: 6,
    });

    return res.status(200).json(featured);
  } catch (error) {
    console.error('Fetch featured error:', error);
    return res.status(500).json({ message: 'Error fetching featured guides', error: error.message });
  }
};

// @desc    Create new guide
// @route   POST /api/guides
// @access  Private/Admin
export const createGuide = async (req, res) => {
  try {
    const {
      title,
      category,
      summary,
      establishmentId,
      departmentId,
      programmeId,
      level,
      isPublished = true,
      steps = [],
      requirements = [],
    } = req.body;

    if (!title || !category || !summary) {
      return res.status(400).json({ message: 'Title, category, and summary are required.' });
    }

    let baseSlug = slugify(title);
    let finalSlug = baseSlug;
    let counter = 1;

    // Check slug uniqueness
    while (await prisma.guide.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const createdGuide = await prisma.guide.create({
      data: {
        title: title.trim(),
        slug: finalSlug,
        category: category.toUpperCase(),
        summary: summary.trim(),
        establishmentId: establishmentId ? parseInt(establishmentId, 10) : null,
        departmentId: departmentId ? parseInt(departmentId, 10) : null,
        programmeId: programmeId ? parseInt(programmeId, 10) : null,
        level: level ? parseInt(level, 10) : null,
        isPublished: Boolean(isPublished),
        steps: {
          create: steps.map((s, idx) => ({
            stepNumber: s.stepNumber || idx + 1,
            title: s.title.trim(),
            description: s.description.trim(),
            locationTip: s.locationTip ? s.locationTip.trim() : null,
            image: s.image || null,
          })),
        },
        requirements: {
          create: requirements.map((r) => ({
            name: typeof r === 'string' ? r.trim() : r.name.trim(),
            isMandatory: typeof r === 'object' && r.isMandatory !== undefined ? Boolean(r.isMandatory) : true,
          })),
        },
      },
      include: {
        steps: true,
        requirements: true,
        establishment: true,
      },
    });

    return res.status(201).json({
      message: 'Guide created successfully',
      guide: createdGuide,
    });
  } catch (error) {
    console.error('Create guide error:', error);
    return res.status(500).json({ message: 'Failed to create guide', error: error.message });
  }
};

// @desc    Update guide
// @route   PUT /api/guides/:id
// @access  Private/Admin
export const updateGuide = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      category,
      summary,
      establishmentId,
      departmentId,
      programmeId,
      level,
      isPublished,
      steps,
      requirements,
    } = req.body;

    const guideId = parseInt(id, 10);

    const existing = await prisma.guide.findUnique({ where: { id: guideId } });
    if (!existing) {
      return res.status(404).json({ message: 'Guide not found' });
    }

    let slug = existing.slug;
    if (title && title !== existing.title) {
      let baseSlug = slugify(title);
      slug = baseSlug;
      let counter = 1;
      while (
        await prisma.guide.findFirst({
          where: { slug, NOT: { id: guideId } },
        })
      ) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    // Use transaction to update guide and synchronize steps and requirements if provided
    const updated = await prisma.$transaction(async (tx) => {
      if (steps && Array.isArray(steps)) {
        await tx.guideStep.deleteMany({ where: { guideId } });
        await tx.guideStep.createMany({
          data: steps.map((s, idx) => ({
            guideId,
            stepNumber: s.stepNumber || idx + 1,
            title: s.title.trim(),
            description: s.description.trim(),
            locationTip: s.locationTip ? s.locationTip.trim() : null,
            image: s.image || null,
          })),
        });
      }

      if (requirements && Array.isArray(requirements)) {
        await tx.requirement.deleteMany({ where: { guideId } });
        await tx.requirement.createMany({
          data: requirements.map((r) => ({
            guideId,
            name: typeof r === 'string' ? r.trim() : r.name.trim(),
            isMandatory: typeof r === 'object' && r.isMandatory !== undefined ? Boolean(r.isMandatory) : true,
          })),
        });
      }

      return await tx.guide.update({
        where: { id: guideId },
        data: {
          title: title !== undefined ? title.trim() : undefined,
          slug,
          category: category !== undefined ? category.toUpperCase() : undefined,
          summary: summary !== undefined ? summary.trim() : undefined,
          establishmentId: establishmentId !== undefined ? (establishmentId ? parseInt(establishmentId, 10) : null) : undefined,
          departmentId: departmentId !== undefined ? (departmentId ? parseInt(departmentId, 10) : null) : undefined,
          programmeId: programmeId !== undefined ? (programmeId ? parseInt(programmeId, 10) : null) : undefined,
          level: level !== undefined ? (level ? parseInt(level, 10) : null) : undefined,
          isPublished: isPublished !== undefined ? Boolean(isPublished) : undefined,
        },
        include: {
          steps: { orderBy: { stepNumber: 'asc' } },
          requirements: true,
          establishment: true,
        },
      });
    });

    return res.status(200).json({
      message: 'Guide updated successfully',
      guide: updated,
    });
  } catch (error) {
    console.error('Update guide error:', error);
    return res.status(500).json({ message: 'Failed to update guide', error: error.message });
  }
};

// @desc    Delete guide
// @route   DELETE /api/guides/:id
// @access  Private/Admin
export const deleteGuide = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.guide.delete({
      where: { id: parseInt(id, 10) },
    });

    return res.status(200).json({ message: 'Guide deleted successfully' });
  } catch (error) {
    console.error('Delete guide error:', error);
    return res.status(500).json({ message: 'Failed to delete guide', error: error.message });
  }
};
