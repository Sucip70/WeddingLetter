-- Keep legacy catalogs unchanged until an administrator saves an explicit order.
ALTER TABLE "templates" ADD COLUMN "catalogOrder" INTEGER;
