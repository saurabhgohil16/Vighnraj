import { v2 as cloudinary } from 'cloudinary';

// Configure the Cloudinary SDK
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function getCloudinaryGalleryMedia() {
  try {
    // Search for all assets within the "vighnraj" root folder, explicitly asking for both images and videos
    // (By default, Cloudinary search API only returns images unless specified)
    const result = await cloudinary.search
      .expression('folder:vighnraj/* AND (resource_type:image OR resource_type:video)')
      .sort_by('created_at', 'desc')
      .max_results(100)
      .execute();

    if (!result.resources) return [];

    // Map the raw response to our frontend's expected format
    return result.resources.map((item: any) => {
      // Modern Cloudinary accounts decouple UI folders from public_ids.
      // We must check asset_folder first, then folder, then fallback to public_id.
      const rawPath = item.asset_folder || item.folder || item.public_id || '';
      const pathParts = rawPath.split('/');
      
      let category = 'Other';
      
      for (const part of pathParts) {
        const lower = part.trim().toLowerCase();
        // Fuzzy matching to handle spelling variations like "aagman" vs "aagaman"
        if (lower.includes('aagm') || lower.includes('aagam')) {
          category = 'Aagman';
          break;
        } else if (lower.includes('sthapana')) {
          category = 'Sthapana';
          break;
        } else if (lower.includes('visarg')) {
          category = 'Visargan';
          break;
        } else if (lower.includes('decor')) {
          category = 'Decoration';
          break;
        }
      }

      // Fallback if no known category is found
      if (category === 'Other' && pathParts.length > 1) {
        // If we are using public_id, the last part is the filename, so folder is length - 2.
        // If we are using asset_folder, the last part IS the folder (length - 1).
        // Let's just grab the deepest part that isn't 'vighnraj', a year, or the filename itself (if public_id)
        const isPublicId = rawPath === item.public_id && !item.asset_folder && !item.folder;
        const targetIndex = isPublicId ? pathParts.length - 2 : pathParts.length - 1;
        
        if (targetIndex >= 0) {
          const folderPart = pathParts[targetIndex].trim();
          if (folderPart.toLowerCase() !== 'vighnraj' && !/^\d{4}$/.test(folderPart)) {
            category = folderPart.charAt(0).toUpperCase() + folderPart.slice(1).toLowerCase();
          }
        }
      }
      
      // Extract year from path (looks for a 4 digit number)
      let year = '2025'; // Fallback default
      for (const part of pathParts) {
        const trimmed = part.trim();
        if (/^\d{4}$/.test(trimmed)) {
          year = trimmed;
          break;
        }
      }
      
      console.log("Extracted Category:", category, "Year:", year, "from rawPath:", rawPath);

      let finalUrl = item.secure_url || item.url || '';
      // Optimize video delivery to prevent buffering
      if (item.resource_type === 'video' && finalUrl.includes('/upload/')) {
        finalUrl = finalUrl.replace('/upload/', '/upload/f_auto,q_auto,vc_auto/');
      }

      return {
        id: item.public_id,
        type: item.resource_type === 'video' ? 'video' : 'photo',
        publicId: item.public_id,
        url: finalUrl,
        event: category,
        year: year,
        aspectRatio: 'aspect-square',
      };
    });
  } catch (error) {
    console.error('Error fetching Cloudinary gallery media:', error);
    return [];
  }
}
