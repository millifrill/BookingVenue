import type { Request, Response } from 'express';
import { prisma } from '../utils/prisma.ts';

export const getBlockedTimesByVenueId = async (
  req: Request<{ venueId: string }, { success?: boolean; error?: string }>,
  res: Response,
) => {
  const { venueId } = req.params;

  try {
    const result = await prisma.blockedTime.findMany({
      where: { venueId: Number(venueId) },
    });
    if (result.length === 0) {
      return res
        .status(404)
        .json({ error: 'Blocked times not found', success: false });
    }
    return res.status(200).json(result);
  } catch (err) {
    console.error('Error fetching blocked times:', err);
    return res
      .status(500)
      .json({ error: 'Failed to fetch blocked times', success: false });
  }
};

export const createBlockedTime = async (req: Request, res: Response) => {
  const { venueId, reason, startTime, endTime } = req.body;

  if (!venueId || !reason || !startTime || !endTime) {
    return res.status(400).json({
      error: 'Missing required fields',
      success: false,
    });
  }

  const startDateTime = new Date(startTime);
  const endDateTime = new Date(endTime);

  if (
    Number.isNaN(startDateTime.getTime()) ||
    Number.isNaN(endDateTime.getTime())
  ) {
    return res.status(400).json({
      error: 'Invalid date format',
      success: false,
    });
  }

  if (startDateTime >= endDateTime) {
    return res.status(400).json({
      error: 'Start time must be before end time',
      success: false,
    });
  }

  try {
    const conflictingBooking = await prisma.booking.findFirst({
      where: {
        venueId,
        startTime: { lt: endDateTime },
        endTime: { gt: startDateTime },
      },
      select: { bookingId: true },
    });

    if (conflictingBooking) {
      return res.status(409).json({
        error:
          'The venue is already booked within the selected time range and cannot be blocked',
        success: false,
      });
    }

    const conflictingBlockedTime = await prisma.blockedTime.findFirst({
      where: {
        venueId,
        startTime: { lt: endDateTime },
        endTime: { gt: startDateTime },
      },
      select: { blockedTimeId: true },
    });

    if (conflictingBlockedTime) {
      return res.status(409).json({
        error:
          'The venue is already blocked within the selected time range and cannot be blocked again',
        success: false,
      });
    }

    const newBlockedTime = await prisma.blockedTime.create({
      data: {
        venueId,
        reason,
        startTime: startDateTime,
        endTime: endDateTime,
      },
    });

    return res.status(201).json({
      message: 'Blocking created successfully',
      blockedTimeId: newBlockedTime.blockedTimeId,
      success: true,
    });
  } catch (err) {
    console.error('Error creating blocking:', err);
    if ((err as { code?: string }).code === 'P2003') {
      return res.status(400).json({
        error: 'Invalid venueId',
        success: false,
      });
    }
    return res
      .status(500)
      .json({ error: 'Failed to create blocking', success: false });
  }
};

export const deleteBlockedTime = async (
  req: Request<
    { id: string },
    { message?: string; success: boolean; error?: string }
  >,
  res: Response,
) => {
  const { id } = req.params;

  try {
    const result = await prisma.blockedTime.deleteMany({
      where: { blockedTimeId: Number(id) },
    });
    if (result.count === 0) {
      return res
        .status(404)
        .json({ error: 'Blocked time not found', success: false });
    }
    return res.status(200).json({
      message: 'Blocked time deleted successfully',
      success: true,
    });
  } catch (err) {
    console.error('Error deleting blocked time:', err);
    return res
      .status(500)
      .json({ error: 'Failed to delete blocked time', success: false });
  }
};
