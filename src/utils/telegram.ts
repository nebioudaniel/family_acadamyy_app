import axios from "axios";

const BOT_TOKEN = "8026834108:AAFlGznKfpAwwXRsG1haQfDlh91lfoCuyAE"; // Keep this hidden in a real backend!
const CHANNEL_ID = "-1003241211431";

export async function verifyMembership(userId: number) {
  try {
    const response = await axios.get(
      `https://api.telegram.org/bot${BOT_TOKEN}/getChatMember?chat_id=${CHANNEL_ID}&user_id=${userId}`
    );
    const status = response.data.result?.status;

    if (["member", "administrator", "creator"].includes(status)) {
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.error("Telegram verification error:", err);
    return false;
  }
}
