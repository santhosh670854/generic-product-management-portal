import prisma from '../prisma/client.js';

export const getBusinessSettings = async (req, res) => {
  try {
    const settings = await prisma.businessSettings.findFirst();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
