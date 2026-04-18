import { useEffect, useRef, useState } from "react";

interface Landmark {
  x: number;
  y: number;
  z: number;
}

interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Hand gesture recognition hook using MediaPipe Hands.
 * Detects gestures like thumbs up, peace, OK, etc.
 */
export const useHandGestures = () => {
  const [gesture, setGesture] = useState<string | null>(null);
  const [landmarks, setLandmarks] = useState<Landmark[]>([]);
  const [boundingBox, setBoundingBox] = useState<BoundingBox | null>(null);
  const handsRef = useRef<any>(null);

  useEffect(() => {
    const loadHands = async () => {
      try {
        const mpHands = await import("@mediapipe/hands");
        const HandsConstructor = mpHands.Hands || (mpHands as any).default?.Hands || (window as any).Hands;
        
        if (!HandsConstructor) {
           throw new Error("MediaPipe Hands constructor not found");
        }

        const hands = new HandsConstructor({
          locateFile: (file: string) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.7,
          minTrackingConfidence: 0.5,
        });

        hands.onResults((results: any) => {
          if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            setLandmarks(lm);

            // Calculate bounding box
            const xs = lm.map((l: Landmark) => l.x);
            const ys = lm.map((l: Landmark) => l.y);
            const minX = Math.min(...xs);
            const maxX = Math.max(...xs);
            const minY = Math.min(...ys);
            const maxY = Math.max(...ys);
            setBoundingBox({
              x: minX,
              y: minY,
              width: maxX - minX,
              height: maxY - minY,
            });

            // Recognize gesture
            const detected = recognizeGesture(lm);
            setGesture(detected);
          } else {
            setLandmarks([]);
            setBoundingBox(null);
            setGesture(null);
          }
        });

        handsRef.current = hands;
      } catch (err) {
        console.error("[Gestures] Failed to load MediaPipe:", err);
      }
    };

    loadHands();
  }, []);

  /** Process a single video frame for hand detection. */
  const processFrame = async (videoEl: HTMLVideoElement) => {
    if (handsRef.current && videoEl.readyState === 4) {
      try {
        await handsRef.current.send({ image: videoEl });
      } catch {
        // Silently handle frame processing errors
      }
    }
  };

  return { gesture, landmarks, boundingBox, processFrame };
};

/* ── Gesture Recognition Logic ── */

function isFingerExtended(lm: Landmark[], tip: number, pip: number): boolean {
  return lm[tip].y < lm[pip].y;
}

function isThumbExtended(lm: Landmark[]): boolean {
  return lm[4].x < lm[3].x;
}

function recognizeGesture(lm: Landmark[]): string | null {
  const thumb = isThumbExtended(lm);
  const index = isFingerExtended(lm, 8, 6);
  const middle = isFingerExtended(lm, 12, 10);
  const ring = isFingerExtended(lm, 16, 14);
  const pinky = isFingerExtended(lm, 20, 18);

  // Thumbs up: only thumb extended
  if (thumb && !index && !middle && !ring && !pinky && lm[4].y < lm[3].y) {
    return "THUMBS_UP";
  }

  // Thumbs down: thumb extended downward
  if (!index && !middle && !ring && !pinky && lm[4].y > lm[2].y) {
    return "DISLIKE";
  }

  // Peace: index + middle extended
  if (!thumb && index && middle && !ring && !pinky) return "PEACE";

  // Open palm: all fingers extended
  if (thumb && index && middle && ring && pinky) return "OPEN_PALM";

  // OK sign: thumb and index close together
  const dist = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y);
  if (dist < 0.05 && middle && ring && pinky) return "OK";

  // Pointing: only index extended
  if (!thumb && index && !middle && !ring && !pinky) return "POINTING";

  // Rock: index + pinky extended
  if (!thumb && index && !middle && !ring && pinky) return "ROCK";

  // I Love You: thumb + index + pinky
  if (thumb && index && !middle && !ring && pinky) return "I_LOVE_YOU";

  return null;
}
