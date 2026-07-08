// Access variables securely from Vite's proxy mapping context
const ODATA_BASE_URL = import.meta.env.VITE_ODATA_BASE_URL;

const username = import.meta.env.VITE_FM_USERNAME;
const password = import.meta.env.VITE_FM_PASSWORD;

// Generate production headers using environment components
const AUTH_HEADER = 'Basic ' + btoa(`${username}:${password}`);

export const submitPasscodes = async (token, passcodes) => {
  // Target URL pointing directly to your validated layout via the proxy tunnel
  const targetUrl = `${ODATA_BASE_URL}/PasscodeSubmissions`;

  // Payload streamlined to map perfectly with your verified table columns
  const payload = {
    passcode_1: passcodes[0] || '',
    passcode_2: passcodes[1] || '',
    passcode_3: passcodes[2] || '',
    passcode_4: passcodes[3] || '',
    passcode_5: passcodes[4] || '',
  };

  const response = await fetch(targetUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': AUTH_HEADER,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `HTTP Server Exception: ${response.status}`);
  }

  return await response.json();
};