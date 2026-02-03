CREATE TABLE `consents` (
	`id` varchar(255) NOT NULL,
	`created_at` int NOT NULL,
	`ip` varchar(45) NOT NULL,
	`user_agent` text NOT NULL,
	`stage1_accepted` int NOT NULL,
	`stage2_accepted` int NOT NULL,
	`stage3_accepted` int NOT NULL,
	`disclosure_version` varchar(50) NOT NULL,
	CONSTRAINT `consents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` varchar(255) NOT NULL,
	`consent_id` varchar(255) NOT NULL,
	`amount` bigint NOT NULL,
	`currency` varchar(3) NOT NULL,
	`stripe_session_id` varchar(255) NOT NULL,
	`status` enum('created','paid','failed') NOT NULL,
	`customer_email` varchar(255),
	`created_at` int NOT NULL,
	CONSTRAINT `payments_id` PRIMARY KEY(`id`),
	CONSTRAINT `payments_stripe_session_id_unique` UNIQUE(`stripe_session_id`)
);
--> statement-breakpoint
CREATE TABLE `shares` (
	`slug` varchar(255) NOT NULL,
	`payment_id` varchar(255) NOT NULL,
	`amount` bigint NOT NULL,
	`currency` varchar(3) NOT NULL,
	`created_at` int NOT NULL,
	CONSTRAINT `shares_slug` PRIMARY KEY(`slug`)
);
