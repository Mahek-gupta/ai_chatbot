import mongoose from "mongoose";

const pageInfoSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: ["menu", "payment", "career", "contact"],
      trim: true,
    },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    sections: [
      {
        heading: { type: String, required: true },
        body: { type: String, required: true },
      },
    ],
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model("PageInfo", pageInfoSchema);
