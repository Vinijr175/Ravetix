/**
 * UploadService
 * Handles media uploads like event banners and floorplans.
 */

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const uploadService = {
  
  // Upload an image file (banner, floorplan, etc.)
  async uploadImage(file, folder = 'general') {
    await delay(800);
    
    // For MVP, we simulate upload and create a local object URL
    // In production, this would POST FormData to a bucket (S3, Cloudinary)
    if (!file) throw new Error("No file provided");
    
    const fakeUrl = URL.createObjectURL(file);
    
    return {
      url: fakeUrl,
      fileName: file.name,
      size: file.size
    };
  }
};
