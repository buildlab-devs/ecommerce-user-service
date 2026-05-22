const express = require('express');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/health', userController.health);
router.get('/me', authenticate, userController.getMe);
router.patch('/me', authenticate, validate(userController.updateProfileSchema), userController.updateMe);
router.post('/addresses', authenticate, validate(userController.addressSchema), userController.addAddress);
router.patch('/addresses/:id', authenticate, validate(userController.addressIdSchema.merge(userController.addressSchema)), userController.updateAddress);
router.delete('/addresses/:id', authenticate, validate(userController.addressIdSchema), userController.deleteAddress);
router.post('/wishlist', authenticate, validate(userController.wishlistSchema), userController.addWishlist);
router.delete('/wishlist', authenticate, validate(userController.wishlistSchema), userController.removeWishlist);

module.exports = router;
