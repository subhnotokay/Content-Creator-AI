import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const donors = pgTable("donors", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  age: integer("age").notNull(),
  sex: text("sex").notNull(), // Male / Female / Other
  bloodType: text("blood_type").notNull(), // A+, A-, B+, B-, AB+, AB-, O+, O-
  city: text("city").notNull(),
  phone: text("phone").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const requests = pgTable("requests", {
  id: serial("id").primaryKey(),
  patientName: text("patient_name").notNull(),
  hospitalName: text("hospital_name").notNull(),
  bloodType: text("blood_type").notNull(),
  unitsNeeded: integer("units_needed").notNull(),
  contactNumber: text("contact_number").notNull(),
  notes: text("notes"),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const about = pgTable("about", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone").notNull(),
});

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(), // Acts as email
  password: text("password").notNull(),
});

// Base Schemas
export const insertDonorSchema = createInsertSchema(donors).omit({ id: true, createdAt: true, approved: true });
export const insertRequestSchema = createInsertSchema(requests).omit({ id: true, createdAt: true, approved: true });
export const insertAboutSchema = createInsertSchema(about).omit({ id: true });
export const insertAdminSchema = createInsertSchema(admins).omit({ id: true });

// Explicit API Contract Types
export type Donor = typeof donors.$inferSelect;
export type InsertDonor = z.infer<typeof insertDonorSchema>;
export type Request = typeof requests.$inferSelect;
export type InsertRequest = z.infer<typeof insertRequestSchema>;
export type About = typeof about.$inferSelect;
export type InsertAbout = z.infer<typeof insertAboutSchema>;
export type Admin = typeof admins.$inferSelect;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;

export type CreateDonorRequest = InsertDonor;
export type UpdateDonorRequest = Partial<InsertDonor> & { approved?: boolean };
export type CreateRequestRequest = InsertRequest;
export type UpdateRequestRequest = Partial<InsertRequest> & { approved?: boolean };
export type UpdateAboutRequest = Partial<InsertAbout>;
export type LoginRequest = z.infer<typeof insertAdminSchema>;
