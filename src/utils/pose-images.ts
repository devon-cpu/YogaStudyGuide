// Pose images - returns undefined for poses without images
export const poseImages: Record<number, string> = {};

export function getPoseImage(poseId: number): string | undefined {
  return poseImages[poseId];
}
