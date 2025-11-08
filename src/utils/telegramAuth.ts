// src/utils/telegramAuth.ts

// 🚨 UPDATE THIS TO YOUR NEXT.JS API ROUTE URL
const BACKEND_API_ENDPOINT = "https://the web/api/verify-member-device"; 

/**
 * Sends User ID and Device ID to the Next.js API Route for secure verification.
 * The API Route handles the Telegram check and the one-device limit.
 * @param userId The numeric Telegram User ID.
 * @param deviceId The unique ID of the user's current device.
 * @returns A boolean indicating successful membership AND device verification.
 * @throws An Error if the login is blocked by the backend (e.g., Device Limit).
 */
export async function verifyTelegramMember(userId: string, deviceId: string): Promise<boolean> {
  try {
    const response = await fetch(BACKEND_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId, deviceId }),
    });

    if (!response.ok) {
        let errorMessage = "Verification failed due to a server error.";
        
        try {
            const errorData = await response.json();
            
            if (errorData.code === 'DEVICE_LIMIT_EXCEEDED' || response.status === 403) {
                // Specific error message for the client to display
                errorMessage = "This User ID is already logged in on another device. Please log out or contact support.";
            } else if (errorData.message) {
                errorMessage = errorData.message;
            }
        } catch (e) {
            errorMessage = `Server Error (${response.status} ${response.statusText})`;
        }
        
        throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.isAccessGranted === true; 

  } catch (err) {
    // Re-throw the error to be caught by the LoginScreen
    throw err;
  }
}