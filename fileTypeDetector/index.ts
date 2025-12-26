import path from "node:path";
export function detectFileType(
  filename: string,
): "image" | "video" | "audio" | "other" {
  const ext = path.extname(filename).toLowerCase();

  const imageExts = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".svg"];
  const videoExts = [".mp4", ".mkv", ".mov", ".avi", ".webm"];
  const audioExts = [".mp3", ".wav", ".ogg", ".m4a", ".flac"];

  if (imageExts.includes(ext)) return "image";
  if (videoExts.includes(ext)) return "video";
  if (audioExts.includes(ext)) return "audio";
  return "other";
}
