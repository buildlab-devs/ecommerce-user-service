const prisma = require('../lib/prisma');
const { AppError } = require('../lib/errors');

async function getOrCreateProfile(userId) {
  let profile = await prisma.profile.findUnique({
    where: { userId },
    include: { addresses: true, wishlist: true },
  });

  if (!profile) {
    profile = await prisma.profile.create({
      data: { userId },
      include: { addresses: true, wishlist: true },
    });
  }

  return profile;
}

async function updateProfile(userId, data) {
  await getOrCreateProfile(userId);
  return prisma.profile.update({
    where: { userId },
    data,
    include: { addresses: true, wishlist: true },
  });
}

async function addAddress(userId, data) {
  const profile = await getOrCreateProfile(userId);

  if (data.isDefault) {
    await prisma.address.updateMany({
      where: { profileId: profile.id },
      data: { isDefault: false },
    });
  }

  return prisma.address.create({
    data: { ...data, profileId: profile.id },
  });
}

async function updateAddress(userId, addressId, data) {
  const profile = await getOrCreateProfile(userId);
  const address = await prisma.address.findFirst({
    where: { id: addressId, profileId: profile.id },
  });

  if (!address) {
    throw new AppError('Address not found', 404, 'NOT_FOUND');
  }

  if (data.isDefault) {
    await prisma.address.updateMany({
      where: { profileId: profile.id },
      data: { isDefault: false },
    });
  }

  return prisma.address.update({ where: { id: addressId }, data });
}

async function deleteAddress(userId, addressId) {
  const profile = await getOrCreateProfile(userId);
  const address = await prisma.address.findFirst({
    where: { id: addressId, profileId: profile.id },
  });

  if (!address) {
    throw new AppError('Address not found', 404, 'NOT_FOUND');
  }

  await prisma.address.delete({ where: { id: addressId } });
  return { success: true };
}

async function addWishlistItem(userId, productId) {
  const profile = await getOrCreateProfile(userId);
  return prisma.wishlistItem.upsert({
    where: { profileId_productId: { profileId: profile.id, productId } },
    update: {},
    create: { profileId: profile.id, productId },
  });
}

async function removeWishlistItem(userId, productId) {
  const profile = await getOrCreateProfile(userId);
  await prisma.wishlistItem.deleteMany({
    where: { profileId: profile.id, productId },
  });
  return { success: true };
}

module.exports = {
  getOrCreateProfile,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  addWishlistItem,
  removeWishlistItem,
};
