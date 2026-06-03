
import twilio from 'twilio';


const accountSid = process.env.ACCOUNT_ID
const authToken = process.env.AUTH_TOKEN;

// const client = twilio(accountSid, authToken);

export const sendOtp = async (phone, otp) => {
  try {
    // const message = await client.messages.create({
    //   body: `This OTP is from soulstich.store don't share with anyone , Your OTP is: ${otp}`,
    //   from: process.env.PHONE,
    //   to: `+91${phone}`,
    // });
    console.log(`OTP sent to +91${phone}: ${otp}`);
    return true;
  } catch (error) {
    // throw new Error('Failed to send OTP: ' + error.message);
    return false;
  }
};


