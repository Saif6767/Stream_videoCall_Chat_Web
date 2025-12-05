import { StreamChat } from 'stream-chat';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.STREAM_API_KEY || process.env.STEAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET || process.env.STEAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.error("Stream API key or secret is missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    // Normalize incoming user data into the shape Stream expects
    const streamUser = {
      id: userData.id || (userData._id && userData._id.toString && userData._id.toString()) || userData.userId || userData.user_id || userData.email,
      name: userData.name || userData.fullName || userData.full_name || userData.fullname || userData.username || "",
      image: userData.image || userData.profilePic || userData.avatar || "",
    };

    if (!streamUser.id) {
      throw new Error('Stream user id could not be determined from userData');
    }

    // The SDK accepts either a single user object or an array; use the singular upsertUser
    await streamClient.upsertUser(streamUser);
    return streamUser;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
  }
}

export const generateStreamToken = (userId) => {
  if (!userId) throw new Error('userId is required to generate Stream token');
  try {
    return streamClient.createToken(userId);

  } catch (error) {
    console.error('Error creating Stream token:', error);
    return null;
  }
}