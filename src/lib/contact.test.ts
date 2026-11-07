import { describe, expect, it } from "vitest";
import { contactSchema, fieldErrorsFromZod } from "./contact";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Collaboration on robotics",
  message: "Hello, I would like to talk about a robotics collaboration.",
  website: "",
  elapsedMs: 5000,
};

describe("contactSchema", () => {
  it("accepts a well-formed message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email with a field-level message", () => {
    const result = contactSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(fieldErrorsFromZod(result.error).email).toBe("Please enter a valid email address.");
    }
  });

  it("rejects a message that is too short", () => {
    const result = contactSchema.safeParse({ ...valid, message: "too short" });
    expect(result.success).toBe(false);
  });

  it("parses a filled honeypot so the route can treat it as a bot", () => {
    const result = contactSchema.safeParse({ ...valid, website: "http://spam.example" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.website).toBe("http://spam.example");
  });

  it("trims whitespace around text fields", () => {
    const parsed = contactSchema.parse({ ...valid, name: "   Ada   " });
    expect(parsed.name).toBe("Ada");
  });
});
