CREATE TABLE `editions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`year` int NOT NULL,
	`theme` varchar(255) NOT NULL,
	`trailerUrl` text,
	`catalogPdfUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `editions_id` PRIMARY KEY(`id`),
	CONSTRAINT `editions_year_unique` UNIQUE(`year`)
);
--> statement-breakpoint
CREATE TABLE `favorites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`filmId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `favorites_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `filmGenres` (
	`filmId` int NOT NULL,
	`genreId` int NOT NULL
);
--> statement-breakpoint
CREATE TABLE `films` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`synopsis` text,
	`videoUrl` text NOT NULL,
	`director` varchar(255) NOT NULL,
	`universityId` int NOT NULL,
	`editionId` int NOT NULL,
	`country` varchar(100) NOT NULL,
	`language` varchar(50) NOT NULL,
	`duration` int,
	`thumbnail` text,
	`consentValid` int DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `films_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `genres` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	CONSTRAINT `genres_id` PRIMARY KEY(`id`),
	CONSTRAINT `genres_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `ratings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`filmId` int NOT NULL,
	`overallRating` int,
	`lightRating` int,
	`soundRating` int,
	`editingRating` int,
	`comment` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ratings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `universities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`country` varchar(100) NOT NULL,
	`city` varchar(100) NOT NULL,
	`department` varchar(255),
	`logo` text,
	`website` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `universities_id` PRIMARY KEY(`id`)
);
