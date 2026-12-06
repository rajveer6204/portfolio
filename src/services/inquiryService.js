const parseApiResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Contact API route is unreachable. On local machines run with "vercel dev", or test on your Vercel deployment.'
    );
  }
  const data = await response.json();
  if (!response.ok || !data.success) {
    const err = new Error(data.message || 'Request failed.');
    err.retryAfter = data.retryAfter;
    err.expired = data.expired;
    err.locked = data.locked;
    throw err;
  }
  return data;
};

export const sendVerificationOtp = async ({
  name,
  email,
  phone,
  subject,
  message,
  turnstileToken,
  _honeypot
}) => {
  try {
    const response = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        phone,
        subject,
        message,
        turnstileToken,
        _honeypot
      })
    });

    const data = await parseApiResponse(response);
    return { success: true, ...data };
  } catch (err) {
    return {
      success: false,
      retryAfter: err.retryAfter,
      message: err.message || 'Failed to send verification code.'
    };
  }
};

export const verifyOtpAndSubmit = async ({
  name,
  email,
  phone,
  subject,
  message,
  otp,
  _honeypot
}) => {
  try {
    const response = await fetch('/api/verify-and-submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        phone,
        subject,
        message,
        otp,
        _honeypot
      })
    });

    const data = await parseApiResponse(response);
    return { success: true, ...data };
  } catch (err) {
    return {
      success: false,
      expired: err.expired,
      locked: err.locked,
      message: err.message || 'Verification failed. Please check your OTP.'
    };
  }
};
