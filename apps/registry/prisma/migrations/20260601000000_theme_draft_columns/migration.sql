-- The pre-release ThemeDraft columns below reached deployed databases through
-- `prisma db push` and never had a migration, yet 20260714000000_theme_v2 drops
-- them. Recreate them only while the Theme table is still in its pre-v2 shape,
-- so an empty database can replay the history. Databases that already applied
-- theme_v2 no longer have "radiusBase", so this records itself as a no-op there.
DO $$
BEGIN
	IF EXISTS (
		SELECT 1
		FROM information_schema.columns
		WHERE table_schema = current_schema()
			AND table_name = 'Theme'
			AND column_name = 'radiusBase'
	) THEN
		ALTER TABLE "Theme"
			ADD COLUMN IF NOT EXISTS "fancyButtons" BOOLEAN NOT NULL DEFAULT false,
			ADD COLUMN IF NOT EXISTS "fancyBadges" BOOLEAN NOT NULL DEFAULT false,
			ADD COLUMN IF NOT EXISTS "fancyShadows" BOOLEAN NOT NULL DEFAULT false,
			ADD COLUMN IF NOT EXISTS "hapticPress" BOOLEAN NOT NULL DEFAULT false,
			ADD COLUMN IF NOT EXISTS "spacing" JSONB,
			ADD COLUMN IF NOT EXISTS "typography" JSONB;
	END IF;
END $$;
