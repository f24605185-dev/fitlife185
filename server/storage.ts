// Simple in-memory storage for the static site
export interface IStorage {
  // Empty for static site
}

export class MemStorage implements IStorage {
  constructor() {
    // Initialization
  }
}

export const storage = new MemStorage();
