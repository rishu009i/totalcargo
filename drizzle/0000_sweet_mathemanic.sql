CREATE TABLE `requests` (
	`reference` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`created_at` integer NOT NULL,
	`kind` text NOT NULL,
	`status` text NOT NULL,
	`details` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `requests_by_visitor` ON `requests` (`user_id`,`created_at`);