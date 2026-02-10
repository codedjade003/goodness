// Load all images/videos inside /src/assets/memories
const modules = import.meta.glob("../assets/memories/*.{jpg,jpeg,png,mp4}", {
  eager: true,
  import: "default",
});

function getNumber(path) {
  const file = path.split("/").pop() || "";
  const base = file.split(".")[0];
  const num = parseInt(base, 10);
  return Number.isFinite(num) ? num : 9999;
}

function getType(path) {
  const ext = (path.split(".").pop() || "").toLowerCase();
  return ext === "mp4" ? "video" : "image";
}

export const memories = Object.entries(modules)
  .map(([path, src]) => ({
    id: getNumber(path),
    type: getType(path),
    src,
  }))
  .sort((a, b) => a.id - b.id);

// pick a featured item (example: 1)
export const featured = memories.find((m) => m.id === 34) || memories[0];
