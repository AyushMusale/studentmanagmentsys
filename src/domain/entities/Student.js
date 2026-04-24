class Student {
  constructor({ id, name, createdAt }) {
    if (!name || typeof name !== "string") {
      const err = new Error("Student name is required");
      err.statusCode = 400;
      throw err;
    }

    this.id = id;
    this.name = name.trim();
    this.createdAt = createdAt || new Date().toISOString();
  }
}

export { Student };
