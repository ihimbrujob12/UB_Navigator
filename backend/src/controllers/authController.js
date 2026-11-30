import bcrypt from 'bcryptjs';
import prisma from '../utils/prisma.js';
import { generateToken } from '../utils/generateToken.js';

// @desc    Register a new student or admin
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      matricule,
      password,
      role = 'STUDENT',
      establishmentId,
      departmentId,
      programmeId,
      level = 200,
      phone,
    } = req.body;

    if (!fullName || !email || !matricule || !password) {
      return res.status(400).json({
        message: 'Please provide full name, email, matricule, and password.',
      });
    }

    // Normalize matricule and email
    const cleanEmail = email.trim().toLowerCase();
    const cleanMatricule = matricule.trim().toUpperCase();

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: cleanEmail }, { matricule: cleanMatricule }],
      },
    });

    if (existingUser) {
      if (existingUser.email === cleanEmail) {
        return res.status(400).json({ message: 'A student with this email already exists.' });
      }
      if (existingUser.matricule === cleanMatricule) {
        return res.status(400).json({ message: 'A student with this matricule already exists.' });
      }
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Profile picture if uploaded
    let profilePic = null;
    if (req.file) {
      profilePic = `/uploads/${req.file.filename}`;
    }

    // Create user and profile in a transaction
    const newUser = await prisma.user.create({
      data: {
        fullName: fullName.trim(),
        email: cleanEmail,
        matricule: cleanMatricule,
        password: hashedPassword,
        role: role === 'ADMIN' ? 'ADMIN' : 'STUDENT',
        profilePic,
        profile: {
          create: {
            establishmentId: establishmentId ? parseInt(establishmentId, 10) : null,
            departmentId: departmentId ? parseInt(departmentId, 10) : null,
            programmeId: programmeId ? parseInt(programmeId, 10) : null,
            level: level ? parseInt(level, 10) : 200,
            phone: phone ? phone.trim() : null,
          },
        },
      },
      include: {
        profile: {
          include: {
            establishment: true,
            department: true,
            programme: true,
          },
        },
      },
    });

    const token = generateToken({ id: newUser.id, role: newUser.role });

    const { password: _, ...userSafe } = newUser;

    return res.status(201).json({
      message: 'Registration successful',
      token,
      user: userSafe,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'Please provide email or matricule, and password.' });
    }

    const cleanIdentifier = identifier.trim();

    // Check user by email or matricule
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanIdentifier.toLowerCase() },
          { matricule: cleanIdentifier.toUpperCase() },
        ],
      },
      include: {
        profile: {
          include: {
            establishment: true,
            department: true,
            programme: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials. User not found.' });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email/matricule or password.' });
    }

    const token = generateToken({ id: user.id, role: user.role });
    const { password: _, ...userSafe } = user;

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: userSafe,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error during login', error: error.message });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        profile: {
          include: {
            establishment: true,
            department: true,
            programme: true,
          },
        },
        progress: {
          include: {
            guide: {
              select: {
                id: true,
                title: true,
                slug: true,
                category: true,
                steps: { select: { id: true } },
              },
            },
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { password, ...safeUser } = user;
    return res.status(200).json(safeUser);
  } catch (error) {
    console.error('GetMe error:', error);
    return res.status(500).json({ message: 'Server error fetching profile', error: error.message });
  }
};

// @desc    Update user profile & academic info
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      level,
      establishmentId,
      departmentId,
      programmeId,
    } = req.body;

    let profilePic = req.user.profilePic;
    if (req.file) {
      profilePic = `/uploads/${req.file.filename}`;
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        fullName: fullName !== undefined ? fullName.trim() : undefined,
        profilePic: profilePic !== undefined ? profilePic : undefined,
        profile: {
          upsert: {
            create: {
              phone: phone ? phone.trim() : null,
              level: level ? parseInt(level, 10) : 200,
              establishmentId: establishmentId ? parseInt(establishmentId, 10) : null,
              departmentId: departmentId ? parseInt(departmentId, 10) : null,
              programmeId: programmeId ? parseInt(programmeId, 10) : null,
            },
            update: {
              phone: phone !== undefined ? phone : undefined,
              level: level !== undefined ? parseInt(level, 10) : undefined,
              establishmentId: establishmentId !== undefined ? (establishmentId ? parseInt(establishmentId, 10) : null) : undefined,
              departmentId: departmentId !== undefined ? (departmentId ? parseInt(departmentId, 10) : null) : undefined,
              programmeId: programmeId !== undefined ? (programmeId ? parseInt(programmeId, 10) : null) : undefined,
            },
          },
        },
      },
      include: {
        profile: {
          include: {
            establishment: true,
            department: true,
            programme: true,
          },
        },
      },
    });

    const { password, ...safeUser } = updatedUser;
    return res.status(200).json({
      message: 'Profile updated successfully',
      user: safeUser,
    });
  } catch (error) {
    console.error('UpdateProfile error:', error);
    return res.status(500).json({ message: 'Server error updating profile', error: error.message });
  }
};
