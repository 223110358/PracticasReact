// ESM
import mongoose from "mongoose";

const { Schema, model, Types } = mongoose;

const groupSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, default: "" },
    creator: { type: Schema.Types.ObjectId, ref: "User", required: true },
    participants: [{ type: Schema.Types.ObjectId, ref: "User", default: [] }],
  },
  { timestamps: true }
);

// Índices útiles para búsquedas
groupSchema.index({ participants: 1 });
groupSchema.index({ creator: 1 });
groupSchema.index({ updatedAt: -1 });

// Normaliza participantes (evita duplicados y asegura ObjectId)
groupSchema.pre("save", function (next) {
  if (Array.isArray(this.participants)) {
    const ids = this.participants
      .map((id) => (id instanceof Types.ObjectId ? id : new Types.ObjectId(id)))
      .map((id) => id.toString());
    // Únicos
    const unique = Array.from(new Set(ids)).map((s) => new Types.ObjectId(s));
    this.participants = unique;
  } else {
    this.participants = [];
  }
  next();
});

// Export nombrado, como usas { Group }
export const Group = model("Group", groupSchema);
