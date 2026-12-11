-- CREATE DATABASE IF NOT EXISTS BookingVenue;

DROP TABLE IF EXISTS VenueAmenity;
DROP TABLE IF EXISTS Amenity;
DROP TABLE IF EXISTS Booking;
DROP TABLE IF EXISTS BlockedTime;
DROP TABLE IF EXISTS Venue;
DROP TABLE IF EXISTS City;

CREATE TABLE City (
	cityId INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Venue (
	venueId INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	cityId INT NOT NULL,
	name VARCHAR(50) NOT NULL,
	street VARCHAR(50) NOT NULL,
	postalNumber VARCHAR(5) NOT NULL,
	description VARCHAR(255) DEFAULT 'Den här lokalen har ingen beskrivning ännu.',
	space INT NOT NULL,
	capacity INT NOT NULL,
	pricePerHour INT NOT NULL CHECK (pricePerHour >= 0),
	imageURL VARCHAR(255) DEFAULT 'https://images.pexels.com/photos/39225128/pexels-photo-39225128.jpeg',
	FOREIGN KEY (cityId) REFERENCES City(cityId)
);

CREATE TABLE BlockedTime (
	blockedTimeId INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	venueId INT NOT NULL,
	reason VARCHAR(255) NOT NULL,
	startTime TIMESTAMPTZ NOT NULL,
	endTime TIMESTAMPTZ NOT NULL,
	FOREIGN KEY (venueId) REFERENCES Venue(venueId),
	CHECK (endTime > startTime)
);

-- Gör kontrollen av krockande blockeringar snabbare
CREATE INDEX idx_blockedtime_venue_end ON BlockedTime (venueId, endTime);

CREATE TABLE Booking (
	bookingId CHAR(8) PRIMARY KEY,
	venueId INT NOT NULL,
	firstName VARCHAR(50) NOT NULL,
	lastName VARCHAR(50) NOT NULL,
	startTime TIMESTAMPTZ NOT NULL,
	endTime TIMESTAMPTZ NOT NULL,
	FOREIGN KEY (venueId) REFERENCES Venue(venueId),
	CHECK (endTime > startTime)
);

-- Gör kontrollen av krockande bokningar snabbare
CREATE INDEX idx_booking_venue_end ON Booking (venueId, endTime);

CREATE TABLE Amenity (
	amenityId INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE VenueAmenity (
	venueId INT NOT NULL,
	amenityId INT NOT NULL,
	PRIMARY KEY (venueId, amenityId),
	FOREIGN KEY (venueId) REFERENCES Venue(venueId),
	FOREIGN KEY (amenityId) REFERENCES Amenity(amenityId)
);
