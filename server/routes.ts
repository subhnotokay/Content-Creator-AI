import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import MemoryStore from "memorystore";

const SessionStore = MemoryStore(session);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session setup
  app.use(session({
    store: new SessionStore({ checkPeriod: 86400000 }),
    secret: process.env.SESSION_SECRET || 'blood-donation-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 86400000 }
  }));

  // Setup initial admin if doesn't exist
  async function seedDatabase() {
    // Check if admin exists
    const admin = await storage.getAdminByUsername("admin");
    if (!admin) {
      // Create default admin
      await storage.createAdmin({ username: "admin", password: "password" });
    }

    // Check if about exists
    const about = await storage.getAbout();
    if (!about) {
      await storage.updateAbout({
        title: "About Our Blood Donation Center",
        description: "We are dedicated to saving lives by connecting blood donors with patients in need. Every drop counts.",
        contactEmail: "contact@blooddonation.org",
        contactPhone: "1-800-DONATE"
      });
    }

    // Seed some donors
    const donors = await storage.getDonors();
    if (donors.length === 0) {
      await storage.createDonor({
        name: "John Doe",
        age: 30,
        sex: "Male",
        bloodType: "O+",
        city: "New York",
        phone: "555-1234",
      });
      await storage.createDonor({
        name: "Jane Smith",
        age: 25,
        sex: "Female",
        bloodType: "A-",
        city: "San Francisco",
        phone: "555-5678",
      });
    }

    // Seed some requests
    const requestsList = await storage.getRequests();
    if (requestsList.length === 0) {
      await storage.createRequest({
        patientName: "Alice Johnson",
        hospitalName: "General Hospital",
        bloodType: "O+",
        unitsNeeded: 2,
        contactNumber: "555-9999",
        notes: "Urgent need for surgery",
      });
    }
  }

  // Call seed database
  seedDatabase().catch(console.error);

  // Authentication middleware
  const requireAdmin = (req: any, res: any, next: any) => {
    if (!req.session?.adminId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    next();
  };

  // Auth Routes
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const admin = await storage.getAdminByUsername(input.username);
      
      if (!admin || admin.password !== input.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      (req.session as any).adminId = admin.id;
      res.status(200).json({ message: "Logged in successfully", user: admin });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.auth.logout.path, (req, res) => {
    (req.session as any).destroy(() => {
      res.status(200).json({ message: "Logged out successfully" });
    });
  });

  app.get(api.auth.me.path, async (req, res) => {
    const adminId = (req.session as any).adminId;
    if (!adminId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const admin = await storage.getAdmin(adminId);
    if (!admin) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    res.status(200).json(admin);
  });

  // Donors Routes
  app.get(api.donors.list.path, async (req, res) => {
    const donors = await storage.getDonors();
    res.json(donors);
  });

  app.post(api.donors.create.path, async (req, res) => {
    try {
      const input = api.donors.create.input.parse(req.body);
      const donor = await storage.createDonor(input);
      res.status(201).json(donor);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.donors.update.path, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.donors.update.input.parse(req.body);
      const updated = await storage.updateDonor(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.donors.delete.path, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteDonor(id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Requests Routes
  app.get(api.requests.list.path, async (req, res) => {
    const allRequests = await storage.getRequests();
    res.json(allRequests);
  });

  app.post(api.requests.create.path, async (req, res) => {
    try {
      const input = api.requests.create.input.parse(req.body);
      const newRequest = await storage.createRequest(input);
      res.status(201).json(newRequest);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.requests.update.path, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.requests.update.input.parse(req.body);
      const updated = await storage.updateRequest(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.requests.delete.path, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteRequest(id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // About Routes
  app.get(api.about.get.path, async (req, res) => {
    const aboutContent = await storage.getAbout();
    if (!aboutContent) {
      return res.status(404).json({ message: "About content not found" });
    }
    res.json(aboutContent);
  });

  app.put(api.about.update.path, requireAdmin, async (req, res) => {
    try {
      const input = api.about.update.input.parse(req.body);
      const updated = await storage.updateAbout(input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
