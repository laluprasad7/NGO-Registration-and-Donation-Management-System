const { PrismaClient } = require('@prisma/client');
const prisma = require('../utils/db');
const { v4: uuidv4 } = require('uuid'); // You might need to install uuid or just use Date.now() if lazy

// Mock Initiate
const initiateDonation = async (req, res) => {
    const { amount } = req.body;
    const userId = req.user.userId;

    if (!amount || amount <= 0) {
        return res.status(400).json({ message: 'Invalid amount' });
    }

    try {
        const transactionId = `txn_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

        const donation = await prisma.donation.create({
            data: {
                amount: parseFloat(amount),
                userId,
                transactionId,
                status: 'PENDING'
            }
        });

        res.status(201).json({
            message: 'Donation initiated',
            donationId: donation.id,
            transactionId,
            // In a real app, this would be the payment gateway URL
            paymentUrl: `/mock-payment?txnId=${transactionId}&amount=${amount}`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Mock Webhook / Verification
const verifyDonation = async (req, res) => {
    const { transactionId, status } = req.body; // status: 'SUCCESS' or 'FAILED'

    if (!['SUCCESS', 'FAILED'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    try {
        const donation = await prisma.donation.findFirst({
            where: { transactionId }
        });

        if (!donation) {
            return res.status(404).json({ message: 'Donation not found' });
        }

        if (donation.status !== 'PENDING') {
            return res.status(400).json({ message: 'Donation already processed' });
        }

        const updatedDonation = await prisma.donation.update({
            where: { id: donation.id },
            data: { status }
        });

        res.json({ message: `Donation marked as ${status}`, donation: updatedDonation });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getMyDonations = async (req, res) => {
    try {
        const donations = await prisma.donation.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(donations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { initiateDonation, verifyDonation, getMyDonations };
