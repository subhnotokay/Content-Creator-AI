import { db } from "./db";
import {
  donors, requests, about, admins,
  type Donor, type InsertDonor, type UpdateDonorRequest,
  type Request, type InsertRequest, type UpdateRequestRequest,
  type About, type InsertAbout, type UpdateAboutRequest,
  type Admin, type InsertAdmin
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Donors
  getDonors(): Promise<Donor[]>;
  getDonor(id: number): Promise<Donor | undefined>;
  createDonor(donor: InsertDonor): Promise<Donor>;
  updateDonor(id: number, updates: UpdateDonorRequest): Promise<Donor>;
  deleteDonor(id: number): Promise<void>;

  // Requests
  getRequests(): Promise<Request[]>;
  getRequest(id: number): Promise<Request | undefined>;
  createRequest(request: InsertRequest): Promise<Request>;
  updateRequest(id: number, updates: UpdateRequestRequest): Promise<Request>;
  deleteRequest(id: number): Promise<void>;

  // About
  getAbout(): Promise<About | undefined>;
  updateAbout(updates: UpdateAboutRequest): Promise<About>;

  // Admins
  getAdmin(id: number): Promise<Admin | undefined>;
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
}

export class DatabaseStorage implements IStorage {
  // Donors
  async getDonors(): Promise<Donor[]> {
    return await db.select().from(donors);
  }
  async getDonor(id: number): Promise<Donor | undefined> {
    const [donor] = await db.select().from(donors).where(eq(donors.id, id));
    return donor;
  }
  async createDonor(donor: InsertDonor): Promise<Donor> {
    const [created] = await db.insert(donors).values(donor).returning();
    return created;
  }
  async updateDonor(id: number, updates: UpdateDonorRequest): Promise<Donor> {
    const [updated] = await db.update(donors).set(updates).where(eq(donors.id, id)).returning();
    return updated;
  }
  async deleteDonor(id: number): Promise<void> {
    await db.delete(donors).where(eq(donors.id, id));
  }

  // Requests
  async getRequests(): Promise<Request[]> {
    return await db.select().from(requests);
  }
  async getRequest(id: number): Promise<Request | undefined> {
    const [request] = await db.select().from(requests).where(eq(requests.id, id));
    return request;
  }
  async createRequest(request: InsertRequest): Promise<Request> {
    const [created] = await db.insert(requests).values(request).returning();
    return created;
  }
  async updateRequest(id: number, updates: UpdateRequestRequest): Promise<Request> {
    const [updated] = await db.update(requests).set(updates).where(eq(requests.id, id)).returning();
    return updated;
  }
  async deleteRequest(id: number): Promise<void> {
    await db.delete(requests).where(eq(requests.id, id));
  }

  // About
  async getAbout(): Promise<About | undefined> {
    const [aboutContent] = await db.select().from(about).limit(1);
    return aboutContent;
  }
  async updateAbout(updates: UpdateAboutRequest): Promise<About> {
    const existing = await this.getAbout();
    if (existing) {
      const [updated] = await db.update(about).set(updates).where(eq(about.id, existing.id)).returning();
      return updated;
    } else {
      const [created] = await db.insert(about).values(updates as InsertAbout).returning();
      return created;
    }
  }

  // Admins
  async getAdmin(id: number): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.id, id));
    return admin;
  }
  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.username, username));
    return admin;
  }
  async createAdmin(admin: InsertAdmin): Promise<Admin> {
    const [created] = await db.insert(admins).values(admin).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
