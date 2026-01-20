const { PrismaClient } = require('@prisma/client');
const prisma = require('../utils/db');

const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await prisma.user.count({
            where: { role: 'USER' }
        });

        const totalDonationsCount = await prisma.donation.count();

        // Aggregate sum of SUCCESS donations
        const totalAmountAgg = await prisma.donation.aggregate({
            _sum: {
                amount: true
            },
            where: {
                status: 'SUCCESS'
            }
        });

        res.json({
            totalUsers,
            totalDonationsCount,
            totalDonationsAmount: totalAmountAgg._sum.amount || 0
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            where: { role: 'USER' },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
                _count: {
                    select: { donations: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getAllDonations = async (req, res) => {
    try {
        const donations = await prisma.donation.findMany({
            include: {
                user: {
                    select: { name: true, email: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(donations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { getDashboardStats, getAllUsers, getAllDonations };
