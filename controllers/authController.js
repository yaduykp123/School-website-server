const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Admission = require('../models/Admission');
const Enquiry = require('../models/Enquiry');
const Event = require('../models/Event');
const News = require('../models/News');
const Gallery = require('../models/Gallery');

const ACCESS_TOKEN_AGE = 15 * 60 * 1000; // 15 minutes
const REFRESH_TOKEN_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

function getCookieOptions(maxAge) {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge,
  };
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function createTokens(admin) {
  const payload = { id: admin._id, email: admin.email, role: admin.role };

  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '15m',
  });

  const refreshToken = jwt.sign(
    { id: admin._id, jti: crypto.randomUUID() },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
}

function setAuthCookies(res, accessToken, refreshToken) {
  res.cookie('accessToken', accessToken, getCookieOptions(ACCESS_TOKEN_AGE));
  res.cookie('refreshToken', refreshToken, getCookieOptions(REFRESH_TOKEN_AGE));
}

function clearAuthCookies(res) {
  const isProd = process.env.NODE_ENV === 'production';
  const options = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
  };
  res.clearCookie('accessToken', options);
  res.clearCookie('refreshToken', options);
}

exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter email and password.' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const { accessToken, refreshToken } = createTokens(admin);

    admin.refreshToken = hashToken(refreshToken);
    await admin.save();

    setAuthCookies(res, accessToken, refreshToken);

    res.json({
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Unable to log in right now.' });
  }
};

exports.refreshAccessToken = async (req, res) => {
  const incomingToken = req.cookies?.refreshToken;
  if (!incomingToken) {
    return res.status(401).json({ message: 'No refresh token found.' });
  }

  try {
    const decoded = jwt.verify(incomingToken, process.env.JWT_REFRESH_SECRET);
    const admin = await Admin.findById(decoded.id);

    if (!admin || admin.refreshToken !== hashToken(incomingToken)) {
      clearAuthCookies(res);
      return res.status(401).json({ message: 'Refresh token is invalid. Please log in again.' });
    }

    const { accessToken, refreshToken: newRefreshToken } = createTokens(admin);
    admin.refreshToken = hashToken(newRefreshToken);
    await admin.save();

    setAuthCookies(res, accessToken, newRefreshToken);
    res.json({ message: 'Token refreshed.' });
  } catch (err) {
    clearAuthCookies(res);
    return res.status(401).json({ message: 'Refresh token expired. Please log in again.' });
  }
};

exports.logoutAdmin = async (req, res) => {
  try {
    const incomingToken = req.cookies?.refreshToken;
    if (incomingToken) {
      await Admin.findOneAndUpdate(
        { refreshToken: hashToken(incomingToken) },
        { refreshToken: null }
      );
    }
  } catch (err) {
    // Still clear cookies even if the database lookup fails.
  }

  clearAuthCookies(res);
  res.json({ message: 'Logged out successfully.' });
};

exports.getProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id).select('-password -refreshToken');
    if (!admin) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load profile.' });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const [admissions, enquiries, events, news, gallery, pendingAdmissions, newEnquiries] =
      await Promise.all([
        Admission.countDocuments(),
        Enquiry.countDocuments(),
        Event.countDocuments(),
        News.countDocuments(),
        Gallery.countDocuments(),
        Admission.countDocuments({ status: 'Pending' }),
        Enquiry.countDocuments({ status: 'New' }),
      ]);

    res.json({
      admissions,
      pendingAdmissions,
      enquiries,
      newEnquiries,
      events,
      news,
      gallery,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load dashboard counts.' });
  }
};
