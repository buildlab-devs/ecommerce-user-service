const { z } = require('zod');
const userService = require('../services/userService');

const updateProfileSchema = z.object({
  body: z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    phone: z.string().optional(),
  }),
});

const addressSchema = z.object({
  body: z.object({
    label: z.string().optional(),
    line1: z.string().min(1),
    line2: z.string().optional(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().optional().default('US'),
    isDefault: z.boolean().optional().default(false),
  }),
});

const addressIdSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
});

const wishlistSchema = z.object({
  body: z.object({ productId: z.string().uuid() }),
});

async function getMe(req, res, next) {
  try {
    const profile = await userService.getOrCreateProfile(req.user.id);
    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
}

async function updateMe(req, res, next) {
  try {
    const profile = await userService.updateProfile(req.user.id, req.validated.body);
    res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
}

async function addAddress(req, res, next) {
  try {
    const address = await userService.addAddress(req.user.id, req.validated.body);
    res.status(201).json({ success: true, data: address });
  } catch (err) {
    next(err);
  }
}

async function updateAddress(req, res, next) {
  try {
    const address = await userService.updateAddress(
      req.user.id,
      req.validated.params.id,
      req.validated.body
    );
    res.json({ success: true, data: address });
  } catch (err) {
    next(err);
  }
}

async function deleteAddress(req, res, next) {
  try {
    const result = await userService.deleteAddress(req.user.id, req.validated.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function addWishlist(req, res, next) {
  try {
    const item = await userService.addWishlistItem(req.user.id, req.validated.body.productId);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

async function removeWishlist(req, res, next) {
  try {
    const result = await userService.removeWishlistItem(req.user.id, req.validated.body.productId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

async function health(_req, res) {
  res.json({ success: true, service: 'user-service', status: 'ok' });
}

module.exports = {
  updateProfileSchema,
  addressSchema,
  addressIdSchema,
  wishlistSchema,
  getMe,
  updateMe,
  addAddress,
  updateAddress,
  deleteAddress,
  addWishlist,
  removeWishlist,
  health,
};
