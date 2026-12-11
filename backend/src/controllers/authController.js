const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const Company = require('../models/Company');
const Artisan = require('../models/Artisan');

function generateToken(user) {
  const secret = process.env.JWT_SECRET || 'giftverse_ai_local_dev_jwt_secret_2026';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id: user._id, role: user.role }, secret, { expiresIn });
}

/**
 * POST /api/auth/register
 */
exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array(),
      });
    }

    const { name, email, password, companyName, role, region } = req.body;
    const normalizedRole = role === 'seller' ? 'seller' : 'buyer';

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    let companyId = null;
    let artisanId = null;

    if (normalizedRole === 'buyer') {
      const company = await Company.create({
        name: companyName.trim(),
        city: region || 'Chennai',
      });
      companyId = company._id;
    } else {
      const artisan = await Artisan.create({
        name: name.trim(),
        studioName: companyName.trim(),
        location: region || 'Madurai, Tamil Nadu',
        craftCategory: 'Sustainable Handcrafted Goods',
        story: `${companyName.trim()} crafts eco-conscious corporate gifts with natural materials and local artisan skill.`,
        isSampleDemo: false,
      });
      artisanId = artisan._id;
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: normalizedRole,
      companyName: companyName.trim(),
      companyId,
      artisanId,
      region: region || 'Tamil Nadu, India',
    });

    if (artisanId) {
      await Artisan.findByIdAndUpdate(artisanId, { sellerUserId: user._id });
    }

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      token,
      user: user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 */
exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
      });
    }

    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'This account has been deactivated.',
      });
    }

    const token = generateToken(user);

    res.json({
      success: true,
      token,
      user: user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me (and /api/auth/profile)
 */
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('companyId')
      .populate('artisanId');

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};
