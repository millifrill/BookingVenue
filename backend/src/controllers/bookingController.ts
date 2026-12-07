import type { Request, Response } from 'express';
import { createBookingId } from '../utils/createBookingId.ts';
import { prisma } from '../utils/prisma.ts';

interface Booking {
  bookingId: string;
  venueId: number;
  firstName: string;
  lastName: string;
  startTime: Date;
  endTime: Date;
  venueName: string;
  venueImageURL: string;
}

export const getBookingById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;
  try {
    const result = await prisma.booking.findUnique({
      where: { bookingId: id },
      include: { venue: { select: { name: true, imageURL: true } } },
    });

    if (!result) {
      return res
        .status(404)
        .json({ error: 'Booking not found', success: false });
    }
    return res.status(200).json({
      bookingId: result.bookingId,
      venueId: result.venueId,
      firstName: result.firstName,
      lastName: result.lastName,
      startTime: result.startTime,
      endTime: result.endTime,
      venueName: result.venue.name,
      venueImageURL: result.venue.imageURL,
    });
  } catch (err) {
    console.error('Error fetching booking:', err);
    return res
      .status(500)
      .json({ error: 'Failed to fetch booking', success: false });
  }
};

export const createBooking = async (req: Request, res: Response) => {
  const { venueId, firstName, lastName, startTime, endTime } = req.body;

  if (!venueId || !firstName || !lastName || !startTime || !endTime) {
    return res.status(400).json({
      error: 'Missing required fields',
      success: false,
    });
  }

  const st = new Date(startTime);
  const et = new Date(endTime);

  if (Number.isNaN(st.getTime()) || Number.isNaN(et.getTime())) {
    return res.status(400).json({
      error: 'Invalid date format',
      success: false,
    });
  }

  if (st >= et) {
    return res.status(400).json({
      error: 'Start time must be before end time',
      success: false,
    });
  }

  let isIdExisting: boolean;
  let bookingId: string;

  do {
    bookingId = createBookingId();

    const existingId = await prisma.booking.findUnique({
      where: { bookingId },
      select: { bookingId: true },
    });

    isIdExisting = existingId !== null;
  } while (isIdExisting);

  try {
    const conflictingBooking = await prisma.booking.findFirst({
      where: {
        venueId,
        startTime: { lt: et },
        endTime: { gt: st },
      },
      select: { bookingId: true },
    });

    if (conflictingBooking) {
      return res.status(409).json({
        error: 'Venue is already booked within the selected time range',
        success: false,
      });
    }

    const conflictingBlockedTime = await prisma.blockedTime.findFirst({
      where: {
        venueId,
        startTime: { lt: et },
        endTime: { gt: st },
      },
      select: { blockedTimeId: true },
    });

    if (conflictingBlockedTime) {
      return res.status(409).json({
        error:
          'The venue is blocked within the selected time range and cannot be booked',
        success: false,
      });
    }

    await prisma.booking.create({
      data: {
        bookingId,
        venueId,
        firstName,
        lastName,
        startTime: st,
        endTime: et,
      },
    });

    return res.status(201).json({
      message: 'Booking created successfully',
      bookingId,
      success: true,
    });
  } catch (err) {
    console.error('Error creating booking:', err);
    if ((err as { code?: string }).code === 'P2003') {
      return res.status(400).json({
        error: 'Invalid venueId',
        success: false,
      });
    }
    return res
      .status(500)
      .json({ error: 'Failed to create booking', success: false });
  }
};

export const updateBooking = async (
  req: Request<
    { id: string },
    { message?: string; success: boolean; error?: string },
    Pick<Booking, 'startTime' | 'endTime'>,
    void
  >,
  res: Response,
) => {
  const { id } = req.params;
  const { startTime, endTime } = req.body;

  if (!startTime || !endTime) {
    return res
      .status(400)
      .json({ error: 'Missing required fields', success: false });
  }

  const st = new Date(startTime);
  const et = new Date(endTime);

  if (Number.isNaN(st.getTime()) || Number.isNaN(et.getTime())) {
    return res.status(400).json({
      error: 'Invalid date format',
      success: false,
    });
  }

  if (st >= et) {
    return res.status(400).json({
      error: 'Start time must be before end time',
      success: false,
    });
  }

  try {
    const booking = await prisma.booking.findUnique({
      where: { bookingId: id },
      select: { venueId: true },
    });

    if (!booking) {
      return res.status(404).json({
        error: 'Booking not found',
        success: false,
      });
    }

    const conflictingBooking = await prisma.booking.findFirst({
      where: {
        bookingId: { not: id },
        venueId: booking.venueId,
        startTime: { lt: et },
        endTime: { gt: st },
      },
      select: { bookingId: true },
    });

    if (conflictingBooking) {
      return res.status(409).json({
        error: 'Venue is already booked within the selected time range',
        success: false,
      });
    }

    const conflictingBlockedTime = await prisma.blockedTime.findFirst({
      where: {
        venueId: booking.venueId,
        startTime: { lt: et },
        endTime: { gt: st },
      },
      select: { blockedTimeId: true },
    });

    if (conflictingBlockedTime) {
      return res.status(409).json({
        error:
          'The venue is blocked within the selected time range and cannot be booked',
        success: false,
      });
    }

    await prisma.booking.update({
      where: { bookingId: id },
      data: { startTime: st, endTime: et },
    });

    return res.status(200).json({
      message: 'Booking updated successfully',
      success: true,
    });
  } catch (err) {
    console.error('Error updating booking:', err);

    return res.status(500).json({
      error: 'Failed to update booking',
      success: false,
    });
  }
};

export const deleteBooking = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;
  try {
    const result = await prisma.booking.deleteMany({
      where: { bookingId: id },
    });
    if (result.count === 0) {
      return res
        .status(404)
        .json({ error: 'Booking not found', success: false });
    }
    return res.status(200).json({
      message: 'Booking deleted successfully',
      success: true,
    });
  } catch (err) {
    console.error('Error deleting booking:', err);
    return res
      .status(500)
      .json({ error: 'Failed to delete booking', success: false });
  }
};
