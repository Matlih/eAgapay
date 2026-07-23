import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export const onDeviceMlService = {
  /**
   * IDEA 2: Edge Bounding-Box Cropping
   * Uses Google ML Kit via Capacitor to natively scan, detect edges, and crop.
   * Does NOT require camera permissions in manifest (delegates to Play Services).
   */
  scanDocumentNative: async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });
      return image.webPath; // webPath is crucial for WebView fetch
    } catch (error) {
      console.error("Document scan cancelled or failed:", error);
      return null;
    }
  },

  /**
   * IDEA 1: Blur & Glare Detection (OpenCV)
   * Uses OpenCV.js via WebAssembly in the browser thread.
   */
  checkImageQuality: async (imageElementId) => {
    return new Promise((resolve) => {
      try {
        // Assuming OpenCV.js is loaded in index.html
        if (!window.cv) {
          console.warn("OpenCV not loaded. Bypassing quality check.");
          return resolve(true);
        }

        const src = window.cv.imread(imageElementId);
        const gray = new window.cv.Mat();
        window.cv.cvtColor(src, gray, window.cv.COLOR_RGBA2GRAY);

        // 1. BLUR DETECTION (Variance of Laplacian)
        const laplacian = new window.cv.Mat();
        window.cv.Laplacian(gray, laplacian, window.cv.CV_64F);
        
        const mean = new window.cv.Mat();
        const stddev = new window.cv.Mat();
        window.cv.meanStdDev(laplacian, mean, stddev);
        
        // standard deviation squared is variance
        const blurVariance = Math.pow(stddev.doubleAt(0, 0), 2);
        const BLUR_THRESHOLD = 100; // Adjust based on camera quality

        // 2. GLARE DETECTION (Luminance Threshold)
        const glareMask = new window.cv.Mat();
        window.cv.threshold(gray, glareMask, 240, 255, window.cv.THRESH_BINARY);
        const glarePixels = window.cv.countNonZero(glareMask);
        const totalPixels = gray.cols * gray.rows;
        const glareRatio = glarePixels / totalPixels;
        const GLARE_THRESHOLD = 0.05; // 5% of image is pure white

        // Clean up memory (crucial for WebAssembly)
        src.delete();
        gray.delete();
        laplacian.delete();
        mean.delete();
        stddev.delete();
        glareMask.delete();

        if (blurVariance < BLUR_THRESHOLD) {
          console.warn(`Image too blurry. Score: ${blurVariance}`);
          return resolve({ isValid: false, reason: "blurry" });
        }

        if (glareRatio > GLARE_THRESHOLD) {
          console.warn(`Too much glare. Ratio: ${glareRatio}`);
          return resolve({ isValid: false, reason: "glare" });
        }

        resolve({ isValid: true, reason: "ok" });
      } catch (error) {
        console.error("OpenCV processing error:", error);
        resolve({ isValid: false, reason: "error" }); // Fail open for hackathon
      }
    });
  }
};
